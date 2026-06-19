import { Card, Tag, Button } from 'antd'
import {
  GithubOutlined,
  LinkOutlined,
  CheckCircleFilled,
} from '@ant-design/icons'
import { projects, type Project } from '../data/resume'
import Reveal from './Reveal'
import './Projects.css'

function ProjectItem({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.1}>
      <Card
        className="project-card"
        variant="borderless"
        style={{ '--project-accent': project.accent } as React.CSSProperties}
      >
        <div className="project-layout">
          <div className="project-main">
            <div className="project-header">
              <span className="project-badge">项目 {String(index + 1).padStart(2, '0')}</span>
              <span className="project-period mono">{project.period}</span>
            </div>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="project-tech">
              {project.techStack.map((tech) => (
                <Tag key={tech} className="project-tech-tag">
                  {tech}
                </Tag>
              ))}
            </div>

            <div className="project-resp">
              <h4 className="project-resp-title">核心职责</h4>
              <ul className="project-resp-list">
                {project.responsibilities.map((resp, i) => (
                  <li key={i} className="project-resp-item">
                    <CheckCircleFilled className="project-resp-icon" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-actions">
              <Button
                type="primary"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<GithubOutlined />}
                className="project-btn-primary"
              >
                GitHub 源码
              </Button>
              <Button
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<LinkOutlined />}
                className="project-btn-demo"
              >
                {project.demo}
              </Button>
            </div>
          </div>

          <div className="project-metrics">
            <div className="project-metrics-head">
              <span className="project-metrics-label">关键指标</span>
              <span className="project-metrics-line" />
            </div>
            <div className="project-metrics-grid">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="project-metric">
                  <div className="project-metric-value">{metric.value}</div>
                  <div className="project-metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="section-inner">
        <Reveal className="section-header">
          <h2 className="section-title">项目展示</h2>
          <p className="section-subtitle">完整交付闭环 · 量化数据支撑 · 可复现实验</p>
        </Reveal>

        <div className="project-list">
          {projects.map((project, idx) => (
            <ProjectItem key={project.name} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
