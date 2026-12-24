const STORAGE_KEYS = {
  settings: 'petrolPumpSettings',
  fuels: 'petrolPumpFuels',
  sales: 'petrolPumpSales',
  deliveries: 'petrolPumpDeliveries',
  inventory: 'petrolPumpInventory',
  shifts: 'petrolPumpShifts',
  customers: 'petrolPumpCustomers',
  expenses: 'petrolPumpExpenses',
  reconciliations: 'petrolPumpReconciliations',
  audit: 'petrolPumpAudit'
};

const defaultFuels = [
  { id: 'petrol', name: 'Petrol', unit: 'L', sellingPrice: 102.5, purchasePrice: 94, capacity: 10000, reorderLevel: 3000, minLevel: 2000, active: true },
  { id: 'diesel', name: 'Diesel', unit: 'L', sellingPrice: 89.75, purchasePrice: 82, capacity: 8000, reorderLevel: 2000, minLevel: 1500, active: true },
  { id: 'cng', name: 'CNG', unit: 'kg', sellingPrice: 65, purchasePrice: 55, capacity: 5000, reorderLevel: 1500, minLevel: 1000, active: true }
];

const today = () => new Date().toISOString().slice(0, 10);
const userId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('userData') || '{}');
    return user.id || user.userId || 'local-user';
  } catch {
    return 'local-user';
  }
};
const read = (key) => JSON.parse(localStorage.getItem(STORAGE_KEYS[key]) || '[]');
const write = (key, value) => {
  localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
  window.dispatchEvent(new CustomEvent('petrolPumpDataChanged', { detail: { key } }));
};
const mirrorLegacySales = (sale) => {
  const legacySales = JSON.parse(localStorage.getItem('salesData') || '[]');
  const legacySale = {
    id: sale.id,
    userId: sale.userId,
    timestamp: sale.createdAt,
    date: sale.date,
    petrolSales: sale.fuelId === 'petrol' ? String(sale.amount) : '0',
    petrolLiters: sale.fuelId === 'petrol' ? String(sale.quantity) : '0',
    dieselSales: sale.fuelId === 'diesel' ? String(sale.amount) : '0',
    dieselLiters: sale.fuelId === 'diesel' ? String(sale.quantity) : '0',
    cngSales: sale.fuelId === 'cng' ? String(sale.amount) : '0',
    cngLiters: sale.fuelId === 'cng' ? String(sale.quantity) : '0',
    totalSales: sale.amount,
    paymentMethod: sale.paymentMethod,
    vehicleNumber: sale.vehicleNumber,
    nozzle: sale.nozzle,
    notes: sale.notes
  };
  localStorage.setItem('salesData', JSON.stringify([...legacySales, legacySale]));
};
const mirrorLegacyStock = (fuelId, current, fuel) => {
  const legacyStock = JSON.parse(localStorage.getItem('stockData') || '[]');
  const index = legacyStock.findIndex((item) => item.userId === userId() && item.fuelType.toLowerCase() === fuel.name.toLowerCase());
  const nextStock = { id: index >= 0 ? legacyStock[index].id : id('stock'), userId: userId(), fuelType: fuel.name, currentStock: current, minStock: fuel.minLevel, maxStock: fuel.capacity, reorderLevel: fuel.reorderLevel, pricePerLiter: fuel.sellingPrice, lastUpdated: today() };
  if (index >= 0) legacyStock[index] = { ...legacyStock[index], ...nextStock };
  else legacyStock.push(nextStock);
  localStorage.setItem('stockData', JSON.stringify(legacyStock));
};
const scoped = (items) => items.filter((item) => item.userId === userId());
const id = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export function getPetrolPumpData() {
  const fuels = scoped(read('fuels'));
  const inventory = scoped(read('inventory'));
  return {
    fuels: fuels.length ? fuels : defaultFuels,
    sales: scoped(read('sales')),
    deliveries: scoped(read('deliveries')),
    inventory: inventory.length ? inventory : defaultFuels.map((fuel) => ({ userId: userId(), fuelId: fuel.id, current: 0, opening: 0, updatedAt: new Date().toISOString() })),
    shifts: scoped(read('shifts')),
    customers: scoped(read('customers')),
    expenses: scoped(read('expenses')),
    reconciliations: scoped(read('reconciliations'))
  };
}

export function seedPetrolPumpData() {
  const existing = scoped(read('fuels'));
  if (!existing.length) write('fuels', [...read('fuels'), ...defaultFuels.map((fuel) => ({ ...fuel, userId: userId() }))]);
  const data = getPetrolPumpData();
  const allInventory = read('inventory');
  const existingFuelIds = new Set(scoped(allInventory).map((item) => item.fuelId));
  const missing = data.fuels.filter((fuel) => !existingFuelIds.has(fuel.id)).map((fuel) => ({ userId: userId(), fuelId: fuel.id, current: 0, opening: 0, updatedAt: new Date().toISOString() }));
  if (missing.length) write('inventory', [...allInventory, ...missing]);
  return getPetrolPumpData();
}

function audit(action, entity, entityId, details = {}) {
  write('audit', [...read('audit'), { id: id('audit'), userId: userId(), action, entity, entityId, details, createdAt: new Date().toISOString() }].slice(-500));
}

export function recordSale(input) {
  const data = getPetrolPumpData();
  const fuel = data.fuels.find((item) => item.id === input.fuelId);
  if (!fuel) throw new Error('Select a valid fuel type.');
  const quantity = Number(input.quantity);
  if (!Number.isFinite(quantity) || quantity <= 0) throw new Error('Quantity must be greater than zero.');
  const amount = Number(input.amount || quantity * Number(input.price || fuel.sellingPrice));
  const stock = data.inventory.find((item) => item.fuelId === fuel.id) || { userId: userId(), fuelId: fuel.id, current: 0, opening: 0 };
  if (quantity > stock.current && !input.allowNegativeStock) throw new Error(`Only ${stock.current.toFixed(2)} ${fuel.unit} is available.`);
  const sale = { id: id('sale'), userId: userId(), date: input.date || today(), shiftId: input.shiftId || '', attendantId: input.attendantId || '', nozzle: input.nozzle || '', fuelId: fuel.id, fuelName: fuel.name, quantity, price: Number(input.price || fuel.sellingPrice), amount, paymentMethod: input.paymentMethod || 'cash', customerId: input.customerId || '', vehicleNumber: input.vehicleNumber || '', notes: input.notes || '', createdAt: new Date().toISOString() };
  write('sales', [...read('sales'), sale]);
  const nextInventory = read('inventory').map((item) => item.userId === userId() && item.fuelId === fuel.id ? { ...item, current: Number(item.current || 0) - quantity, updatedAt: new Date().toISOString() } : item);
  write('inventory', nextInventory);
  mirrorLegacySales(sale);
  mirrorLegacyStock(fuel.id, stock.current - quantity, fuel);
  audit('sale_recorded', 'sale', sale.id, { fuelId: fuel.id, quantity, amount });
  return sale;
}

export function recordDelivery(input) {
  const data = getPetrolPumpData();
  const fuel = data.fuels.find((item) => item.id === input.fuelId);
  const quantity = Number(input.quantity);
  if (!fuel || !Number.isFinite(quantity) || quantity <= 0) throw new Error('Fuel and delivery quantity are required.');
  const delivery = { id: id('delivery'), userId: userId(), date: input.date || today(), supplier: input.supplier || '', invoiceNumber: input.invoiceNumber || '', tankerNumber: input.tankerNumber || '', fuelId: fuel.id, fuelName: fuel.name, quantity, purchasePrice: Number(input.purchasePrice || fuel.purchasePrice), tankNumber: input.tankNumber || '', density: input.density || '', receivedBy: input.receivedBy || '', notes: input.notes || '', createdAt: new Date().toISOString() };
  write('deliveries', [...read('deliveries'), delivery]);
  const inventory = read('inventory');
  const found = inventory.some((item) => item.userId === userId() && item.fuelId === fuel.id);
  const nextInventory = found ? inventory.map((item) => item.userId === userId() && item.fuelId === fuel.id ? { ...item, current: Number(item.current || 0) + quantity, updatedAt: new Date().toISOString() } : item) : [...inventory, { userId: userId(), fuelId: fuel.id, current: quantity, opening: quantity, updatedAt: new Date().toISOString() }];
  write('inventory', nextInventory);
  const updatedStock = nextInventory.find((item) => item.userId === userId() && item.fuelId === fuel.id);
  mirrorLegacyStock(fuel.id, updatedStock.current, fuel);
  audit('delivery_received', 'delivery', delivery.id, { fuelId: fuel.id, quantity });
  return delivery;
}

export function adjustInventory(input) {
  const quantity = Number(input.quantity);
  if (!input.fuelId || !Number.isFinite(quantity) || quantity === 0) throw new Error('Fuel and adjustment quantity are required.');
  const inventory = read('inventory');
  const nextInventory = inventory.map((item) => item.userId === userId() && item.fuelId === input.fuelId ? { ...item, current: Number(item.current || 0) + quantity, updatedAt: new Date().toISOString() } : item);
  write('inventory', nextInventory);
  const fuel = getPetrolPumpData().fuels.find((item) => item.id === input.fuelId);
  const updatedStock = nextInventory.find((item) => item.userId === userId() && item.fuelId === input.fuelId);
  if (fuel && updatedStock) mirrorLegacyStock(input.fuelId, updatedStock.current, fuel);
  const reconciliation = { id: id('adjustment'), userId: userId(), fuelId: input.fuelId, quantity, reason: input.reason || 'Manual adjustment', date: today(), createdAt: new Date().toISOString() };
  write('reconciliations', [...read('reconciliations'), reconciliation]);
  audit('inventory_adjusted', 'inventory', input.fuelId, { quantity, reason: reconciliation.reason });
  return reconciliation;
}

export function saveShift(input) {
  const shift = { id: id('shift'), userId: userId(), name: input.name || 'General shift', attendantId: input.attendantId || '', openingCash: Number(input.openingCash || 0), closingCash: input.closingCash === '' ? null : Number(input.closingCash || 0), status: input.status || 'open', date: input.date || today(), openedAt: new Date().toISOString(), notes: input.notes || '' };
  write('shifts', [...read('shifts'), shift]);
  audit('shift_created', 'shift', shift.id, { status: shift.status });
  return shift;
}

export function closeShift(shiftId, closingCash) {
  const shifts = read('shifts');
  const shift = shifts.find((item) => item.id === shiftId && item.userId === userId());
  if (!shift) throw new Error('Shift not found.');
  const updated = { ...shift, closingCash: Number(closingCash), status: 'closed', closedAt: new Date().toISOString() };
  write('shifts', shifts.map((item) => item.id === shiftId ? updated : item));
  audit('shift_closed', 'shift', shiftId, { closingCash: updated.closingCash });
  return updated;
}

export function saveCustomer(input) {
  const customer = { id: id('customer'), userId: userId(), name: input.name || '', phone: input.phone || '', company: input.company || '', vehicleNumber: input.vehicleNumber || '', creditLimit: Number(input.creditLimit || 0), balance: Number(input.balance || 0), createdAt: new Date().toISOString() };
  if (!customer.name) throw new Error('Customer name is required.');
  write('customers', [...read('customers'), customer]);
  audit('customer_created', 'customer', customer.id);
  return customer;
}

export function saveExpense(input) {
  const expense = { id: id('expense'), userId: userId(), date: input.date || today(), category: input.category || 'Other', amount: Number(input.amount || 0), description: input.description || '', createdAt: new Date().toISOString() };
  if (expense.amount <= 0) throw new Error('Expense amount must be greater than zero.');
  write('expenses', [...read('expenses'), expense]);
  audit('expense_created', 'expense', expense.id, { amount: expense.amount });
  return expense;
}

export const petrolPumpStorageKeys = STORAGE_KEYS;
