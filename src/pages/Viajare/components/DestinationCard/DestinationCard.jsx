function DestinationCard({ destination }) {
  return (
    <article className="group relative rounded-lg overflow-hidden aspect-[16/10] cursor-pointer">
      <img
        src={destination.image}
        alt={destination.name}
        className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 right-0 p-8 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),transparent)] text-white transition-all duration-300">
        <p className="text-sm font-semibold uppercase tracking-[1px] mb-2 opacity-90">
          {destination.country}
        </p>
        <h3 className="font-vj-serif text-[1.75rem] font-bold mb-2">{destination.name}</h3>
        <p className="text-[0.95rem] leading-[1.6] mb-4 opacity-90">{destination.description}</p>
        <a
          href="#pacotes"
          className="text-white font-semibold inline-flex items-center gap-2 transition-all duration-300 hover:gap-3"
        >
          Ver pacotes
          <span>→</span>
        </a>
      </div>
    </article>
  )
}

export default DestinationCard
