import Figure from '../components/Figure.jsx'
import Step from '../components/Step.jsx'
import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

export default function PostInstall() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">STEP 5</div>
          <h1>설치 후 꼭 해야 할 것들</h1>
          <p className="muted">
            바탕화면이 떴다고 끝이 아닙니다. 드라이버, 업데이트, 기본 앱까지 챙기면
            “새 PC 같은” 상태가 됩니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="steps">
            <Step num="1" title="인터넷 연결 확인">
              <p>
                작업 표시줄 오른쪽 아이콘에서 Wi-Fi 또는 유선 연결 상태를 확인합니다.
                <strong>Wi-Fi가 아예 안 잡히면</strong> 랜 드라이버가 없는 상태라
                다음의 “드라이버 설치”를 먼저 진행해야 합니다.
              </p>
            </Step>

            <Step num="2" title="메인보드 / 노트북 드라이버 설치">
              <p>
                제조사 공식 사이트에서 본인 모델명을 검색해 드라이버를 받습니다.
              </p>
              <ul>
                <li>데스크톱: <strong>메인보드 제조사</strong> (ASUS, MSI, GIGABYTE, ASRock 등)</li>
                <li>노트북: <strong>노트북 제조사</strong> (삼성, LG, 레노버, HP, Dell 등)</li>
              </ul>
              <p>필수 드라이버 목록:</p>
              <ul>
                <li><strong>칩셋 (Chipset)</strong> — 가장 먼저 설치</li>
                <li><strong>랜 (LAN) / Wi-Fi</strong> — 인터넷 연결용</li>
                <li><strong>사운드 (Audio)</strong> — Realtek HD Audio 등</li>
                <li><strong>그래픽 (GPU)</strong> — NVIDIA / AMD / Intel</li>
                <li>(노트북) <strong>터치패드, 지문 인식, 특수 키</strong> 드라이버</li>
              </ul>
              <Callout type="info" title="제조사 통합 설치 도구">
                삼성 <em>Samsung Update</em>, LG <em>LG Update Center</em>, 레노버 <em>Vantage</em>,
                HP <em>Support Assistant</em> 같은 공식 도구를 쓰면 드라이버를 자동으로 잡아줘서 편합니다.
              </Callout>
              <Figure
                src="https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1400&q=80&auto=format&fit=crop"
                alt="노트북 키보드 클로즈업"
                caption="드라이버는 반드시 제조사 공식 사이트에서 받아야 안전합니다."
              />
            </Step>

            <Step num="3" title="윈도우 업데이트 끝까지 돌리기">
              <p>
                <strong>설정 → Windows Update → 업데이트 확인</strong>을 눌러 보이는 업데이트를 전부 설치합니다.
                한 번에 안 끝나기 때문에 재부팅하고 다시 “업데이트 확인”을 여러 번 반복하세요.
                이게 끝나야 보안이 제대로 잡힙니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Windows+Update+%ED%99%94%EB%A9%B4"
                alt="Windows Update 화면"
              />
            </Step>

            <Step num="4" title="정품 인증 확인">
              <p>
                <strong>설정 → 시스템 → 정품 인증(Activation)</strong>에서
                “Windows가 정품 인증되었습니다”가 뜨는지 확인합니다.
                디지털 라이선스가 Microsoft 계정에 연결된 PC라면 대부분 자동으로 됩니다.
              </p>
              <Callout type="warn" title="인증이 안 된다면">
                ① 같은 계정 / 같은 에디션으로 재설치했는지 확인 &nbsp;
                ② “문제 해결” 버튼 클릭 &nbsp;
                ③ 필요 시 <code>slui.exe 4</code> 실행해서 전화 인증
              </Callout>
            </Step>

            <Step num="5" title="기본 프로그램 설치 (한국 사용자용 추천)">
              <div className="grid">
                <div className="card">
                  <div className="ic">🌐</div>
                  <h3>웹 브라우저</h3>
                  <p>Chrome, Edge, Whale, Firefox 중 취향대로. 대부분 크롬을 씁니다.</p>
                </div>
                <div className="card">
                  <div className="ic">🔒</div>
                  <h3>백신</h3>
                  <p>Windows Defender만으로도 충분합니다. 필요하면 <em>Malwarebytes</em> 추가.</p>
                </div>
                <div className="card">
                  <div className="ic">🗜️</div>
                  <h3>압축 프로그램</h3>
                  <p>반디집, 7-Zip (알집 대신 권장)</p>
                </div>
                <div className="card">
                  <div className="ic">💬</div>
                  <h3>메신저</h3>
                  <p>카카오톡 PC, Slack, Discord</p>
                </div>
                <div className="card">
                  <div className="ic">📝</div>
                  <h3>문서</h3>
                  <p>Microsoft 365, 한컴오피스, 무료는 LibreOffice</p>
                </div>
                <div className="card">
                  <div className="ic">🎵</div>
                  <h3>미디어</h3>
                  <p>팟플레이어, VLC, KMPlayer</p>
                </div>
                <div className="card">
                  <div className="ic">📷</div>
                  <h3>캡처 / 이미지</h3>
                  <p>ShareX, Greenshot (윈도우 기본 캡처도 충분)</p>
                </div>
                <div className="card">
                  <div className="ic">🖥️</div>
                  <h3>원격 / 동기화</h3>
                  <p>OneDrive, Google Drive, Dropbox</p>
                </div>
              </div>
              <Callout type="info" title="winget 명령으로 한 번에 설치하기">
                파워유저라면 PowerShell에서 <code>winget install Google.Chrome 7zip.7zip Kakao.KakaoTalk VideoLAN.VLC</code>처럼
                한 줄로 여러 앱을 설치할 수 있습니다.
              </Callout>
            </Step>

            <Step num="6" title="한국 인터넷 환경 세팅 (선택)">
              <ul>
                <li>
                  <strong>공인(공동) 인증서 이동</strong> —
                  백업해둔 <code>NPKI</code> 폴더를 <code>C:\Users\[사용자]\AppData\LocalLow\NPKI</code>로 복사
                </li>
                <li><strong>공공기관 보안 프로그램</strong> — 각 사이트(은행, 국세청 등)에서 접속 시 자동 설치됨</li>
                <li><strong>카카오톡 대화 복원</strong> — 카톡 PC 설정 → 백업 복원</li>
              </ul>
            </Step>

            <Step num="7" title="개인화 & 편의성 설정">
              <ul>
                <li><strong>다크 모드</strong> — 설정 → 개인 설정 → 색 → 모드: 어둡게</li>
                <li><strong>시작 메뉴 정리</strong> — 오른쪽 클릭으로 필요 없는 앱 제거 / 고정 해제</li>
                <li><strong>파일 확장자 보이기</strong> — 파일 탐색기 → 보기 → 파일 확장명 체크</li>
                <li><strong>숨긴 파일 표시</strong> — 같은 메뉴에서 “숨긴 항목” 체크</li>
                <li><strong>작업 표시줄 정렬</strong> — 설정 → 개인 설정 → 작업 표시줄 → 정렬: 왼쪽</li>
                <li><strong>전원 옵션</strong> — 데스크톱은 “고성능”, 노트북은 “균형” 추천</li>
              </ul>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=%EC%9C%88%EB%8F%84%EC%9A%B0+%EA%B0%9C%EC%9D%B8%ED%99%94+%EC%84%A4%EC%A0%95"
                alt="윈도우 개인 설정 화면"
              />
            </Step>

            <Step num="8" title="복원 지점 만들기">
              <p>
                다 세팅했으면 이 상태를 <strong>복원 지점</strong>으로 저장해두면 좋습니다.
                나중에 문제가 생겨도 이 시점으로 되돌릴 수 있어요.
              </p>
              <ol>
                <li>시작 메뉴에서 <em>“복원 지점 만들기”</em> 검색 → 실행</li>
                <li>“시스템 보호” 탭에서 C: 선택 → <strong>구성</strong> → “시스템 보호 사용”</li>
                <li>디스크 공간 3~5% 할당 → 확인</li>
                <li><strong>만들기</strong> → 이름은 <em>“초기 세팅 완료”</em> 정도로</li>
              </ol>
              <Callout type="success" title="축하합니다! 🎉">
                이제 깨끗하게 세팅된 윈도우 11을 마음껏 사용하세요.
                문제가 생기면 다음 “문제 해결” 페이지를 확인해 보세요.
              </Callout>
            </Step>
          </div>

          <PrevNext
            prev={{ to: '/install', label: '4단계. 윈도우 설치 과정' }}
            next={{ to: '/troubleshoot', label: '자주 묻는 문제 해결' }}
          />
        </div>
      </section>
    </>
  )
}
