import { useParams, Link } from 'react-router-dom';
import LetterCard from '../components/LetterCard';
import { letters } from '../data/letters';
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

            <section className="letter-content">
                <div className="container">
                    <LetterCard
                        letter={letter}
                        layout={letter.slug === 'sg' ? 'wrap' : 'split'}
                        photoSide={letter.slug === 'dsg' ? 'left' : 'right'}
                    />
                </div>
            </section>
        </div>
    );
};

export default Letter;
