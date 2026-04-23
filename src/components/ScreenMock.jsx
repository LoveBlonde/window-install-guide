export default function ScreenMock({ label, sub, tone = 'windows', caption }) {
  const tones = {
    windows: {
      bg: 'linear-gradient(135deg, #0b3a91 0%, #0e4ec2 55%, #1268e3 100%)',
      chrome: '#0a2a6b',
      icon: '🪟',
    },
    rufus:   {
      bg: 'linear-gradient(135deg, #142a4a 0%, #1e3a6b 50%, #2a4e93 100%)',
      chrome: '#0e1f3a',
      icon: '💾',
    },
    bios:    {
      bg: 'linear-gradient(135deg, #1a1a2e 0%, #2a2a48 50%, #3b3b63 100%)',
      chrome: '#0f0f1f',
      icon: '⚙️',
    },
    setup:   {
      bg: 'linear-gradient(135deg, #0a5a3b 0%, #0e7a4f 55%, #139d66 100%)',
      chrome: '#074028',
      icon: '🖥️',
    },
  }
  const t = tones[tone] || tones.windows

  return (
    <figure className="fig">
      <div className="screen-mock" style={{ background: t.bg }}>
        <div className="screen-mock-chrome" style={{ background: t.chrome }}>
          <span className="dot r" />
          <span className="dot y" />
          <span className="dot g" />
          <span className="screen-mock-chrome-title">{t.icon} &nbsp; {label}</span>
        </div>
        <div className="screen-mock-body">
          <div className="screen-mock-title">{label}</div>
          {sub && <div className="screen-mock-sub">{sub}</div>}
          <div className="screen-mock-tag">예시 화면 (Example)</div>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
