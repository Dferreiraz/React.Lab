const typeClasses = {
  success: 'bg-white border-l-4 border-[#4CAF50] text-[#263238] [&_i]:text-[#4CAF50]',
  error: 'bg-white border-l-4 border-[#f44336] text-[#263238] [&_i]:text-[#f44336]',
  info: 'bg-white border-l-4 border-[#3B7CF6] text-[#263238] [&_i]:text-[#3B7CF6]',
}

export default function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-[1100] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-5 py-4 rounded-lg shadow-[0_8px_16px_rgba(171,190,209,0.4)] animate-sp-slide-in-right min-w-[300px] ${typeClasses[toast.type] || ''}`}
        >
          <i
            className={`bx text-xl ${toast.type === 'success' ? 'bx-check-circle' : toast.type === 'error' ? 'bx-error-circle' : 'bx-info-circle'}`}
          ></i>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
