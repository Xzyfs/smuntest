import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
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

    const sgLetter = {
        quote: '“I have built no monument of bronze, nor piled stone higher than the pyramids; and yet I shall not wholly die, for a thought spoken once in earnest outlives the voice that gave it breath, and goes on speaking in rooms its author will never enter.”',
        quoteAuthor: '~ Quintus Horatius Flaccus',
        salutation: 'Dear Delegates,',
        body: [
            'I am Auraj Razdan, Secretary-General of the fifteenth edition of the Sanskriti Model United Nations, and before you arrive I should like to say something of what these three days are quietly for.',
            'We are inclined to measure a conference by its visible rewards, by the speeches applauded and the gavels won, and yet the things it truly gives us are almost never the things it hands out at its close. They arrive later, and more slowly. A delegate discovers, sometimes years afterward, that a conviction they first learned to defend in a committee room has quietly become a part of how they move through the world; that the courage it took to rise and speak before a room of strangers has long outgrown the room itself; that a friendship struck under the pressure of a single sleepless night has lasted far beyond the cause that first occasioned it. This is the strange generosity of the exercise. It gives the better part of itself away long after you have stopped looking for it.',
            'I have spent enough years in rooms like these to have felt this for myself, and the lesson that has stayed with me is not one of procedure or of polish. It is that a thing well reasoned, said in honesty and held with conviction, is worth saying regardless of how it is received; and that learning to weigh your own judgment honestly against a roomful of others is among the most quietly transforming things a person can ever be taught. You do not notice it happening. You simply look up one day and find you have become someone who is no longer afraid of the sound of their own voice.',
            'That, far more than any outcome, is what I hope this fifteenth edition leaves with you. Speak, even when your hands are unsteady and the argument is only half-formed, because a half-formed thought offered in good faith is worth more to a committee than a perfect one kept safely to yourself. Listen longer than you believe you need to, for a great deal of what moves a room is never said aloud but lives in a pause, in a hesitation, in the thing a person almost says and then does not. And extend your good faith generously, above all to the delegate whose position you find impossible, for they are not the obstacle to a good committee but the very reason one becomes possible at all.',
            'The three days will pass more quickly than you are willing to believe, and you will not be given them again. So give yourself to them wholly. Let the conference do its slow and invisible work upon you, and trust that the words you offer here, spoken with conviction and meant in earnest, will travel a great deal further than you ever will.',
        ],
        closing: [
            'We look forward, very much, to welcoming you.',
            'Until April.',
            'Warm regards,',
        ],
        signature: 'Auraj Razdan',
        signatureRole: 'Secretary-General',
        signatureOrg: 'Sanskriti Model United Nations 2027',
    };

    return (
        <div className="home">
            <section className="hero">
                <div className="hero__background">
                    <img
                        src="/schoolimage.jpg"
                        alt=""
                        aria-hidden="true"
                        className="hero__background-img"
                    />
                    <div className="hero__overlay"></div>
                </div>

                <div className="hero__content">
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

                    <div className="sg-letter__card sg-letter__card--split sg-letter__card--photo-right">
                        <div className="sg-letter__text">
                            <div className="sg-letter__author">
                                <h3 className="sg-letter__name">Auraj Razdan</h3>
                                <span className="sg-letter__designation font-accent">
                                    Secretary-General &middot; Sanskriti Model United Nations 2027
                                </span>
                            </div>

                            <div className="sg-letter__body">
                                <p className="sg-letter__quote">{sgLetter.quote}</p>
                                <p className="sg-letter__quote-author">{sgLetter.quoteAuthor}</p>
                                <p className="sg-letter__salutation">{sgLetter.salutation}</p>
                                {sgLetter.body.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                                {sgLetter.closing.map((line, index) => (
                                    <p key={index} className="sg-letter__closing">{line}</p>
                                ))}
                                <p className="sg-letter__signature">{sgLetter.signature}</p>
                                <p className="sg-letter__signature-role">{sgLetter.signatureRole}</p>
                                <p className="sg-letter__signature-role">{sgLetter.signatureOrg}</p>
                            </div>
                        </div>

                        <div className="sg-letter__photo sg-letter__photo--tall">
                            <img
                                src="/secretariat/aurajnormalphoto.jpg"
                                alt="Auraj Razdan, Secretary-General"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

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

                    <div className="sg-letter__card sg-letter__card--split sg-letter__card--photo-left">
                        <div className="sg-letter__text">
                            <div className="sg-letter__author">
                                <h3 className="sg-letter__name">Kanav Rakheja</h3>
                                <span className="sg-letter__designation font-accent">
                                    Deputy Secretary-General &middot; Sanskriti Model United Nations 2027
                                </span>
                            </div>

                            <div className="sg-letter__body">
                                <p className="sg-letter__placeholder">
                                    N.A YET
                                </p>
                            </div>
                        </div>

                        <div className="sg-letter__photo">
                            <img
                                src="/secretariat/KanavRakheja.JPG"
                                alt="Kanav Rakheja, Deputy Secretary-General"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
