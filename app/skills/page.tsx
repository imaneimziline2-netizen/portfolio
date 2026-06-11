import SkillBadge from "../../components/SkillCard";
import { skills } from "../../data/skills";

export default function Skills() {
  const frontendSkills = skills.filter(
    (skill) => skill.category === "Frontend"
  );

  const backendSkills = skills.filter(
    (skill) => skill.category === "Backend"
  );

  const toolSkills = skills.filter(
    (skill) => skill.category === "Tools"
  );

  return (
    <main>
      <section className="skills-section">
        <div className="skills-header">
          <h1>Compétences Techniques</h1>
          <h2>Mes Technologies</h2>
          <p>Les technologies que j utilise au quotidien.</p>
        </div>

        <div className="skills-category">
          <h3 className="category-title">🎨 Frontend</h3>

          <div className="skills-grid">
            {frontendSkills.map((skill) => (
              <SkillBadge
                key={skill.name}
                skill={skill}
              />
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h3 className="category-title">⚙️ Backend & API</h3>

          <div className="skills-grid">
            {backendSkills.map((skill) => (
              <SkillBadge
                key={skill.name}
                skill={skill}
              />
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h3 className="category-title">🛠️ Outils & DevOps</h3>

          <div className="skills-grid">
            {toolSkills.map((skill) => (
              <SkillBadge
                key={skill.name}
                skill={skill}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}