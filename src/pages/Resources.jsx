import { Link } from 'react-router-dom';
import './Resources.css';
import './Committees.css';

const Resources = () => {
    // Conference-wide resources. Background guides and procedure paperwork now
    // live under each committee's dedicated resources page.
    const resources = [
        {
            id: 'conference-handbook',
            title: 'Conference Handbook',
            description: 'The complete handbook for SMUN 2027, covering everything a delegate needs across the three days.',
            href: null,
            action: 'Coming Soon',
        },
        {
            id: 'delegate-handbook',
            title: 'Delegate Handbook',
            description: 'A concise guide to the essentials of delegate preparation and conference procedure.',
            href: null,
            action: 'Coming Soon',
        },
        {
            id: 'conference-policy',
            title: 'Conference Policy',
            description: 'The official guidelines and policies governing SMUN 2027.',
            href: '/conf_policy.pdf',
            action: 'View Policy',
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

    // Committee specific resources - each links to a page to pick a guide.
    const committeeResources = [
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
        <div className="resources">
            {/* Hero */}
            <section className="resources-hero">
                <div className="container">
                    <h1 className="resources-hero__title">Resources</h1>
                    <p className="resources-hero__subtitle">SMUN 2027 Conference Resources</p>
                </div>
            </section>

            {/* Resources List */}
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

            {/* Committee Specific Resources */}
            <section className="resources-committee-section section-lg">
                <div className="container">
                    <h2 className="resources-section-heading">Committee Specific Resources</h2>
                    <div className="resources-committee-grid">
                        {committeeResources.map((committee) => (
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
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Resources;
