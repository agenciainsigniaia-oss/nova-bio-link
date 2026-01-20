import React, { useState } from 'react';

interface LinkCardProps {
  title: string;
  subtext: string;
  label?: string;
  type?: 'link' | 'email';
  actionLabel?: string;
  onAction?: (email?: string) => void;
  variant?: 'normal' | 'highlight';
}

const LinkCard: React.FC<LinkCardProps> = ({ 
  title, 
  subtext, 
  label, 
  type = 'link', 
  actionLabel, 
  onAction,
  variant = 'normal'
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`[LinkCard] Submitting form: ${title}, email: ${email}`);
    
    if (onAction) {
      onAction(email);
    }
    
    setSubmitted(true);
  };

  return (
    <div className={`card neo-border neo-shadow ${variant === 'highlight' ? 'highlight' : ''}`}>
      {label && <span className="label neo-border">{label}</span>}
      <h3 className="card-title">{title}</h3>
      <p className="card-subtext">{subtext}</p>
      
      {type === 'email' ? (
        submitted ? (
          <div className="success-msg neo-border pulsate">¡LISTO! ✅ Revisa tu correo para confirmar.</div>
        ) : (
          <form className="email-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Tu mejor email..." 
              required 
              className="neo-border email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="neo-border action-btn neo-shadow-hover neo-shadow-active">
              {actionLabel || 'ENVIAR'}
            </button>
          </form>
        )
      ) : (
        <button 
          className="neo-border action-btn neo-shadow-hover neo-shadow-active"
          onClick={() => onAction && onAction()}
        >
          {actionLabel || 'VER MÁS'}
        </button>
      )}

      <style>{`
        .card {
          padding: 1.5rem;
          background-color: #fff;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          position: relative;
          margin-bottom: 1rem;
          transition: transform 0.2s ease;
        }

        .highlight {
          background-color: var(--accent-lime);
        }

        .label {
          position: absolute;
          top: -12px;
          right: 12px;
          background-color: var(--accent-lime);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 800;
          padding: 2px 8px;
          text-transform: uppercase;
        }

        .card-title {
          font-size: 1.8rem;
          margin: 0;
        }

        .card-subtext {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .email-form {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .email-input {
          padding: 0.8rem;
          font-family: var(--font-mono);
          font-size: 1rem;
          outline: none;
          background-color: #fff;
        }

        .action-btn {
          padding: 0.8rem;
          background-color: var(--accent-blue);
          color: white;
          font-weight: 800;
          text-transform: uppercase;
          font-size: 1rem;
          letter-spacing: 0.05em;
        }

        .success-msg {
          padding: 0.8rem;
          background-color: var(--accent-neon);
          text-align: center;
          font-weight: 800;
        }

        @keyframes pulsate {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        .pulsate {
          animation: pulsate 1s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default LinkCard;
