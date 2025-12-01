import React, { useState } from 'react';
import { 
  Zap, 
  Shield, 
  TrendingUp, 
  Building, 
  Hospital, 
  Truck, 
  BarChart, 
  Target,
  Eye,
  Heart,
  Coins,
  Users,
  Leaf,
  ArrowRight,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Sun,
  DollarSign,
  Globe,
  Twitter,
  Instagram,
  MessageCircle
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import solaLogo from 'figma:asset/e587830453980e561c6249b5417617aa487f066d.png';
import { projectId, publicAnonKey } from './utils/supabase/info.tsx';
import { toast, Toaster } from 'sonner';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    investment: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      console.log('Enviando formulário...', formData);
      
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-3ca2dc94/send-contact`;
      console.log('URL do servidor:', url);
      console.log('projectId:', projectId);
      console.log('publicAnonKey:', publicAnonKey);
      
      // TESTE: Verificar se o endpoint de health check funciona
      console.log('Testando health check primeiro...');
      try {
        const healthCheck = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-3ca2dc94/health`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
            },
          }
        );
        console.log('Health check status:', healthCheck.status);
        const healthData = await healthCheck.json();
        console.log('Health check data:', healthData);
      } catch (healthError) {
        console.error('Health check FALHOU:', healthError);
        toast.error('Servidor não está respondendo. Por favor, verifique se a Edge Function está publicada no Supabase.');
        setIsSubmitting(false);
        setSubmitStatus('error');
        return;
      }
      
      const response = await fetch(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();
      console.log('Resposta completa do servidor:', result);

      if (!response.ok) {
        console.error('Erro ao enviar formulário:', result);
        setSubmitStatus('error');
        toast.error(`Erro ao enviar mensagem: ${result.error || 'Tente novamente mais tarde'}`);
        return;
      }

      // Verificar se há warning (email não enviado)
      if (result.warning) {
        console.warn('Aviso do servidor:', result.warning);
        
        // Se houver errorDetails, mostrar TUDO no console
        if (result.errorDetails) {
          console.error('============ ERRO DETALHADO DO RESEND ============');
          console.error('Status HTTP:', result.errorDetails.status);
          console.error('Status Text:', result.errorDetails.statusText);
          console.error('Resposta do Resend:', result.errorDetails.error);
          console.error('==================================================');
        }
        
        toast.warning(`Contato registrado, mas: ${result.warning}`);
      } else {
        console.log('Formulário enviado com sucesso:', result);
        toast.success('Obrigado pelo seu interesse! Recebemos sua mensagem e entraremos em contato em breve.');
      }
      
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        country: '',
        investment: '',
        message: '',
      });
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      setSubmitStatus('error');
      toast.error('Erro ao enviar mensagem. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app">

      {/* HERO SECTION */}
      <section className="hero section">
        <div className="container">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-content">
              <div className="badge badge-blue mb-md">
                <span>Next-Gen Energy Token</span>
              </div>
              
              <h1 className="hero-title">
                SOLA Token
                <span className="block text-gradient mt-sm">
                  Energia que Gera Valor
                </span>
              </h1>
              
              <div className="flex gap-md flex-col-mobile">
                <button className="btn btn-primary btn-lg">
                  Investir Agora
                </button>
                <button className="btn btn-secondary btn-lg">
                  Investment Deck
                </button>
              </div>
              
              <p className="text-large text-white-70">
                O SOLA Token é um marco na trajetória da BCM Electra, unindo energia limpa e tecnologia blockchain. Ele conecta investidores, empresas e consumidores ao futuro da geração solar, permitindo participação direta nos benefícios econômicos e ambientais da produção de energia renovável.
              </p>

              {/* Stats */}
              <div className="hero-stats">
                <div>
                  <div className="hero-stat-value">1 MWp</div>
                  <div className="hero-stat-label">Capacidade Instalada</div>
                </div>
                <div>
                  <div className="hero-stat-value">R$15-17M</div>
                  <div className="hero-stat-label">Valuation Projetado</div>
                </div>
                <div>
                  <div className="hero-stat-value">3%/mês</div>
                  <div className="hero-stat-label">ROI Estimado</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="hero-image">
              <div className="hero-logo-container">
                {/* Background Orbs */}
                <div className="hero-logo-bg-orb hero-logo-bg-orb-1"></div>
                <div className="hero-logo-bg-orb hero-logo-bg-orb-2"></div>
                
                {/* Rotating Glow Ring */}
                <div className="hero-logo-ring"></div>
                
                {/* Logo with Float Animation */}
                <div className="hero-logo-wrapper">
                  <img
                    src={solaLogo}
                    alt="SOLA Token"
                    className="hero-logo"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE O SOLA TOKEN */}
      <section id="sobre" className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>O Futuro da Energia Descentralizada</h2>
            <p className="text-large text-white-70">
              O SOLA Token representa 1 Wp do parque solar da BCM Energy International. Cada token reflete o compromisso da empresa com sustentabilidade, inovação e transparência, funcionando como uma ponte entre o mundo físico e o digital.
            </p>
          </div>

          <div className="grid grid-cols-3">
            <div className="card card-icon">
              <div className="icon-wrapper icon-wrapper-blue mx-auto mb-md">
                <Sun />
              </div>
              <h4 className="text-white mb-sm">Energia Solar Real</h4>
              <p className="text-white-70 text-small">
                Energia solar real, com operação ativa em 1 MWp
              </p>
            </div>

            <div className="card card-icon">
              <div className="icon-wrapper icon-wrapper-green mx-auto mb-md">
                <Shield />
              </div>
              <h4 className="text-white mb-sm">Lastro Físico</h4>
              <p className="text-white-70 text-small">
                Lastro físico, receita comprovada e fluxo de caixa estável
              </p>
            </div>

            <div className="card card-icon">
              <div className="icon-wrapper icon-wrapper-blue mx-auto mb-md">
                <TrendingUp />
              </div>
              <h4 className="text-white mb-sm">Transparência Total</h4>
              <p className="text-white-70 text-small">
                Transparência total via blockchain Solana
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE O GRUPO BCM */}
      <section id="grupo-bcm" className="section bg-black">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2><span className="text-blue">14 Anos</span> Construindo Soluções Sustentáveis</h2>
            <p className="text-large text-white-70">
              Fundado em 2011, o Grupo BCM atua de forma integrada nos setores de energia, infraestrutura, saúde, mobilidade e gestão. O grupo reúne empresas com foco em desenvolvimento sustentável, eficiência e impacto social.
            </p>
          </div>

          <div className="grid grid-cols-3">
            <div className="card">
              <div className="icon-wrapper icon-wrapper-sm icon-wrapper-green mb-md">
                <Zap />
              </div>
              <h4 className="text-white mb-sm">BCM Electra</h4>
              <p className="text-white-70 text-small">
                Geração e comercialização de energia solar, micro e minigeração distribuída, sustentabilidade e créditos de carbono.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-sm mb-md">
                <Building />
              </div>
              <h4 className="text-white mb-sm">BCM Construtora</h4>
              <p className="text-white-70 text-small">
                Obras civis, reformas, manutenção e fornecimento de insumos.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-sm mb-md">
                <Hospital />
              </div>
              <h4 className="text-white mb-sm">BCM Hospital</h4>
              <p className="text-white-70 text-small">
                Distribuição de medicamentos e materiais para redes de saúde.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-sm mb-md">
                <Truck />
              </div>
              <h4 className="text-white mb-sm">BCM Transporte</h4>
              <p className="text-white-70 text-small">
                Transporte de passageiros e cargas, gestão de frotas.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-sm mb-md">
                <BarChart />
              </div>
              <h4 className="text-white mb-sm">BCM Controle</h4>
              <p className="text-white-70 text-small">
                Governança, planejamento estratégico e desenvolvimento de novos projetos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSÃO, VISÃO E VALORES */}
      <section id="pilares" className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Nossos Pilares</h2>
            <p className="text-large text-white-70">
              Valores que guiam nossa trajetória rumo ao futuro sustentável
            </p>
          </div>
          
          <div className="grid grid-cols-3">
            <div className="card">
              <div className="icon-wrapper icon-wrapper-lg icon-wrapper-blue mx-auto mb-md">
                <Target />
              </div>
              <h3 className="text-white mb-md">Missão</h3>
              <p className="text-white-70 text-small">
                Promover o desenvolvimento sustentável por meio de soluções integradas em energia, infraestrutura, saúde e tecnologia, unindo inovação, eficiência e responsabilidade social.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-lg icon-wrapper-green mx-auto mb-md">
                <Eye />
              </div>
              <h3 className="text-white mb-md">Visão</h3>
              <p className="text-white-70 text-small">
                Ser referência nacional em negócios sustentáveis e integrados, conectando o mundo físico ao digital por meio de tecnologias que transformam energia, mobilidade e gestão.
              </p>
            </div>

            <div className="card">
              <div className="icon-wrapper icon-wrapper-lg icon-wrapper-blue mx-auto mb-md">
                <Heart />
              </div>
              <h3 className="text-white mb-md">Valores</h3>
              <p className="text-white-70 text-small">
                Sustentabilidade, inovação, transparência, excelência, responsabilidade social, integridade e colaboração.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMO O SOLA FUNCIONA */}
      <section id="como-funciona" className="section bg-black">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Como o SOLA Token Funciona</h2>
            <p className="text-large text-white-70">
              O SOLA Token conecta a geração de energia solar à blockchain Solana, garantindo transparência, liquidez e escalabilidade global para investidores.
            </p>
          </div>

          <div className="grid grid-cols-5">
            <div className="text-center">
              <div className="card">
                <div className="icon-wrapper icon-wrapper-green mx-auto mb-sm">
                  <Sun />
                </div>
                <h4 className="text-white mb-xs">Energia Gerada</h4>
                <p className="text-white-70 text-xs">
                  A usina solar de 1 MWp produz energia limpa continuamente.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="card">
                <div className="icon-wrapper icon-wrapper-blue mx-auto mb-sm">
                  <Coins />
                </div>
                <h4 className="text-white mb-xs">Tokenização</h4>
                <p className="text-white-70 text-xs">
                  Cada Wp é tokenizado e registrado na Solana blockchain.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="card">
                <div className="icon-wrapper mx-auto mb-sm">
                  <Users />
                </div>
                <h4 className="text-white mb-xs">Venda de Tokens</h4>
                <p className="text-white-70 text-xs">
                  Investidores globais compram SOLA Tokens com segurança.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="card">
                <div className="icon-wrapper mx-auto mb-sm">
                  <DollarSign />
                </div>
                <h4 className="text-white mb-xs">Receita Gerada</h4>
                <p className="text-white-70 text-xs">
                  A venda de energia gera receita real mensalmente.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="card" style={{borderColor: 'var(--color-green-neon)', borderWidth: '2px'}}>
                <div className="icon-wrapper icon-wrapper-green mx-auto mb-sm">
                  <TrendingUp />
                </div>
                <h4 className="text-white mb-xs">Retorno</h4>
                <p className="text-white-70 text-xs">
                  3% ao mês distribuídos aos holders de SOLA Token.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUATION & FINANCEIRO */}
      <section className="section bg-gradient">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Resultados Reais, Fundamentados em Ativos Reais</h2>
            <p className="text-large text-white-70">
              O projeto SOLA Token tem como base um parque solar de 1 MWp avaliado em R$ 6 milhões, com receita anual de R$ 1,5 milhão e lucro operacional de R$ 900 mil.
            </p>
          </div>

          <div className="grid grid-cols-3 mb-2xl">
            <div className="stats-card">
              <div className="stats-value">R$ 6M</div>
              <h4 className="stats-label">Valuation Ativo Físico</h4>
              <p className="stats-description">Parque solar de 1 MWp em operação</p>
            </div>

            <div className="stats-card">
              <div className="stats-value">R$ 1,5M</div>
              <h4 className="stats-label">Receita Anual</h4>
              <p className="stats-description">Geração comprovada de energia solar</p>
            </div>

            <div className="stats-card">
              <div className="stats-value">R$ 900K</div>
              <h4 className="stats-label">Lucro Operacional/Ano</h4>
              <p className="stats-description">Margem de 60% após custos</p>
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="card">
              <div className="flex items-center gap-sm mb-md">
                <div className="icon-wrapper icon-wrapper-sm icon-wrapper-blue">
                  <BarChart />
                </div>
                <h4 className="text-blue">Projeção Blockchain</h4>
              </div>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)'}}>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-blue" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">Valuation Projetado: R$ 15 a 17 milhões</span>
                </li>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-blue" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">ROI Real: 3% ao mês (distribuição mensal)</span>
                </li>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-blue" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">Liquidez global via exchanges descentralizadas</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <div className="flex items-center gap-sm mb-md">
                <div className="icon-wrapper icon-wrapper-sm icon-wrapper-green">
                  <Globe />
                </div>
                <h4 className="text-green">Diferenciais do Modelo</h4>
              </div>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)'}}>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-green" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">Acesso global sem barreiras geográficas</span>
                </li>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-green" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">Escalabilidade com novos parques solares</span>
                </li>
                <li className="flex items-start gap-sm">
                  <CheckCircle className="text-green" style={{width: '20px', height: '20px', flexShrink: 0, marginTop: '2px'}} />
                  <span className="text-white-70 text-small">Transparência total e auditoria pública na blockchain</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TOKENOMICS */}
      <section id="tokenomics" className="section bg-black">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Tokenomics do SOLA</h2>
            <p className="text-large text-white-70">
              O SOLA Token foi desenvolvido para unir geração de energia solar, impacto ESG e mercado blockchain global.
            </p>
          </div>

          <div className="grid grid-cols-2">
            <div className="card">
              <h3 className="text-white mb-lg">Estrutura do Token</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)'}}>
                <div className="flex-between pb-sm border-b">
                  <span className="text-white-50">Nome:</span>
                  <span className="text-white">SOLA Token</span>
                </div>
                <div className="flex-between pb-sm border-b">
                  <span className="text-white-50">Blockchain:</span>
                  <span className="text-blue">Solana (SPL)</span>
                </div>
                <div className="flex-between pb-sm border-b">
                  <span className="text-white-50">Supply Total:</span>
                  <span className="text-white">1.000.000 SOLA</span>
                </div>
                <div className="flex-between pb-sm border-b">
                  <span className="text-white-50">Lastro:</span>
                  <span className="text-white">1 SOLA = 1 Wp</span>
                </div>
                <div className="flex-between pb-sm border-b">
                  <span className="text-white-50">Preço Inicial:</span>
                  <span className="text-green">R$ 15,00 / token</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-white mb-lg">Distribuição</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)'}}>
                <div>
                  <div className="flex-between mb-xs">
                    <span className="text-white-70">Venda Pública</span>
                    <span className="text-white">70%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '70%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex-between mb-xs">
                    <span className="text-white-70">Equipe / Fundadores / Desenvolvimento</span>
                    <span className="text-white">15%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '15%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex-between mb-xs">
                    <span className="text-white-70">Reserva Operacional / Expansão</span>
                    <span className="text-white">10%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '10%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex-between mb-xs">
                    <span className="text-white-70">Liquidez & Marketing</span>
                    <span className="text-white">5%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '5%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESG - IMPACTO AMBIENTAL */}
      <section className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Energia Limpa Que Gera Impacto Positivo</h2>
            <p className="text-large text-white-70">
              O SOLA Token reforça o compromisso da BCM Electra em construir um futuro mais verde, eficiente e acessível.
            </p>
          </div>

          <div className="grid grid-cols-3 mb-2xl">
            <div className="stats-card">
              <div className="stats-value">1.200 t</div>
              <h4 className="stats-label">CO₂ Evitadas</h4>
              <p className="stats-description">
                1.200 toneladas de CO₂ evitadas por ano
              </p>
            </div>

            <div className="stats-card">
              <div className="stats-value">125 MWh</div>
              <h4 className="stats-label">Energia Limpa</h4>
              <p className="stats-description">
                125 MWh de energia limpa gerados mensalmente
              </p>
            </div>

            <div className="stats-card">
              <div className="stats-value">R$ 150K</div>
              <h4 className="stats-label">Créditos de Carbono</h4>
              <p className="stats-description">
                Até R$ 150.000/ano em créditos de carbono
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="card" style={{display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-md)', padding: 'var(--spacing-lg) var(--spacing-xl)'}}>
              <div className="icon-wrapper icon-wrapper-lg icon-wrapper-green">
                <Leaf />
              </div>
              <div className="text-left">
                <h4 className="text-white mb-xs">Compromisso ESG</h4>
                <p className="text-white-70 text-small">
                  Alinhado com as metas globais de sustentabilidade e práticas ESG
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="section bg-black">
        <div className="container">
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Roadmap de Expansão</h2>
            <p className="text-large text-white-70">
              Nosso plano estratégico de crescimento e expansão global
            </p>
          </div>

          <div className="grid grid-cols-4">
            <div className="card">
              <div className="badge badge-green mb-md">
                <span>2025</span>
              </div>
              <h4 className="text-white mb-md">Lançamento</h4>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                <li className="text-white-70 text-small">• Lançamento do SOLA Token</li>
                <li className="text-white-70 text-small">• Operação do parque solar de 1 MWp</li>
              </ul>
            </div>

            <div className="card">
              <div className="badge badge-blue mb-md">
                <span>2026</span>
              </div>
              <h4 className="text-white mb-md">Expansão</h4>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                <li className="text-white-70 text-small">• Ampliação para 3 MWp de capacidade instalada</li>
              </ul>
            </div>

            <div className="card">
              <div className="badge mb-md">
                <span>2027</span>
              </div>
              <h4 className="text-white mb-md">América Latina</h4>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                <li className="text-white-70 text-small">• Entrada em mercados latino-americanos</li>
              </ul>
            </div>

            <div className="card">
              <div className="badge badge-green mb-md">
                <span>2028</span>
              </div>
              <h4 className="text-white mb-md">Estados Unidos</h4>
              <ul style={{listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                <li className="text-white-70 text-small">• Expansão para os EUA</li>
                <li className="text-white-70 text-small">• Listagens internacionais e presença global</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section bg-gradient">
        <div className="container">
          <div className="text-center">
            <div className="cta-logo-container">
              {/* Background Orbs */}
              <div className="cta-logo-bg-orb cta-logo-bg-orb-1"></div>
              <div className="cta-logo-bg-orb cta-logo-bg-orb-2"></div>
              
              {/* Rotating Glow Ring */}
              <div className="cta-logo-ring"></div>
              
              {/* Logo with Float Animation */}
              <div className="cta-logo-wrapper">
                <img
                  src={solaLogo}
                  alt="SOLA Token"
                  className="cta-logo"
                />
              </div>
            </div>

            <h2 className="text-white mb-lg">Invista no Futuro da Energia Limpa</h2>
            <p className="text-large text-white-70 max-w-4xl mx-auto mb-2xl">
              Participe da transição energética com um token lastreado em um ativo real, sustentável e de alto impacto.
            </p>

            <div className="flex gap-md justify-center flex-col-mobile">
              <button className="btn btn-primary btn-lg">
                Comprar Tokens
              </button>
              <a href="https://wa.me/5511910950023" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
                Falar com o Time
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="section bg-black">
        <div className="container" style={{maxWidth: '56rem'}}>
          <div className="section-header">
            <div className="accent-line mx-auto mb-md"></div>
            <h2>Fale Conosco</h2>
            <p className="text-large text-white-70">
              Entre em contato para saber mais sobre o projeto, investimentos e oportunidades.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)'}}>
            <div className="form-row">
              <div>
                <label className="label">Nome Completo</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label className="label">País</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Brasil"
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="label">Valor de Investimento</label>
                <input
                  type="text"
                  className="input"
                  placeholder="R$ 10.000"
                  value={formData.investment}
                  onChange={(e) => setFormData({...formData, investment: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Mensagem</label>
              <textarea
                className="input"
                placeholder="Digite sua mensagem..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows={5}
                style={{resize: 'vertical', minHeight: '120px'}}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{width: '100%'}} disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              <ArrowRight style={{marginLeft: '0.5rem', width: '20px', height: '20px'}} />
            </button>
          </form>

          <div className="grid grid-cols-3 mt-2xl">
            <div className="flex-center flex-col gap-sm">
              <div className="icon-wrapper icon-wrapper-sm icon-wrapper-blue">
                <Mail />
              </div>
              <div className="text-center">
                <div className="text-white-50 text-small mb-xs">Email</div>
                <div className="text-white text-small">bcmsolaenergy@gmail.com</div>
              </div>
            </div>

            <div className="flex-center flex-col gap-sm">
              <div className="icon-wrapper icon-wrapper-sm icon-wrapper-green">
                <Phone />
              </div>
              <div className="text-center">
                <div className="text-white-50 text-small mb-xs">Telefone</div>
                <div className="text-white text-small">+55 11 91095-0023</div>
              </div>
            </div>

            <div className="flex-center flex-col gap-sm">
              <div className="icon-wrapper icon-wrapper-sm">
                <MapPin />
              </div>
              <div className="text-center">
                <div className="text-white-50 text-small mb-xs">Localização</div>
                <div className="text-white text-small">Bahia, Brasil</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <a href="#" className="header-logo mb-md">
                <img src={solaLogo} alt="SOLA Token" style={{width: '40px', height: '40px'}} />
                <div className="header-logo-text">
                  <h4 style={{marginBottom: 0, color: 'var(--color-white)'}}>SOLA TOKEN</h4>
                </div>
              </a>
              <p className="text-small" style={{color: 'var(--color-gray-400)'}}>
                Energia solar tokenizada na blockchain Solana. O futuro da energia descentralizada.
              </p>
            </div>

            <div className="footer-section">
              <h4>Produto</h4>
              <ul className="footer-links">
                <li><a href="#como-funciona">Como Funciona</a></li>
                <li><a href="#tokenomics">Tokenomics</a></li>
                <li><a href="#roadmap">Roadmap</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Empresa</h4>
              <ul className="footer-links">
                <li><a href="#pilares">Sobre Nós</a></li>
                <li><a href="#grupo-bcm">Grupo BCM</a></li>
                <li><a href="#contato">Contato</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Comunidade</h4>
              <ul className="footer-links">
                <li>
                  <a href="https://x.com/bcm_solaenergy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-xs">
                    <Twitter style={{width: '16px', height: '16px'}} />
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/sola_token/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-xs">
                    <Instagram style={{width: '16px', height: '16px'}} />
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/5511910950023" target="_blank" rel="noopener noreferrer" className="flex items-center gap-xs">
                    <MessageCircle style={{width: '16px', height: '16px'}} />
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2025 SOLA Token. All rights reserved. Powered by BCM Electra.
            </p>
            <div className="footer-social">
              <a href="#" className="text-small" style={{color: 'var(--color-gray-500)'}}>Política de Privacidade</a>
              <span style={{color: 'var(--color-gray-600)'}}>•</span>
              <a href="#" className="text-small" style={{color: 'var(--color-gray-500)'}}>Política de Cookies</a>
            </div>
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}