import Styles from '../styles/Home.module.css'
import { useNavigate } from 'react-router-dom'
import { FaGasPump, FaStore, FaTools, FaUtensils } from 'react-icons/fa'

const features = [
    {
        icon: <FaGasPump />,
        title: 'Petrol Pump Management',
        text: 'Monitor fuel sales, stock movement, pump performance, and daily revenue from one live dashboard.',
        path: '/dashboard',
        message: 'Please sign up to access Petrol Pump Management'
    },
    {
        icon: <FaUtensils />,
        title: 'Restaurant Operations',
        text: 'Track orders, billing, inventory, staff activity, and table performance without juggling tools.',
        path: '/restaurant-dashboard',
        message: 'Please sign up to access Restaurant Operations'
    },
    {
        icon: <FaStore />,
        title: 'Retail Store Control',
        text: 'Centralize sales, stock updates, customer records, and operational insight to grow your margins.',
        path: '/retail-dashboard',
        message: 'Please sign up to access Retail Store Control'
    },
    {
        icon: <FaTools />,
        title: 'Service Center',
        text: 'Manage appointments, parts inventory, job flow, and customer history in a streamlined workflow.',
        path: '/service-dashboard',
        message: 'Please sign up to access Service Center'
    }
];

const steps = [
    { step: '01', title: 'Connect your business', text: 'Bring together sales, inventory, customer and staff data in one place.' },
    { step: '02', title: 'Track daily operations', text: 'Monitor real-time performance across revenue, stock, and workflow activity.' },
    { step: '03', title: 'Make smarter decisions', text: 'Use detailed insights to reduce waste, improve service, and grow faster.' }
];

const Home = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/Login');
    };

    const handleLearnMore = () => {
        navigate('/About');
    };

    const handleProtectedNavigation = (path, message) => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            alert(message);
            navigate('/Signup');
        } else {
            navigate(path);
        }
    };

    return (
        <div className={Styles.home}>
            <section className={Styles.hero}>
                <div className={Styles.container}>
                    <div className={Styles.heroGrid}>
                        <div className={Styles.heroContent}>
                            <span className={Styles.heroBadge}>Built for growing businesses</span>
                            <h1 className={Styles.title}>One platform for every part of your business</h1>
                            <p className={Styles.subtitle}>Run fuel, restaurant, retail, and service operations from a single intelligent dashboard.</p>
                            <p className={Styles.description}>
                                BizPulse brings together sales, inventory, staff, customers, and performance insights so you can manage daily operations with clarity and confidence.
                            </p>
                            <div className={Styles.buttons}>
                                <button className={Styles.primaryBtn} onClick={handleGetStarted}>Get Started</button>
                                <button className={Styles.secondaryBtn} onClick={handleLearnMore}>Learn More</button>
                            </div>
                            <div className={Styles.trustRow}>
                                <span>14k+ daily transactions</span>
                                <span>4 business verticals</span>
                                <span>Live insights</span>
                            </div>
                        </div>

                        <div className={Styles.previewPanel} aria-label="BizPulse dashboard preview">
                            <div className={Styles.previewTopbar}>
                                <span className={Styles.dot} />
                                <span className={Styles.dot} />
                                <span className={Styles.dot} />
                            </div>
                            <div className={Styles.previewBody}>
                                <div className={Styles.summaryCard}>
                                    <span>Monthly Revenue</span>
                                    <strong>$84.7K</strong>
                                    <em>+18.4% vs last month</em>
                                </div>
                                <div className={Styles.miniGrid}>
                                    <div className={Styles.miniCard}>
                                        <label>Sales</label>
                                        <strong>1,286</strong>
                                    </div>
                                    <div className={Styles.miniCard}>
                                        <label>Inventory</label>
                                        <strong>92%</strong>
                                    </div>
                                    <div className={Styles.miniCard}>
                                        <label>Customers</label>
                                        <strong>462</strong>
                                    </div>
                                    <div className={Styles.miniCard}>
                                        <label>Staff</label>
                                        <strong>38</strong>
                                    </div>
                                </div>
                                <div className={Styles.chartBars}>
                                    <span style={{ height: '38%' }} />
                                    <span style={{ height: '55%' }} />
                                    <span style={{ height: '48%' }} />
                                    <span style={{ height: '70%' }} />
                                    <span style={{ height: '82%' }} />
                                    <span style={{ height: '92%' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.metricsSection}>
                <div className={Styles.container}>
                    <div className={Styles.metricsGrid}>
                        <div className={Styles.metricCard}>
                            <strong>24/7</strong>
                            <span>Operational visibility</span>
                        </div>
                        <div className={Styles.metricCard}>
                            <strong>4x</strong>
                            <span>Faster daily reporting</span>
                        </div>
                        <div className={Styles.metricCard}>
                            <strong>99.9%</strong>
                            <span>Process consistency</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.features}>
                <div className={Styles.container}>
                    <div className={Styles.sectionHeading}>
                        <span className={Styles.sectionLabel}>Why businesses choose BizPulse</span>
                        <h2 className={Styles.sectionTitle}>Everything your operation needs, in one place</h2>
                    </div>
                    <div className={Styles.featureGrid}>
                        {features.map((feature) => (
                            <div key={feature.title} className={Styles.featureCard}>
                                <div className={Styles.icon}>{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.text}</p>
                                <button
                                    className={Styles.featureBtn}
                                    onClick={() => handleProtectedNavigation(feature.path, feature.message)}
                                >
                                    Explore Features
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={Styles.workflow}>
                <div className={Styles.container}>
                    <div className={Styles.sectionHeading}>
                        <span className={Styles.sectionLabel}>How it works</span>
                        <h2 className={Styles.sectionTitle}>Simple workflow. Better business control.</h2>
                    </div>
                    <div className={Styles.stepsGrid}>
                        {steps.map((item) => (
                            <div key={item.step} className={Styles.stepCard}>
                                <span className={Styles.stepNumber}>{item.step}</span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className={Styles.cta}>
                <div className={Styles.container}>
                    <h2>Ready to transform your business operations?</h2>
                    <p>Give your team the visibility, speed, and control needed to run a smarter, more profitable business.</p>
                    <button className={Styles.ctaBtn} onClick={handleGetStarted}>Start Free Trial</button>
                </div>
            </div>
        </div>
    );
};

export default Home;
