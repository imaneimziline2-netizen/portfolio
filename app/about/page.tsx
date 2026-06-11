import { JSX } from "react/jsx-runtime";
export default function About(): JSX.Element {
  return (
    <main>
      <section className="about-section">
        <div className="about-header">
          <h1>À propos de moi</h1>
          <h2>Imane Imziline</h2>
        </div>
        <div className="about-content">
          <div className="bio">
            <p>
              Je suis une développeuse Full Stack passionnée par le développement web 
              et les nouvelles technologies. J&apos;aime créer des applications modernes, 
              performantes et centrées sur l&apos;expérience utilisateur.
            </p>
          </div>
          
          <h3 className="category-title">🎓 Formation</h3>
          <div className="timeline-item">
            <h4>Développement Digital</h4>
            <p className="company">OFPPT</p>
            <p className="date">2023 - 2025</p>
            <p>Formation complète en développement Full Stack.</p>
          </div>

          <h3 className="category-title">💼 Expérience</h3>
          <div className="timeline-item">
            <h4>Stage Frontend Developer</h4>
            <p className="company">Entreprise XYZ</p>
            <p className="date">2025</p>
            <p>Développement d&apos;interfaces web modernes avec React et Next.js.</p>
          </div>
        </div>
      </section>
    </main>
  );
}