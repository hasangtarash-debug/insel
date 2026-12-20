import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Scene from './Scene'
import Form from './Form'
import { dict } from './i18n'
import { CONFIG, waLink } from './config'
const t = dict.fa
const reg: any[] = [
  { name: 'name', label: 'نام' }, { name: 'phone', label: 'تلفن', type: 'tel' }, { name: 'email', label: 'ایمیل', type: 'email' },
  { name: 'language', label: 'زبان', options: t.langs }, { name: 'level', label: 'سطح', options: t.levels.map(l => l.id) }]

export default function App() {
  const [sel, setSel] = useState<string | null>(null)
  const [path, setPath] = useState(0)
  // دستگاه ضعیف یا کاهش حرکت: صحنهٔ سبک
  const light = (navigator.hardwareConcurrency || 4) <= 4 || matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis(); let id = requestAnimationFrame(function f(x) { l.raf(x); id = requestAnimationFrame(f) }); return () => { cancelAnimationFrame(id); l.destroy() } }, [])
  const Contact = () => <div className="flex flex-wrap gap-2 justify-center">
    {CONFIG.phones.map(p => <span key={p} className="flex gap-1"><a className="btn" href={`tel:${p}`}>تماس {p}</a><a className="btn" href={waLink(p)} target="_blank" rel="noreferrer">واتساپ {p}</a></span>)}
    {CONFIG.instagram && <a className="btn" href={CONFIG.instagram}>اینستاگرام</a>}
    <a className="btn" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></div>
  return <div dir="rtl" className="relative">
    <Scene light={light} />
    <header className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-5 py-3 backdrop-blur-sm">
      <img src="./logo.svg" alt="Insel" className="h-10" /><a href="#support" className="btn">{t.consult}</a></header>
    <main className="relative z-10">
      <section className="min-h-screen grid content-center px-6 max-w-5xl mx-auto"><img src="./logo.svg" alt="Insel" className="w-64 mb-4" />
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-xl">{t.tagline}</h1>
        <p className="mt-4 text-lg opacity-90">آلمانی، انگلیسی و ترکی استانبولی، آنلاین و دوستانه.</p>
        <a href="#lvl-A1" className="btn mt-8 w-fit">{t.start}</a></section>
      {t.levels.map((l, i) => <section id={`lvl-${l.id}`} key={l.id} className="min-h-screen grid items-center px-6">
        <div className={`glass p-8 max-w-md ${i % 2 ? 'me-auto' : 'ms-auto'}`}>
          <h2 className="text-3xl font-extrabold">{l.id}، {l.t}</h2><p className="my-4">{l.d}</p>
          <button className="btn" onClick={() => setSel(l.id)}>{t.enroll}</button></div></section>)}
      <section id="support" className="min-h-screen grid gap-6 px-6 py-24 max-w-4xl mx-auto content-center">
        <div className="glass p-8"><h2 className="text-2xl font-extrabold mb-4">{t.consult}</h2>
          <Form title={t.consult} fields={[{ name: 'name', label: 'نام' }, { name: 'phone', label: 'تلفن', type: 'tel' }, { name: 'target', label: 'زبان هدف', options: t.langs }, { name: 'level', label: 'سطح فعلی', options: ['صفر', ...t.levels.map(l => l.id)] }, { name: 'time', label: 'زمان مناسب تماس' }]} /></div>
        <div className="glass p-8"><h2 className="text-2xl font-extrabold mb-4">تیکت پشتیبانی</h2>
          <Form title="ارسال تیکت" fields={[{ name: 'name', label: 'نام' }, { name: 'email', label: 'ایمیل', type: 'email' }, { name: 'topic', label: 'موضوع' }, { name: 'message', label: 'پیام', area: true }]} /></div>
        <Contact /></section>
    </main>
    <footer className="relative z-10 text-center py-8 bg-black/40"><Contact /><p className="mt-3 text-sm">© Insel</p></footer>
    <a aria-label="واتساپ" href={waLink(CONFIG.phones[0])} className="fixed bottom-5 start-5 z-30 btn">واتساپ</a>
    {sel && <div role="dialog" aria-modal className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4" onClick={() => setSel(null)}>
      <div className="glass p-6 w-full max-w-md max-h-[90vh] overflow-auto bg-ink/80" onClick={e => e.stopPropagation()}>
        <h3 className="text-xl font-extrabold mb-3">ثبت‌نام، سطح {sel}</h3>
        <div className="grid gap-2 mb-4">{t.paths.map((p, i) => <button key={p} onClick={() => setPath(i)} className={`inp text-start ${path === i ? 'ring-2 ring-yellow-300' : ''}`}>{p}</button>)}</div>
        <Form title="ثبت‌نام" fields={reg} extra={{ path: t.paths[path], selected_level: sel }} />
        <button className="mt-3 underline" onClick={() => setSel(null)}>بستن</button></div></div>}
  </div>
}
