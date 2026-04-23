const icons = {
  info: 'ℹ',
  warn: '⚠',
  danger: '🚫',
  success: '✓',
}

export default function Callout({ type = 'info', title, children }) {
  return (
    <div className={`callout ${type}`}>
      <div className="icn" aria-hidden>{icons[type]}</div>
      <div>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  )
}
