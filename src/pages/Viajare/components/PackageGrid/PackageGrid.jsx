import { useState } from 'react'
import packages from '../../data/packages.js'
import PackageCard from '../PackageCard/PackageCard.jsx'
import PackageModal from '../PackageModal/PackageModal'

function PackageGrid() {
  const [selectedPackage, setSelectedPackage] = useState(null)

  const handlePackageOpen = (pkg) => {
    setSelectedPackage(pkg)
  }

  const handlePackageClose = () => {
    setSelectedPackage(null)
  }

  return (
    <>
      <section className="py-24 px-8 max-w-[1280px] mx-auto" id="pacotes">
        <div className="flex justify-between items-center mb-12 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4">
          <div>
            <p className="section-label">Pacotes Especiais</p>
            <h2 className="section-title text-[1.5em] font-bold">Nossos Pacotes</h2>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-8 mt-12 max-[768px]:grid-cols-1">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              package={pkg}
              onOpen={handlePackageOpen}
            />
          ))}
        </div>
      </section>
      {selectedPackage && (
        <PackageModal
          package={selectedPackage}
          onClose={handlePackageClose}
        />
      )}
    </>
  )
}

export default PackageGrid
