import React from 'react';

const SocialProof: React.FC = () => {
    const stats = [
        { value: '+50k', label: 'seguidores' },
        { value: '+20', label: 'negocios' },
        { value: '6', label: 'países' },
    ];

    return (
        <div className="social-proof-container">
            {stats.map((stat, index) => (
                <div key={index} className="stat-box neo-border">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                </div>
            ))}

            <style>{`
        .social-proof-container {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin: 2rem 0;
          padding: 0 1rem;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.8rem;
          background-color: #fff;
          min-width: 100px;
        }

        .stat-value {
          font-weight: 900;
          font-size: 1.2rem;
          line-height: 1;
        }

        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          text-transform: uppercase;
          color: #666;
        }
      `}</style>
        </div>
    );
};

export default SocialProof;
