import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Form from './Form'
import Bubbles from './Bubbles'
import Extra from './Extra'
import Cursor from './Cursor'
import Sound from './Sound'
import { REVIEWS } from './content'
import { Creature, Flags, Diver } from './Creatures'
import { dict } from './i18n'
import { CONFIG, waLink } from './config'
const t = dict.fa
// تصاویر طراحی‌شده در Subframe؛ برای ماندگاری، فایل‌ها را بعداً داخل public/ بگذارید
const HERO = 'https://res.cloudinary.com/subframe/image/upload/v1797798767/uploads/58029/esmjxal6ffpfse2k2eno.jpg'
const DEEP = 'https://res.cloudinary.com/subframe/image/upload/v1797798768/uploads/58029/b0winbjvd9adgm99dfoz.jpg'
// رنگ هر عمق (از فیروزه‌ای تا سرمه‌ای)
const BANDS = ['#3CC6C4', '#2A9BB8', '#1E6FA8', '#12457A', '#0B1A3A']
const dark = [false, false, true, true, true]
const NAV = [['خانه', '#'], ['سطوح', '#lvl-A1'], ['چرا Insel', '#why'], ['اساتید', '#teachers'], ['نظرات', '#reviews'], ['وبلاگ', '#blog'], ['سؤالات', '#faq'], ['تماس', '#support']]
const reg: any[] = [
  { name: 'name', label: 'نام' }, { name: 'phone', label: 'تلفن', type: 'tel' }, { name: 'email', label: 'ایمیل', type: 'email' },
  { name: 'language', label: 'زبان', options: t.langs }, { name: 'level', label: 'سطح', options: t.levels.map(l => l.id) }]

export default function App() {
  const [sel, setSel] = useState<string | null>(null)
  const [path, setPath] = useState(0)
  const [menu, setMenu] = useState(false)
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme) }, [theme])
  const hero = useRef<HTMLImageElement>(null)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const light = reduce || (navigator.hardwareConcurrency || 4) <= 4
  useEffect(() => {
    let l: Lenis | null = null, id = 0
    if (!reduce) { l = new Lenis(); id = requestAnimationFrame(function f(x) { l!.raf(x); id = requestAnimationFrame(f) }) }
    // پارالاکس تصویر ساحل
    const onScroll = () => { if (hero.current && !reduce) hero.current.style.transform = `translateY(${scrollY * .3}px) scale(1.1)` }
    addEventListener('scroll', onScroll)
    // ورود نرم کارت‌ها
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .2 })
    document.querySelectorAll('.rv').forEach(n => io.observe(n))
    return () => { cancelAnimationFrame(id); l?.destroy(); removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  const Contact = () => <div className="flex flex-wrap gap-2 justify-center">
    {CONFIG.phones.map(p => <span key={p} className="flex gap-1"><a className="btn" href={`tel:${p}`}>تماس {p}</a><a className="btn ghost" href={waLink(p)} target="_blank" rel="noreferrer">واتساپ {p}</a></span>)}
    {CONFIG.instagram && <a className="btn" href={CONFIG.instagram}>اینستاگرام</a>}
    <a className="btn ghost" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></div>
  // موجودات هر عمق (هرچه پایین‌تر، موجودات نورانی‌تر)
  const fauna = [
    <><Creature kind="fish" color="#ffb347" className="swim absolute top-10" style={{ ['--d' as any]: '24s' }} /><Creature kind="fish" color="#f27ba8" className="swimr absolute bottom-12" style={{ ['--d' as any]: '32s' }} /></>,
    <><Creature kind="coral" color="#f27ba8" className="absolute bottom-0 start-6" /><Creature kind="fish" color="#ffd86b" className="swim absolute top-16" style={{ ['--d' as any]: '28s' }} /></>,
    <><Creature kind="turtle" className="swim absolute top-1/3" style={{ ['--d' as any]: '40s' }} /><Creature kind="octo" className="bob absolute bottom-6 end-10" /></>,
    <><Creature kind="jelly" color="#c9a2ff" className="glow bob absolute top-10 end-16" /><Creature kind="jelly" color="#8fe8ff" className="glow bob absolute bottom-10 start-1/3" style={{ ['--d' as any]: '7s' }} /></>,
    <><Creature kind="jelly" color="#ff9ad5" className="glow bob absolute top-1/4 start-10" style={{ ['--d' as any]: '6s' }} /><Creature kind="fish" color="#7df9ff" className="glow swimr absolute bottom-20" style={{ ['--d' as any]: '36s' }} /></>]
  return <div dir="rtl" className="relative">
    <Bubbles light={light} /><Cursor /><Sound />
    <header className="fixed top-0 inset-x-0 z-30 flex items-center justify-between gap-3 px-5 py-3 backdrop-blur-md bg-white/20">
      <span className="latin text-2xl font-semibold text-[#0b1a3a]">Insel</span>
      <nav className="hidden lg:flex gap-4 text-sm font-semibold text-[#0b1a3a]">{NAV.map(([n, h]) => <a key={h} href={h}>{n}</a>)}</nav>
      <div className="flex items-center gap-2"><button aria-label="تغییر تم" className="btn ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀️' : '🌙'}</button>
        <a href="#support" className="btn hidden sm:inline-block">{t.consult}</a>
        <button aria-label="منو" className="btn ghost lg:hidden" onClick={() => setMenu(!menu)}>☰</button></div>
      {menu && <div className="absolute top-full inset-x-0 bg-[#0b1a3a] text-white p-5 grid gap-3 lg:hidden">{NAV.map(([n, h]) => <a key={h} href={h} onClick={() => setMenu(false)}>{n}</a>)}</div>}</header>
    <main className="relative z-10">
      <section className="relative min-h-[760px] h-screen overflow-hidden">
        <img ref={hero} src={HERO} alt="ساحل غروب با هشت‌پای کوچک" className="absolute inset-0 h-full w-full object-cover will-change-transform" />
        <div className="relative max-w-[640px] px-6 pt-32 flex flex-col gap-5 items-start">
          <span className="text-sm">Insel = جزیره</span>
          <h1 className="text-4xl md:text-[56px] font-extrabold leading-[1.3]">اینزل؛ مدرسهٔ آنلاین زبان آلمانی، انگلیسی و ترکی برای فارسی‌زبانان</h1>
          <p className="text-lg font-semibold">از ساحل شروع کن؛ سطح به سطح، با معلم کنارت.</p>
          <div className="flex gap-3 flex-wrap"><a href="#lvl-A1" className="btn">{t.start}</a><a href="#support" className="btn ghost">تعیین سطح رایگان</a></div>
          <Flags /></div></section>
      {t.levels.map((l, i) => <section id={`lvl-${l.id}`} key={l.id} style={{ background: BANDS[i] }} className={`relative overflow-hidden px-6 py-28 flex ${i % 2 ? 'justify-end' : 'justify-start'} ${dark[i] ? 'text-white' : ''}`}>
        {fauna[i]}<Diver n={i} name={REVIEWS[i % 3][0]} text={REVIEWS[i % 3][2]} className={i % 2 ? 'start-8 top-8' : 'end-8 bottom-6'} />
        <div className="glass rv relative p-8 w-full max-w-[520px] flex flex-col gap-3 items-start">
          <span className="latin text-5xl font-semibold text-[#E9B949]">{l.id}</span>
          <h2 className="text-2xl font-extrabold">{l.t}</h2><p>{l.d}</p>
          <button className="btn" onClick={() => setSel(l.id)}>{t.enroll}</button></div></section>)}
      <img src={DEEP} alt="اعماق دریا" className="w-full h-[420px] object-cover" />
      <Extra />
      <section id="support" className="sec bg-[var(--bg)] text-[var(--fg)] px-6 py-24"><div className="max-w-3xl mx-auto grid gap-6">
        <div className="glass rv p-8"><h2 className="text-2xl font-extrabold mb-4">{t.consult}</h2>
          <Form title={t.consult} fields={[{ name: 'name', label: 'نام' }, { name: 'phone', label: 'تلفن', type: 'tel' }, { name: 'target', label: 'زبان هدف', options: t.langs }, { name: 'level', label: 'سطح فعلی', options: ['صفر', ...t.levels.map(l => l.id)] }, { name: 'time', label: 'زمان مناسب تماس' }]} /></div>
        <div className="glass rv p-8"><h2 className="text-2xl font-extrabold mb-4">تیکت پشتیبانی</h2>
          <Form title="ارسال تیکت" fields={[{ name: 'name', label: 'نام' }, { name: 'email', label: 'ایمیل', type: 'email' }, { name: 'topic', label: 'موضوع' }, { name: 'message', label: 'پیام', area: true }]} /></div>
        <Contact /></div></section>
    </main>
    <footer className="relative z-10 text-center py-8 bg-black text-white"><Contact /><p className="mt-3 text-sm">© Insel</p></footer>
    <div className="fixed bottom-5 start-5 z-30 flex flex-col gap-3">
      <a aria-label="تماس" href={`tel:${CONFIG.phones[0]}`} className="cta bg-[#9b5de5]">📞</a>
      <a aria-label="واتساپ" href={waLink(CONFIG.phones[0])} target="_blank" rel="noreferrer" className="cta bg-[#25D366]">💬</a></div>
    {sel && <div role="dialog" aria-modal className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4" onClick={() => setSel(null)}>
      <div className="glass p-6 w-full max-w-md max-h-[90vh] overflow-auto bg-[#0b1a3a]/90 text-white" onClick={e => e.stopPropagation()}>
        <h3 className="text-xl font-extrabold mb-3">ثبت‌نام، سطح {sel}</h3>
        <div className="grid gap-2 mb-4">{t.paths.map((p, i) => <button key={p} onClick={() => setPath(i)} className={`inp text-start ${path === i ? 'ring-2 ring-yellow-300' : ''}`}>{p}</button>)}</div>
        <Form title="ثبت‌نام" fields={reg} extra={{ path: t.paths[path], selected_level: sel }} />
        <button className="mt-3 underline" onClick={() => setSel(null)}>بستن</button></div></div>}
  </div>
}
