import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { getSecretariatPhotoPath as getPhotoPath } from '../data/secretariatPhotos';
import './Secretariat.css';

const Secretariat = () => {
    const [letterMenuOpen, setLetterMenuOpen] = useState(false);
    const letterMenuRef = useRef(null);

    useEffect(() => {
        if (!letterMenuOpen) return;
        const handlePointer = (event) => {
            if (letterMenuRef.current && !letterMenuRef.current.contains(event.target)) {
                setLetterMenuOpen(false);
            }
        };
        const handleKey = (event) => {
            if (event.key === 'Escape') setLetterMenuOpen(false);
        };
        document.addEventListener('mousedown', handlePointer);
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handlePointer);
            document.removeEventListener('keydown', handleKey);
        };
    }, [letterMenuOpen]);

    const letterRoutes = {
        'Secretary General': '/letter/sg',
        'Deputy Secretary-General': '/letter/dsg',
        'Director General of Conferences': '/letter/dg-conferences',
        'Director General of Committees': '/letter/dg-committees',
        'Director General of Outreach': '/letter/dg-outreach',
        "Chargé d'Affaires": '/letter/charge-daffaires',
        'Editor-in-Chief': '/letter/editor-in-chief',
    };

    const letterOptions = [
        { label: 'Secretary General', route: letterRoutes['Secretary General'] },
        { label: 'Deputy Secretary-General', route: letterRoutes['Deputy Secretary-General'] },
        { label: 'Director General of Conferences', route: letterRoutes['Director General of Conferences'] },
        { label: 'Director General of Committees', route: letterRoutes['Director General of Committees'] },
        { label: 'Director General of Outreach', route: letterRoutes['Director General of Outreach'] },
        { label: "Chargé d'Affaires", route: letterRoutes["Chargé d'Affaires"] },
        { label: 'Editor-in-Chief', route: letterRoutes['Editor-in-Chief'] },
    ];

    const secretariat = [
        { role: 'Secretary General', name: 'Auraj Razdan', row: 1 },
        { role: 'Deputy Secretary-General', name: 'Kanav Rakheja', row: 2 },
        { role: 'Director General of Conferences', name: 'Eira Jha', row: 3 },
        { role: 'Director General of Conferences', name: 'Aarav Mishra', row: 3 },
        { role: 'Director General of Committees', name: 'Madhav Gopal Kamath', row: 4 },
        { role: 'Director General of Committees', name: 'Aashi Chaure', row: 4 },
        { role: 'Director General of Outreach', name: 'Adidev Singh', row: 5 },
        { role: 'Director General of Outreach', name: 'Kartik Mishra', row: 5 },
        { role: "Chargé d'Affaires", name: 'Niranjana Nair', row: 6 },
        { role: "Chargé d'Affaires", name: 'Karthik Shankar', row: 6 },
        { role: 'Editor-in-Chief', name: 'Sharadha K.V.', row: 7 },

        { role: 'General Assembly', name: 'Varenya Shekhar', row: 8 },
        { role: 'General Assembly', name: 'Kiaan Uppal', row: 8 },
        { role: 'General Assembly', name: 'Neil Navin Verma', row: 8 },

        { role: 'Humanitarian Committee', name: 'Divispruk Kapoor', row: 9 },
        { role: 'Humanitarian Committee', name: 'Aryav Sachan', row: 9 },
        { role: 'Humanitarian Committee', name: 'Avyukt Prasad', row: 9 },

        { role: 'UN Security Council', name: 'Kanav Rakheja', row: 10 },
        { role: 'UN Security Council', name: 'Ishaan Kapoor', row: 10 },

        { role: 'Indian Committee', name: 'Adidev Singh', row: 11 },
        { role: 'Indian Committee', name: 'Auraj Razdan', row: 11 },
        { role: 'Indian Committee', name: 'Ruhaan Raj Gaggar', row: 11 },

        { role: 'Artemisia Atomic Cabinet', name: 'Aarav Mishra', row: 12 },
        { role: 'Artemisia Atomic Cabinet', name: 'Kartik Mishra', row: 12 },
        { role: 'Artemisia Atomic Cabinet', name: 'Arnav Gupta', row: 12 },

        { role: 'Crisis Committee', name: 'Eira Jha', row: 13 },
        { role: 'Crisis Committee', name: 'Savya Karri', row: 13 },
        { role: 'Crisis Committee', name: 'Raaga Varunika Chaudhary', row: 13 },
        { role: 'Crisis Committee', name: 'Aryaman Katoch', row: 13 },

        { role: 'Semi-Crisis Committee', name: 'Madhav Gopal Kamath', row: 14 },
        { role: 'Semi-Crisis Committee', name: 'Aashi Chaure', row: 14 },

        { role: 'Justice Committee', name: 'Jaivir Dhingra', row: 15 },
        { role: 'Justice Committee', name: 'Vinaayak Banerjee', row: 15 },
        { role: 'Justice Committee', name: 'Aarav Gupta', row: 15 },

        { role: 'UNCA Photography', name: 'Sara Afzal', row: 16 },
        { role: 'UNCA Photography', name: 'Tabitha Thomte', row: 16 },
        { role: 'UNCA Photography', name: 'Aditi Rajyalakshmi', row: 16 },

        { role: 'UNCA Journalism', name: 'Sharadha K.V.', row: 17 },
        { role: 'UNCA Journalism', name: 'Aaliya Kapil', row: 17 },
        { role: 'UNCA Journalism', name: 'Disha Karmakar', row: 17 },

        { role: 'UNCA Cartoonists', name: 'Yehom Konwar Gogoi', row: 18 },

        { role: 'Organising Committee', name: 'Niranjana Nair', row: 19 },
        { role: 'Organising Committee', name: 'Rajvi Singh', row: 19 },
        { role: 'Organising Committee', name: 'Khrukreihrii Atheli', row: 19 },
        { role: 'Organising Committee', name: 'Karthik Shankar', row: 19 },
        { role: 'Organising Committee', name: 'Sharvani Konwar', row: 19 },

        { role: 'Technical Operations', name: 'Shruti Agnihotri', row: 20 },
        { role: 'Technical Operations', name: 'Shaurya Maheshwari', row: 20 },
        { role: 'Technical Operations', name: 'Udaiveer Singh', row: 20 },
        { role: 'Technical Operations', name: 'Niharika Malviya', row: 20 },
        { role: 'Technical Operations', name: 'Devangna Chauhan', row: 20 },
    ];

    const rows = [...new Set(secretariat.map(m => m.row))].sort((a, b) => a - b);

    const UPPER_SECRETARIAT_LAST_ROW = 7;
    const isUpperSecretariat = (rowNum) => rowNum <= UPPER_SECRETARIAT_LAST_ROW;

    const committeeDividerLabels = {
        8: 'DISEC-ECOFIN Joint Committee',
        9: 'Intergovernmental Committee on Refugees (ICR)',
        10: 'United Nations Security Council (Futuristic)',
        11: "The President's Special Session of the Lok Sabha",
        12: 'Artemisia Atomic Cabinet',
        13: 'Dawn of the Wilted',
        14: 'The Order of the Azure Dragon',
        15: 'The Taliban Tribunal: Terror on Trial',
        16: 'United Nations Correspondents Association - Photography',
        17: 'Foreign Press Association in Berlin (VAP)',
        18: 'Investigative Press Bureau on Covert Human Experimentation',
        19: 'Organising Committee',
        20: 'Directors of Technical Operations',
    };

    const getLetterRoute = (role) => letterRoutes[role] || null;

    return (
        <div className="secretariat">
            <section className="secretariat-hero">
                <div className="container">
                    <h1 className="secretariat-hero__title">The Secretariat</h1>
                    <p className="secretariat-hero__subtitle">SMUN 2027</p>

                    <div className="letter-menu" ref={letterMenuRef}>
                        <button
                            type="button"
                            className={`letter-menu__trigger${letterMenuOpen ? ' letter-menu__trigger--open' : ''}`}
                            aria-haspopup="true"
                            aria-expanded={letterMenuOpen}
                            aria-controls="secretariat-letter-menu"
                            onClick={() => setLetterMenuOpen((open) => !open)}
                        >
                            <span className="letter-menu__trigger-text">Read the Secretariat Letters</span>
                            <svg className="letter-menu__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <div
                            id="secretariat-letter-menu"
                            className={`letter-menu__panel${letterMenuOpen ? ' letter-menu__panel--open' : ''}`}
                            role="menu"
                            aria-label="Secretariat letters"
                        >
                            {letterOptions.map((option) => (
                                <Link
                                    key={option.route}
                                    to={option.route}
                                    role="menuitem"
                                    className="letter-menu__option"
                                    tabIndex={letterMenuOpen ? 0 : -1}
                                    onClick={() => setLetterMenuOpen(false)}
                                >
                                    {option.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="secretariat-grid">
                <div className="container">
                    <div className="secretariat-divider secretariat-divider--major">
                        <span className="secretariat-divider__text secretariat-divider__text--major">Upper Secretariat</span>
                    </div>
                    {rows.map((rowNum) => {
                        const rowMembers = secretariat.filter(m => m.row === rowNum);
                        const isUpperSec = isUpperSecretariat(rowNum);
                        const dividerLabel = committeeDividerLabels[rowNum];

                        return (
                            <div key={rowNum}>
                                {rowNum === UPPER_SECRETARIAT_LAST_ROW + 1 && (
                                    <div className="secretariat-divider secretariat-divider--major">
                                        <span className="secretariat-divider__text secretariat-divider__text--major">Committee Directors</span>
                                    </div>
                                )}
                                {dividerLabel && (
                                    <div className="secretariat-divider">
                                        <span className="secretariat-divider__text">{dividerLabel}</span>
                                    </div>
                                )}
                                <div className="secretariat-row">
                                    {rowMembers.map((member, index) => {
                                        const letterRoute = getLetterRoute(member.role);
                                        const isClickable = isUpperSec && letterRoute;
                                        const photoPath = getPhotoPath(member.name);

                                        const CardWrapper = isClickable ? Link : 'div';
                                        const cardProps = isClickable ? { to: letterRoute } : {};

                                        return (
                                            <CardWrapper
                                                key={index}
                                                className={`member-card ${isClickable ? 'member-card--clickable' : ''}`}
                                                {...cardProps}
                                            >
                                                <div className="member-card__photo">
                                                    {photoPath ? (
                                                        <img src={photoPath} alt={member.name} loading="lazy" decoding="async" />
                                                    ) : (
                                                        <div className="member-card__placeholder">
                                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                                                <circle cx="12" cy="8" r="4" />
                                                                <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                                                            </svg>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="member-card__content">
                                                    <h3 className={`member-card__name${member.name === 'Madhav Gopal Kamath' ? ' member-card__name--long' : ''}`}>{member.name}</h3>
                                                    {isUpperSec && (
                                                        <span className="member-card__role">{member.role}</span>
                                                    )}
                                                </div>
                                            </CardWrapper>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default Secretariat;
