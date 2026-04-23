import Figure from '../components/Figure.jsx'
import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

export default function Requirements() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">STEP 1</div>
          <h1>준비물 체크리스트</h1>
          <p className="muted">
            설치 USB를 만들기 전에 꼭 준비해야 할 것들을 정리했습니다.
            이 단계에서 놓치면 설치 중간에 멈출 수 있으니 꼼꼼히 확인하세요.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-list">
            <a href="#hw">① 하드웨어 준비물</a>
            <a href="#sw">② 소프트웨어 / 파일</a>
            <a href="#backup">③ 데이터 백업</a>
            <a href="#spec">④ 최소 사양 확인</a>
          </div>

          <h2 id="hw">① 하드웨어 준비물</h2>

          <Figure
            src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=1400&q=80&auto=format&fit=crop"
            alt="USB 메모리 여러 개"
            caption="최소 8GB 이상 USB 메모리 (16GB 추천)"
          />

          <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>항목</th><th>권장 사양</th><th>비고</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>USB 메모리</td>
                <td><strong>8GB 이상</strong> (16GB 권장)</td>
                <td>USB 3.0 이상이면 속도가 훨씬 빠릅니다.</td>
              </tr>
              <tr>
                <td>설치할 PC</td>
                <td>UEFI 지원, 64비트 CPU</td>
                <td>윈도우 11은 TPM 2.0, Secure Boot 필요</td>
              </tr>
              <tr>
                <td>인터넷 연결</td>
                <td>유선 또는 Wi-Fi</td>
                <td>ISO 다운로드 및 설치 중 필요</td>
              </tr>
              <tr>
                <td>키보드 / 마우스</td>
                <td>유선 또는 블루투스</td>
                <td>설치 초기에는 유선이 안전합니다.</td>
              </tr>
            </tbody>
          </table>
          </div>

          <Callout type="warn" title="USB 안의 기존 데이터는 전부 삭제됩니다">
            설치 USB로 만드는 순간 해당 USB 안의 파일은 전부 포맷됩니다.
            중요한 파일이 있다면 먼저 다른 곳에 옮겨두세요.
          </Callout>

          <h2 id="sw">② 소프트웨어 / 파일 준비물</h2>

          <Figure
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80&auto=format&fit=crop"
            alt="회로 기판 클로즈업"
            caption="윈도우 ISO, Rufus, 드라이버 파일을 미리 받아둡니다."
          />

          <ul>
            <li>
              <strong>윈도우 11 ISO 이미지</strong> — Microsoft 공식 사이트에서 무료로 제공합니다.
              <br /><a href="https://www.microsoft.com/software-download/windows11" target="_blank" rel="noreferrer">microsoft.com/software-download/windows11</a>
            </li>
            <li>
              <strong>Rufus</strong> — 부팅 USB를 만드는 가장 안정적인 무료 도구입니다.
              <br /><a href="https://rufus.ie/ko/" target="_blank" rel="noreferrer">rufus.ie/ko</a>
            </li>
            <li>
              <strong>메인보드 드라이버</strong> — 랜 카드, 칩셋, GPU 드라이버를 미리 다운받아
              USB에 함께 넣어두면 설치 후 바로 인터넷이 되지 않아도 문제없습니다.
            </li>
            <li>
              <strong>(선택) 정품 인증 키</strong> — 이미 사용 중인 PC라면 디지털 라이선스가
              Microsoft 계정에 연결되어 자동 인증됩니다.
            </li>
          </ul>

          <Callout type="info" title="Rufus 말고 다른 도구는?">
            Microsoft의 <em>Media Creation Tool</em>도 공식 도구지만, Rufus가 더 빠르고
            옵션이 많아서 초보자분들께도 Rufus를 추천합니다. Ventoy는 여러 ISO를 한 USB에
            담고 싶을 때만 권장합니다.
          </Callout>

          <h2 id="backup">③ 중요한 데이터 먼저 백업</h2>

          <Figure
            src="https://images.unsplash.com/photo-1551225569-d5beebb46ab9?w=1400&q=80&auto=format&fit=crop"
            alt="외장 하드 드라이브"
            caption="외장 하드나 클라우드에 내 문서, 사진을 반드시 백업하세요."
          />

          <ul>
            <li><strong>문서 / 바탕화면 / 다운로드 폴더</strong>: 가장 많이 놓치는 위치</li>
            <li><strong>브라우저 북마크 / 비밀번호</strong>: 크롬/엣지는 계정 동기화 사용</li>
            <li><strong>카카오톡 대화 백업</strong>: PC 카톡 설정 → 백업 사용</li>
            <li><strong>공인인증서 / 금융 인증서</strong>: 이동 USB로 저장</li>
            <li><strong>게임 세이브 파일</strong>: 스팀은 클라우드 지원, 그 외엔 폴더 백업</li>
          </ul>

          <Callout type="danger" title="깨끗한 재설치 시 주의">
            “이 PC 초기화 - 모든 항목 제거” 또는 아래 설치 과정에서 C 드라이브를 포맷하면
            복구가 매우 어렵습니다. 반드시 백업 먼저!
          </Callout>

          <h2 id="spec">④ 윈도우 11 최소 사양</h2>

          <Figure
            src="https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=1400&q=80&auto=format&fit=crop"
            alt="메인보드"
            caption="윈도우 11은 TPM 2.0, Secure Boot, UEFI를 요구합니다."
          />

          <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>항목</th><th>최소 요구사항</th></tr>
            </thead>
            <tbody>
              <tr><td>CPU</td><td>1GHz 이상, 2코어 이상, 64비트</td></tr>
              <tr><td>RAM</td><td>4GB 이상 (실사용 8GB 권장)</td></tr>
              <tr><td>저장장치</td><td>64GB 이상 (SSD 권장)</td></tr>
              <tr><td>시스템 펌웨어</td><td>UEFI, Secure Boot 지원</td></tr>
              <tr><td>TPM</td><td>TPM 2.0</td></tr>
              <tr><td>그래픽</td><td>DirectX 12, WDDM 2.0</td></tr>
              <tr><td>디스플레이</td><td>9인치 이상, HD(720p)</td></tr>
            </tbody>
          </table>
          </div>

          <Callout type="info" title="내 PC가 윈도우 11을 지원할까?">
            Microsoft의 <strong>PC 상태 검사 앱(PC Health Check)</strong>을 설치하면
            내 PC가 윈도우 11 요구사항을 만족하는지 자동으로 알려줍니다.
          </Callout>

          <PrevNext
            prev={{ to: '/', label: '홈으로' }}
            next={{ to: '/create-usb', label: '2단계. 설치 USB 만들기' }}
          />
        </div>
      </section>
    </>
  )
}
