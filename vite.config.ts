import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(()=>{
  const base=process.env.BASE_PATH||'/'
  const publicSiteUrl=process.env.VITE_PUBLIC_SITE_URL
  const canonical=publicSiteUrl&&/^https:\/\//.test(publicSiteUrl)
    ? `<link rel="canonical" href="${publicSiteUrl}"><meta property="og:url" content="${publicSiteUrl}">`
    : ''
  return {
    base,
    plugins:[react(),tailwindcss(),{
      name:'public-site-metadata',
      transformIndexHtml(html){return html.replace('</head>',`${canonical}</head>`)},
    }],
  }
})
