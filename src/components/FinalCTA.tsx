import React from 'react';

const FinalCTA: React.FC = () => {
    const handleClick = () => {
        window.open('https://www.skool.com/@carlos-dominguez-6330?g=imperio-digital', '_blank');
    };

    return (
        <section className="final-cta-section neo-border">
            <h2 className="cta-text">“La IA no es contenido. Es ventaja competitiva.”</h2>
            <button
                className="cta-btn neo-border neo-shadow-hover neo-shadow-active"
                onClick={handleClick}
            >
                EMPEZAR HOY
            </button>

            <style>{`
        .final-cta-section {
          background-color: var(--accent-blue);
          padding: 3rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          margin-top: 2rem;
          border-left: none;
          border-right: none;
        }

        .cta-text {
          color: white;
          font-size: 1.8rem;
          margin: 0;
          max-width: 500px;
        }

        .cta-btn {
          background-color: var(--accent-neon);
          color: black;
          padding: 1rem 2rem;
          font-weight: 900;
          font-size: 1.2rem;
        }
      `}</style>
        </section>
    );
};

export default FinalCTA;
