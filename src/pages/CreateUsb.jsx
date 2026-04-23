import Figure from '../components/Figure.jsx'
import Step from '../components/Step.jsx'
import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

export default function CreateUsb() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">STEP 2</div>
          <h1>설치 USB 만들기 (Rufus)</h1>
          <p className="muted">
            윈도우 11 ISO 파일을 받고, Rufus로 부팅 가능한 설치 USB를 만드는 과정입니다.
            보통 <strong>10 ~ 20분</strong>이면 끝납니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>준비 확인</h2>
          <ul>
            <li>✅ 8GB 이상의 빈 USB 메모리 (안의 파일은 전부 지워집니다)</li>
            <li>✅ 윈도우 11 ISO 파일 다운로드 위치 확인</li>
            <li>✅ Rufus 최신 버전 (portable 버전 가능)</li>
          </ul>

          <div className="steps">
            <Step num="1" title="윈도우 11 ISO 다운로드">
              <p>
                Microsoft 공식 사이트에 접속해서 하단의
                <strong> “Windows 11 디스크 이미지(ISO) 다운로드”</strong> 섹션에서
                <code>Windows 11 (multi-edition ISO)</code>을 선택합니다.
              </p>
              <p>
                언어는 <strong>한국어</strong>를 선택하고, 64비트 다운로드를 누릅니다.
                파일 크기는 약 <strong>5~6GB</strong> 정도라 인터넷 속도에 따라 시간이 걸릴 수 있어요.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Microsoft+%EA%B3%B5%EC%8B%9D+ISO+%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C+%ED%8E%98%EC%9D%B4%EC%A7%80"
                alt="Microsoft 공식 ISO 다운로드 페이지"
                caption="microsoft.com/ko-kr/software-download/windows11 → ISO 다운로드"
              />
              <Callout type="info">
                다운로드 링크는 <strong>24시간만 유효</strong>합니다. 받기 전에 USB와 Rufus를 먼저 준비해두면 편해요.
              </Callout>
            </Step>

            <Step num="2" title="Rufus 다운로드 & 실행">
              <p>
                <a href="https://rufus.ie/ko/" target="_blank" rel="noreferrer">rufus.ie/ko</a>
                에 접속해 최신 버전을 받습니다. 설치형과 휴대용(Portable)이 있는데 아무거나 괜찮아요.
              </p>
              <p>
                다운받은 <code>rufus-x.xx.exe</code> 파일을 <strong>관리자 권한으로 실행</strong>합니다.
                “업데이트 확인” 창이 뜨면 보통 아니요를 눌러도 됩니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Rufus+%EB%A9%94%EC%9D%B8+%ED%99%94%EB%A9%B4"
                alt="Rufus 실행 초기 화면"
                caption="Rufus는 가벼운 단일 실행 파일로 별도 설치가 필요 없습니다."
              />
            </Step>

            <Step num="3" title="USB 꽂고 장치 선택">
              <p>
                USB를 꽂고 Rufus 상단 <strong>“장치”</strong> 칸에서 USB가 선택됐는지 확인합니다.
                외장 하드나 다른 USB와 헷갈리지 않도록 <strong>USB 용량과 드라이브 문자(예: E:)</strong>를 반드시 확인하세요.
              </p>
              <Callout type="danger" title="장치 선택 주의!">
                잘못하면 외장 하드의 데이터가 통째로 날아갈 수 있습니다. “장치” 칸에 표시된 용량이
                실제 USB 용량과 같은지 반드시 눈으로 확인해 주세요.
              </Callout>
            </Step>

            <Step num="4" title="부팅 선택 → ISO 파일 선택">
              <p>
                <strong>“부팅 선택”</strong> 드롭다운은 <code>디스크 또는 ISO 이미지</code>로 두고,
                오른쪽 <strong>“선택”</strong> 버튼을 눌러 방금 받은 <code>Win11_Korean_x64.iso</code> 파일을 지정합니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Rufus+ISO+%EC%84%A0%ED%83%9D"
                alt="Rufus에서 ISO 선택 화면"
                caption="“선택” 버튼으로 다운받은 윈도우 ISO 파일을 지정합니다."
              />
            </Step>

            <Step num="5" title="파티션 방식과 파일 시스템 설정">
              <ul>
                <li><strong>이미지 옵션</strong>: 표준 Windows 설치</li>
                <li><strong>파티션 방식</strong>: <code>GPT</code> (UEFI 부팅용, 요즘 PC는 대부분 이것)</li>
                <li><strong>대상 시스템</strong>: <code>UEFI (비 CSM)</code></li>
                <li><strong>파일 시스템</strong>: <code>NTFS</code> 또는 <code>FAT32</code> (기본값 그대로)</li>
                <li><strong>클러스터 크기</strong>: 기본값</li>
              </ul>
              <Callout type="warn" title="아주 오래된 PC(2013년 이전)라면">
                <code>MBR</code>로 설정하고 대상 시스템은 <code>BIOS(또는 UEFI-CSM)</code>을 선택하세요.
                최근 10년 이내 PC는 무조건 <strong>GPT / UEFI</strong>입니다.
              </Callout>
            </Step>

            <Step num="6" title="시작 → 확인 → 기다리기">
              <p>
                아래쪽 <strong>“시작”</strong> 버튼을 누르면 Rufus가 다음을 물어봅니다:
              </p>
              <ul>
                <li>“<strong>Windows 사용자 환경(UX) 설정</strong>” 창 — 윈도우 11의 TPM/Secure Boot 요구사항,
                  온라인 계정 요구사항 우회 등을 선택할 수 있습니다.</li>
                <li>“<strong>USB 드라이브의 모든 데이터가 삭제됩니다</strong>” 경고 — 확인을 누르면 포맷이 시작됩니다.</li>
              </ul>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Rufus+UX+%EC%98%B5%EC%85%98+%EC%B0%BD"
                alt="Rufus의 Windows 사용자 환경 옵션 창"
                caption="TPM/보안 부팅 체크 제거, 로컬 계정 허용 옵션 등을 고를 수 있습니다."
              />
              <Callout type="info" title="자주 쓰는 옵션">
                ① <strong>4GB+ RAM, Secure Boot, TPM 2.0 요구사항 제거</strong> — 오래된 PC에 설치할 때 체크<br/>
                ② <strong>Microsoft 계정 요구사항 제거</strong> — 로컬(오프라인) 계정으로 설치하고 싶을 때 체크
              </Callout>
            </Step>

            <Step num="7" title="완료 화면 확인 후 안전하게 꺼내기">
              <p>
                진행 막대가 끝까지 차고 <strong>“준비”(READY)</strong> 초록 표시가 뜨면 성공입니다.
                보통 USB 3.0 기준 <strong>7 ~ 15분</strong> 정도 걸립니다.
              </p>
              <Figure
                src="https://placehold.co/1280x720/0f1839/e7ecff?text=Rufus+%EC%A4%80%EB%B9%84%28READY%29+%EC%99%84%EB%A3%8C"
                alt="Rufus 완료 화면"
                caption="초록 막대와 READY 표시가 나타나면 완성!"
              />
              <p>
                <strong>닫기</strong>를 누르고, 작업 표시줄의 USB 아이콘에서
                <strong>“하드웨어 안전하게 제거”</strong>로 USB를 분리합니다.
              </p>
              <Callout type="success" title="설치 USB 완성!">
                이제 이 USB를 설치할 PC에 꽂고 다음 단계(BIOS 설정)로 넘어가면 됩니다.
              </Callout>
            </Step>
          </div>

          <h2>혹시 Ventoy로 만들고 싶다면?</h2>
          <p>
            <a href="https://www.ventoy.net/" target="_blank" rel="noreferrer">Ventoy</a>는 USB에
            ISO 파일을 <strong>복사만 해두면</strong> 부팅되게 해주는 특이한 도구입니다.
            한 USB에 윈도우, Linux, 복구 도구 등 여러 개를 담을 수 있어 멀티 부팅 USB를
            원할 때 유용하지만, 처음 설치라면 Rufus를 먼저 추천합니다.
          </p>

          <PrevNext
            prev={{ to: '/requirements', label: '1단계. 준비물 체크리스트' }}
            next={{ to: '/bios', label: '3단계. BIOS 부팅 설정' }}
          />
        </div>
      </section>
    </>
  )
}
