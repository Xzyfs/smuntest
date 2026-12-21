import { useParams, Link } from 'react-router-dom';
import './Resources.css';
import './Committees.css';

const CommitteeResources = () => {
    const { committeeId } = useParams();

    // Each committee links to its own background guide and procedure paperwork.
    const committees = {
        'general-assembly': {
            name: 'DISEC-ECOFIN Joint Committee',
            logo: '/committees/Logos/disec-ecofin-2027.png',
            logoStyle: 'cover',
            bgGuide: '/background_guides/disec-bg.pdf',
            procGuide: '/procedural_guides/disec-proc.pdf',
        },
        'humanitarian-committee': {
            name: 'Intergovernmental Committee on Refugees (ICR)',
            logo: '/committees/Logos/icr-humanitarian-2027.jpg',
            logoStyle: 'scaled',
            bgGuide: '/background_guides/humanitarian-bg.pdf',
            procGuide: '/procedural_guides/humanitarian-proc.pdf',
        },
        'un-security-council': {
            name: 'United Nations Security Council (Futuristic)',
            logo: '/committees/Logos/unsc-2027.png',
            logoStyle: 'scaled',
            bgGuide: '/background_guides/unsc-bg.pdf',
            procGuide: '/procedural_guides/unsc-proc.pdf',
        },
        'indian-committee': {
            name: "The President's Special Session of the Lok Sabha",
            logo: '/committees/Logos/lok-sabha-2027.jpg',
            logoStyle: 'cover',
            bgGuide: '/background_guides/lok-sabha-bg.pdf',
            procGuide: '/procedural_guides/lok-sabha-proc.pdf',
        },
        'crisis-committee': {
            name: 'Dawn of the Wilted',
            logo: '/committees/Logos/dawn-of-the-wilted-2027.jpg',
            logoStyle: 'cover',
            bgGuide: '/background_guides/crisis-bg.pdf',
            procGuide: '/procedural_guides/crisis-proc.pdf',
        },
        'semi-crisis-committee': {
            name: 'The Order of the Azure Dragon',
            logo: '/committees/Logos/azure-dragon-2027.png',
            logoStyle: 'scaled',
            bgGuide: '/background_guides/csc-bg.pdf',
            procGuide: '/procedural_guides/csc-proc.pdf',
        },
        'specialised-committee': {
            name: 'Artemisia Atomic Cabinet',
            logo: '/committees/Logos/artemisia-atomic-cabinet-2027.png',
            logoStyle: 'scaled',
            bgGuide: '/background_guides/senate-bg.pdf',
            procGuide: '/procedural_guides/final-proc.pdf',
        },
        'justice-committee': {
            name: 'The Taliban Tribunal: Terror on Trial',
            logo: '/committees/Logos/taliban-tribunal-2027.jpg',
            logoStyle: 'cover',
            bgGuide: '/background_guides/justice-bg.pdf',
            procGuide: '/procedural_guides/justice-proc.pdf',
        },
        'unca-journalism': {
            name: 'Foreign Press Association in Berlin (VAP)',
            logo: '/committees/Logos/unca-journalism-vap-2027.png',
            logoStyle: 'cover',
            bgGuide: '/background_guides/unca-journalism-bg.pdf',
            procGuide: '/procedural_guides/unca-journalism-proc.pdf',
        },
        'unca-photography': {
            name: 'United Nations Correspondents Association - Photography',
            logo: '/committees/Logos/unca-photography-2027.jpeg',
            logoStyle: 'cover',
            bgGuide: '/background_guides/unca-photography-bg.pdf',
            procGuide: '/procedural_guides/unca-photography-proc.pdf',
        },
        'unca-cartoonists': {
            name: 'Investigative Press Bureau on Covert Human Experimentation',
            logo: '/committees/Logos/unca-cartoonists-ipb-2027.png',
            logoStyle: 'cover',
            bgGuide: '/background_guides/unca-cartoonists-bg.pdf',
            procGuide: '/procedural_guides/unca-cartoonists-proc.pdf',
        },
    };

    const committee = committees[committeeId];

    if (!committee) {
        return (
            <div className="committee-resources">
                <section className="committee-resources-hero">
                    <div className="container">
                        <Link to="/resources" className="back-link">
                            <span className="back-arrow">←</span> Back to Resources
                        </Link>
                        <h1 className="committee-resources-hero__title">Committee Not Found</h1>
                    </div>
                </section>
                <section className="committee-resources-empty">
                    <div className="container">
                        <Link to="/resources" className="resource-btn">
                            Return to Resources
                        </Link>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="committee-resources">
            {/* Hero */}
            <section className="committee-resources-hero">
                <div className="container">
                    <Link to="/resources" className="back-link">
                        <span className="back-arrow">←</span> Back to Resources
                    </Link>
                    <div className={`committee-card__logo ${committee.logoStyle ? `committee-card__logo--${committee.logoStyle}` : ''}`}>
                        <img src={committee.logo} alt={`${committee.name} Logo`} />
                    </div>
                    <h1 className="committee-resources-hero__title">{committee.name}</h1>
                    <p className="committee-resources-hero__subtitle">Committee Resources</p>
                </div>
            </section>

            {/* Guide Options */}
            <section className="committee-resources-content">
                <div className="container">
                    <div className="committee-resources-actions">
                        <a
                            href={committee.bgGuide}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resource-btn"
                        >
                            Background Guide
                        </a>
                        <a
                            href={committee.procGuide}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resource-btn resource-btn--secondary"
                        >
                            Paperwork &amp; Procedure Guide
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CommitteeResources;
