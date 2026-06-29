import { FaExclamationTriangle } from 'react-icons/fa'

function ConfirmModal({ show, title, message, confirmLabel = 'Eliminar', cancelLabel = 'Cancelar', onConfirm, onCancel }) {
  if (!show) return null

  return (
    <div className="modal d-block" tabIndex={-1} style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content modal-gamevault">
          <div className="modal-header">
            <h5 className="modal-title">{title || 'Confirmar acción'}</h5>
            <button type="button" className="btn-close" onClick={onCancel} />
          </div>
          <div className="modal-body text-center">
            <div className="confirm-icon">
              <FaExclamationTriangle />
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{message}</p>
          </div>
          <div className="modal-footer justify-content-center gap-2">
            <button className="btn btn-glass" onClick={onCancel}>
              {cancelLabel}
            </button>
            <button className="btn btn-danger-glass" onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
