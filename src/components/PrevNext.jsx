import { Link } from 'react-router-dom'

export default function PrevNext({ prev, next }) {
  return (
    <div className="prevnext">
      <div>
        {prev && (
          <Link to={prev.to}>
            <span className="dir">← 이전 단계</span>
            <span className="title">{prev.label}</span>
          </Link>
        )}
      </div>
      <div>
        {next && (
          <Link to={next.to} className="next">
            <span className="dir">다음 단계 →</span>
            <span className="title">{next.label}</span>
          </Link>
        )}
      </div>
    </div>
  )
}
