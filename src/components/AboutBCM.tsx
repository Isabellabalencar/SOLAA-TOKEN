import { Building2, Award, Users, MapPin } from 'lucide-react';

export default function AboutBCM() {
  return (
    <section id="about-bcm">
      <div className="container">
        <div className="section-title">
          <h2>Sobre o Grupo BCM Energy</h2>
          <p className="section-subtitle">
            Líder em energia solar no Brasil, com mais de uma década de experiência 
            e centenas de projetos implementados
          </p>
        </div>

        <div className="grid grid-2 gap-24" style={{ alignItems: 'center' }}>
          {/* Coluna Esquerda - Conteúdo */}
          <div>
            <h3 style={{ marginBottom: '24px' }}>
              Experiência e Solidez no Mercado Energético
            </h3>
            <p style={{ marginBottom: '20px' }}>
              O Grupo BCM Energy é uma referência nacional em soluções de energia solar, 
              atuando desde 2012 com projetos residenciais, comerciais e industriais de grande porte.
            </p>
            <p style={{ marginBottom: '20px' }}>
              Nossa expertise técnica e compromisso com a sustentabilidade garantem a solidez 
              dos ativos que respaldam o SOLA Token, proporcionando segurança e previsibilidade 
              aos investidores.
            </p>
            
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '16px',
              marginTop: '32px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'rgba(0, 244, 161, 0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Award size={20} color="#00F4A1" />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>+500 Projetos Entregues</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Em todo território nacional
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'rgba(0, 87, 255, 0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Users size={20} color="#0057FF" />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>+10.000 Clientes Atendidos</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Satisfação comprovada
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'rgba(124, 58, 237, 0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <MapPin size={20} color="#7C3AED" />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>15+ Estados</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Cobertura nacional consolidada
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita - Card Destacado */}
          <div className="card card-large" style={{
            background: 'linear-gradient(135deg, rgba(0, 47, 108, 0.3), rgba(0, 87, 255, 0.1))',
            borderColor: 'rgba(0, 87, 255, 0.4)',
            textAlign: 'center'
          }}>
            <Building2 size={64} color="#0057FF" style={{ margin: '0 auto 24px' }} />
            <h3 style={{ marginBottom: '16px' }}>Ativos Sólidos</h3>
            <p style={{ marginBottom: '32px' }}>
              O SOLA Token é respaldado por usinas solares operacionais com capacidade 
              de geração comprovada e contratos de longo prazo.
            </p>
            
            <div style={{ 
              padding: '24px',
              background: 'rgba(0, 0, 0, 0.3)',
              borderRadius: '12px',
              marginBottom: '24px'
            }}>
              <div style={{ 
                fontSize: '2rem', 
                fontWeight: 700,
                color: '#00F4A1',
                marginBottom: '8px'
              }}>
                15+ MW
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                Capacidade Instalada Total
              </div>
            </div>

            <div style={{ 
              padding: '24px',
              background: 'rgba(0, 0, 0, 0.3)',
              borderRadius: '12px'
            }}>
              <div style={{ 
                fontSize: '2rem', 
                fontWeight: 700,
                color: '#0057FF',
                marginBottom: '8px'
              }}>
                R$ 60M+
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                Em Ativos Reais
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
