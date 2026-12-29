import './LetterCard.css';

const LetterCard = ({ letter, layout = 'split', photoSide = 'right' }) => {
    if (!letter) return null;

    const authorBlock = (
        <div className="letter-card__author">
            <h3 className="letter-card__name">{letter.author}</h3>
            {letter.designationFull && (
                <span className="letter-card__designation font-accent">{letter.designationFull}</span>
            )}
        </div>
    );

    const bodyBlock = (
        <div className="letter-card__body">
            {letter.forthcoming ? (
                <p className="letter-card__forthcoming">Letter forthcoming</p>
            ) : (
                <>
                    {letter.quote && (
                        <p className="letter-card__quote">{letter.quote}</p>
                    )}
                    {letter.quoteAuthor && (
                        <p className="letter-card__quote-author">{letter.quoteAuthor}</p>
                    )}
                    {letter.salutation && (
                        <p className="letter-card__salutation">{letter.salutation}</p>
                    )}
                    {letter.body.map((paragraph, index) => (
                        <p key={index} className="letter-card__paragraph">{paragraph}</p>
                    ))}
                    {letter.closing && letter.closing.map((line, index) => (
                        <p key={index} className="letter-card__closing">{line}</p>
                    ))}
                    {letter.signature && (
                        <p className="letter-card__signature">{letter.signature}</p>
                    )}
                    {letter.signatureRole && (
                        <p className="letter-card__signature-role">{letter.signatureRole}</p>
                    )}
                    {letter.signatureOrg && (
                        <p className="letter-card__signature-role">{letter.signatureOrg}</p>
                    )}
                </>
            )}
        </div>
    );

    if (layout === 'wrap') {
        return (
            <div className="letter-card letter-card--wrap">
                {authorBlock}
                {letter.photo && (
                    <div className="letter-card__photo">
                        <img src={letter.photo} alt={letter.photoAlt} loading="lazy" decoding="async" />
                    </div>
                )}
                <div className="letter-card__text">
                    {bodyBlock}
                </div>
            </div>
        );
    }

    return (
        <div className={`letter-card letter-card--split letter-card--photo-${photoSide}`}>
            <div className="letter-card__text">
                {authorBlock}
                {bodyBlock}
            </div>
            {letter.photo && (
                <div className="letter-card__photo">
                    <img src={letter.photo} alt={letter.photoAlt} loading="lazy" decoding="async" />
                </div>
            )}
        </div>
    );
};

export default LetterCard;
