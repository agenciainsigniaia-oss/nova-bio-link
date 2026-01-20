import Header from './components/Header';
import LinkCard from './components/LinkCard';
import SocialGrid from './components/SocialGrid';
import SocialProof from './components/SocialProof';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  const n8nWebhookUrl = 'https://imperio-digital-n8n.tt80uz.easypanel.host/webhook/nova-bio-link-lead';

  const sendLeadToN8n = async (email: string, source: string) => {
    console.log(`[DEBUG] Attempting to send lead: ${email} from ${source}`);
    try {
      const payload = { 
        email, 
        source, 
        timestamp: new Date().toISOString(),
        url: window.location.href
      };

      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        console.log(`[DEBUG] n8n Success: ${response.status}`);
      } else {
        const text = await response.text();
        console.error(`[DEBUG] n8n Error ${response.status}:`, text);
      }
    } catch (error) {
      console.error('[DEBUG] n8n Fetch Exception:', error);
    }
  };

  const handleToolkitAction = (email?: string) => {
    console.log('[DEBUG] Toolkit Action Triggered', email);
    if (email && email.includes('@')) {
      sendLeadToN8n(email, 'Toolkit');
    }
    
    // Redirection for Toolkit
    setTimeout(() => {
      window.open('https://www.skool.com/imperio-digital', '_blank');
    }, 2000);
  };

  const handleNewsletterAction = (email?: string) => {
    console.log('[DEBUG] Newsletter Action Triggered', email);
    if (email && email.includes('@')) {
      sendLeadToN8n(email, 'Newsletter');
    }
  };

  const handleWorkWithMe = () => {
    window.open('https://www.skool.com/@carlos-dominguez-6330?g=imperio-digital', '_blank');
  };

  return (
    <div className="app-wrapper">
      <div className="content-container">
        <Header />
        
        <main className="links-section">
          <LinkCard 
            title="🎁 Toolkit de IA Gratis"
            subtext="Las herramientas y prompts que uso a diario"
            label="GRATIS"
            type="email"
            actionLabel="OBTENER ACCESO"
            onAction={handleToolkitAction}
          />

          <LinkCard 
            title="📩 Newsletter Privada"
            subtext="Casos reales, sistemas y automatizaciones"
            type="email"
            actionLabel="UNIRME AHORA"
            onAction={handleNewsletterAction}
          />

          <SocialGrid />

          <div className="section-spacer" />
          <LinkCard 
            title="🤝 Trabaja Conmigo"
            subtext="Consultoría y sistemas de IA a medida"
            variant="highlight"
            actionLabel="VER SERVICIOS"
            onAction={handleWorkWithMe}
          />
        </main>

        <SocialProof />
      </div>

      <FinalCTA />
      <Footer />

      <style>{`
        .app-wrapper {
          max-width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .content-container {
          max-width: 480px;
          margin: 0 auto;
          width: 100%;
          padding: 0 1.5rem;
          flex-grow: 1;
        }

        .links-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 1rem;
        }

        .section-spacer {
          height: 1rem;
        }

        @media (min-width: 600px) {
          .content-container {
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
