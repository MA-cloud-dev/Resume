import { GithubOutlined, MailOutlined } from '@ant-design/icons'
import { personal } from '../data/resume'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">MA</span>
            <div className="footer-brand-text">
              <span className="footer-name">{personal.name}</span>
              <span className="footer-position">{personal.position}</span>
            </div>
          </div>

          <div className="footer-links">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubOutlined />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="邮箱">
              <MailOutlined />
            </a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} {personal.name}. 保留所有权利.
          </span>
          <span className="footer-built">
            使用 React + Ant Design 构建
          </span>
        </div>
      </div>
    </footer>
  )
}
