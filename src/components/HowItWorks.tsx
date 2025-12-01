import { Wallet, ShoppingCart, TrendingUp, DollarSign } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Wallet,
      title: 'Crie sua Carteira',
      description: 'Configure uma carteira digital compatível com blockchain para armazenar seus tokens de forma segura'
    },
    {
      number: '02',
      icon: ShoppingCart,
      title: 'Adquira SOLA Tokens',
      description: 'Compre tokens diretamente em nossa plataforma ou através de exchanges parceiras'
    },
    {
      number: '03',
      icon: TrendingUp,
      title: 'Acompanhe o Crescimento',
      description: 'Monitore a valorização dos seus tokens e o desempenho das usinas solares em tempo real'
    },
    {
      number: '04',
      icon: DollarSign,
      title: 'Receba Dividendos',
      description: 'Receba automaticamente sua parte dos lucros gerados pela venda de energia solar'
    }
  ];

  return (
    <section id="how-it-works">
      <div className="container">
        <div className="section-title">
          <h2>Como Funciona</h2>
          <p className="section-subtitle">
            Investir em energia solar nunca foi tão simples. 
            Siga estes passos e comece a fazer parte da revolução energética
          </p>
        </div>

        <div className="grid grid-4 gap-24">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="card" style={{ textAlign: 'center', position: 'relative' }}>
                {/* Número do Passo */}
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '20px',
                  fontSize: '3rem',
                  fontWeight: 700,
                  color: 'rgba(0, 87, 255, 0.2)',
                  lineHeight: 1
                }}>
                  {step.number}
                </div>

                {/* Ícone */}
                <div style={{
                  width: '72px',
                  height: '72px',
                  margin: '0 auto 20px',
                  background: 'linear-gradient(135deg, #0057FF, #7C3AED)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={36} color="#FFFFFF" />
                </div>

                <h4 style={{ marginBottom: '12px' }}>{step.title}</h4>
                <p style={{ fontSize: '0.9375rem' }}>{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* Info Adicional */}
        <div className="grid grid-2 gap-24" style={{ marginTop: '60px' }}>
          <div className="card">
            <h4 style={{ color: '#00F4A1', marginBottom: '12px' }}>
              Tokenização Explicada
            </h4>
            <p>
              A tokenização transforma ativos físicos (usinas solares) em tokens digitais na blockchain. 
              Cada token representa uma fração da propriedade e dos lucros gerados pelas usinas. 
              Isso permite que você invista com valores menores e tenha liquidez para vender seus 
              tokens a qualquer momento.
            </p>
          </div>

          <div className="card">
            <h4 style={{ color: '#0057FF', marginBottom: '12px' }}>
              Distribuição de Dividendos
            </h4>
            <p>
              Os dividendos são calculados mensalmente com base na energia vendida pelas usinas. 
              O valor é distribuído automaticamente via smart contract para todos os holders de SOLA Token, 
              proporcionalmente à quantidade de tokens que cada um possui. 
              Tudo registrado e auditável na blockchain.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
