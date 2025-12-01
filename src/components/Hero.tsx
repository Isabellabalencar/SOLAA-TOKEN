import { ArrowRight, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" style={{ 
      paddingTop: '180px', 
      paddingBottom: '120px',
      background: 'radial-gradient(ellipse at top, rgba(0, 87, 255, 0.15), transparent 60%)'
    }}>
      <div className="container">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            background: 'rgba(0, 244, 161, 0.1)',
            border: '1px solid rgba(0, 244, 161, 0.3)',
            borderRadius: '100px',
            marginBottom: '32px'
          }}>
            <Zap size={16} color="#00F4A1" />
            <span style={{ color: '#00F4A1', fontWeight: 600 }}>Revolução Energética Digital</span>
          </div>

          {/* Título Principal */}
          <h1 style={{ marginBottom: '24px', maxWidth: '900px' }}>
            Tokenização de Energia Solar com{' '}
            <span className="text-gradient">Impacto Real</span>
          </h1>

          {/* Subtítulo */}
          <p style={{ 
            fontSize: '1.25rem', 
            marginBottom: '48px',
            maxWidth: '700px',
            color: 'rgba(255, 255, 255, 0.8)'
          }}>
            Invista em energia solar tokenizada respaldada por ativos reais do Grupo BCM Energy e faça parte da transição energética sustentável
          </p>

          {/* CTAs */}
          <div className="flex gap-16" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#contact" className="btn btn-primary">
              Investir Agora
              <ArrowRight size={20} />
            </a>
            <a href="#about-token" className="btn btn-secondary">
              Saiba Mais
            </a>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-3 gap-24" style={{ 
            marginTop: '80px',
            width: '100%',
            maxWidth: '800px'
          }}>
            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #0057FF, #00F4A1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px'
              }}>
                R$ 28,1M
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Valuation Inicial</div>
            </div>

            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #0057FF, #00F4A1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px'
              }}>
                1 Bilhão
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Tokens Emitidos</div>
            </div>

            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #0057FF, #00F4A1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px'
              }}>
                ESG
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Certificado</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
