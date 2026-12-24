import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Styles from '../styles/DeveloperView.module.css'
import { FaGasPump, FaStore, FaTools, FaUtensils } from 'react-icons/fa'

const businessOptions = [
    { value: 'petrol-pump', label: 'Petrol Pump', icon: <FaGasPump />, description: 'Fuel sales, stock, and pump operations', path: '/dashboard' },
    { value: 'restaurant', label: 'Restaurant', icon: <FaUtensils />, description: 'Orders, billing, menu, and kitchen stock', path: '/restaurant-dashboard' },
    { value: 'retail', label: 'Retail Store', icon: <FaStore />, description: 'Sales, products, inventory, and reports', path: '/retail-dashboard' },
    { value: 'service', label: 'Service Center', icon: <FaTools />, description: 'Appointments, service jobs, and parts', path: '/service-dashboard' }
];

const DeveloperView = () => {
    const navigate = useNavigate();
    const [selectedBusiness, setSelectedBusiness] = useState('');

    const enterPreview = () => {
        const selectedOption = businessOptions.find((business) => business.value === selectedBusiness);
        if (!selectedOption) return;

        const previewUser = {
            id: 'developer-preview',
            userId: 'developer-preview',
            name: 'Developer Preview',
            email: 'developer@preview.local',
            businessName: `${selectedOption.label} Preview Workspace`,
            businessType: selectedOption.value,
            role: 'Developer'
        };

        localStorage.setItem('developerMode', 'true');
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userData', JSON.stringify(previewUser));
        localStorage.setItem('userEmail', previewUser.email);
        window.dispatchEvent(new Event('bizpulse:auth-changed'));
        navigate(selectedOption.path);
    };

    return (
        <main className={Styles.page}>
            <section className={Styles.layout}>
                <div className={Styles.panel}>
                    <div className={Styles.panelHeader}>
                        <span className={Styles.eyebrow}>Developer access</span>
                        <span className={Styles.status}><i />Local preview</span>
                    </div>
                    <h1>See how BizPulse works from the inside.</h1>
                    <p className={Styles.description}>
                        Step into a ready-to-use workspace built for exploring the product experience, navigation, dashboards, and operational workflows before connecting a real account.
                    </p>
                    <div className={Styles.notice}>
                        <strong>A focused environment for building and reviewing</strong>
                        <span>Use the preview to evaluate layout changes, test interactions, and understand how each business workspace fits together.</span>
                    </div>
                    <div className={Styles.businessSelector}>
                        <div className={Styles.selectorHeading}>
                            <div>
                                <span className={Styles.sectionLabel}>Choose a workspace</span>
                                <h2>Select a business view to preview</h2>
                            </div>
                            <span className={Styles.selectionHint}>{selectedBusiness ? 'Ready to enter' : 'Required'}</span>
                        </div>
                        <div className={Styles.businessGrid}>
                            {businessOptions.map((business) => (
                                <button
                                    type="button"
                                    key={business.value}
                                    className={`${Styles.businessOption} ${selectedBusiness === business.value ? Styles.selected : ''}`}
                                    onClick={() => setSelectedBusiness(business.value)}
                                    aria-pressed={selectedBusiness === business.value}
                                >
                                    <span className={Styles.businessIcon}>{business.icon}</span>
                                    <span className={Styles.businessCopy}>
                                        <strong>{business.label}</strong>
                                        <small>{business.description}</small>
                                    </span>
                                    <span className={Styles.radioMark} aria-hidden="true" />
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className={Styles.actions}>
                        <button className={Styles.primaryButton} onClick={enterPreview} disabled={!selectedBusiness}>Enter dashboard</button>
                        <button className={Styles.secondaryButton} onClick={() => navigate('/Login')}>Back to login</button>
                    </div>
                    <p className={Styles.disclaimer}>No account or Firebase session is required. Preview data stays in this browser.</p>
                </div>

                <div className={Styles.featurePanel}>
                    <span className={Styles.sectionLabel}>Inside the preview</span>
                    <h2>Explore the product with context.</h2>
                    <div className={Styles.featureList}>
                        <div className={Styles.featureItem}>
                            <span className={Styles.featureIcon}>01</span>
                            <div>
                                <h3>Operational dashboards</h3>
                                <p>Review the daily signals that help a business owner act quickly.</p>
                            </div>
                        </div>
                        <div className={Styles.featureItem}>
                            <span className={Styles.featureIcon}>02</span>
                            <div>
                                <h3>Business-specific workflows</h3>
                                <p>Move through sales, stock, reports, and analytics with realistic navigation.</p>
                            </div>
                        </div>
                        <div className={Styles.featureItem}>
                            <span className={Styles.featureIcon}>03</span>
                            <div>
                                <h3>Fast UI iteration</h3>
                                <p>Test the interface without creating test accounts or touching production data.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default DeveloperView;
