import { FaCheckCircle, FaTimesCircle, FaInfoCircle } from 'react-icons/fa'

const TYPE_MAP = {
  success: { icon: FaCheckCircle, className: 'toast-success' },
  danger: { icon: FaTimesCircle, className: 'toast-danger' },
  info: { icon: FaInfoCircle, className: 'toast-info' },
}

function Toast({ toast }) {
  if (!toast) return null

  const config = TYPE_MAP[toast.type] || TYPE_MAP.info
  const Icon = config.icon

  return (
    <div className="toast-container">
      <div className={`custom-toast ${config.className}`}>
        <Icon size={18} />
        <span>{toast.message}</span>
      </div>
    </div>
  )
}

function GlobalToast({ toast }) {
  return <Toast toast={toast} />
}

export default GlobalToast
