export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container bar">
        <div>© {new Date().getFullYear()} 윈도우 설치 가이드 · 개인 학습용 한글 매뉴얼</div>
        <div className="muted">
          Microsoft Windows, Rufus, Ventoy는 각 제작사의 상표입니다.
        </div>
      </div>
    </footer>
  )
}
