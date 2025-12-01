import { DollarSign, TrendingUp, PieChart, Calculator } from 'lucide-react';

export default function Valuation() {
  return (
    <section style={{ background: '#0A0A0A' }}>
      <div className="container">
        <div className="section-title">
          <h2>Valuation & Financeiro</h2>
          <p className="section-subtitle">
            Projeções fundamentadas em ativos reais e receitas operacionais comprovadas
          </p>
        </div>

        {/* Cards de Valuation */}
        <div className="grid grid-3 gap-24" style={{ marginBottom: '60px' }}>
          <div className="card card-large" style={{ textAlign: 'center' }}>
            <DollarSign size={48} color="#0057FF" style={{ margin: '0 auto 16px' }} />
            <h4 style={{ marginBottom: '8px', color: '#0057FF' }}>Valuation Inicial</h4>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: 700,
              marginBottom: '8px'
            }}>
              R$ 28,1 Milhões
            </div>
            <p style={{ fontSize: '0.875rem' }}>
              Baseado em ativos operacionais e contratos existentes
            </p>
          </div>

          <div className="card card-large" style={{ textAlign: 'center' }}>
            <TrendingUp size={48} color="#00F4A1" style={{ margin: '0 auto 16px' }} />
            <h4 style={{ marginBottom: '8px', color: '#00F4A1' }}>Projeção 5 Anos</h4>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: 700,
              marginBottom: '8px'
            }}>
              R$ 85 Milhões
            </div>
            <p style={{ fontSize: '0.875rem' }}>
              Crescimento estimado com expansão planejada
            </p>
          </div>

          <div className="card card-large" style={{ textAlign: 'center' }}>
            <PieChart size={48} color="#7C3AED" style={{ margin: '0 auto 16px' }} />
            <h4 style={{ marginBottom: '8px', color: '#7C3AED' }}>Dividend Yield</h4>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: 700,
              marginBottom: '8px'
            }}>
              8% - 12% a.a.
            </div>
            <p style={{ fontSize: '0.875rem' }}>
              Retorno anual estimado em dividendos
            </p>
          </div>
        </div>

        {/* Tabela Financeira */}
        <div className="card card-large">
          <h3 style={{ marginBottom: '32px', textAlign: 'center' }}>Estrutura Financeira Detalhada</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              fontSize: '0.9375rem'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(0, 87, 255, 0.3)' }}>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left',
                    color: '#00F4A1',
                    fontWeight: 600
                  }}>
                    Métrica
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'right',
                    color: '#00F4A1',
                    fontWeight: 600
                  }}>
                    Valor
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left',
                    color: '#00F4A1',
                    fontWeight: 600
                  }}>
                    Detalhes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '16px' }}>Total de Tokens</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    1.000.000.000
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    1 bilhão de tokens emitidos
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '16px' }}>Preço Inicial</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    R$ 0,0281
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    Por token na fase inicial
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '16px' }}>Capacidade Instalada</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    15+ MW
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    Usinas operacionais
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '16px' }}>Receita Anual Estimada</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    R$ 4,5 Milhões
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    Base contratos atuais
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '16px' }}>Margem Operacional</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    65%
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    Eficiência comprovada
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '16px' }}>Payback Estimado</td>
                  <td style={{ padding: '16px', textAlign: 'right', fontWeight: 600 }}>
                    7-10 anos
                  </td>
                  <td style={{ padding: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>
                    Considerando dividendos
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Calculadora de Investimento */}
        <div className="card" style={{
          marginTop: '40px',
          background: 'linear-gradient(135deg, rgba(0, 87, 255, 0.1), rgba(0, 244, 161, 0.1))',
          borderColor: 'rgba(0, 87, 255, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <Calculator size={32} color="#0057FF" />
            <h4>Exemplo de Investimento</h4>
          </div>
          <div className="grid grid-3 gap-24">
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '8px' }}>
                Investimento Inicial
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0057FF' }}>
                R$ 10.000
              </div>
            </div>
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '8px' }}>
                Tokens Adquiridos
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#00F4A1' }}>
                355.872
              </div>
            </div>
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '8px' }}>
                Dividendos Anuais Est.
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#7C3AED' }}>
                R$ 800 - R$ 1.200
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
