import { Link } from 'react-router-dom';
import { getSecretariatPhotoPath } from '../data/secretariatPhotos';
import './Committees.css';

const Committees = () => {
    const committees = [
        {
            id: 'general-assembly',
            name: 'DISEC-ECOFIN',
            subtitle: 'Joint General Assembly',
            logo: '/committees/Logos/disec-ecofin-2027.png',
            directors: ['Varenya Shekhar', 'Kiaan Uppal', 'Neil Navin Verma'],
        },
        {
            id: 'humanitarian-committee',
            name: 'Intergovernmental Committee on Refugees',
            subtitle: 'Humanitarian Committee',
            logo: '/committees/Logos/icr-humanitarian-2027.png',
            directors: ['Divispruk Kapoor', 'Aryav Sachan', 'Avyukt Prasad'],
        },
        {
            id: 'un-security-council',
            name: 'UN Futuristic Security Council',
            subtitle: 'UN Security Council',
            logo: '/committees/Logos/unsc-2027.png',
            directors: ['Kanav Rakheja', 'Ishaan Kapoor'],
        },
        {
            id: 'indian-committee',
            name: 'Special Session of the Lok Sabha',
            subtitle: 'Indian Committee',
            logo: '/committees/Logos/lok-sabha-2027.png',
            directors: ['Adidev Singh', 'Auraj Razdan', 'Ruhaan Raj Gaggar'],
        },
        {
            id: 'specialised-committee',
            name: 'Artemisia Atomic Cabinet',
            subtitle: 'Specialised Committee',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
            directors: ['Aarav Mishra', 'Arnav Gupta', 'Kartik Mishra'],
        },
        {
            id: 'crisis-committee',
            name: 'Dawn of the Wilted',
            subtitle: 'Crisis Committee',
            logo: '/committees/Logos/dawn-of-the-wilted-2027.jpg',
            logoStyle: 'cover',
            directors: ['Eira Jha', 'Savya Karri', 'Raaga Varunika Chaudhary', 'Aryaman Katoch'],
        },
        {
            id: 'semi-crisis-committee',
            name: 'The Order of the Azure Dragon',
            subtitle: 'Semi-Crisis Committee',
            logo: '/committees/Logos/azure-dragon-2027.png',
            directors: ['Madhav Gopal Kamath', 'Aashi Chaure'],
        },
        {
            id: 'justice-committee',
            name: 'The Taliban Tribunal',
            subtitle: 'Justice Committee',
            logo: '/committees/Logos/taliban-tribunal-2027.jpg',
            logoStyle: 'cover',
            directors: ['Jaivir Dhingra', 'Vinaayak Banerjee', 'Aarav Gupta'],
        },
    ];

    const correspondents = [
        {
            id: 'unca-photography',
            name: 'UN Correspondents Association',
            subtitle: 'Photography',
            logo: '/committees/Logos/unca-photography-2027.png',
            directors: ['Sara Afzal', 'Tabitha Thomte', 'Aditi Rajyalakshmi'],
        },
        {
            id: 'unca-journalism',
            name: 'Foreign Press Association, Berlin',
            subtitle: 'Journalism',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
            directors: ['Sharadha K.V.', 'Aaliya Kapil', 'Disha Karmakar'],
        },
        {
            id: 'unca-cartoonists',
            name: 'Investigative Press Bureau',
            subtitle: 'Cartooning',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
            directors: ['Yehom Konwar Gogoi'],
        },
    ];

    const renderCard = (committee) => (
        <Link
            key={committee.id}
            to={`/committees/${committee.id}`}
            className="committee-card"
            aria-label={`View details for ${committee.name}`}
        >
            <div className={`committee-card__logo ${committee.logoStyle ? `committee-card__logo--${committee.logoStyle}` : ''}`}>
                <img src={committee.logo} alt={`${committee.name} Logo`} />
            </div>
            <h3 className="committee-card__name">{committee.name}</h3>
            <p className="committee-card__subtitle">{committee.subtitle}</p>
            <div className="committee-card__directors">
                {committee.directors.map((name) => (
                    <div key={name} className="committee-card__director" title={name}>
                        {getSecretariatPhotoPath(name) ? (
                            <img src={getSecretariatPhotoPath(name)} alt={name} />
                        ) : (
                            <span className="committee-card__director-placeholder" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                                </svg>
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </Link>
    );

    return (
        <div className="committees">
            <section className="committees-hero">
                <div className="container">
                    <h1 className="committees-hero__title">Committees</h1>
                    <p className="committees-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            <section className="committees-grid section-lg">
                <div className="container">
                    <div className="committees-list">
                        {committees.map(renderCard)}
                    </div>
                    <h2 className="committees-subheading">United Nations Correspondents' Association</h2>
                    <div className="committees-list">
                        {correspondents.map(renderCard)}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Committees;
