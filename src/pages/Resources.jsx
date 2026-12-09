import './Resources.css';

const Resources = () => {
    // Conference-wide resources. Committee background guides and paperwork now
    // live on each committee's detail page (reached via the Committees page).
    const resources = [
        {
            id: 'award-criteria',
            title: 'Award Criteria',
            description: 'The criteria used to evaluate delegates and determine awards.',
            href: '/award_criteria.pdf',
            action: 'View Award Criteria',
        },
        {
            id: 'conference-schedule',
            title: 'Conference Schedule',
            description: 'The full itinerary and schedule of events for the conference.',
            href: '/itinerary.pdf',
            action: 'View Schedule',
        },
        {
            id: 'indian-constitution',
            title: 'The Constitution of India',
            description: 'The official text of the Constitution of India, published by the Legislative Department.',
            href: '/constitution.pdf',
            action: 'Open Constitution',
        },
        {
            id: 'un-charter',
            title: 'Charter of the United Nations',
            description: 'The founding Charter of the United Nations and the Statute of the International Court of Justice.',
            href: 'https://treaties.un.org/doc/publication/ctc/uncharter.pdf',
            action: 'Open Charter',
        },
        {
            id: 'lok-sabha-procedure',
            title: 'Lok Sabha — Rules & Procedure',
            description: 'Rules of procedure for the Lok Sabha committee.',
            href: '/procedural_guides/lok-sabha-proc.pdf',
            action: 'View Rules & Procedure',
        },
        {
            id: 'crisis-procedure',
            title: 'Crisis Committee — Rules & Procedure',
            description: 'Rules of procedure for crisis committees.',
            href: '/procedural_guides/crisis-proc.pdf',
            action: 'View Rules & Procedure',
        },
        {
            id: 'conventional-procedure',
            title: 'Conventional Committees — Rules & Procedure',
            description: 'Rules of procedure for conventional committees. To be published.',
            href: null,
            action: 'Coming Soon',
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
        </div>
    );
};

export default Resources;
