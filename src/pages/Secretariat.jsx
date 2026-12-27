import { Link } from 'react-router-dom';
import './Secretariat.css';

const Secretariat = () => {
    const secretariatPhotos = {
        'Kanav Rakheja': 'KanavRakheja.JPG',
        'Kartik Mishra': 'KartikMishra.JPG',
        'Eira Jha': 'EiraJha.JPG',
        'Aarav Mishra': 'AaravMishra.JPG',
        'Madhav Gopal Kamath': 'MadhavKamath.JPG',
        'Niranjana Nair': 'NiranjanaNair.JPG',
        'Karthik Shankar': 'KarthikShankar.JPG',
        'Sharadha K.V.': 'SharadhaKV.JPG',
        'Ishaan Kapoor': 'IshaanKapoor.JPG',
        'Arnav Gupta': 'ArnavGupta.jpg',
        'Savya Karri': 'SavyaKarri.JPG',
        'Raaga Varunika Chaudhary': 'RaagaChaudhary.JPG',
        'Aryaman Katoch': 'AryamanKatoch.JPG',
        'Vinaayak Banerjee': 'VinaayakBanerjee.JPG',
        'Aarav Gupta': 'AaravGupta.jpg',
        'Aaliya Kapil': 'AaliyaKapil.JPG',
        'Disha Karmakar': 'DishaKarmakar.JPG',
        'Yehom Konwar Gogoi': 'YehomGogoi.JPG',
        'Sara Afzal': 'SaraAfzal.jpg',
        'Tabitha Thomte': 'TabithaThomte.jpg',
        'Aditi Rajyalakshmi': 'AditiRajyalakshmi.JPG',
        'Varenya Shekhar': 'VarenyaShekhar.JPG',
        'Neil Navin Verma': 'NeilVerma.jpg',
        'Divispruk Kapoor': 'DivisprukKapoor.jpg',
        'Avyukt Prasad': 'AvyuktPrasad.JPG',
        'Rajvi Singh': 'RajviSingh.JPG',
        'Khrukreihrii Atheli': 'KhrukreihriiAtheli.jpeg',
        'Sharvani Konwar': 'SharvaniKonwar.jpg',
        'Shruti Agnihotri': 'ShrutiAgnihotri.JPG',
        'Udaiveer Singh': 'UdaiveerSingh.JPG',
        'Niharika Malviya': 'NiharikaMalviya.JPG',
        'Devangna Chauhan': 'DevangnaChauhan.JPG',
    };

    const getPhotoPath = (name) =>
        secretariatPhotos[name] ? `/secretariat/${secretariatPhotos[name]}` : null;

    const letterRoutes = {
        'Secretary General': '/letter/sg',
        'Deputy Secretary General': '/letter/dsg',
    };

    const secretariat = [
        { role: 'Secretary General', name: 'Auraj Razdan', row: 1 },
        { role: 'Deputy Secretary General', name: 'Kanav Rakheja', row: 2 },
        { role: 'Director General - Outreach', name: 'Adidev Singh', row: 3 },
        { role: 'Director General - Outreach', name: 'Kartik Mishra', row: 3 },
        { role: 'Director General - Conference', name: 'Eira Jha', row: 4 },
        { role: 'Director General - Conference', name: 'Aarav Mishra', row: 4 },
        { role: 'Director General - Committees', name: 'Madhav Gopal Kamath', row: 5 },
        { role: 'Director General - Committees', name: 'Aashi Chaure', row: 5 },
        { role: "Charge d'Affaires", name: 'Niranjana Nair', row: 6 },
        { role: "Charge d'Affaires", name: 'Karthik Shankar', row: 6 },
        { role: 'Editor-in-Chief', name: 'Sharadha K.V.', row: 7 },

        { role: 'Indian Committee', name: 'Adidev Singh', row: 8 },
        { role: 'Indian Committee', name: 'Auraj Razdan', row: 8 },
        { role: 'Indian Committee', name: 'Ruhaan Raj Gaggar', row: 8 },

        { role: 'UN Security Council', name: 'Kanav Rakheja', row: 9 },
        { role: 'UN Security Council', name: 'Ishaan Kapoor', row: 9 },

        { role: 'Artemisia Atomic Cabinet', name: 'Aarav Mishra', row: 10 },
        { role: 'Artemisia Atomic Cabinet', name: 'Arnav Gupta', row: 10 },
        { role: 'Artemisia Atomic Cabinet', name: 'Kartik Mishra', row: 10 },

        { role: 'Crisis Committee', name: 'Eira Jha', row: 11 },
        { role: 'Crisis Committee', name: 'Savya Karri', row: 11 },
        { role: 'Crisis Committee', name: 'Raaga Varunika Chaudhary', row: 11 },
        { role: 'Crisis Committee', name: 'Aryaman Katoch', row: 11 },

        { role: 'Semi-Crisis Committee', name: 'Madhav Gopal Kamath', row: 12 },
        { role: 'Semi-Crisis Committee', name: 'Aashi Chaure', row: 12 },

        { role: 'Justice Committee', name: 'Jaivir Dhingra', row: 13 },
        { role: 'Justice Committee', name: 'Vinaayak Banerjee', row: 13 },
        { role: 'Justice Committee', name: 'Aarav Gupta', row: 13 },

        { role: 'UNCA Journalism', name: 'Sharadha K.V.', row: 14 },
        { role: 'UNCA Journalism', name: 'Aaliya Kapil', row: 14 },
        { role: 'UNCA Journalism', name: 'Disha Karmakar', row: 14 },

        { role: 'UNCA Cartoonists', name: 'Yehom Konwar Gogoi', row: 15 },

        { role: 'UNCA Photography', name: 'Sara Afzal', row: 16 },
        { role: 'UNCA Photography', name: 'Tabitha Thomte', row: 16 },
        { role: 'UNCA Photography', name: 'Aditi Rajyalakshmi', row: 16 },

        { role: 'General Assembly', name: 'Varenya Shekhar', row: 17 },
        { role: 'General Assembly', name: 'Kiaan Uppal', row: 17 },
        { role: 'General Assembly', name: 'Neil Navin Verma', row: 17 },

        { role: 'Humanitarian Committee', name: 'Divispruk Kapoor', row: 18 },
        { role: 'Humanitarian Committee', name: 'Aryav Sachan', row: 18 },
        { role: 'Humanitarian Committee', name: 'Avyukt Prasad', row: 18 },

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
        8: "The President's Special Session of the Lok Sabha",
        9: 'United Nations Security Council (Futuristic)',
        10: 'Artemisia Atomic Cabinet',
        11: 'Dawn of the Wilted',
        12: 'The Order of the Azure Dragon',
        13: 'The Taliban Tribunal: Terror on Trial',
        14: 'Foreign Press Association in Berlin (VAP)',
        15: 'Investigative Press Bureau on Covert Human Experimentation',
        16: 'United Nations Correspondents Association - Photography',
        17: 'DISEC-ECOFIN Joint Committee',
        18: 'Intergovernmental Committee on Refugees (ICR)',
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

                                        const CardWrapper = isClickable ? Link : 'div';
                                        const cardProps = isClickable ? { to: letterRoute } : {};

                                        return (
                                            <CardWrapper
                                                key={index}
                                                className={`member-card ${isClickable ? 'member-card--clickable' : ''}`}
                                                {...cardProps}
                                            >
                                                <div className="member-card__photo">
                                                    {getPhotoPath(member.name) ? (
                                                        <img src={getPhotoPath(member.name)} alt={member.name} />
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
