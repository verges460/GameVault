import { FaExclamationTriangle } from 'react-icons/fa'

function ErrorAlert({ message, onRetry }) {
  return (
    <div className="error-card">
      <FaExclamationTriangle size={32} color="#ef4444" style={{ marginBottom: '0.75rem' }} />
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-accent btn-sm" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default ErrorAlert
