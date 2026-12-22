/* Ícones em SVG autoral — traço fino, herdados da paleta (currentColor). */

function base(props) {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    focusable: 'false',
    ...props,
  }
}

export function IconWa(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.3a8.7 8.7 0 0 0-7.5 13.1L3.3 20.7l4.4-1.1A8.7 8.7 0 1 0 12 3.3Z" />
      <path
        d="M9 7.8c-.4 0-.7.4-.7.8 0 3.2 3.1 6.3 6.3 6.3.4 0 .8-.3.8-.7l.1-1c0-.2-.2-.5-.4-.6l-1.3-.7c-.2-.1-.5-.1-.7.1l-.5.5c-.9-.4-2-1.5-2.4-2.4l.5-.5c.2-.2.2-.5.1-.7l-.7-1.3c-.1-.2-.4-.4-.6-.4l-.5.6Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconIg(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.1" cy="6.9" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconClock(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s6.5-5.6 6.5-10.3A6.5 6.5 0 0 0 5.5 10.7C5.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </svg>
  )
}

export function IconArrow(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15" />
      <path d="M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  )
}

export function IconChevronL(props) {
  return (
    <svg {...base(props)}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </svg>
  )
}

export function IconChevronR(props) {
  return (
    <svg {...base(props)}>
      <path d="M9.5 5.5 16 12l-6.5 6.5" />
    </svg>
  )
}

export function IconClose(props) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 12.5 10 18 19.5 7" />
    </svg>
  )
}

export function IconCalendar(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  )
}

/* Motivo da marca: a linha do olhar com cílios — usado como ornamento. */
export function IconLash(props) {
  return (
    <svg {...base({ strokeWidth: 1.4, ...props })}>
      <path d="M2.5 15.5C6.5 9.5 17.5 9.5 21.5 15.5" />
      <path d="M2.5 15.5c4 3.6 15 3.6 19 0" opacity="0.45" />
      <path d="M6.4 11.4 5.2 9M10.2 10.2 9.6 7.6M14.2 10.2l.6-2.6M17.9 11.4l1.2-2.4" />
    </svg>
  )
}

export function IconQuote(props) {
  return (
    <svg {...base({ strokeWidth: 1.4, ...props })}>
      <path d="M5 13.5c0-4 2.2-6.8 5.5-8M5 13.5V18h5.5v-5.5H6.6M13.5 13.5c0-4 2.2-6.8 5.5-8M13.5 13.5V18H19v-5.5h-3.9" />
    </svg>
  )
}

export function IconBrush(props) {
  return (
    <svg {...base(props)}>
      <path d="M19.5 4.5 10 14" />
      <path d="M10.5 13.5c-2.6-.4-4.8.4-6 2.5 2.4.3 3.6 1.3 4.2 3.5 2.4-.7 3.3-2.8 2.8-5.4" />
    </svg>
  )
}

export function IconDrop(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5S6.5 9.6 6.5 13.7a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5Z" />
      <path d="M9.5 14.2a2.6 2.6 0 0 0 2 2.6" opacity="0.6" />
    </svg>
  )
}

export function IconEye(props) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  )
}
