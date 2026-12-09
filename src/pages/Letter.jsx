import { useParams, Link } from 'react-router-dom';
import './Letter.css';

const Letter = () => {
    const { role } = useParams();

    // Letter bodies are not yet available for Inter-SMUN 2027. Each entry below
    // carries the correct name(s) and designation, with a placeholder body to be
    // replaced once the Secretariat supplies the letters.
    const placeholder = () => ['To be added'];

    const letters = {
        'sg': {
            title: 'Secretary General',
            author: 'Auraj Razdan',
            content: placeholder(),
        },
        'dsg': {
            title: 'Deputy Secretary General',
            author: 'Kanav Rakheja',
            content: placeholder(),
        },
        'dg-committees': {
            title: 'Directors General of Committees',
            authors: ['Madhav Gopal Kamath', 'Aashi Chaure'],
            multipleLetters: [
                { author: 'Madhav Gopal Kamath', content: placeholder() },
                { author: 'Aashi Chaure', content: placeholder() },
            ],
        },
        'dg-conference': {
            title: 'Directors General of Conference',
            authors: ['Eira Jha', 'Aarav Mishra'],
            multipleLetters: [
                { author: 'Eira Jha', content: placeholder() },
                { author: 'Aarav Mishra', content: placeholder() },
            ],
        },
        'dg-outreach': {
            title: 'Directors General of Outreach',
            authors: ['Adidev Singh', 'Kartik Mishra'],
            multipleLetters: [
                { author: 'Adidev Singh', content: placeholder() },
                { author: 'Kartik Mishra', content: placeholder() },
            ],
        },
        'charge-affaires': {
            title: "Charge d'Affaires",
            authors: ['Niranjana Nair', 'Karthik Shankar'],
            multipleLetters: [
                { author: 'Niranjana Nair', content: placeholder() },
                { author: 'Karthik Shankar', content: placeholder() },
            ],
        },
        'eic': {
            title: 'Editor-in-Chief',
            author: 'Sharadha K.V.',
            content: placeholder(),
        },
    };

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

    // Check if this letter has multiple authors with separate letters
    const hasMultipleLetters = letter.multipleLetters && letter.multipleLetters.length > 0;

    return (
        <div className="letter">
            {/* Hero */}
            <section className="letter-hero">
                <div className="container">
                    <Link to="/secretariat" className="back-link">
                        <span className="back-arrow">←</span> Back to Secretariat
                    </Link>
                    <h1 className="letter-hero__title">Letter from the {letter.title}</h1>
                    <p className="letter-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            {/* Letter Content */}
            <section className="letter-content">
                <div className="container">
                    {hasMultipleLetters ? (
                        // Render multiple separate letter boxes
                        <div className="letter-content__multiple">
                            {letter.multipleLetters.map((individualLetter, letterIndex) => (
                                <div key={letterIndex} className="letter-content__box">
                                    <h2 className="letter-content__author-name">{individualLetter.author}</h2>
                                    {individualLetter.content.map((paragraph, index) => (
                                        <p key={index} className="letter-content__text">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Render single letter box
                        <div className="letter-content__box">
                            {letter.content.map((paragraph, index) => (
                                <p key={index} className={`letter-content__text ${paragraph === '' ? 'letter-content__spacer' : ''}`}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Letter;
