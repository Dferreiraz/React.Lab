/* Classes Tailwind compartilhadas entre os componentes do LashBeauty.
   Nenhum CSS é importado: tudo é utilitário gerado pelo Tailwind. */

export const cx = (...classes) => classes.filter(Boolean).join(' ')

export const container =
  'mx-auto w-full max-w-[72.5rem] px-[clamp(1.25rem,4.5vw,2.5rem)]'

export const section = 'py-[clamp(4.25rem,9vw,8rem)]'

export const eyebrow =
  "inline-flex items-center gap-[0.8rem] text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-lb-bronze-deep before:h-px before:w-[2.4rem] before:flex-none before:bg-lb-bronze before:content-['']"

export const eyebrowBare =
  'inline-flex items-center gap-[0.8rem] text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-lb-bronze-deep'

export const sectionTitle =
  'font-lb-display text-[clamp(1.9rem,5.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.01em] text-balance [&_em]:italic [&_em]:text-lb-bronze-deep'

export const sectionLead = 'max-w-[38rem] text-[clamp(1rem,2.6vw,1.125rem)] text-lb-ink-soft'

export const linkMore =
  'inline-flex items-center gap-[0.55rem] text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-lb-bronze-deep transition-all hover:gap-[0.85rem]'

export const chip =
  'inline-flex min-h-[2rem] items-center gap-[0.45rem] whitespace-nowrap rounded-full border border-lb-ink/15 px-[0.9rem] py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-lb-ink-soft'

export const chipDark = 'border-lb-cream/15 text-lb-nude'

export const field = 'grid gap-2'

export const fieldLabel =
  'text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-lb-ink-soft'

export const input =
  'min-h-[3.25rem] w-full rounded-[5px] border border-lb-ink/15 bg-lb-paper px-4 py-3 text-base text-lb-ink transition focus:border-lb-bronze focus:outline-none focus:ring-[3px] focus:ring-lb-bronze/20 aria-[invalid=true]:border-lb-error'

export const fieldError = 'text-[0.8rem] text-lb-error'

export const fieldHint = 'text-[0.8rem] text-lb-ink-soft'

export const pageHero =
  'border-b border-lb-ink/15 pt-[clamp(2.25rem,6vw,4rem)] pb-[clamp(2rem,5vw,3rem)]'

export const pageTitle =
  'mt-4 max-w-[22ch] font-lb-display text-[clamp(2rem,7.4vw,3.4rem)] font-medium leading-[1.14] [&_em]:italic [&_em]:text-lb-bronze-deep'

export const pageLead =
  'mt-4 max-w-[38rem] text-[clamp(1rem,2.6vw,1.125rem)] text-lb-ink-soft'
