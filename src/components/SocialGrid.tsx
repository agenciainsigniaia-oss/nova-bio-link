import React from 'react';

const SocialGrid: React.FC = () => {
    const socials = [
        { name: 'LinkedIn', icon: '🔗', url: 'https://www.linkedin.com' },
        { name: 'Instagram', icon: '📷', url: 'https://www.instagram.com' },
        { name: 'Facebook', icon: '👤', url: 'https://www.facebook.com' },
        { name: 'TikTok', icon: '🎥', url: 'https://www.tiktok.com' },
    ];

    return (
        <div className="card neo-border neo-shadow">
            <h3 className="card-title">Mis Redes</h3>
            <div className="social-grid">
                {socials.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn neo-border neo-shadow-hover neo-shadow-active"
                    >
                        <span className="social-icon">{social.icon}</span>
                        <span className="social-name">{social.name}</span>
                    </a>
                ))}
            </div>

            <style>{`
        .card {
          padding: 1.5rem;
          background-color: #fff;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .card-title {
          font-size: 1.8rem;
          margin: 0;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.8rem;
        }

        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem 0.6rem;
          text-decoration: none;
          color: black;
          font-family: var(--font-mono);
          font-weight: 800;
          font-size: 0.9rem;
          background-color: #fff;
        }

        .social-icon {
          font-size: 1.2rem;
        }
      `}</style>
        </div>
    );
};

export default SocialGrid;
