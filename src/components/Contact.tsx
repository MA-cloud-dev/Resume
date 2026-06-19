import { Card, Button, message } from 'antd'
import {
  PhoneOutlined,
  MailOutlined,
  GithubOutlined,
  CopyOutlined,
} from '@ant-design/icons'
import { personal } from '../data/resume'
import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  const [messageApi, contextHolder] = message.useMessage()

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => messageApi.success(`已复制${label}`))
      .catch(() => messageApi.error('复制失败,请手动选择复制'))
  }

  const contacts = [
    {
      icon: <PhoneOutlined />,
      label: '电话',
      value: personal.phone,
      display: personal.phone,
      action: () => copyToClipboard(personal.phone, '电话号码'),
      actionText: '复制号码',
      href: `tel:${personal.phone}`,
    },
    {
      icon: <MailOutlined />,
      label: '邮箱',
      value: personal.email,
      display: personal.email,
      action: () => copyToClipboard(personal.email, '邮箱地址'),
      actionText: '复制邮箱',
      href: `mailto:${personal.email}`,
    },
    {
      icon: <GithubOutlined />,
      label: 'GitHub',
      value: personal.github,
      display: personal.github,
      action: undefined,
      actionText: '访问主页',
      href: personal.githubUrl,
    },
  ]

  return (
    <section id="contact" className="section">
      {contextHolder}
      <div className="section-inner">
        <Reveal className="section-header">
          <h2 className="section-title">联系方式</h2>
          <p className="section-subtitle">期待与你交流合作</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="contact-cta">
            <h3 className="contact-cta-title">感谢你的浏览</h3>
            <p className="contact-cta-text">
              如果你对我的项目经历或技能背景感兴趣,欢迎通过以下方式与我联系。
              <br />
              我目前正在寻找后端开发实习机会,期待与你共同探讨技术。
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          {contacts.map((c, idx) => (
            <Reveal key={c.label} delay={0.2 + idx * 0.1}>
              <Card className="contact-card" variant="borderless" hoverable>
                <a
                  href={c.href}
                  target={c.label === 'GitHub' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-icon">{c.icon}</span>
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-value mono">{c.display}</span>
                </a>
                {c.action ? (
                  <Button
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={c.action}
                    className="contact-btn"
                  >
                    {c.actionText}
                  </Button>
                ) : (
                  <Button
                    size="small"
                    type="primary"
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-btn"
                  >
                    {c.actionText}
                  </Button>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
