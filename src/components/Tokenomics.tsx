import { PieChart, Lock, Users, Rocket } from 'lucide-react';

export default function Tokenomics() {
  const distribution = [
    {
      category: 'Venda Pública',
      percentage: '40%',
      tokens: '400M',
      color: '#0057FF',
      description: 'Disponível para investidores através de exchanges e plataforma'
    },
    {
      category: 'Reserva Estratégica',
      percentage: '25%',
      tokens: '250M',
      color: '#00F4A1',
      description: 'Para expansão de usinas e aquisição de novos ativos'
    },
    {
      category: 'Equipe & Fundadores',
      percentage: '15%',
      tokens: '150M',
      color: '#7C3AED',
      description: 'Vesting de 4 anos com cliff de 1 ano'
    },
    {
      category: 'Marketing & Parcerias',
      percentage: '10%',
      tokens: '100M',
      color: '#00C86F',
      description: 'Desenvolvimento do ecossistema e aquisição de usuários'
    },
    {
      category: 'Liquidez',
      percentage: '10%',
      tokens: '100M',
      color: '#002F6C',
      description: 'Garantir liquidez em exchanges descentralizadas'
    }
  ];

  return (
    <section id="tokenomics">
      <div className="container">
        <div className="section-title">
          <h2>Tokenomics</h2>
          <p className="section-subtitle">
            Estrutura econômica transparente e sustentável, 
            desenhada para valorização de longo prazo
          </p>
        </div>

        {/* Informações Principais */}
        <div className="grid grid-4 gap-24" style={{ marginBottom: '60px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <PieChart size={40} color="#0057FF" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Total Supply</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0057FF' }}>
              1 Bilhão
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <Lock size={40} color="#00F4A1" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Tokens Locked</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#00F4A1' }}>
              35%
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <Users size={40} color="#7C3AED" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Circulação Inicial</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#7C3AED' }}>
              400M
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <Rocket size={40} color="#00C86F" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Blockchain</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#00C86F' }}>
              Polygon
            </div>
          </div>
        </div>

        {/* Gráfico de Distribuição */}
        <div className="card card-large">
          <h3 style={{ marginBottom: '32px', textAlign: 'center' }}>Distribuição de Tokens</h3>
          
          {/* Barra de Distribuição Visual */}
          <div style={{ 
            display: 'flex', 
            height: '60px',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '40px'
          }}>
            {distribution.map((item, index) => (
              <div
                key={index}
                style={{
                  width: item.percentage,
                  background: item.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  color: 'white'
                }}
              >
                {item.percentage}
              </div>
            ))}
          </div>

          {/* Detalhes da Distribuição */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {distribution.map((item, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: '16px',
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '12px',
                borderLeft: `4px solid ${item.color}`
              }}>
                <div style={{
                  minWidth: '100px'
                }}>
                  <div style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: 700,
                    color: item.color
                  }}>
                    {item.percentage}
                  </div>
                  <div style={{ 
                    fontSize: '0.875rem',
                    color: 'rgba(255, 255, 255, 0.6)'
                  }}>
                    {item.tokens} tokens
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '8px' }}>{item.category}</h4>
                  <p style={{ fontSize: '0.9375rem', margin: 0 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Informações Adicionais */}
        <div className="grid grid-2 gap-24" style={{ marginTop: '40px' }}>
          <div className="card">
            <h4 style={{ color: '#0057FF', marginBottom: '12px' }}>
              Mecanismo Anti-Inflação
            </h4>
            <p>
              O supply total é fixo em 1 bilhão de tokens. Não haverá emissão adicional de tokens, 
              garantindo que não haja diluição do valor dos holders. Além disso, 2% das taxas de 
              transação são queimadas (burn), reduzindo gradualmente o supply circulante.
            </p>
          </div>

          <div className="card">
            <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>
              Vesting & Lock-up
            </h4>
            <p>
              Tokens da equipe e fundadores têm vesting linear de 4 anos com cliff de 1 ano, 
              alinhando incentivos de longo prazo. Tokens de reserva estratégica são liberados 
              gradualmente conforme novos ativos são adquiridos e tokenizados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
