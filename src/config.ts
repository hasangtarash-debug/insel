// تنظیمات سایت: همهٔ مقادیر قابل‌تغییر اینجاست
export const CONFIG = {
  email: 'hasangtarash@gmail.com',
  phones: ['0910005100', '09904463001'],
  instagram: '', // خالی = دکمه مخفی؛ بعداً مثلاً 'https://instagram.com/xxx'
  // کلید Web3Forms (رایگان) از https://web3forms.com با ایمیل بالا؛ راهنما در README
  web3formsKey: 'PUT_YOUR_WEB3FORMS_KEY_HERE',
}
export const waLink = (p: string) => `https://wa.me/98${p.replace(/^0/, '')}`
