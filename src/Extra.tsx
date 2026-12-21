import { useState } from 'react'
import Form from './Form'
import { Icon, Avatar, Wave } from './Icons'
import { WHY, TEACHERS, REVIEWS, BLOG, FAQ, QUIZ } from './content'
const H = ({ id, children }: any) => <h2 id={id} className="text-3xl font-extrabold mb-6 scroll-mt-24">{children}</h2>
function Quiz() { // آزمون تعیین سطح رایگان
  const [a, setA] = useState<number[]>([]); const done = a.length === QUIZ.length
  const score = a.filter((v, i) => v === QUIZ[i][2]).length
  const lvl = score <= 2 ? 'A1' : score <= 4 ? 'A2' : score <= 6 ? 'B1' : score <= 8 ? 'B2' : 'C1'
  if (done) return <div className="glass p-6"><p className="text-xl font-extrabold">نتیجه: {score} از {QUIZ.length}، سطح تقریبی {lvl}</p>
    <p className="my-2">این نتیجه تقریبی است؛ برای ارزیابی دقیق مشاوره بگیرید.</p><a href="#support" className="btn">درخواست مشاوره</a>
    <button className="ms-3 underline" onClick={() => setA([])}>دوباره</button></div>
  const [q, o] = QUIZ[a.length]
  return <div className="glass p-6"><p className="text-sm mb-1">سؤال {a.length + 1} از {QUIZ.length}</p>
    <p className="latin text-xl mb-4" dir="ltr">{q}</p>
    <div className="grid gap-2" dir="ltr">{o.map((x, i) => <button key={x} className="inp text-start" onClick={() => setA([...a, i])}>{x}</button>)}</div></div>
}
export default function Extra() {
  const [r, setR] = useState(0)
  return <div className="sec bg-[var(--bg)] text-[var(--fg)] px-6 py-24"><div className="max-w-5xl mx-auto grid gap-24">
    <section><H id="why">چرا Insel؟</H><div className="grid gap-4 md:grid-cols-3">
      {WHY.map(([t, d], i) => <div key={t} className="glass rv p-5"><Icon i={i} /><h3 className="font-extrabold mb-1">{t}</h3><p className="text-sm">{d}</p></div>)}</div></section>
    <section><H id="teachers">اساتید</H><div className="grid gap-4 md:grid-cols-3">
      {TEACHERS.map(([n, s, b], i) => <div key={n} className="glass rv p-5"><Avatar i={i} /><h3 className="font-extrabold">{n}</h3><p className="text-[#E9B949]">{s}</p><p className="text-sm mt-1">{b}</p></div>)}</div></section>
    <section><H id="reviews">نظرات زبان‌آموزان</H><div className="glass p-6 max-w-xl">
      <p className="text-lg">«{REVIEWS[r][2]}»</p><p className="mt-3 font-extrabold">{REVIEWS[r][0]} <span className="font-normal text-sm">· {REVIEWS[r][1]}</span></p>
      <div className="mt-4 flex gap-2"><button className="btn ghost" onClick={() => setR((r + 1) % REVIEWS.length)}>بعدی</button>
        <button className="btn ghost" onClick={() => setR((r + REVIEWS.length - 1) % REVIEWS.length)}>قبلی</button></div></div></section>
    <section><H id="level-test">آزمون تعیین سطح رایگان (آلمانی)</H><Quiz /></section>
    <section><H id="blog">وبلاگ</H><div className="grid gap-4 md:grid-cols-3">
      {BLOG.map(([t, d], i) => <article key={t} className="glass rv p-5"><Wave i={i} /><h3 className="font-extrabold mb-1">{t}</h3><p className="text-sm">{d}</p></article>)}</div></section>
    <section><H id="faq">سؤال‌های متداول</H><div className="grid gap-2">
      {FAQ.map(([q, a]) => <details key={q} className="glass p-4"><summary className="cursor-pointer font-extrabold">{q}</summary><p className="mt-2">{a}</p></details>)}</div></section>
    <section><H id="newsletter">خبرنامه</H><div className="glass p-6 max-w-md"><Form title="عضویت در خبرنامه" fields={[{ name: 'email', label: 'ایمیل', type: 'email' }]} /></div></section>
  </div></div>
}
