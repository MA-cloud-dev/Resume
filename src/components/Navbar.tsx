import { useEffect, useState } from 'react'
import { Dropdown, type MenuProps } from 'antd'
import { MenuOutlined, GithubOutlined } from '@ant-design/icons'
import { navLinks, personal } from '../data/resume'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeKey, setActiveKey] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = navLinks.map((l) => document.getElementById(l.key))
      const offset = 100
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i]
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveKey(navLinks[i].key)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (key: string) => {
    setMobileOpen(false)
    document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' })
  }

  const mobileMenuItems: MenuProps['items'] = navLinks.map((l) => ({
    key: l.key,
    label: l.label,
    onClick: () => handleClick(l.key),
  }))

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => handleClick('hero')}>
          <span className="navbar-logo-icon">MA</span>
          <span className="navbar-logo-text">{personal.name}</span>
        </button>

        <nav className="navbar-desktop">
          {navLinks.map((link) => (
            <button
              key={link.key}
              className={`nav-link ${activeKey === link.key ? 'nav-link-active' : ''}`}
              onClick={() => handleClick(link.key)}
            >
              {link.label}
            </button>
          ))}
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
            aria-label="GitHub 主页"
          >
            <GithubOutlined />
          </a>
        </nav>

        <div className="navbar-mobile">
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
            aria-label="GitHub 主页"
          >
            <GithubOutlined />
          </a>
          <Dropdown
            menu={{ items: mobileMenuItems }}
            trigger={['click']}
            open={mobileOpen}
            onOpenChange={setMobileOpen}
            placement="bottomRight"
          >
            <button className="navbar-hamburger" aria-label="打开菜单">
              <MenuOutlined />
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  )
}
