import destinations from '../../data/destinations.js'
import DestinationCard from '../DestinationCard/DestinationCard.jsx'

function DestinationGrid() {
    return (
        <section className="py-24 px-8 max-w-[1280px] mx-auto max-[768px]:py-16 max-[768px]:px-6" id="destinos">
            <div className="max-w-[1280px] mx-auto">
                <div className="flex justify-between items-center mb-12 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4">
                    <div>
                        <p className="section-label">Seleção Editorial</p>
                        <h2 className="section-title text-[1.5em] font-bold">Destinos em Destaque</h2>
                    </div>
                    <a href="#" className="text-[#1a5f57] font-semibold flex items-center gap-2 transition-all duration-300 hover:gap-3">
                        Ver todos os destinos
                        <span>→</span>
                    </a>
                </div>
                <div className="grid grid-cols-2 gap-8 max-[768px]:grid-cols-1">
                    {destinations.map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default DestinationGrid
