import './ConferenceDetails.css';

const ConferenceDetails = () => {
    return (
        <div className="conference-details">
            <section className="conference-hero">
                <div className="container">
                    <h1 className="conference-hero__title">Conference Details</h1>
                    <p className="conference-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            <section className="accommodation-section section-lg">
                <div className="container">
                    <div className="conference-actions">
                        <div className="action-card">
                            <h2>Conference Schedule</h2>
                            <p>View the full itinerary and schedule of events for SMUN 2027.</p>
                            <span className="btn btn-primary resource-btn--disabled" aria-disabled="true">
                                Coming Soon
                            </span>
                        </div>

                        <div className="action-card">
                            <h2>Accommodation</h2>
                            <p>View detailed information about partner hotels and rates.</p>
                            <span className="btn btn-primary resource-btn--disabled" aria-disabled="true">
                                Coming Soon
                            </span>
                        </div>

                        <div className="action-card">
                            <h2>Conference Policy</h2>
                            <p>Review the official guidelines and policies for SMUN 2027.</p>
                            <span className="btn btn-primary resource-btn--disabled" aria-disabled="true">
                                Coming Soon
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ConferenceDetails;
