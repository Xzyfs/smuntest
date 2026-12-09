import './ConferenceDetails.css';

const ConferenceDetails = () => {
    return (
        <div className="conference-details">
            {/* Hero */}
            <section className="conference-hero">
                <div className="container">
                    <h1 className="conference-hero__title">Conference Details</h1>
                    <p className="conference-hero__subtitle">SMUN 2027</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="accommodation-section section-lg">
                <div className="container">
                    <div className="conference-actions">
                        {/* Conference Schedule PDF Button */}
                        <div className="action-card">
                            <h2>Conference Schedule</h2>
                            <p>View the full itinerary and schedule of events for SMUN 2027.</p>
                            <a 
                                href="/itinerary.pdf" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn btn-primary"
                            >
                                View Schedule
                            </a>
                        </div>

                        {/* Accommodation PDF Button */}
                        <div className="action-card">
                            <h2>Accommodation</h2>
                            <p>View detailed information about partner hotels and rates.</p>
                            <a 
                                href="/Accomodation Details 2026.pdf" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn btn-primary"
                            >
                                Accommodation Details
                            </a>
                        </div>

                        {/* Conference Policy Button */}
                        <div className="action-card">
                            <h2>Conference Policy</h2>
                            <p>Review the official guidelines and policies for SMUN 2027.</p>
                            <a 
                                href="/conf_policy.pdf" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="btn btn-primary"
                            >
                                View Policy
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ConferenceDetails;
