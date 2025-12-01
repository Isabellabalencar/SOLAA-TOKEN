import { Coins, Shield, TrendingUp, Leaf } from 'lucide-react';

export default function AboutToken() {
  const features = [
    {
      icon: Coins,
      title: 'Ativos Reais',
      description: 'Respaldado por usinas solares operacionais do Grupo BCM Energy'
    },
    {
      icon: Shield,
      title: 'Segurança Blockchain',
      description: 'Tecnologia descentralizada garantindo transparência total'
    },
    {
      icon: TrendingUp,
      title: 'Valorização Progressiva',
      description: 'Crescimento orgânico com distribuição de dividendos'
    },
    {
      icon: Leaf,
      title: 'Impacto Sustentável',
      description: 'Contribua para energia limpa e redução de CO₂'
    }
  ];

  return (
    <section id="about-token" style={{ background: '#0A0A0A' }}>
      <div className="container">
        <div className="section-title">
          <h2>Sobre o SOLA Token</h2>
          <p className="section-subtitle">
            O primeiro token brasileiro 100% respaldado por ativos de energia solar, 
            democratizando o acesso ao mercado energético sustentável
          </p>
        </div>

        <div className="grid grid-2 gap-24" style={{ marginBottom: '60px' }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="card">
                <div className="card-icon">
                  <Icon size={28} color="#FFFFFF" />
                </div>
                <h3 style={{ marginBottom: '12px' }}>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="card card-large" style={{
          background: 'linear-gradient(135deg, rgba(0, 87, 255, 0.1), rgba(124, 58, 237, 0.1))',
          borderColor: 'rgba(0, 87, 255, 0.3)'
        }}>
          <h3 style={{ marginBottom: '24px' }}>Por que investir no SOLA Token?</h3>
          <div className="grid grid-2 gap-24">
            <div>
              <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>Rendimento Estável</h4>
              <p>
                Receba dividendos mensais provenientes da geração de energia das usinas solares. 
                Rentabilidade previsível e constante.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>Liquidez Garantida</h4>
              <p>
                Tokens negociáveis em exchanges, permitindo entrada e saída flexível do investimento 
                a qualquer momento.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>Barreira de Entrada Baixa</h4>
              <p>
                Invista a partir de pequenos valores e participe de um mercado tradicionalmente 
                acessível apenas para grandes investidores.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>Transparência Total</h4>
              <p>
                Todas as transações registradas em blockchain pública. 
                Auditoria constante e relatórios periódicos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
