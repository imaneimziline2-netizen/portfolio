import { Skill } from "../types/skill";

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({
  skill,
}: SkillBadgeProps) {
  return (
    <div className="skill-card">
      <div>{skill.icon}</div>

      <div>{skill.name}</div>

      <div>{skill.level}</div>
    </div>
  );
}