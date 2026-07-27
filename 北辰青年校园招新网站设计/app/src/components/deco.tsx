import { Link, NavLink, useLocation } from 'react-router'
import { useEffect, type ReactNode } from 'react'

/* ---------- 小装饰 ---------- */

export function Tape({ className = '', color = '' }: { className?: string; color?: string }) {
  return <span aria-hidden className={`tape ${color} ${className}`} />
}

export function PaperCard({
  children,
  className = '',
  rotate = 0,
  tapeColor = '',
  tapeClass = '-top-3 left-1/2 -translate-x-1/2 -rotate-3',
}: {
  children: ReactNode
  className?: string
  rotate?: number
  tapeColor?: string
  tapeClass?: string
}) {
  return (
    <div className={`paper-card ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <Tape color={tapeColor} className={tapeClass} />
      {children}
    </div>
  )
}

export function SectionTitle({
  kicker,
  title,
  center = true,
}: {
  kicker?: string
  title: ReactNode
  center?: boolean
}) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      {kicker && (
        <span className="sticker inline-block px-4 py-1 text-sm font-bold text-[#0e7fb8] rotate-[-2deg] mb-4">
          {kicker}
        </span>
      )}
      <h2 className="font-hand text-3xl md:text-5xl text-white drop-shadow-[0_3px_0_rgba(10,80,125,.45)]">
        {title}
      </h2>
    </div>
  )
}

/* ---------- 手绘小图标（SVG doodle） ---------- */

export function SunDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="#ffd23f" strokeWidth="5" strokeLinecap="round">
      <circle cx="50" cy="50" r="20" fill="#ffd23f" stroke="#fff" strokeWidth="4" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4
        const x1 = 50 + Math.cos(a) * 30
        const y1 = 50 + Math.sin(a) * 30
        const x2 = 50 + Math.cos(a) * 42
        const y2 = 50 + Math.sin(a) * 42
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" />
      })}
    </svg>
  )
}

export function StarDoodle({ className = '', color = '#ffd23f' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill={color} stroke="#fff" strokeWidth="3">
      <path d="M30 6 L36 22 L53 22 L40 33 L45 50 L30 40 L15 50 L20 33 L7 22 L24 22 Z" strokeLinejoin="round" />
    </svg>
  )
}

export function PlaneDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 30 L92 8 L58 52 L46 34 Z" fill="#fff" stroke="#0e7fb8" />
      <path d="M46 34 L92 8" stroke="#0e7fb8" />
      <path d="M4 46 Q 24 52 40 50" stroke="#fff" strokeDasharray="6 8" />
    </svg>
  )
}

export function SparkleDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
      <path d="M30 8 v14 M30 38 v14 M8 30 h14 M38 30 h14" />
    </svg>
  )
}

/* ---------- 导航与页脚 ---------- */

const NAV = [
  { to: '/', label: '首页' },
  { to: '/cases', label: '真实案例' },
  { to: '/join', label: '报名与答疑' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="paper-card flex items-center justify-between gap-3 px-4 py-3 md:px-6 rotate-[-0.4deg]">
          <Tape className="-top-3 left-8 -rotate-6 w-16" color="tape-blue" />
          <Link to="/" className="flex items-center gap-2">
            <span className="num-chip px-2.5 py-1 text-white text-lg leading-none" style={{ background: '#1b9bd7' }}>
              北
            </span>
            <span className="font-hand text-xl md:text-2xl text-[#0e7fb8]">北辰青年 · 校园团队</span>
          </Link>
          <nav className="flex items-center gap-1 md:gap-2">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `font-hand text-base md:text-lg px-3 md:px-4 py-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-[#1b9bd7] text-white shadow-[0_3px_0_rgba(10,80,125,.35)] rotate-[-1deg]'
                      : 'text-[#17456b] hover:bg-[#e3f3fd] hover:rotate-1'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 pb-10 px-4">
      <div className="mx-auto max-w-4xl text-center">
        <div className="dashed-line w-full mb-8 opacity-70" />
        <p className="font-hand text-2xl text-white drop-shadow-[0_2px_0_rgba(10,80,125,.4)]">
          在每所学校，让行动被看见，让成长被点亮
        </p>
        <p className="mt-3 text-sm text-white/85">
          北辰青年 · 2026 校园团队招新 ｜ 本页面案例数据来自历史资料，均已标注年份
        </p>
      </div>
    </footer>
  )
}

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
