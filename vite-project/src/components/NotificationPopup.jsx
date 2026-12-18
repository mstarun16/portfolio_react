import { CheckCircleOutlined, CloseCircleOutlined, LoadingOutlined, MailOutlined } from '@ant-design/icons'

function NotificationPopup({ notification, onClose }) {
  if (!notification) return null

  const icons = {
    loading: <LoadingOutlined />,
    mail: <MailOutlined />,
    success: <CheckCircleOutlined />,
    error: <CloseCircleOutlined />,
  }

  return (
    <div className="notification-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className={`notification-popup ${notification.type}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="notification-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="notification-icon">{icons[notification.type] || icons.success}</div>
        <h2 id="notification-title">{notification.title}</h2>
        {notification.message && <p>{notification.message}</p>}
        {notification.action && (
          <button type="button" className="notification-action" onClick={notification.action.onClick}>
            {notification.action.label}
          </button>
        )}
        {notification.actions && (
          <div className="notification-actions">
            {notification.actions.map((action) => (
              <button
                key={action.label}
                type="button"
                className={`notification-action ${action.variant || ''}`}
                onClick={action.onClick}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
        {!notification.action && !notification.actions && (
          <button type="button" className="notification-action" onClick={onClose}>Close</button>
        )}
      </div>
    </div>
  )
}

export default NotificationPopup
