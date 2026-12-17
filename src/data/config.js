// Fill in real URLs. Links with an empty URL render as plain text (nothing is fabricated).
export const config = {
  email: 'markjustincanuelml@gmail.com',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  },
  facebook: { label: 'CNM Collection', url: '' },
  instagram: { label: 'CNM Collection', url: '' },
  tiktok: { label: '@create.n.modify', url: 'https://www.tiktok.com/@create.n.modify' },
  messenger: '', // e.g. https://m.me/yourpage
}
