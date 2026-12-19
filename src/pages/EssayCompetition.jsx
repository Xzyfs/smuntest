import './EssayCompetition.css';

const EssayCompetition = () => {
    const prompts = [
        'Do you think the Shenzhen International system can truly lead to a multilateral order where world powers keep each other in check? Or does it risk normalising mutual complicity in violations of international peace?',
        'In your opinion, which well-known dystopian author was the most accurate in predicting the current state of the world? Was it Orwell with the surveillance state, Collins with the making of a spectacle out of violence, or someone else entirely?',
        'Can a nation be morally right in doing what an individual would be morally wrong to do?',
    ];

    const guidelines = [
        {
            text: 'The submission deadline will be announced shortly. Each delegate can write one essay, addressing any one of the prescribed prompts. There are no restrictions on the maximum number of essays a school delegation can submit.',
        },
        {
            text: 'Essays must be submitted as follows:',
            subPoints: [
                'As editable Google documents formatted in EB Garamond, font size 12, to the email: smunessaycompetition27@gmail.com',
                "Written content exclusively. Cartoons and photo essays won't be considered.",
            ],
        },
        {
            text: 'Sources must be cited at the end of each essay in a bibliography.',
        },
        {
            text: "While AI can be used for research, usage of AI to write the essay, AI refining, or plagiarism will result in severe downmarking according to the percentage of AI detected. All submissions must reflect the delegate's original work. The use of grammar-checking tools is exempted; however, usage must be clarified before submission.",
        },
        {
            text: 'Additionally, delegates signing up for the essay competition must ensure that they mention their participation in the Google Form for delegate registration.',
        },
    ];

    const criteria = [
        { title: 'Clarity of Thought', description: 'A clear, well-structured argument that is easy to follow.' },
        { title: 'Relevance to Prompt', description: 'A focused response that directly addresses the prescribed prompt.' },
        { title: 'Quality of Expression', description: 'Precise, polished and effective use of language.' },
        { title: 'Creativity', description: 'Original insight and a distinctive, engaging perspective.' },
    ];

    return (
        <div className="essay">
            {/* Hero */}
            <section className="essay-hero">
                <div className="container">
                    <h1 className="essay-hero__title">SMUN Essay Competition</h1>
                    <p className="essay-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            {/* A. Introduction */}
            <section className="essay-intro section-lg">
                <div className="container">
                    <div className="essay-intro__card">
                        <h2 className="essay-section__title">Introduction</h2>
                        <p className="essay-intro__text">
                            To engage with questions beyond one committee&rsquo;s immediate agenda and elevate
                            the conference&rsquo;s intellectual rigor, we are introducing an essay competition.
                        </p>
                    </div>
                </div>
            </section>

            {/* B. Essay Prompts */}
            <section className="essay-prompts section-lg">
                <div className="container">
                    <h2 className="essay-section__title">Essay Prompts</h2>
                    <ol className="essay-prompts__list">
                        {prompts.map((prompt, index) => (
                            <li key={index} className="essay-prompts__card">
                                <span className="essay-prompts__label font-accent">
                                    Prompt {String(index + 1).padStart(2, '0')}
                                </span>
                                <p className="essay-prompts__text">{prompt}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="essay-notice" role="status">
                        <span className="essay-notice__icon" aria-hidden="true">i</span>
                        <p className="essay-notice__text">
                            The submission deadline will be announced shortly.
                        </p>
                    </div>
                </div>
            </section>

            {/* C. Submission Guidelines */}
            <section className="essay-guidelines section-lg">
                <div className="container">
                    <h2 className="essay-section__title">Submission Guidelines</h2>
                    <ol className="essay-guidelines__list">
                        {guidelines.map((item, index) => (
                            <li key={index} className="essay-guidelines__item">
                                <span className="essay-guidelines__number">{String(index + 1).padStart(2, '0')}</span>
                                <div className="essay-guidelines__body">
                                    <span className="essay-guidelines__text">{item.text}</span>
                                    {item.subPoints && (
                                        <ul className="essay-guidelines__subpoints">
                                            {item.subPoints.map((subPoint, subIndex) => (
                                                <li key={subIndex} className="essay-guidelines__subpoint">
                                                    <span className="essay-guidelines__subpoint-marker" aria-hidden="true">
                                                        {String.fromCharCode(97 + subIndex)}.
                                                    </span>
                                                    <span className="essay-guidelines__subpoint-text">{subPoint}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* D. Submission Information */}
            <section className="essay-submission section-lg">
                <div className="container">
                    <h2 className="essay-section__title">Submission Information</h2>
                    <div className="essay-submission__card">
                        <span className="essay-submission__label font-accent">Submit your essay to</span>
                        <a href="mailto:smunessaycompetition27@gmail.com" className="essay-submission__email">
                            smunessaycompetition27@gmail.com
                        </a>
                        <p className="essay-submission__note">
                            Essays must be submitted as editable Google documents.
                        </p>
                    </div>
                </div>
            </section>

            {/* E. Evaluation Criteria */}
            <section className="essay-criteria section-lg">
                <div className="container">
                    <h2 className="essay-section__title">Evaluation Criteria</h2>
                    <p className="essay-criteria__lead">Essays will be evaluated on four metrics.</p>
                    <div className="essay-criteria__grid">
                        {criteria.map((metric, index) => (
                            <div key={metric.title} className="essay-criteria__card">
                                <span className="essay-criteria__index">{String(index + 1).padStart(2, '0')}</span>
                                <h3 className="essay-criteria__title">{metric.title}</h3>
                                <p className="essay-criteria__desc">{metric.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* F. Awards */}
            <section className="essay-awards section-lg">
                <div className="container">
                    <h2 className="essay-section__title">Awards</h2>
                    <div className="essay-awards__list">
                        <div className="essay-awards__item">
                            <span className="essay-awards__marker" aria-hidden="true">01</span>
                            <p>Three essays will be shortlisted for recognition.</p>
                        </div>
                        <div className="essay-awards__item">
                            <span className="essay-awards__marker" aria-hidden="true">02</span>
                            <p>One Best Essay award.</p>
                        </div>
                        <div className="essay-awards__item">
                            <span className="essay-awards__marker" aria-hidden="true">03</span>
                            <p>Two Runner-Up awards.</p>
                        </div>
                        <div className="essay-awards__item">
                            <span className="essay-awards__marker" aria-hidden="true">04</span>
                            <p>Other well-written essays may be featured in the SMUN newsletter.</p>
                        </div>
                        <div className="essay-awards__item">
                            <span className="essay-awards__marker" aria-hidden="true">05</span>
                            <p>
                                The performance of school delegations in the essay competition will be taken
                                into consideration when determining the overall school delegation awards.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* G. Intellectual Property Notice */}
            <section className="essay-notice-section section-lg">
                <div className="container">
                    <div className="essay-ip-notice">
                        <span className="essay-ip-notice__tag font-accent">Please Note</span>
                        <p className="essay-ip-notice__text">
                            Your submissions will not be used in part, or in whole, by the Secretariat or the
                            school in any capacity. Shortlisted submissions will, however, be featured in the
                            conference newsletter.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EssayCompetition;
