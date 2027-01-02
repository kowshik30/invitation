import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { wedding } from './src/config/wedding.config'
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export default defineConfig({
  base: '/invitation/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'wedding-metadata',
      transformIndexHtml(html) {
        const image = new URL(wedding.sharing.previewImage, wedding.sharing.url).href
        const socialTitle = `Wedding Invitation | ${wedding.sharing.title}`
        const tags: Record<string, string> = {
          'og:title': socialTitle,
          'og:description': wedding.sharing.description,
          'og:url': wedding.sharing.url,
          'og:image': image,
          'og:image:secure_url': image,
          'og:image:type': 'image/jpeg',
          'og:image:width': '1200',
          'og:image:height': '630',
          'og:image:alt': wedding.sharing.previewAlt,
          'og:site_name': `${wedding.sharing.title} Wedding Invitation`,
          'og:locale': 'en_IN',
        }
        for (const [property, content] of Object.entries(tags))
          html = html.replace(
            new RegExp(`(<meta property="${property}" content=")[^"]*("\\s*/?>)`),
            () => `<meta property="${property}" content="${escape(content)}" />`,
          )
        const twitter: Record<string, string> = {
          'twitter:title': socialTitle,
          'twitter:description': wedding.sharing.description,
          'twitter:image': image,
          'twitter:image:alt': wedding.sharing.previewAlt,
        }
        for (const [name, content] of Object.entries(twitter))
          html = html.replace(
            new RegExp(`(<meta name="${name}" content=")[^"]*("\\s*/?>)`),
            () => `<meta name="${name}" content="${escape(content)}" />`,
          )
        const date = (value: string) =>
          new Intl.DateTimeFormat('en-GB', {
            timeZone: wedding.timezone,
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date(value))
        const time = (value: string) =>
          new Intl.DateTimeFormat('en-GB', {
            timeZone: wedding.timezone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }).format(new Date(value))
        const fallback = `<noscript><main style="max-width:640px;margin:4rem auto;padding:2rem;background:#082920;color:#f4d889;font-family:Georgia,serif;text-align:center"><h1>${escape(wedding.groom.name.en)} &amp; ${escape(wedding.bride.name.en)}</h1><h2 lang="ta">${escape(wedding.title.ta)}</h2><p>${escape(wedding.title.en)} · ${date(wedding.start)}</p>${wedding.events.map((event) => `<p>${escape(event.title.en)} · ${time(event.start)} IST<br/>${escape(event.venue.en)}, ${escape(event.location.en)}</p><p><a href="${escape(event.mapsUrl)}">${event.id === 'ceremony' ? 'Wedding' : 'Reception'} directions</a></p>`).join('')}<p>Enable JavaScript for the interactive invitation and language switch.</p></main></noscript>`
        return html
          .replace(
            /<title>.*?<\/title>/,
            () => `<title>${escape(wedding.sharing.title)} | Wedding Invitation</title>`,
          )
          .replace(/<noscript>.*?<\/noscript>/s, () => fallback)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            () => `<meta name="description" content="${escape(wedding.sharing.description)}" />`,
          )
      },
    },
  ],
})
