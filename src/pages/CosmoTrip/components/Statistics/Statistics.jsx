const stats = [
  { number: '+200', description: 'viagens realizadas' },
  { number: '+500', description: 'turistas espaciais' },
  { number: '0', description: 'acidentes registrados' },
  { number: '100%', description: 'satisfação garantida' },
]

const Statistics = () => {
  return (
    <section className="flex justify-center gap-14 bg-ct-l-black px-5 py-10 flex-wrap max-[768px]:gap-[30px]">
      {stats.map((stat, index) => (
        <div className="flex flex-col gap-5 text-center max-[768px]:w-[45%]" key={index}>
          <p className="text-ct-pink text-[45px] font-ct-title">{stat.number}</p>
          <p className="text-ct-gray font-ct-body text-base">{stat.description}</p>
        </div>
      ))}
    </section>
  )
}

export default Statistics
