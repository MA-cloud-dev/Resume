import { Button } from 'antd'
import {
  ArrowDownOutlined,
  ArrowRightOutlined,
  GithubOutlined,
  MailOutlined,
} from '@ant-design/icons'
import { motion } from 'framer-motion'
import { personal } from '../data/resume'
import heroIllustration from '../assets/hero-ai-engineer.png'
import './Hero.css'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-scribble hero-scribble-1" />
        <span className="hero-scribble hero-scribble-2" />
        <span className="hero-spark hero-spark-1" />
        <span className="hero-spark hero-spark-2" />
      </div>

      <motion.div
        className="hero-panel"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-copy" variants={item}>
          <span className="hero-badge mono">{personal.github}</span>
          <p className="hero-greeting">你好,我是</p>
          <h1 className="hero-name">{personal.name}</h1>
          <h2 className="hero-position">{personal.position}</h2>
          <p className="hero-tagline">{personal.tagline}</p>

          <div className="hero-actions">
            <Button
              type="primary"
              size="large"
              onClick={() => scrollTo('projects')}
              className="hero-btn-primary"
              icon={<ArrowRightOutlined />}
              iconPosition="end"
            >
              查看项目作品
            </Button>
            <Button
              size="large"
              onClick={() => scrollTo('contact')}
              className="hero-btn-secondary"
            >
              联系我
            </Button>
          </div>

          <div className="hero-links">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link"
              aria-label="GitHub"
            >
              <GithubOutlined />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${personal.email}`} className="hero-link" aria-label="邮箱">
              <MailOutlined />
              <span>邮箱</span>
            </a>
          </div>
        </motion.div>

        <motion.div className="hero-visual" variants={item}>
          <span className="hero-corner" aria-hidden="true" />
          <img src={heroIllustration} alt="后端开发与 AI 应用工程化插画" />
        </motion.div>
      </motion.div>

      <div className="hero-trust mono" aria-label="核心能力">
        <span>Go Backend</span>
        <span>RAG / Agent</span>
        <span>Docker Deploy</span>
        <span>Monitoring</span>
      </div>

      <button
        className="hero-scroll"
        onClick={() => scrollTo('about')}
        aria-label="向下滚动"
      >
        <ArrowDownOutlined />
      </button>
    </section>
  )
}
