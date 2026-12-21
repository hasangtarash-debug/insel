import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CONFIG } from './config'
import { dict } from './i18n'
const t = dict.fa
type F = { name: string; label: string; type?: string; options?: string[]; area?: boolean }
// ساخت قانون اعتبارسنجی zod برای هر فیلد، با پیام فارسی
function schemaOf(fields: F[]) {
  const shape: Record<string, z.ZodTypeAny> = {}
  fields.forEach(f => {
    const req = z.string().trim().min(1, 'این فیلد الزامی است')
    shape[f.name] = f.type === 'email' ? req.pipe(z.string().email('ایمیل معتبر نیست'))
      : f.type === 'tel' ? req.pipe(z.string().regex(/^\+?[0-9۰-۹]{10,14}$/, 'شمارهٔ تلفن معتبر نیست'))
      : f.area ? req.pipe(z.string().min(10, 'پیام را کمی کامل‌تر بنویسید')) : req })
  return z.object(shape)
}
// فرم عمومی: اعتبارسنجی، honeypot و ارسال به Web3Forms
export default function Form({ title, fields, extra = {} }: { title: string; fields: F[]; extra?: Record<string, string> }) {
  const [s, setS] = useState<'idle' | 'ok' | 'err'>('idle')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schemaOf(fields)) })
  async function submit(v: Record<string, any>) {
    if (v.botcheck) return // ربات
    const fd = new FormData(); fields.forEach(f => fd.append(f.name, v[f.name]))
    fd.append('access_key', CONFIG.web3formsKey); fd.append('subject', `Insel: ${title}`)
    Object.entries(extra).forEach(([k, x]) => fd.append(k, x))
    try { const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd }); setS((await r.json()).success ? 'ok' : 'err') } catch { setS('err') }
  }
  if (s === 'ok') return <p className="text-center py-6"><span className="bottle text-5xl">🍾</span><br />{t.ok}</p>
  return <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-3">
    <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('botcheck')} />
    {fields.map(f => { const e = errors[f.name]?.message as string | undefined
      return <label key={f.name} className="grid gap-1 text-sm">{f.label}
        {f.options ? <select className="inp" {...register(f.name)}>{f.options.map(o => <option key={o}>{o}</option>)}</select>
          : f.area ? <textarea rows={4} className="inp" {...register(f.name)} />
          : <input type={f.type || 'text'} className="inp" dir={f.type === 'tel' || f.type === 'email' ? 'ltr' : undefined} {...register(f.name)} />}
        {e && <span role="alert" className="text-pink-400">{e}</span>}</label> })}
    <button className="btn" disabled={isSubmitting}>{title}</button>
    {s === 'err' && <p role="alert" className="text-pink-400">{t.err}</p>}
  </form>
}
