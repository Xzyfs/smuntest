import { Link } from 'react-router-dom';
import './Resources.css';
import './Committees.css';

const Resources = () => {
    const resources = [
        {
            id: 'conference-policy',
            title: 'Conference Policy',
            description: 'The official guidelines and policies governing SMUN 2027.',
            href: null,
            action: 'Coming Soon',
        },
        {
            id: 'un-charter',
            title: 'Charter of the United Nations',
            description: 'The founding Charter of the United Nations and the Statute of the International Court of Justice.',
            href: 'https://treaties.un.org/doc/publication/ctc/uncharter.pdf',
            action: 'Open Charter',
        },
        {
            id: 'indian-constitution',
            title: 'The Constitution of India',
            description: 'The official text of the Constitution of India, published by the Legislative Department.',
            href: '/constitution.pdf',
            action: 'Open Constitution',
        },
    ];

    const committeeResources = [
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

    const correspondentResources = [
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

    const renderCommittee = (committee) => (
        <Link
            key={committee.id}
            to={`/resources/${committee.id}`}
            className="committee-card"
            aria-label={`View resources for ${committee.name}`}
        >
            <div className={`committee-card__logo ${committee.logoStyle ? `committee-card__logo--${committee.logoStyle}` : ''}`}>
                <img src={committee.logo} alt={`${committee.name} Logo`} />
            </div>
            <h3 className="committee-card__name">{committee.name}</h3>
            <p className="committee-card__subtitle">{committee.subtitle}</p>
        </Link>
    );

    return (
        <div className="resources">
            <section className="resources-hero">
                <div className="container">
                    <h1 className="resources-hero__title">Resources</h1>
                    <p className="resources-hero__subtitle">SMUN 2027 Conference Resources</p>
                </div>
            </section>

            <section className="resources-content section-lg">
                <div className="container">
                    <div className="resources-grid">
                        {resources.map((resource) => (
                            <div key={resource.id} className="resource-card">
                                <h3 className="resource-card__title">{resource.title}</h3>
                                <p className="resource-card__desc">{resource.description}</p>
                                {resource.href ? (
                                    <a
                                        href={resource.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="resource-btn"
                                    >
                                        {resource.action}
                                    </a>
                                ) : (
                                    <span className="resource-btn resource-btn--disabled" aria-disabled="true">
                                        {resource.action}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="resources-committee-section section-lg">
                <div className="container">
                    <h2 className="resources-section-heading">Committee Specific Resources</h2>
                    <div className="committees-list">
                        {committeeResources.map(renderCommittee)}
                    </div>
                    <h2 className="committees-subheading">United Nations Correspondents' Association</h2>
                    <div className="committees-list">
                        {correspondentResources.map(renderCommittee)}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Resources;
