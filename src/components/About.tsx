import { Card, Tag } from 'antd'
import {
  ReadOutlined,
  TrophyOutlined,
  AimOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons'
import { education, evaluations, personal } from '../data/resume'
import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="section-inner">
        <Reveal className="section-header">
          <h2 className="section-title">关于我</h2>
          <p className="section-subtitle">教育背景 · 求职意向 · 个人优势</p>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={0.1} className="about-col-left">
            <Card className="about-card" variant="borderless">
              <div className="about-card-head">
                <span className="about-card-icon">
                  <ReadOutlined />
                </span>
                <h3 className="about-card-title">教育经历</h3>
              </div>
              <div className="about-edu">
                <div className="about-edu-school">{education.school}</div>
                <div className="about-edu-meta">
                  <span>{education.major}</span>
                  <span className="about-dot">·</span>
                  <span>{education.degree}</span>
                  <span className="about-dot">·</span>
                  <span>{education.grade}</span>
                </div>
                <div className="about-edu-row">
                  <span className="about-edu-period">{education.period}</span>
                  <Tag className="about-gpa-tag">{education.gpa}</Tag>
                </div>
              </div>

              <div className="about-card-head" style={{ marginTop: 28 }}>
                <span className="about-card-icon">
                  <TrophyOutlined />
                </span>
                <h3 className="about-card-title">在校荣誉</h3>
              </div>
              <div className="about-honors">
                {education.honors.map((honor) => (
                  <Tag key={honor} className="about-honor-tag">
                    {honor}
                  </Tag>
                ))}
              </div>

              <div className="about-card-head" style={{ marginTop: 28 }}>
                <span className="about-card-icon">
                  <AimOutlined />
                </span>
                <h3 className="about-card-title">求职意向</h3>
              </div>
              <p className="about-position">{personal.position}</p>
            </Card>
          </Reveal>

          <Reveal delay={0.2} className="about-col-right">
            <h3 className="about-eval-title">自我评价</h3>
            <div className="about-eval-list">
              {evaluations.map((ev, idx) => (
                <Reveal key={ev.title} delay={0.3 + idx * 0.1}>
                  <Card className="about-eval-card" variant="borderless">
                    <div className="about-eval-head">
                      <CheckCircleOutlined className="about-eval-check" />
                      <h4 className="about-eval-name">{ev.title}</h4>
                    </div>
                    <p className="about-eval-content">{ev.content}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
