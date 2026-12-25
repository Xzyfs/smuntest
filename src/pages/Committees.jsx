import { Link } from 'react-router-dom';
import './Committees.css';

const Committees = () => {
    const committees = [
        {
            id: 'general-assembly',
            name: 'DISEC-ECOFIN',
            subtitle: 'Joint General Assembly',
            logo: '/committees/Logos/disec-ecofin-2027.png',
        },
        {
            id: 'humanitarian-committee',
            name: 'Intergovernmental Committee on Refugees',
            subtitle: 'Humanitarian Committee',
            logo: '/committees/Logos/icr-humanitarian-2027.png',
        },
        {
            id: 'un-security-council',
            name: 'UN Futuristic Security Council',
            subtitle: 'UN Security Council',
            logo: '/committees/Logos/unsc-2027.png',
            logoStyle: 'scaled',
        },
        {
            id: 'indian-committee',
            name: 'Special Session of the Lok Sabha',
            subtitle: 'Indian Committee',
            logo: '/committees/Logos/lok-sabha-2027.jpg',
            logoStyle: 'cover',
        },
        {
            id: 'specialised-committee',
            name: 'Artemisia Atomic Cabinet',
            subtitle: 'Specialised Committee',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
        },
        {
            id: 'crisis-committee',
            name: 'Dawn of the Wilted',
            subtitle: 'Crisis Committee',
            logo: '/committees/Logos/dawn-of-the-wilted-2027.jpg',
            logoStyle: 'cover',
        },
        {
            id: 'semi-crisis-committee',
            name: 'The Order of the Azure Dragon',
            subtitle: 'Semi-Crisis Committee',
            logo: '/committees/Logos/azure-dragon-2027.png',
        },
        {
            id: 'justice-committee',
            name: 'The Taliban Tribunal',
            subtitle: 'Justice Committee',
            logo: '/committees/Logos/taliban-tribunal-2027.jpg',
            logoStyle: 'cover',
        },
    ];

    const correspondents = [
        {
            id: 'unca-photography',
            name: 'UN Correspondents Association',
            subtitle: 'Photography',
            logo: '/committees/Logos/unca-photography-2027.png',
        },
        {
            id: 'unca-journalism',
            name: 'Foreign Press Association, Berlin',
            subtitle: 'Journalism',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
        },
        {
            id: 'unca-cartoonists',
            name: 'Investigative Press Bureau',
            subtitle: 'Cartooning',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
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
