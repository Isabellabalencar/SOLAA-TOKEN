import { Target, Eye, Heart } from 'lucide-react';

export default function MissionVisionValues() {
  return (
    <section style={{ background: '#0A0A0A' }}>
      <div className="container">
        <div className="section-title">
          <h2>Missão, Visão e Valores</h2>
          <p className="section-subtitle">
            Nossos princípios fundamentais que guiam cada decisão e ação do projeto SOLA Token
          </p>
        </div>

        <div className="grid grid-3 gap-24">
          {/* MISSÃO */}
          <div className="card card-large" style={{ textAlign: 'center' }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 24px',
              background: 'linear-gradient(135deg, rgba(0, 87, 255, 0.2), rgba(124, 58, 237, 0.2))',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Target size={40} color="#0057FF" />
            </div>
            <h3 style={{ marginBottom: '16px', color: '#0057FF' }}>Missão</h3>
            <p>
              Democratizar o acesso ao investimento em energia solar por meio da tokenização, 
              permitindo que todos possam participar da transição energética sustentável e 
              obter retorno financeiro com impacto ambiental positivo.
            </p>
          </div>

          {/* VISÃO */}
          <div className="card card-large" style={{ textAlign: 'center' }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 24px',
              background: 'linear-gradient(135deg, rgba(0, 244, 161, 0.2), rgba(0, 200, 111, 0.2))',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Eye size={40} color="#00F4A1" />
            </div>
            <h3 style={{ marginBottom: '16px', color: '#00F4A1' }}>Visão</h3>
            <p>
              Tornar-se a principal plataforma de tokenização de energia renovável da América Latina, 
              criando um ecossistema financeiro descentralizado que conecte investidores, 
              produtores de energia e consumidores conscientes.
            </p>
          </div>

          {/* VALORES */}
          <div className="card card-large" style={{ textAlign: 'center' }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 24px',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(0, 87, 255, 0.2))',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Heart size={40} color="#7C3AED" />
            </div>
            <h3 style={{ marginBottom: '16px', color: '#7C3AED' }}>Valores</h3>
            <p>
              <strong>Transparência:</strong> Todas as informações acessíveis.<br />
              <strong>Sustentabilidade:</strong> Compromisso com o planeta.<br />
              <strong>Inovação:</strong> Tecnologia de ponta.<br />
              <strong>Inclusão:</strong> Oportunidades para todos.
            </p>
          </div>
        </div>

        {/* Compromisso ESG */}
        <div className="card" style={{
          marginTop: '60px',
          background: 'linear-gradient(90deg, rgba(0, 87, 255, 0.1), rgba(0, 244, 161, 0.1))',
          borderColor: 'rgba(0, 244, 161, 0.3)',
          textAlign: 'center'
        }}>
          <h3 style={{ marginBottom: '16px' }}>Compromisso com ESG</h3>
          <p style={{ maxWidth: '900px', margin: '0 auto' }}>
            O SOLA Token está alinhado com os Objetivos de Desenvolvimento Sustentável (ODS) da ONU, 
            especialmente ODS 7 (Energia Limpa e Acessível) e ODS 13 (Ação contra a Mudança Global do Clima). 
            Cada token representa não apenas um investimento financeiro, mas também um compromisso 
            com um futuro mais sustentável para as próximas gerações.
          </p>
        </div>
      </div>
    </section>
  );
}
