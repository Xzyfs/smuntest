import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-page-hero">
                <div className="container">
                    <span className="about-page-hero__eyebrow font-accent">Sanskriti School</span>
                    <h1 className="about-page-hero__title">About</h1>
                    <p className="about-page-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            {/* Motto */}
            <section className="about-page-motto section-lg">
                <div className="container">
                    <span className="about-page-motto__eyebrow font-accent">OUR MOTTO:</span>
                    <h2 className="about-page-motto__title">Knowledge is Liberation</h2>
                    <p className="about-page-motto__hindi font-hindi">विद्यया च विमुच्यते</p>
                    <div className="about-page-motto__ornament">
                        <div className="about-page-motto__ornament-line"></div>
                        <div className="about-page-motto__ornament-diamond"></div>
                        <div className="about-page-motto__ornament-line"></div>
                    </div>
                </div>
            </section>

            {/* The School & Philosophy */}
            <section className="about-page-content">
                <div className="container">
                    <div className="about-page-prose">
                        <h2 className="about-page-prose__heading">About The School</h2>
                        <p>
                            Education remains one of the most powerful forces shaping generations
                            and societies. Located in the diplomatic heart of New Delhi, Sanskriti School represents a lasting commitment to educational
                            excellence in India. Rooted in its values yet responsive to contemporary
                            realities, the institution prepares students not only for academic
                            achievement, but for purposeful and principled lives.
                        </p>
                        <p>
                            The school is located on Dr. S. Radhakrishnan Marg in Chanakyapuri,
                            New Delhi, and serves as the host institution of the Sanskriti Model
                            United Nations. Since the conference first convened in 2012, the school
                            has been home to a student-led initiative that has steadily grown into a
                            close-knit and passionate community, hosting thousands of delegates and
                            engaging with Model United Nations conferences across the nation and the
                            world.
                        </p>
                        <p>
                            Like all enduring institutions, Sanskriti School continues to evolve,
                            melding the best of its past with the demands of the present and the
                            possibilities of the future.
                        </p>

                        <h2 className="about-page-prose__heading">Ethos &amp; Educational Philosophy</h2>
                        <p>
                            In its most clinical sense, the goal of Model United Nations is to simulate
                            the great global issues that shape our world. By recreating the complexity of
                            international affairs with care and imagination, delegates are encouraged to
                            explore the intricacies of statecraft, to understand diverse perspectives and
                            to discover how meaningful dialogue becomes the foundation of real problem
                            solving.
                        </p>
                        <p>
                            The purpose is not to dominate, it is to lead. It calls upon delegates to
                            think with clarity, listen with empathy and collaborate with conviction. It is
                            here that our motto, <strong>Knowledge is Liberation</strong>, reveals its
                            deepest truth. Knowledge frees us from the limits of assumption, elevates our
                            understanding and empowers us to create ideas that honour both reason and
                            humanity. In this shared pursuit, we learn not only about the world but also
                            about the leaders we can become.
                        </p>
                        <p className="about-page-prose__closing">
                            We look forward to welcoming you to the Sanskriti Model United Nations.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
