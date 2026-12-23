export default function Modal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] animate-sp-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl w-[90%] max-w-[500px] max-h-[90vh] overflow-y-auto shadow-[0_12px_24px_rgba(0,0,0,0.08)] animate-sp-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-[#E5E7EB]">
          <h2 className="text-xl font-semibold text-[#263238]">{title}</h2>
          <button
            className="bg-transparent border-none text-2xl text-[#717171] cursor-pointer p-1 flex items-center justify-center transition-colors duration-200 hover:text-[#263238]"
            onClick={onClose}
          >
            <i className="bx bx-x"></i>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
