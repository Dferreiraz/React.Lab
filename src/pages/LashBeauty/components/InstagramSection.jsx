import { contact } from '../data/site'
import { galleryItems } from '../data/gallery'
import { Reveal, SectionTitle, Button } from './ui/UI'
import { IconIg } from './Icons'
import Placeholder from './gallery/Placeholder'
import { container, section } from '../lib/styles'

/**
 * Vitrine do Instagram — estrutura pronta para um feed real.
 * Hoje exibe 4 imagens do portfólio como prévias.
 */
export default function InstagramSection() {
  const previews = galleryItems.slice(0, 4)

  return (
    <section className={`${section} ${container}`} aria-labelledby="ig-title">
      <div className="mb-5 grid gap-5">
        <SectionTitle
          eyebrow="Instagram"
          title={
            <>
              Bastidores e resultados, <em>em tempo real</em>.
            </>
          }
          lead="O dia a dia do studio, os atendimentos concluídos e a agenda da semana estão no Instagram."
        />
        <Reveal delay={120} className="mt-[-2rem] flex flex-wrap items-center gap-4">
          <Button href={contact.instagramUrl} variant="ghost">
            <IconIg /> Ver Instagram
          </Button>
          <p className="font-lb-display text-[1.15rem] italic text-lb-bronze-deep">
            {contact.instagramHandle}
          </p>
        </Reveal>
      </div>

      <Reveal as="ul" className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3" delay={80}>
        {previews.map((item) => (
          <li key={item.id}>
            <a
              className="group relative block aspect-square overflow-hidden rounded-[5px]"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir Instagram do Studio — prévia: ${item.label}`}
            >
              <Placeholder src={item.src} alt={item.alt} />
              <span
                className="absolute inset-0 grid place-items-center bg-lb-ink/40 text-lb-cream opacity-0 transition-opacity duration-[320ms] group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <IconIg width={26} height={26} />
              </span>
            </a>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
