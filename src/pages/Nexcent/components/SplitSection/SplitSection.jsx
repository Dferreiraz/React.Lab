export const SplitSection = ({ imageSrc, imageAlt, title, text, reversed }) => {
  return (
    <section className="py-20">
      <div
        className={`max-w-[1200px] mx-auto px-5 flex items-center justify-between gap-[50px] max-[768px]:flex-col max-[768px]:gap-[30px] ${reversed ? 'flex-row-reverse max-[768px]:flex-col' : ''}`}
      >
        <div className="flex-1">
          <img src={imageSrc} alt={imageAlt} className="max-w-full h-auto" />
        </div>
        <div className="flex-1 max-[768px]:text-center">
          <h2 className="text-[36px] mb-5 text-[#4D4D4D] font-semibold leading-[1.2]">{title}</h2>
          <p className="mb-[30px] text-[#717171]">{text}</p>
          <a
            href="#contato"
            className="inline-block px-7 py-[14px] rounded-[4px] text-base font-medium cursor-pointer border-none text-center bg-[#4CAF50] text-white hover:bg-[#3e8e41]"
          >
            Saiba mais
          </a>
        </div>
      </div>
    </section>
  )
}
