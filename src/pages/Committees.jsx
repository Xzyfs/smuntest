import { Link } from 'react-router-dom';
import './Committees.css';

const Committees = () => {
    // Committee data extracted from Secretariat (excluding Organising Committee and Technical Operations)
    // logoStyle: 'cover' = fill circle completely, 'scaled' = larger logo with less padding
    const committees = [
        {
            id: 'general-assembly',
            name: 'DISEC-ECOFIN Joint Committee',
            logo: '/committees/Logos/disec-ecofin-2027.png',
            logoStyle: 'cover',
        },
        {
            id: 'humanitarian-committee',
            name: 'Intergovernmental Committee on Refugees (ICR)',
            logo: '/committees/Logos/icr-humanitarian-2027.jpg',
            logoStyle: 'scaled',
        },
        {
            id: 'un-security-council',
            name: 'United Nations Security Council (Futuristic)',
            logo: '/committees/Logos/unsc-2027.png',
            logoStyle: 'scaled',
        },
        {
            id: 'indian-committee',
            name: "The President's Special Session of the Lok Sabha",
            logo: '/committees/Logos/lok-sabha-2027.jpg',
            logoStyle: 'cover',
        },
        {
            id: 'crisis-committee',
            name: 'Dawn of the Wilted',
            logo: '/committees/Logos/dawn-of-the-wilted-2027.jpg',
            logoStyle: 'cover',
        },
        {
            id: 'semi-crisis-committee',
            name: 'The Order of the Azure Dragon',
            logo: '/committees/Logos/azure-dragon-2027.png',
            logoStyle: 'scaled',
        },
        {
            id: 'specialised-committee',
            name: 'Artemisia Atomic Cabinet',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
            logoStyle: 'scaled',
        },
        {
            id: 'justice-committee',
            name: 'The Taliban Tribunal: Terror on Trial',
            logo: '/committees/Logos/taliban-tribunal-2027.jpg',
            logoStyle: 'cover',
        },
        // UNCA sub-committees (each preserves its own existing detail route)
        {
            id: 'unca-journalism',
            name: 'Foreign Press Association in Berlin (VAP)',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
            logoStyle: 'cover',
        },
        {
            id: 'unca-photography',
            name: 'United Nations Correspondents Association - Photography',
            logo: '/committees/Logos/unca-photography-2027.jpeg',
            logoStyle: 'cover',
        },
        {
            id: 'unca-cartoonists',
            name: 'Investigative Press Bureau on Covert Human Experimentation',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
            logoStyle: 'cover',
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
