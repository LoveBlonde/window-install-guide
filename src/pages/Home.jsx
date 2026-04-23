import { Link } from 'react-router-dom'

const steps = [
  {
    to: '/requirements',
    icon: '🧰',
    title: '1. 준비물 확인',
    desc: 'USB, ISO, 백업 등 설치 전에 꼭 필요한 것들을 체크합니다.',
  },
  {
    to: '/create-usb',
    icon: '💾',
    title: '2. 설치 USB 만들기',
    desc: 'Rufus로 부팅 가능한 윈도우 11 설치 USB를 제작합니다.',
  },
  {
    to: '/bios',
    icon: '⚙️',
    title: '3. BIOS 부팅 설정',
    desc: '부팅 우선순위를 USB로 바꾸고 Secure Boot, UEFI를 확인합니다.',
  },
  {
    to: '/install',
    icon: '🖥️',
    title: '4. 윈도우 설치',
    desc: '파티션, 제품 키, 계정 로그인까지 설치 화면을 순서대로 따라합니다.',
  },
  {
    to: '/post-install',
    icon: '🚀',
    title: '5. 설치 후 설정',
    desc: '드라이버, 윈도우 업데이트, 자주 쓰는 기본 프로그램을 설치합니다.',
  },
  {
    to: '/troubleshoot',
    icon: '🛟',
    title: '문제 해결',
    desc: '자주 발생하는 오류와 해결 방법을 한 페이지에 모았습니다.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero container">
        <span className="eyebrow">초보자를 위한 친절한 가이드</span>
        <h1>윈도우 설치 USB,<br/>처음부터 끝까지 따라하기</h1>
        <p className="lead">
          처음 포맷하는 분도 헷갈리지 않도록 준비물부터 설치 후 설정까지
          순서대로 정리했습니다. 화면 그대로 따라오시면 누구나 성공할 수 있어요.
        </p>
        <div className="hero-cta">
          <Link to="/requirements" className="btn btn-primary">지금 시작하기 →</Link>
          <Link to="/create-usb" className="btn">USB 바로 만들기</Link>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1600&q=80&auto=format&fit=crop"
            alt="책상 위의 PC와 모니터"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>전체 순서 한눈에 보기</h2>
          <p>아래 순서대로 따라오시면 보통 <strong>30분 ~ 1시간</strong> 안에 설치가 끝납니다.</p>
          <div className="grid">
            {steps.map((s) => (
              <Link to={s.to} key={s.to} className="card card-link">
                <div className="ic">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>이 가이드의 특징</h2>
          <div className="grid">
            <div className="card">
              <div className="ic">🇰🇷</div>
              <h3>완전 한글 가이드</h3>
              <p>모든 설명과 캡션을 한국어로 작성했습니다. 영어 용어는 괄호로 병기했어요.</p>
            </div>
            <div className="card">
              <div className="ic">🖼️</div>
              <h3>화면 캡처 중심</h3>
              <p>단계마다 참고 이미지를 넣어 눈으로 먼저 확인하고 따라할 수 있게 했습니다.</p>
            </div>
            <div className="card">
              <div className="ic">⚠️</div>
              <h3>실수 방지 팁</h3>
              <p>데이터 백업, 파티션 선택 등 자주 실수하는 구간에는 경고를 표시했습니다.</p>
            </div>
            <div className="card">
              <div className="ic">🛟</div>
              <h3>문제 해결 페이지</h3>
              <p>“USB로 부팅이 안 돼요”, “TPM 오류” 같은 자주 묻는 문제들을 모았습니다.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
