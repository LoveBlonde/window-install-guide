export default function Step({ num, title, children }) {
  return (
    <div className="step">
      <div className="num">{num}</div>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}
