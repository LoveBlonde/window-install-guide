import Figure from '../components/Figure.jsx'
import ScreenMock from '../components/ScreenMock.jsx'
import Step from '../components/Step.jsx'
import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

export default function BiosSetup() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">STEP 3</div>
          <h1>BIOS / 부팅 메뉴 설정</h1>
          <p className="muted">
            만든 USB로 부팅하려면 PC의 BIOS(또는 UEFI)에서 부팅 순서를 바꿔야 합니다.
            제조사마다 단축키와 화면이 조금씩 달라요.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>먼저 알아둘 것 — BIOS와 부팅 메뉴의 차이</h2>
          <ul>
            <li>
              <strong>부팅 메뉴(Boot Menu)</strong> — “이번 한 번만” USB로 부팅하고 싶을 때 누릅니다.
              대부분 <kbd>F12</kbd>, <kbd>F11</kbd>, <kbd>ESC</kbd> 중 하나.
            </li>
            <li>
              <strong>BIOS / UEFI 설정</strong> — 부팅 순서 자체를 영구적으로 바꾸거나
              Secure Boot, TPM을 켤 때 들어갑니다. 보통 <kbd>DEL</kbd>, <kbd>F2</kbd>.
            </li>
          </ul>

          <Callout type="info" title="초보자라면 부팅 메뉴가 편합니다">
            설치는 한 번만 부팅하면 끝나니, 굳이 BIOS의 부팅 순서를 바꾸지 말고
            부팅 메뉴에서 USB를 딱 한 번만 선택하는 게 안전해요.
          </Callout>

          <h2 id="keys">제조사별 단축키 요약</h2>

          <Figure
            src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1400&q=80&auto=format&fit=crop"
            alt="키보드 F 키"
            caption="전원 버튼을 누르자마자 바로 단축키를 연타하세요."
          />

          <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>제조사 / 기종</th>
                <th>부팅 메뉴</th>
                <th>BIOS 진입</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>삼성 노트북</td><td><kbd>F10</kbd></td><td><kbd>F2</kbd></td></tr>
              <tr><td>LG 그램 / 노트북</td><td><kbd>F10</kbd></td><td><kbd>F2</kbd></td></tr>
              <tr><td>한성 / 주연테크</td><td><kbd>F7</kbd></td><td><kbd>DEL</kbd></td></tr>
              <tr><td>ASUS (메인보드/노트북)</td><td><kbd>F8</kbd></td><td><kbd>F2</kbd> 또는 <kbd>DEL</kbd></td></tr>
              <tr><td>MSI</td><td><kbd>F11</kbd></td><td><kbd>DEL</kbd></td></tr>
              <tr><td>GIGABYTE</td><td><kbd>F12</kbd></td><td><kbd>DEL</kbd></td></tr>
              <tr><td>ASRock</td><td><kbd>F11</kbd></td><td><kbd>F2</kbd> / <kbd>DEL</kbd></td></tr>
              <tr><td>HP</td><td><kbd>F9</kbd></td><td><kbd>ESC</kbd> → <kbd>F10</kbd></td></tr>
              <tr><td>Dell</td><td><kbd>F12</kbd></td><td><kbd>F2</kbd></td></tr>
              <tr><td>Lenovo 씽크패드</td><td><kbd>F12</kbd></td><td><kbd>F1</kbd></td></tr>
              <tr><td>Lenovo 아이디어패드</td><td><kbd>Fn</kbd>+<kbd>F12</kbd></td><td><kbd>Fn</kbd>+<kbd>F2</kbd></td></tr>
              <tr><td>Acer</td><td><kbd>F12</kbd></td><td><kbd>F2</kbd></td></tr>
            </tbody>
          </table>
          </div>

          <Callout type="warn" title="부팅 메뉴가 안 뜬다면?">
            노트북은 <strong>Fn Lock</strong>이 걸려있거나 BIOS에서 <em>“F12 Boot Menu”</em> 옵션이
            꺼져있는 경우가 많습니다. BIOS로 진입 후 Boot 탭에서 Boot Menu를 Enabled로 바꾸세요.
          </Callout>

          <h2 id="flow">USB 부팅 전체 흐름</h2>

          <div className="steps">
            <Step num="1" title="설치 USB를 PC에 꽂기">
              <p>
                꺼진 상태에서 USB를 꽂는 게 가장 안전합니다.
                데스크톱은 <strong>메인보드의 뒤쪽 USB 포트</strong>에 꽂으세요 (전면 포트보다 안정적).
              </p>
            </Step>

            <Step num="2" title="전원 버튼 → 부팅 단축키 연타">
              <p>
                전원을 켜자마자 <strong>바로</strong> 위 표의 부팅 메뉴 단축키를 연타합니다.
                윈도우 로고가 나타나면 이미 늦은 거니 다시 재부팅해서 타이밍을 잡으세요.
              </p>
              <ScreenMock
                tone="bios"
                label="Boot Menu (부팅 메뉴)"
                sub="UEFI: USB 이름 · Windows Boot Manager · Internal SSD"
                caption="부팅 메뉴에서 설치 USB 이름이 보이는지 확인하세요."
              />
            </Step>

            <Step num="3" title="UEFI: <USB 이름> 항목 선택">
              <p>
                부팅 메뉴에는 보통 USB가 두 번 표시됩니다:
              </p>
              <ul>
                <li><strong>UEFI: Sandisk Cruzer ...</strong> ← 이 항목 선택</li>
                <li>Sandisk Cruzer ... (레거시 / CSM)</li>
              </ul>
              <Callout type="warn">
                최신 PC + 윈도우 11은 반드시 <strong>UEFI: ...</strong>로 시작하는 항목을 선택해야 합니다.
                레거시(CSM)로 부팅하면 MBR 파티션이 되어 설치 중 오류가 나거나 부팅이 안 됩니다.
              </Callout>
            </Step>

            <Step num="4" title="“Press any key to boot from USB...”">
              <p>
                화면에 위 문구가 뜨면 <strong>스페이스바</strong> 같은 아무 키나 누르세요.
                이 메시지를 놓치면 기존 OS로 부팅되니 빠르게 한 번 눌러주세요.
              </p>
            </Step>
          </div>

          <h2 id="uefi">BIOS에서 꼭 확인할 설정 (윈도우 11)</h2>

          <ScreenMock
            tone="bios"
            label="UEFI BIOS 설정 화면"
            sub="Advanced → Boot · Secure Boot · TPM · Boot Priority"
            caption="대부분의 최신 메인보드는 마우스로 조작할 수 있는 UEFI 화면을 제공합니다."
          />

          <ul>
            <li>
              <strong>Boot Mode = UEFI</strong> (Legacy/CSM 끄기)
            </li>
            <li>
              <strong>Secure Boot = Enabled</strong>
              <div className="muted">— Advanced → Boot → Secure Boot 메뉴에서 설정</div>
            </li>
            <li>
              <strong>TPM 2.0 = Enabled</strong>
              <div className="muted">
                — Intel CPU: <em>PTT (Platform Trust Technology)</em> Enabled<br/>
                — AMD CPU: <em>fTPM / AMD CPU fTPM</em> Enabled
              </div>
            </li>
            <li>
              <strong>Fast Boot</strong> — 설치 중에는 Disabled로 두면 USB 인식이 잘됩니다.
            </li>
            <li>
              <strong>Boot Priority</strong> — 영구적으로 바꾸려면 1순위를 USB로.
              설치 끝나면 내장 SSD/HDD로 다시 바꿔야 합니다.
            </li>
          </ul>

          <Callout type="danger" title="Secure Boot 끄고 설치하면?">
            윈도우 11 22H2 이후 일부 보안 기능(예: 메모리 무결성, 스마트 앱 컨트롤)이 비활성화됩니다.
            기본은 <strong>Enabled</strong>로 두고 설치하는 것을 권장합니다.
          </Callout>

          <PrevNext
            prev={{ to: '/create-usb', label: '2단계. 설치 USB 만들기' }}
            next={{ to: '/install', label: '4단계. 윈도우 설치 과정' }}
          />
        </div>
      </section>
    </>
  )
}
