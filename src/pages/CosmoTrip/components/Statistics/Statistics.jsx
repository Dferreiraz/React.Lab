import './style.css'

const stats = [
  { number: '+200', description: 'viagens realizadas' },
  { number: '+500', description: 'turistas espaciais' },
  { number: '0', description: 'acidentes registrados' },
  { number: '100%', description: 'satisfação garantida' },
]

const Statistics = () => {
  return (
    <section className="section-statistics">
      {stats.map((stat, index) => (
        <div className="statistics-item" key={index}>
          <p className="statistics-number">{stat.number}</p>
          <p className="statistics-description">{stat.description}</p>
        </div>
      ))}
    </section>
  )
}

export default Statistics