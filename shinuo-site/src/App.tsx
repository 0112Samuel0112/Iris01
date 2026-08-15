import { useEffect, useRef, useState, useCallback } from 'react'
import { X } from 'lucide-react'

/* ---------------- Brand constants ---------------- */
const CREAM = '#f5f0ea' // warm off-white page background
const INK = '#1e1915' // deep espresso — preloader + nav default
const DARK = '#14110e' // near-black — dark statement / gallery / footer

const FULL_TEXT = 'SRNO世诺' // 6 glyphs typed by the preloader
const CHAR_INTERVAL = 140
const TYPE_START = 600
const LIFT_AT = TYPE_START + FULL_TEXT.length * CHAR_INTERVAL + 700 // 2140ms

const PRODUCT_IMG = '/images/p7_cut.png' // floating product (cut-out wooden door, transparent bg)
const HERO_BG = '/images/p2.jpg' // hero background texture (door + wall scene)
const GALLERY = ['/images/p2_crop.jpg', '/images/p7_crop.jpg', '/images/p1_crop.jpg', '/images/p4_crop.jpg', '/images/p8_crop.jpg']

const TICKER_TEXT = 'SRNO 世诺   '.repeat(6)

const NAV_LINKS = [
  { label: '门墙柜', href: '#top' },
  { label: '工艺', href: '#craft' },
  { label: '案例', href: '#work' },
  { label: '联系', href: '#contact' },
]

const STATS: { label: string; end?: number; suffix?: string; value?: string }[] = [
  { end: 12600, suffix: '㎡', label: '现代化厂区规模' },
  { value: '多项', label: '品牌知识产权' },
  { value: '全链路', label: '一站式落地服务' },
]

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))
const smoothstep = (t: number) => t * t * (3 - 2 * t)

/* ---------------- CountUp (stat number) ---------------- */
function CountUp({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true
            const start = performance.now()
            const tick = (now: number) => {
              const p = clamp01((now - start) / duration)
              const eased = 1 - Math.pow(1 - p, 3)
              setVal(Math.round(eased * end))
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            io.disconnect()
          }
        })
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

/* ---------------- App ---------------- */
export default function App() {
  // preloader / intro state
  const [typedCount, setTypedCount] = useState(0)
  const [cursorVisible, setCursorVisible] = useState(true)
  const [lifting, setLifting] = useState(false)
  const [liftDone, setLiftDone] = useState(false)
  const [heroVisible, setHeroVisible] = useState(false)

  // nav
  const [navOnDark, setNavOnDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const navColor = navOnDark ? '#ffffff' : INK

  // refs
  const heroRef = useRef<HTMLElement>(null)
  const darkRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const houseWrapRef = useRef<HTMLDivElement>(null)
  const houseInnerRef = useRef<HTMLDivElement>(null)
  const productImgRef = useRef<HTMLImageElement>(null)

  /* ---------- preloader timeline ---------- */
  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = []
    for (let i = 0; i < FULL_TEXT.length; i++) {
      timeouts.push(setTimeout(() => setTypedCount(i + 1), TYPE_START + i * CHAR_INTERVAL))
    }
    timeouts.push(setTimeout(() => setCursorVisible(false), LIFT_AT - 150))
    timeouts.push(setTimeout(() => setLifting(true), LIFT_AT))
    timeouts.push(setTimeout(() => setHeroVisible(true), LIFT_AT + 1300))
    timeouts.push(setTimeout(() => setLiftDone(true), LIFT_AT + 2100))
    return () => timeouts.forEach(clearTimeout)
  }, [])

  /* ---------- scroll-driven product position ---------- */
  const updateHousePosition = useCallback(() => {
    const wrap = houseWrapRef.current
    const img = productImgRef.current
    const hero = heroRef.current
    const dark = darkRef.current
    if (!wrap || !img || !hero || !dark) return

    const vw = window.innerWidth
    const vh = window.innerHeight
    const heroRect = hero.getBoundingClientRect()
    const darkRect = dark.getBoundingClientRect()

    const baseW = img.offsetWidth || 360
    const imgH = img.offsetHeight || 700

    const triggerPoint = -(heroRect.height * 0.3)
    const endPoint = heroRect.top - (darkRect.bottom - vh)
    const progress = clamp01((heroRect.top - triggerPoint) / (endPoint - triggerPoint))

    const t = smoothstep(smoothstep(progress))

    const isMobile = vw < 1024
    const startX = (vw - baseW) / 2
    const startY = vh - imgH
    const finalScale = isMobile ? 1.15 : 1.3
    const finalX = isMobile ? (vw - baseW * finalScale) / 2 : vw * 0.02
    const finalY = darkRect.bottom - imgH * finalScale + (isMobile ? 60 : 120)

    const currentX = startX + (finalX - startX) * t
    const currentY = startY + (finalY - startY) * t
    const currentScale = 1 + (finalScale - 1) * t

    if (progress <= 0) {
      wrap.style.top = 'auto'
      wrap.style.bottom = '0'
      wrap.style.left = '50%'
      wrap.style.transform = 'translateX(-50%)'
      wrap.style.opacity = '1'
    } else {
      wrap.style.top = '0'
      wrap.style.bottom = 'auto'
      wrap.style.left = '0'
      wrap.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScale})`
      wrap.style.transformOrigin = 'top left'
      wrap.style.opacity = isMobile ? String(1 - progress * 0.45) : '1'
    }
  }, [])

  useEffect(() => {
    if (!liftDone) return
    updateHousePosition()
    window.addEventListener('scroll', updateHousePosition, { passive: true })
    window.addEventListener('resize', updateHousePosition)
    return () => {
      window.removeEventListener('scroll', updateHousePosition)
      window.removeEventListener('resize', updateHousePosition)
    }
  }, [liftDone, updateHousePosition])

  /* ---------- nav color vs dark sections ---------- */
  useEffect(() => {
    const onScroll = () => {
      const refs = [darkRef.current, galleryRef.current, footerRef.current]
      const overDark = refs.some((el) => {
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.top <= 0 && r.bottom > 0
      })
      setNavOnDark(overDark)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div style={{ background: CREAM, minHeight: '100vh' }}>
      {/* ============ Section 1 — Preloader ============ */}
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{
          background: INK,
          transform: lifting ? 'translateY(-100%)' : 'translateY(0)',
          transition: liftDone ? 'none' : 'transform 1.5s cubic-bezier(0.45, 0, 0.15, 1)',
        }}
      >
        <div
          style={{
            fontFamily: "'Syne', 'Songti SC', 'STSong', 'SimSun', serif",
            fontSize: '2.6rem',
            color: '#fff',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {FULL_TEXT.slice(0, typedCount)
            .split('')
            .map((ch, i) => (
              <span key={i} style={{ fontWeight: ch === '世' || ch === '诺' ? 800 : 700 }}>
                {ch}
              </span>
            ))}
          {cursorVisible && (
            <span
              style={{
                width: 3,
                height: '1.1em',
                background: '#fff',
                borderRadius: 2,
                marginLeft: 3,
                animation: 'blink 0.7s step-end infinite',
              }}
            />
          )}
        </div>
      </div>

      {/* ============ Section 2 — Fixed nav ============ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 lg:px-16 py-5 md:py-6"
        style={{ color: navColor, transition: 'color 0.35s ease' }}
      >
        <div className="text-xl" style={{ fontFamily: "'Syne', 'Songti SC', 'STSong', 'SimSun', serif", fontWeight: 700 }}>
          SRNO <span style={{ fontWeight: 800 }}>世诺</span>
        </div>
        <button
          type="button"
          aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
          onClick={() => setMenuOpen((o) => !o)}
          className="group flex flex-col items-end"
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <>
              <span className="block h-px w-7 mb-2 bg-current transition-all duration-200 group-hover:w-5" />
              <span className="block h-px w-7 bg-current" />
            </>
          )}
        </button>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center"
          style={{ background: CREAM }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-4xl font-light tracking-widest text-black hover:text-gray-500 py-3"
              style={{ fontFamily: "'Songti SC', 'STSong', 'SimSun', serif" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* ============ Section 4 — Floating product (scroll-driven) ============ */}
      <div
        ref={houseWrapRef}
        className="fixed z-[22] pointer-events-none will-change-transform"
        style={{ bottom: 0, left: '50%', transform: 'translateX(-50%)' }}
      >
        <div
          ref={houseInnerRef}
          style={{
            transform: lifting ? 'translateY(0)' : 'translateY(102vh)',
            transition: liftDone
              ? 'none'
              : 'transform 1.5s cubic-bezier(0.45, 0, 0.15, 1) 0.4s',
          }}
        >
          <img
            ref={productImgRef}
            src={PRODUCT_IMG}
            alt=""
            aria-hidden
            onLoad={updateHousePosition}
            style={{
              display: 'block',
              height: 'min(64vh, 900px)',
              width: 'auto',
              aspectRatio: '1242 / 2404',
            }}
          />
        </div>
      </div>

      {/* ============ Section 3 — Hero ============ */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-screen"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(245, 240, 234, 0.86)' }} />
        <div
          className="hero-text-block relative z-30"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(-28px)',
            transition: 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
        >
          <div className="hero-heading-top px-6 md:px-10 lg:px-16">
            <h1 className="hero-own-the">门墙柜</h1>
            <p className="hero-subtitle-desktop">
              门墙柜一体化定制，
              <br />
              家装公装一站式木作解决方案。
            </p>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <h2 className="hero-extraordinary px-6 md:px-10 lg:px-16">精致家</h2>
          </div>
          <p className="hero-subtitle-mobile px-6">门墙柜一体化定制，家装公装一站式木作解决方案。</p>
        </div>
      </section>

      {/* ============ Section 5 — Dark statement + stats (sticky) ============ */}
      <div className="relative z-20" style={{ height: '200vh' }}>
        <div style={{ height: '4vh', background: DARK }} />
        <div ref={darkRef} className="s2-section">
          <div className="s2-content px-6 md:px-10 lg:px-16">
            <p className="s2-statement">
              扎根鲁班故里，以匠心待木作。
              <br />
              每一樘门、每一面墙、每一组柜，
              <br />
              都经精工与细节的层层筛选。
              <br />
              标准不是点缀，而是我们的纪律。
            </p>
            <div className="s2-stats-row">
              {STATS.map((s) => (
                <div key={s.label} className="s2-stat">
                  <div className="s2-stat-num">
                    {s.end != null ? <CountUp end={s.end} suffix={s.suffix ?? ''} /> : s.value}
                  </div>
                  <div className="s2-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============ Section 6 — Gallery ============ */}
      <section id="work" ref={galleryRef} className="s3-gallery-section">
        <div className="s3-ticker-wrap" aria-hidden>
          <div className="ticker-track">
            <span className="ticker-span">{TICKER_TEXT}</span>
            <span className="ticker-span">{TICKER_TEXT}</span>
          </div>
        </div>
        <div className="s3-gallery-content">
          <div className="gallery-expand-row">
            {GALLERY.map((src, i) => (
              <div key={src} className="gallery-expand-item">
                <img src={src} alt={`世诺门墙柜 · 案例 ${i + 1}`} draggable={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Footer / contact ============ */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative z-30"
        style={{ background: DARK, color: CREAM }}
      >
        <div className="px-6 md:px-10 lg:px-16 py-16 flex flex-col gap-8 md:flex-row md:justify-between md:items-end">
          <div>
            <div className="text-2xl" style={{ fontFamily: "'Syne', 'Songti SC', 'STSong', 'SimSun', serif", fontWeight: 700 }}>
              SRNO <span style={{ fontWeight: 800 }}>世诺</span>
            </div>
            <p className="mt-2 opacity-70">匠心木作 · 定制美好人居</p>
          </div>
          <div className="md:text-right">
            <a href="tel:4006326016" className="text-xl md:text-2xl hover:opacity-80">
              400-632-6016
            </a>
            <p className="opacity-60 mt-1">山东世诺家居有限公司</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
