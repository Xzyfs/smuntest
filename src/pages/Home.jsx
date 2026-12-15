import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    // Countdown to April 22, 2027
    const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const targetDate = new Date('April 22, 2027 00:00:00').getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance > 0) {
                setCountdown({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000),
                });
            }
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);

        return () => clearInterval(interval);
    }, []);

    const stats = [
        { number: '14+', label: 'Years of Excellence' },
        { number: '7,000+', label: 'Delegates Hosted' },
        { number: '11', label: 'Committees' },
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__background">
                    <img
                        src="/school.jpg"
                        alt=""
                        aria-hidden="true"
                        className="hero__background-img"
                    />
                    <div className="hero__overlay"></div>
                </div>

                <div className="hero__content">
                    {/* Registration Open Badge */}
                    <div className="hero__badge">
                        <span className="hero__badge-dot"></span>
                        <span className="hero__badge-text">Registration Open</span>
                    </div>

                    <div className="hero__logo-wrapper">
                        <img src="/SMUN LOGO - NO BG.png" alt="Sanskriti MUN Logo - SMUN Delhi Model United Nations Conference" className="hero__logo" />
                    </div>

                    <h1 className="hero__title">
                        <span className="hero__title-line">Sanskriti</span>
                        <span className="hero__title-line hero__title-line--accent">Model United Nations</span>
                        <span className="visually-hidden">SMUN - Delhi's Premier MUN Conference Since 2012</span>
                    </h1>

                    <div className="hero__date">
                        <div className="hero__date-line"></div>
                        <span className="hero__date-text font-accent">April 22-24, 2027</span>
                        <div className="hero__date-line"></div>
                    </div>

                    {/* Countdown Timer */}
                    <div className="countdown">
                        <div className="countdown__item">
                            <span className="countdown__number">{countdown.days}</span>
                            <span className="countdown__label">Days</span>
                        </div>
                        <div className="countdown__separator">:</div>
                        <div className="countdown__item">
                            <span className="countdown__number">{String(countdown.hours).padStart(2, '0')}</span>
                            <span className="countdown__label">Hours</span>
                        </div>
                        <div className="countdown__separator">:</div>
                        <div className="countdown__item">
                            <span className="countdown__number">{String(countdown.minutes).padStart(2, '0')}</span>
                            <span className="countdown__label">Minutes</span>
                        </div>
                        <div className="countdown__separator">:</div>
                        <div className="countdown__item">
                            <span className="countdown__number">{String(countdown.seconds).padStart(2, '0')}</span>
                            <span className="countdown__label">Seconds</span>
                        </div>
                    </div>

                    <p className="hero__motto-hindi font-hindi">विद्यया च विमुच्यते</p>

                    <p className="hero__subtitle">
                        Knowledge is Liberation
                    </p>

                    <div className="hero__actions">
                        <Link to="/registration" className="btn btn-primary">
                            Register Now
                        </Link>
                        <Link to="/committees" className="btn btn-outline">
                            Explore Committees
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats">
                <div className="stats__container container">
                    {stats.map((stat, index) => (
                        <div key={index} className="stats__item">
                            <span className="stats__number">{stat.number}</span>
                            <span className="stats__label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Essay Competition Promotion */}
            <section className="essay-promo section-lg">
                <div className="container">
                    <div className="essay-promo__inner">
                        <div className="essay-promo__visual" aria-hidden="true">
                            <span className="essay-promo__mark">&ldquo;</span>
                            <span className="essay-promo__year">2027</span>
                        </div>
                        <div className="essay-promo__content">
                            <span className="essay-promo__eyebrow font-accent">Essay Competition</span>
                            <h2 className="essay-promo__title">
                                Beyond the
                                <br />
                                Committee Room
                            </h2>
                            <p className="essay-promo__subtitle">SMUN Essay Competition 2027</p>
                            <p className="essay-promo__text">
                                Engage with ideas beyond your committee&rsquo;s agenda. Challenge conventional
                                perspectives, develop your arguments and make your voice heard.
                            </p>
                            <Link to="/essay-competition" className="btn btn-primary">
                                Explore the Competition
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Letter from the Secretary General */}
            <section className="sg-letter section-lg">
                <div className="container">
                    <div className="sg-letter__header">
                        <h2 className="sg-letter__title">Letter from the Secretary General</h2>
                        <div className="sg-letter__ornament">
                            <div className="sg-letter__ornament-line"></div>
                            <div className="sg-letter__ornament-diamond"></div>
                            <div className="sg-letter__ornament-line"></div>
                        </div>
                    </div>

                    <div className="sg-letter__card">
                        <div className="sg-letter__author">
                            <h3 className="sg-letter__name">Auraj Razdan</h3>
                            <span className="sg-letter__designation font-accent">
                                Secretary General &middot; Sanskriti Model United Nations 2027
                            </span>
                        </div>

                        <div className="sg-letter__body">
                            <p className="sg-letter__placeholder">
                                N.A YET
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Letter from the Deputy Secretary General */}
            <section className="sg-letter section-lg">
                <div className="container">
                    <div className="sg-letter__header">
                        <h2 className="sg-letter__title">Letter from the Deputy Secretary General</h2>
                        <div className="sg-letter__ornament">
                            <div className="sg-letter__ornament-line"></div>
                            <div className="sg-letter__ornament-diamond"></div>
                            <div className="sg-letter__ornament-line"></div>
                        </div>
                    </div>

                    <div className="sg-letter__card">
                        <div className="sg-letter__author">
                            <h3 className="sg-letter__name">Kanav Rakheja</h3>
                            <span className="sg-letter__designation font-accent">
                                Deputy Secretary General &middot; Sanskriti Model United Nations 2027
                            </span>
                        </div>

                        <div className="sg-letter__body">
                            <p className="sg-letter__placeholder">
                                N.A YET
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta section-lg">
                <div className="container">
                    <div className="cta__content">
                        <h2 className="cta__title">Ready to Make Your Voice Heard?</h2>
                        <p className="cta__text">
                            Join hundreds of delegates from across the nation in shaping the discourse
                            on the world's most pressing issues.
                        </p>
                        <div className="cta__actions">
                            <Link to="/committees" className="btn btn-primary">
                                View Committees
                            </Link>
                            <Link to="/contact" className="btn btn-ghost">
                                Contact Us →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
