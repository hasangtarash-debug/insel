import { useState } from 'react'
import { CONFIG } from './config'
import { dict } from './i18n'
const t = dict.fa
type F = { name: string; label: string; type?: string; options?: string[]; area?: boolean }
// فرم عمومی: اعتبارسنجی، honeypot و ارسال به Web3Forms
export default function Form({ title, fields, extra = {} }: { title: string; fields: F[]; extra?: Record<string, string> }) {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const fd = new FormData(e.currentTarget)
    if (fd.get('botcheck')) return // ربات
    fd.append('access_key', CONFIG.web3formsKey); fd.append('subject', `Insel: ${title}`)
    Object.entries(extra).forEach(([k, v]) => fd.append(k, v)); setS('busy')
    try { const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd }); setS((await r.json()).success ? 'ok' : 'err') } catch { setS('err') }
  }
  if (s === 'ok') return <p className="text-center py-6"><span className="bottle text-5xl">🍾</span><br />{t.ok}</p>
  return <form onSubmit={submit} className="grid gap-3">
    <input type="text" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
    {fields.map(f => <label key={f.name} className="grid gap-1 text-sm">{f.label}
      {f.options ? <select required name={f.name} className="inp">{f.options.map(o => <option key={o}>{o}</option>)}</select>
        : f.area ? <textarea required name={f.name} rows={4} className="inp" />
        : <input required name={f.name} type={f.type || 'text'} className="inp" dir={f.type === 'tel' || f.type === 'email' ? 'ltr' : undefined} />}</label>)}
    <button className="btn" disabled={s === 'busy'}>{title}</button>
    {s === 'err' && <p role="alert" className="text-pink-200">{t.err}</p>}
  </form>
}
