import { createRoot } from 'react-dom/client'
// فونت‌ها داخل خود سایت بارگذاری می‌شوند (بدون وابستگی به Google Fonts)
import '@fontsource/cairo/400.css'; import '@fontsource/cairo/600.css'; import '@fontsource/cairo/800.css'
import '@fontsource/sora/600.css'
import './index.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<App />)
