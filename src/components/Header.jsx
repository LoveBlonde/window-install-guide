import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { to: '/', label: '홈', end: true },
  { to: '/requirements', label: '준비물' },
  { to: '/create-usb', label: 'USB 만들기' },
  { to: '/bios', label: 'BIOS 설정' },
  { to: '/install', label: '설치 과정' },
  { to: '/post-install', label: '설치 후' },
  { to: '/troubleshoot', label: '문제 해결' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container bar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-logo">W</span>
          <span>윈도우 설치 가이드</span>
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(o => !o)} aria-label="메뉴 열기">
          {open ? '닫기' : '메뉴'}
        </button>
        <nav className={`nav ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => isActive ? 'active' : ''}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
