import { Card, Tag } from 'antd'
import {
  CodeOutlined,
  ConsoleSqlOutlined,
  RobotOutlined,
  CloudServerOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
} from '@ant-design/icons'
import { skills, type SkillCategory } from '../data/resume'
import Reveal from './Reveal'
import './Skills.css'

const iconMap: Record<string, React.ReactNode> = {
  Code: <CodeOutlined />,
  Console: <ConsoleSqlOutlined />,
  Robot: <RobotOutlined />,
  CloudServer: <CloudServerOutlined />,
  Thunderbolt: <ThunderboltOutlined />,
  Database: <DatabaseOutlined />,
}

function SkillCard({ skill, index }: { skill: SkillCategory; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <Card
        className="skill-card"
        variant="borderless"
        hoverable
      >
        <div className="skill-card-top">
          <span
            className="skill-icon"
            style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
          >
            {iconMap[skill.icon]}
          </span>
          <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="skill-title">{skill.title}</h3>
        <p className="skill-desc">{skill.description}</p>
        <div className="skill-tags">
          {skill.tags.map((tag) => (
            <Tag key={tag} className="skill-tag">
              {tag}
            </Tag>
          ))}
        </div>
      </Card>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <Reveal className="section-header">
          <h2 className="section-title">技能栈</h2>
          <p className="section-subtitle">后端开发 · AI 应用 · 部署运维 · 工程效率</p>
        </Reveal>

        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <SkillCard key={skill.title} skill={skill} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
