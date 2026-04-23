import Figure from '../components/Figure.jsx'
import Step from '../components/Step.jsx'
import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

export default function Install() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">STEP 4</div>
          <h1>윈도우 11 설치 과정</h1>
          <p className="muted">
            USB로 부팅되면 드디어 설치 화면이 뜹니다. 아래 12단계를 순서대로 따라오세요.
            전체 과정은 SSD 기준 <strong>15 ~ 30분</strong> 정도 걸립니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="steps">

            <Step num="1" title="언어 · 시간 · 키보드 선택">
              <p>
                첫 화면에서 아래 세 가지를 선택합니다. 기본값 그대로 두고 <strong>“다음”</strong>을 누르면 됩니다.
              </p>
              <ul>
                <li>설치할 언어: <strong>한국어(대한민국)</strong></li>
                <li>시간 및 통화 형식: <strong>한국어(대한민국)</strong></li>
                <li>키보드 또는 입력 방법: <strong>Microsoft 입력기</strong></li>
              </ul>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=%EC%96%B8%EC%96%B4+%C2%B7+%EC%8B%9C%EA%B0%84+%EC%84%A0%ED%83%9D+%ED%99%94%EB%A9%B4"
                alt="윈도우 설치 첫 화면"
                caption="보통 한국어가 기본 선택되어 있습니다."
              />
            </Step>

            <Step num="2" title="“지금 설치” 클릭">
              <p>
                파란색 <strong>“지금 설치”</strong> 버튼을 누릅니다. 아래의 “컴퓨터 복구”는
                기존 윈도우에 문제가 있을 때 쓰는 메뉴라 새로 설치할 때는 건드리지 않습니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=%EC%A7%80%EA%B8%88+%EC%84%A4%EC%B9%98+%EB%B2%84%ED%8A%BC"
                alt="지금 설치 버튼"
              />
            </Step>

            <Step num="3" title="제품 키 입력 (또는 건너뛰기)">
              <p>
                사용 중인 PC를 재설치하는 거라면 <strong>“제품 키가 없음”</strong>을 누르세요.
                기존에 연결된 디지털 라이선스가 설치 후 자동으로 인식됩니다.
              </p>
              <p>
                새 PC거나 새 라이선스를 샀다면 <code>XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</code> 형식의 제품 키를 입력합니다.
              </p>
              <Callout type="info">
                설치 끝나고 “설정 → 시스템 → 정품 인증”에서 언제든 제품 키를 나중에 넣을 수 있습니다.
              </Callout>
            </Step>

            <Step num="4" title="운영체제 에디션 선택">
              <p>
                사용할 에디션을 고릅니다. 대부분의 개인 사용자는 <strong>Windows 11 Home</strong> 또는
                <strong>Pro</strong>를 선택합니다.
              </p>
              <table className="table">
                <thead><tr><th>에디션</th><th>누구에게?</th></tr></thead>
                <tbody>
                  <tr><td>Home</td><td>일반 개인 사용자 (기본)</td></tr>
                  <tr><td>Pro</td><td>원격 데스크톱, BitLocker, Hyper-V 필요한 사용자</td></tr>
                  <tr><td>Education / Enterprise</td><td>학교·회사 볼륨 라이선스</td></tr>
                </tbody>
              </table>
              <Callout type="warn" title="내 라이선스에 맞는 에디션을 골라야 함">
                기존에 Home 라이선스였는데 Pro로 설치하면 정품 인증이 안 됩니다.
                잘 모르겠다면 기존에 쓰던 에디션 그대로 선택하세요.
              </Callout>
            </Step>

            <Step num="5" title="사용권 계약 동의">
              <p>
                <strong>“Microsoft 소프트웨어 사용권 계약에 동의합니다”</strong>에 체크 → 다음.
              </p>
            </Step>

            <Step num="6" title="설치 유형: “사용자 지정” 선택">
              <p>
                두 가지 선택지가 나옵니다:
              </p>
              <ul>
                <li><strong>업그레이드</strong> — 기존 파일과 앱 유지 (현재 윈도우에서 실행한 경우만 가능)</li>
                <li>
                  <strong>사용자 지정(고급)</strong> — <em>깨끗한 설치</em>.
                  파티션을 직접 정리하고 새로 설치합니다. <strong>USB 부팅 설치는 이것만 선택 가능합니다.</strong>
                </li>
              </ul>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=%EC%84%A4%EC%B9%98+%EC%9C%A0%ED%98%95+%EC%84%A0%ED%83%9D"
                alt="설치 유형 선택 화면"
              />
            </Step>

            <Step num="7" title="파티션 선택 — 가장 중요한 단계!">
              <Callout type="danger" title="여기서 실수하면 데이터 복구 어렵습니다">
                여러 드라이브가 보이면 어느 디스크가 C 드라이브(기존 윈도우)인지 <strong>용량을 보고</strong> 꼭 구분하세요.
                데이터 드라이브(D/E)를 잘못 포맷하면 안에 있던 사진, 문서가 전부 사라집니다.
              </Callout>

              <h4>상황 1 — 깨끗하게 새로 설치 (권장)</h4>
              <ol>
                <li>윈도우를 설치할 디스크(SSD)의 모든 파티션을 차례로 선택하고 <strong>“삭제”</strong> 클릭</li>
                <li>해당 디스크가 <em>“할당되지 않은 공간”</em> 하나로만 남으면 선택 후 <strong>“다음”</strong></li>
                <li>윈도우가 알아서 필요한 파티션(시스템, MSR, 복구, 주 파티션)을 자동으로 만들어 줍니다.</li>
              </ol>

              <h4>상황 2 — 데이터 드라이브(D/E)는 살리고 C만 포맷</h4>
              <ol>
                <li>C 드라이브에 해당하는 <strong>주 파티션</strong>만 선택</li>
                <li><strong>“포맷”</strong> 클릭 → 경고 확인 → 다음</li>
                <li>D/E 드라이브는 <strong>절대 건드리지 말 것!</strong></li>
              </ol>

              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=%ED%8C%8C%ED%8B%B0%EC%85%98+%EC%84%A0%ED%83%9D+%ED%99%94%EB%A9%B4"
                alt="파티션 선택 화면"
                caption="디스크 0, 디스크 1 등 번호를 꼭 확인하고 진행하세요."
              />

              <Callout type="warn" title="파티션에 “드라이브 0에 Windows를 설치할 수 없습니다” 오류가 뜬다면?">
                Rufus로 만들 때 GPT/UEFI 조합이 아니거나, BIOS가 Legacy 모드일 가능성이 높습니다.
                <a href="/troubleshoot"> 문제 해결 페이지</a>에서 자세한 해결 방법을 참고하세요.
              </Callout>
            </Step>

            <Step num="8" title="파일 복사 & 재부팅 대기">
              <p>
                “Windows를 설치하는 중입니다” 화면에서 다음 작업이 자동으로 진행됩니다:
              </p>
              <ul>
                <li>Windows 파일 복사</li>
                <li>설치할 파일 준비</li>
                <li>기능 설치</li>
                <li>업데이트 설치</li>
                <li>마무리 중</li>
              </ul>
              <p>
                중간에 한 번 이상 <strong>자동 재부팅</strong>됩니다.
                재부팅될 때 “Press any key to boot from USB...” 문구가 다시 뜨면 <strong>아무 키도 누르지 마세요.</strong>
                그래야 내장 디스크로 부팅이 넘어갑니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Windows%EB%A5%BC+%EC%84%A4%EC%B9%98%ED%95%98%EB%8A%94+%EC%A4%91%EC%9E%85%EB%8B%88%EB%8B%A4"
                alt="Windows 설치 진행 화면"
              />
            </Step>

            <Step num="9" title="국가 · 키보드 레이아웃 선택">
              <p>
                첫 재부팅 후 <strong>“국가 또는 지역” — 대한민국</strong> 선택,
                <strong>“키보드 레이아웃” — Microsoft 입력기</strong> 선택 후 다음.
              </p>
              <p>
                두 번째 키보드 레이아웃은 대부분 필요 없으니 <strong>“건너뛰기”</strong>를 눌러도 됩니다.
              </p>
            </Step>

            <Step num="10" title="네트워크 연결">
              <p>
                유선은 자동으로 연결됩니다. 무선이면 Wi-Fi 목록에서 선택 → 비밀번호 입력.
              </p>
              <Callout type="info" title="로컬 계정으로 설치하고 싶다면?">
                윈도우 11 Home은 기본적으로 Microsoft 계정 로그인을 요구합니다.
                Rufus 옵션에서 “계정 요구사항 제거”를 체크했다면 여기서 <strong>“연결되지 않음”</strong>이
                뜨고 로컬 계정을 만들 수 있어요.<br/>
                옵션을 체크하지 않았다면 <kbd>Shift</kbd>+<kbd>F10</kbd>을 눌러 명령 프롬프트를 열고
                <code>OOBE\BYPASSNRO</code>를 실행 → 재부팅 → “연결되지 않음” 경로로 진행합니다.
              </Callout>
            </Step>

            <Step num="11" title="Microsoft 계정 로그인 / 로컬 계정 생성">
              <p>
                Microsoft 계정 로그인 시 설정(테마, 앱 목록)이 다른 PC와 동기화되고
                윈도우 디지털 라이선스가 계정에 연결되어 편리합니다.
              </p>
              <ul>
                <li>이메일 입력 → 비밀번호 → 2단계 인증 코드 → 다음</li>
                <li>PIN 만들기 (로그인 편의용, 기본 4자리 숫자)</li>
                <li>개인정보 설정 — 위치, 광고 ID 등은 전부 <strong>“아니요”</strong>로 해도 무방합니다.</li>
              </ul>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Microsoft+%EA%B3%84%EC%A0%95+%EB%A1%9C%EA%B7%B8%EC%9D%B8"
                alt="Microsoft 계정 로그인 화면"
              />
            </Step>

            <Step num="12" title="개인화 설정 & 바탕화면 진입">
              <p>
                “이 장치를 어떻게 사용할 계획이세요?” 설문은 건너뛰어도 됩니다.
                마지막에 “안녕하세요, 조금만 기다려 주세요...” 애니메이션이 끝나면
                드디어 <strong>윈도우 11 바탕화면</strong>이 뜹니다!
              </p>
              <Callout type="success" title="설치 완료!">
                고생하셨습니다. 이제 USB를 뽑고, 다음 페이지에서 꼭 해야 할 설치 후 작업을 이어서 해주세요.
              </Callout>
            </Step>

          </div>

          <PrevNext
            prev={{ to: '/bios', label: '3단계. BIOS 부팅 설정' }}
            next={{ to: '/post-install', label: '5단계. 설치 후 설정' }}
          />
        </div>
      </section>
    </>
  )
}
