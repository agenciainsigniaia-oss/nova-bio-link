import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer-container">
            <p className="footer-brand">NOVA.AI © 2026</p>
            <div className="footer-links">
                <a href="#">Privacidad</a>
                <span className="divider">·</span>
                <a href="#">Contacto</a>
            </div>

            <style>{`
        .footer-container {
          background-color: #000;
          color: #fff;
          padding: 3rem 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .footer-brand {
          font-weight: 800;
          font-size: 1.2rem;
          letter-spacing: 0.1em;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.9rem;
        }

        .footer-links a {
          color: #fff;
          text-decoration: underline;
        }

        .divider {
          color: #555;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
