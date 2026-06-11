import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <p className="hero-subtitle">Bonjour, je suis</p>

        <h1 className="hero-title">
          Imane Imziline
        </h1>

        <h2 className="hero-role">
          Développeuse Full Stack
        </h2>

        <p className="hero-description">
          Je transforme les idées en applications web modernes,
          performantes et intuitives avec React, Next.js et TypeScript.
        </p>

        <div className="button-group">
          <Link
            href="/portfolio"
            className="btn-primary"
          >
            Voir mes projets →
          </Link>

          <Link
            href="/contact"
            className="btn-secondary"
          >
            Me contacter
          </Link>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>4+</h3>
            <p>Projets Réalisés</p>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat-card">
            <h3>2+</h3>
            <p>Ans d apprentissage</p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-projects">
        <h2>Projets à la Une</h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>FilmVault</h3>

            <p>
              Application dédiée à la découverte et
              l exploration de films.
            </p>

            <Link
              href="https://github.com/imaneimziline2-netizen/filmVault"
              target="_blank"
            >
              Voir sur GitHub
            </Link>
          </div>

          <div className="project-card">
            <h3>Gestion des Factures</h3>

            <p>
              Application de gestion et suivi des
              factures et paiements.
            </p>

            <Link
              href="https://github.com/imaneimziline2-netizen/gestion-des-factures-"
              target="_blank"
            >
              Voir sur GitHub
            </Link>
          </div>

          <div className="project-card">
            <h3>Crowdfunder</h3>

            <p>
              Plateforme de financement participatif
              pour soutenir différents projets.
            </p>

            <Link
              href="https://github.com/imaneimziline2-netizen/Crowdfunder"
              target="_blank"
            >
              Voir sur GitHub
            </Link>
          </div>

        </div>
      </section>

      {/* Technologies */}
      <section className="tech-section">
        <h2>Technologies Principales</h2>

        <div className="tech-badges">
          <span>⚛️ React</span>
          <span>▲ Next.js</span>
          <span>📘 TypeScript</span>
          <span>🟢 Node.js</span>
          <span>🐙 GitHub</span>
          <span>🎨 CSS</span>
        </div>
      </section>
    </main>
  );
}