import { contact } from '../../data/site.js'
import { galleryItems } from '../../data/gallery.js'
import { Reveal, SectionTitle, Button } from '../UI/UI.jsx'
import { IconIg } from '../Icons.jsx'
import Placeholder from '../Placeholder/Placeholder.jsx'
import './style.css'

/**
 * Vitrine do Instagram — estrutura pronta para um feed real.
 * Hoje exibe 4 imagens do portfólio como prévias; quando houver
 * integração com a API, basta trocar este grid pelo feed.
 */
export default function InstagramSection() {
  const previews = galleryItems.slice(0, 4)

  return (
    <section className="ig-section section" aria-labelledby="ig-title">
      <div className="container">
        <div className="ig-head">
          <SectionTitle
            eyebrow="Instagram"
            title={
              <>
                Bastidores e resultados, <em>em tempo real</em>.
              </>
            }
            lead="O dia a dia do atendimento, os olhares prontos e a agenda da semana estão no Instagram da Lash Beauty Studio."
          />
          <Reveal delay={120}>
            <Button href={contact.instagramUrl} variant="ghost">
              <IconIg /> Ver Instagram
            </Button>
            <p className="ig-handle">{contact.instagramHandle}</p>
          </Reveal>
        </div>

        <Reveal as="ul" className="ig-grid" delay={80}>
          {previews.map((item) => (
            <li key={item.id}>
              <a
                className="ig-tile"
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir Instagram da Lash Beauty Studio — prévia: ${item.label}`}
              >
                <Placeholder description={item.src} />
                <span className="ig-tile-veil" aria-hidden="true">
                  <IconIg width={26} height={26} />
                </span>
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
