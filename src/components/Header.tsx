import React, { useEffect, useState } from 'react';

const Header: React.FC = () => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Auto-flip for mobile every 2 seconds
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 600) {
                const interval = setInterval(() => {
                    setIsFlipped(prev => !prev);
                }, 2000);
                return () => clearInterval(interval);
            }
        };

        handleResize();
        const cleanup = handleResize();
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            if (cleanup) cleanup();
        };
    }, []);

    return (
        <header className="header-container">
            <div className={`avatar-3d-wrapper ${isFlipped ? 'flipped' : ''}`}>
                <div className="avatar-inner">
                    {/* Front: Real Photo */}
                    <div className="avatar-front neo-border">
                        <img src="/assets/real_avatar.png" alt="Alex Nova Real Photo" className="avatar-img" />
                    </div>
                    {/* Back: AI Avatar */}
                    <div className="avatar-back neo-border">
                        <img src="/assets/avatar.png" alt="Alex Nova AI Avatar" className="avatar-img" />
                    </div>
                </div>
            </div>

            <h1 className="name">Alex Nova</h1>
            <p className="handle">@nova.ai</p>
            <div className="badge-neon neo-border">AI Systems Builder</div>
            <p className="bio">
                “Automatizo negocios con IA. Sistemas reales, no teoría.”
            </p>

            <style>{`
        .header-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 2.5rem 1rem 1.5rem 1rem;
          gap: 0.5rem;
        }

        /* 3D Flip Container */
        .avatar-3d-wrapper {
          width: 140px;
          height: 140px;
          perspective: 1000px;
          margin-bottom: 1.5rem;
          cursor: pointer;
        }

        .avatar-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
        }

        /* Desktop Hover Flip */
        @media (min-width: 601px) {
          .avatar-3d-wrapper:hover .avatar-inner {
            transform: rotateY(180deg);
          }
        }

        /* Mobile Auto-Flip Trigger */
        .avatar-3d-wrapper.flipped .avatar-inner {
          transform: rotateY(180deg);
        }

        .avatar-front, .avatar-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 50%;
          overflow: hidden;
          background-color: var(--accent-blue);
        }

        .avatar-back {
          transform: rotateY(180deg);
          background-color: var(--accent-lime);
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .name {
          font-size: 2.8rem;
          margin: 0;
          line-height: 1;
        }

        .handle {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          color: #555;
          margin-bottom: 0.5rem;
        }

        .badge-neon {
          background-color: var(--accent-neon);
          color: #000;
          font-family: var(--font-mono);
          font-weight: 800;
          padding: 0.3rem 1rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          border-radius: 4px;
          margin-bottom: 1rem;
          box-shadow: 4px 4px 0px 0px #000;
        }

        .bio {
          font-family: var(--font-mono);
          max-width: 320px;
          font-size: 1rem;
          margin: 0;
          color: #333;
        }
      `}</style>
        </header>
    );
};

export default Header;
