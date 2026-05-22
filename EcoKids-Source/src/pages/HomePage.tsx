import { ArrowRight, Eye, Leaf, ShieldCheck, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import ecoPlanet from '../assets/eco-planet.svg';
import { Card } from '../components/Card';
import { PageLayout } from '../components/PageLayout';
import { navigationItems } from '../data/navigation';

const homeSpeechText = [
  'Eco Kids é um projeto educativo que ensina crianças a cuidar do planeta.',
  'O site tem oficinas, jogos e dicas simples sobre sustentabilidade.',
  'Ele foi criado com tecnologias modernas para funcionar de forma rápida, bonita e acessível.',
  'Depois de carregado, pode funcionar sem internet.',
  'A leitura em voz alta ajuda crianças com dificuldade de leitura ou deficiência visual.'
].join(' ');

export function HomePage() {
  const pageLinks = navigationItems.filter((item) => item.path !== '/');

  return (
    <PageLayout
      eyebrow="Educação ambiental infantil"
      title="Eco Kids"
      subtitle="Aprender a cuidar do planeta pode ser simples, colorido e divertido."
      icon={<Leaf size={36} />}
      speechText={homeSpeechText}
    >
      <section className="home-hero" aria-label="Apresentação do Eco Kids">
        <div className="home-hero-copy">
          <h2>Um site para aprender brincando</h2>
          <p>
            Eco Kids ensina sustentabilidade para crianças de 5 a 7 anos com
            atividades curtas, jogo educativo, imagens amigáveis e botões
            grandes.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/jogos">
              <span>Jogar agora</span>
              <ArrowRight aria-hidden="true" size={22} />
            </Link>
            <Link className="button button-secondary" to="/oficinas">
              <span>Ver oficinas</span>
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustração de um planeta feliz">
          <img src={ecoPlanet} alt="Planeta feliz com folhas e cores alegres" />
        </div>
      </section>

      <section className="info-grid" aria-label="Informações do projeto">
        <Card className="info-card">
          <ShieldCheck aria-hidden="true" size={34} />
          <h2>Como foi feito</h2>
          <p>
            O site foi montado com partes reutilizáveis, como blocos de montar.
            Isso deixa o projeto organizado, rápido e fácil de apresentar.
          </p>
        </Card>
        <Card className="info-card">
          <Leaf aria-hidden="true" size={34} />
          <h2>Tecnologias usadas</h2>
          <p>
            Foram usadas ferramentas modernas como React, Vite e TypeScript para
            criar uma experiência bonita, leve e responsiva.
          </p>
        </Card>
        <Card className="info-card">
          <WifiOff aria-hidden="true" size={34} />
          <h2>Funciona offline</h2>
          <p>
            Depois de aberto, o site guarda os arquivos principais no navegador
            para continuar funcionando mesmo sem internet.
          </p>
        </Card>
        <Card className="info-card">
          <Eye aria-hidden="true" size={34} />
          <h2>Acessível para mais crianças</h2>
          <p>
            Há leitura em voz alta, contraste forte, foco visível, textos curtos
            e botões grandes para facilitar a navegação.
          </p>
        </Card>
      </section>

      <section className="route-grid" aria-labelledby="routes-title">
        <div className="section-heading">
          <p className="eyebrow">Escolha uma aventura</p>
          <h2 id="routes-title">Para onde vamos agora?</h2>
        </div>
        <div className="route-cards">
          {pageLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link className="route-card" to={item.path} key={item.path}>
                <Icon aria-hidden="true" size={34} />
                <span>{item.label}</span>
                <p>{item.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </PageLayout>
  );
}
