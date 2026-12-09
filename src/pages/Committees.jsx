import { Link } from 'react-router-dom';
import './Committees.css';

const Committees = () => {
    // Committee data extracted from Secretariat (excluding Organising Committee and Technical Operations)
    // logoStyle: 'cover' = fill circle completely, 'scaled' = larger logo with less padding
    const committees = [
        {
            id: 'general-assembly',
            name: 'DISEC',
            logo: '/committees/Logos/UNGA Logo.png',
            logoStyle: 'cover',
        },
        {
            id: 'humanitarian-committee',
            name: 'UNRWA',
            logo: '/committees/Logos/UNRWA.png',
            logoStyle: 'scaled',
        },
        {
            id: 'un-security-council',
            name: 'UNSC',
            logo: '/committees/Logos/UNSC LOGO.jpg',
            logoStyle: 'cover',
        },
        {
            id: 'indian-committee',
            name: 'Indian Committee',
            logo: '/committees/Logos/LokSabha.jpeg',
            logoStyle: 'cover',
        },
        {
            id: 'crisis-committee',
            name: 'Crisis Committee',
            logo: '/committees/Logos/Adhoc.png',
            logoStyle: 'cover-large',
        },
        {
            id: 'semi-crisis-committee',
            name: 'Semi-Crisis Committee',
            logo: '/committees/Logos/Semi Crisis Logo.png',
            logoStyle: 'cover',
        },
        {
            id: 'specialised-committee',
            name: 'Specialised Committee',
            logo: '/committees/Logos/US Senate_Specialised.png',
            logoStyle: 'scaled',
        },
        {
            id: 'justice-committee',
            name: 'Justice Committee',
            logo: '/committees/Logos/The Jutice Committee LOGO.jpeg',
            logoStyle: 'scaled',
        },
        // UNCA sub-committees (each preserves its own existing detail route)
        {
            id: 'unca-journalism',
            name: 'UNCA-J',
            logo: '/committees/Logos/UNCA Logo.jpg',
            logoStyle: 'scaled',
        },
        {
            id: 'unca-photography',
            name: 'UNCA-P',
            logo: '/committees/Logos/UNCA Logo.jpg',
            logoStyle: 'scaled',
        },
        {
            id: 'unca-cartoonists',
            name: 'UNCA-C',
            logo: '/committees/Logos/UNCA Logo.jpg',
            logoStyle: 'scaled',
        },
    ];

    return (
        <div className="committees">
            {/* Hero */}
            <section className="committees-hero">
                <div className="container">
                    <h1 className="committees-hero__title">Committees</h1>
                    <p className="committees-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            {/* Committees Grid */}
            <section className="committees-grid section-lg">
                <div className="container">
                    <div className="committees-list">
                        {committees.map((committee) => (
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
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Committees;
