import { useParams, Link } from 'react-router-dom';
import LetterCard from '../components/LetterCard';
import { letters, letterOrder } from '../data/letters';
import './Letter.css';

const Letter = () => {
    const { role } = useParams();
    const letter = letters[role];

    if (!letter) {
        return (
            <div className="letter">
                <section className="letter-hero">
                    <div className="container">
                        <h1 className="letter-hero__title">Letter Not Found</h1>
                        <p className="letter-hero__subtitle">SMUN 2027</p>
                    </div>
                </section>
                <section className="letter-content">
                    <div className="container">
                        <div className="letter-content__box">
                            <p className="letter-content__text">
                                The requested letter could not be found.
                            </p>
                            <Link to="/secretariat" className="letter-back-btn">
                                Back to Secretariat
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    const entries = letter.people
        ? letter.people.map((person) => ({ ...letter, ...person }))
        : [letter];

    return (
        <div className="letter">
            <section className="letter-hero">
                <div className="container">
                    <Link to="/secretariat" className="back-link">
                        <span className="back-arrow">←</span> Back to Secretariat
                    </Link>
                    <h1 className="letter-hero__title">{letter.heading}</h1>
                    <p className="letter-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            <nav className="letter-switch" aria-label="Secretariat letters">
                <div className="container letter-switch__inner">
                    {letterOrder.map((slug) => (
                        <Link
                            key={slug}
                            to={`/letter/${slug}`}
                            className={`letter-switch__link${slug === role ? ' letter-switch__link--active' : ''}`}
                            aria-current={slug === role ? 'page' : undefined}
                        >
                            {letters[slug].shortLabel || letters[slug].navLabel}
                        </Link>
                    ))}
                </div>
            </nav>

            <section className="letter-content">
                <div className="container">
                    {entries.map((entry, index) => (
                        <div key={entry.author || index} className="letter-content__card">
                            <LetterCard letter={entry} layout="wrap" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Letter;
