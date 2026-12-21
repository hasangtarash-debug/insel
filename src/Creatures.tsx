// موجودات دریایی SVG؛ حرکتشان با کلاس‌های CSS در index.css است
export const Flags = () => <div className="flex gap-3" aria-label="پرچم‌ها">
  <svg className="h-8 w-12 rounded-md shadow" viewBox="0 0 30 20"><rect width="30" height="7" fill="#000"/><rect y="7" width="30" height="6.5" fill="#DD0000"/><rect y="13.5" width="30" height="6.5" fill="#FFCE00"/></svg>
  <svg className="h-8 w-12 rounded-md shadow" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.4"/></svg>
  <svg className="h-8 w-12 rounded-md shadow" viewBox="0 0 30 20"><rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.5" cy="10" r="4" fill="#E30A17"/><circle cx="17" cy="10" r="1.6" fill="#fff"/></svg></div>

type K = 'fish' | 'turtle' | 'jelly' | 'octo' | 'coral'
export function Creature({ kind, color = '#f27ba8', className = '', style }: { kind: K; color?: string; className?: string; style?: React.CSSProperties }) {
  const p = { className, style, 'aria-hidden': true as const }
  if (kind === 'fish') return <svg {...p} viewBox="0 0 60 30" width="70"><ellipse cx="26" cy="15" rx="20" ry="11" fill={color}/><path d="M44 15L60 4V26Z" fill={color}/><circle cx="14" cy="12" r="2.5" fill="#fff"/><circle cx="14" cy="12" r="1.2" fill="#0b1a3a"/></svg>
  if (kind === 'jelly') return <svg {...p} viewBox="0 0 50 70" width="70"><path d="M5 30a20 20 0 0 1 40 0z" fill={color} opacity=".85"/><path d="M12 30q-3 18 2 30M22 30q-3 20 1 36M32 30q3 18-1 34M40 30q3 14 0 24" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"/></svg>
  if (kind === 'turtle') return <svg {...p} viewBox="0 0 90 50" width="120"><ellipse cx="42" cy="25" rx="28" ry="18" fill="#5aa469"/><path d="M22 25h40M42 8v34" stroke="#2f6b3d" strokeWidth="2"/><circle cx="76" cy="22" r="8" fill="#7cc58a"/><circle cx="79" cy="20" r="1.6" fill="#0b1a3a"/><ellipse cx="30" cy="42" rx="9" ry="4" fill="#7cc58a"/><ellipse cx="56" cy="42" rx="9" ry="4" fill="#7cc58a"/><ellipse cx="62" cy="9" rx="9" ry="4" fill="#7cc58a"/></svg>
  if (kind === 'octo') return <svg {...p} viewBox="0 0 80 90" width="110"><circle cx="40" cy="30" r="24" fill="#9b5de5"/><circle cx="31" cy="30" r="5" fill="#fff"/><circle cx="49" cy="30" r="5" fill="#fff"/><circle cx="32" cy="31" r="2.3" fill="#0b1a3a"/><circle cx="50" cy="31" r="2.3" fill="#0b1a3a"/><path d="M18 48q-8 20 2 34M30 52q-4 18 4 32M50 52q4 18-4 32M62 48q8 20-2 34" stroke="#f27ba8" strokeWidth="8" fill="none" strokeLinecap="round"/></svg>
  return <svg {...p} viewBox="0 0 80 90" width="90"><path d="M40 90V40M40 60L20 40M40 50L62 28M20 40V20M62 28V8" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round"/></svg>
}

// غواص: هرچه سطح عمیق‌تر، تجهیزات بیشتر (۰ ماسک، ۱ کپسول، ۲ چراغ، ۳ جت‌پک، ۴ کلاه کامل)
export function Diver({ n, text, name, className = '' }: { n: number; text: string; name: string; className?: string }) {
  return <div tabIndex={0} className={`group absolute z-10 outline-none ${className}`}>
    <svg viewBox="0 0 70 100" width="80" className="bob" style={{ ['--d' as any]: `${5 + n}s` }} aria-label={`غواص ${name}`}>
      <rect x="22" y="38" width="26" height="34" rx="10" fill="#f27ba8"/>
      <circle cx="35" cy="26" r={n >= 4 ? 17 : 13} fill={n >= 4 ? '#bfe9ff' : '#ffd9b3'} stroke="#0b1a3a" strokeWidth="2"/>
      <rect x="26" y="22" width="18" height="9" rx="4" fill="#0b1a3a" opacity=".85"/>
      {n >= 1 && <rect x="48" y="40" width="9" height="26" rx="4" fill="#E9B949"/>}
      {n >= 2 && <circle cx="35" cy="48" r="4" fill="#fff6a8" className="glow"/>}
      {n >= 3 && <><rect x="12" y="42" width="8" height="22" rx="3" fill="#9b5de5"/><path d="M14 66l-3 10M18 66l3 10" stroke="#ff9ad5" strokeWidth="2.5"/></>}
      <path d="M26 72l-6 24M44 72l6 24" stroke="#0b1a3a" strokeWidth="6" strokeLinecap="round"/></svg>
    <span role="tooltip" className="pointer-events-none absolute bottom-full mb-2 w-52 -translate-x-1/4 rounded-xl bg-white p-3 text-xs text-[#0b1a3a] opacity-0 shadow transition group-hover:opacity-100 group-focus:opacity-100">«{text}»<br /><b>{name}</b></span></div>
}
