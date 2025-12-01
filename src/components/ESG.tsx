import { Leaf, Users, Scale, Sun } from 'lucide-react';

export default function ESG() {
  return (
    <section style={{ background: '#0A0A0A' }}>
      <div className="container">
        <div className="section-title">
          <h2>Compromisso ESG</h2>
          <p className="section-subtitle">
            Sustentabilidade, responsabilidade social e governança transparente 
            no centro de tudo que fazemos
          </p>
        </div>

        {/* Pillars ESG */}
        <div className="grid grid-3 gap-24" style={{ marginBottom: '60px' }}>
          {/* ENVIRONMENTAL */}
          <div className="card card-large" style={{
            background: 'linear-gradient(135deg, rgba(0, 200, 111, 0.1), rgba(0, 244, 161, 0.05))',
            borderColor: 'rgba(0, 200, 111, 0.3)'
          }}>
            <Leaf size={56} color="#00C86F" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#00C86F' }}>Environmental</h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#00C86F', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Redução de 15.000+ toneladas de CO₂ por ano</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#00C86F', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>100% de energia limpa e renovável</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#00C86F', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Preservação de recursos naturais</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#00C86F', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Economia de água vs. fontes tradicionais</span>
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="card card-large" style={{
            background: 'linear-gradient(135deg, rgba(0, 87, 255, 0.1), rgba(124, 58, 237, 0.05))',
            borderColor: 'rgba(0, 87, 255, 0.3)'
          }}>
            <Users size={56} color="#0057FF" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#0057FF' }}>Social</h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#0057FF', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Democratização do acesso à energia solar</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#0057FF', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Geração de empregos verdes locais</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#0057FF', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Educação sobre energia renovável</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#0057FF', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Inclusão financeira via blockchain</span>
              </li>
            </ul>
          </div>

          {/* GOVERNANCE */}
          <div className="card card-large" style={{
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(0, 87, 255, 0.05))',
            borderColor: 'rgba(124, 58, 237, 0.3)'
          }}>
            <Scale size={56} color="#7C3AED" style={{ marginBottom: '20px' }} />
            <h3 style={{ marginBottom: '16px', color: '#7C3AED' }}>Governance</h3>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#7C3AED', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Smart contracts auditados por terceiros</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#7C3AED', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Transparência total em blockchain</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#7C3AED', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Relatórios trimestrais públicos</span>
              </li>
              <li style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <span style={{ color: '#7C3AED', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                <span>Governança descentralizada via DAO</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Impacto Mensurável */}
        <div className="card card-large" style={{ textAlign: 'center' }}>
          <Sun size={64} color="#00F4A1" style={{ margin: '0 auto 24px' }} />
          <h3 style={{ marginBottom: '24px' }}>Impacto Ambiental Mensurável</h3>
          
          <div className="grid grid-4 gap-24" style={{ marginTop: '40px' }}>
            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                color: '#00C86F',
                marginBottom: '8px'
              }}>
                15.000+
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Toneladas de CO₂<br />evitadas/ano
              </div>
            </div>

            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                color: '#0057FF',
                marginBottom: '8px'
              }}>
                750K+
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Árvores equivalentes<br />plantadas
              </div>
            </div>

            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                color: '#00F4A1',
                marginBottom: '8px'
              }}>
                20M+
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                kWh de energia<br />limpa/ano
              </div>
            </div>

            <div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 700,
                color: '#7C3AED',
                marginBottom: '8px'
              }}>
                6.500+
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Casas alimentadas<br />anualmente
              </div>
            </div>
          </div>
        </div>

        {/* ODS */}
        <div className="card" style={{
          marginTop: '40px',
          background: 'linear-gradient(90deg, rgba(0, 87, 255, 0.1), rgba(0, 244, 161, 0.1))',
          borderColor: 'rgba(0, 244, 161, 0.3)'
        }}>
          <h4 style={{ marginBottom: '16px', color: '#00F4A1' }}>
            Alinhado aos Objetivos de Desenvolvimento Sustentável da ONU
          </h4>
          <p>
            <strong>ODS 7 - Energia Limpa e Acessível:</strong> Garantir acesso à energia acessível, confiável, sustentável e moderna para todos.
            <br /><br />
            <strong>ODS 13 - Ação Contra a Mudança Global do Clima:</strong> Tomar medidas urgentes para combater a mudança do clima e seus impactos.
          </p>
        </div>
      </div>
    </section>
  );
}
