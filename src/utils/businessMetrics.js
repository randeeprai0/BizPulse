export const toNumber = (value) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const getCurrentUserData = () => {
  try {
    const raw = localStorage.getItem('userData');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const getSalesForCurrentUser = () => {
  try {
    const currentUser = getCurrentUserData();
    const currentUserId = currentUser.id || currentUser.userId;
    const salesRecords = JSON.parse(localStorage.getItem('salesData') || '[]');

    if (!currentUserId) {
      return salesRecords;
    }

    return salesRecords.filter((sale) => sale.userId === currentUserId);
  } catch {
    return [];
  }
};

export const getTodaySales = (sales) => {
  const today = new Date().toISOString().split('T')[0];
  return sales.filter((item) => item.date === today || item.createdAt?.slice(0, 10) === today);
};

export const formatCurrencyInr = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(toNumber(amount));

export const computeCustomerEstimate = (sales) => {
  if (!sales.length) return 0;

  const revenue = sales.reduce((sum, item) => sum + toNumber(item.totalSales), 0);
  return Math.max(12, Math.round(revenue / 1800));
};

export const computeAppointmentEstimate = (sales) => {
  const totalOrders = sales.length;
  return totalOrders > 0 ? Math.max(4, Math.min(30, totalOrders + 4)) : 0;
};

export const computeCompletionEstimate = (sales) => {
  const totalRevenue = sales.reduce((sum, item) => sum + toNumber(item.totalSales), 0);
  return totalRevenue > 0 ? Math.max(3, Math.round(totalRevenue / 18000)) : 0;
};
