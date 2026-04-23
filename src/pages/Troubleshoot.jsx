import Callout from '../components/Callout.jsx'
import PrevNext from '../components/PrevNext.jsx'

const faqs = [
  {
    q: 'USB로 부팅이 안 돼요. 부팅 메뉴에 USB가 아예 안 보입니다.',
    a: [
      'USB가 뒷면 USB 2.0 포트에 꽂혀 있는지 확인하세요. 일부 메인보드는 USB 3.x 전면 포트에서 인식이 늦습니다.',
      'BIOS에서 "Fast Boot"을 Disabled로 바꾸면 USB 인식이 안정적으로 됩니다.',
      'Rufus로 다시 만들되, 파티션 방식을 GPT, 대상 시스템을 "UEFI (비 CSM)"로 선택했는지 확인하세요.',
      'USB 자체가 불량일 수도 있습니다. 다른 USB로 재시도해 보세요.',
    ],
  },
  {
    q: '"이 PC에서는 Windows 11을 실행할 수 없습니다" 오류가 뜹니다.',
    a: [
      '윈도우 11은 TPM 2.0, Secure Boot, 4GB RAM, 64비트 호환 CPU를 요구합니다.',
      'BIOS에서 TPM(Intel: PTT, AMD: fTPM)과 Secure Boot을 Enabled로 바꾸세요.',
      '요구사항을 우회하고 싶다면 Rufus의 "4GB+ RAM, Secure Boot, TPM 2.0 요구사항 제거" 옵션을 체크한 USB로 다시 설치하면 됩니다.',
    ],
  },
  {
    q: '"드라이브 0에 Windows를 설치할 수 없습니다. 선택한 디스크는 MBR 파티션 테이블입니다." 오류',
    a: [
      '설치 USB는 UEFI(GPT)인데 기존 디스크가 MBR로 되어있다는 뜻입니다.',
      '기존 데이터를 버려도 된다면: 파티션 선택 화면에서 해당 디스크의 모든 파티션을 삭제한 뒤 "할당되지 않은 공간"을 선택하면 자동으로 GPT로 만들어집니다.',
      '데이터를 유지하고 변환하려면 기존 윈도우에서 관리자 권한 명령 프롬프트에 mbr2gpt 명령을 사용하세요 (사전 백업 필수).',
    ],
  },
  {
    q: '설치 중 "필요한 미디어 드라이버가 없습니다" 오류가 뜹니다.',
    a: [
      'USB 2.0 포트에 다시 꽂아보세요. 일부 최신 메인보드의 USB 3.2 포트에서 발생합니다.',
      'Rufus로 다시 만들 때 이미지 옵션을 "표준 Windows 설치"로, 파일 시스템을 NTFS로 설정해 보세요.',
      '사용 중인 USB 자체의 결함일 수 있으니 다른 USB로 재시도해 보세요.',
    ],
  },
  {
    q: '로컬(오프라인) 계정으로 설치하고 싶어요.',
    a: [
      '가장 쉬운 방법: Rufus에서 USB를 만들 때 "Microsoft 계정 요구사항 제거" 옵션을 체크하면 OOBE에서 "연결되지 않음"을 선택할 수 있습니다.',
      '이미 만든 USB라면: Wi-Fi 연결 화면에서 Shift+F10을 눌러 명령 프롬프트를 열고 OOBE\\BYPASSNRO 를 실행 → 재부팅 → "연결되지 않음" 선택.',
      '또 다른 방법: 네트워크 연결 화면에서 인터넷을 아예 분리하고 진행하면 로컬 계정 생성 화면이 나옵니다.',
    ],
  },
  {
    q: '정품 인증이 안 됩니다.',
    a: [
      '같은 라이선스의 에디션(Home/Pro)으로 설치했는지 확인하세요. Home 라이선스에 Pro를 설치하면 인증이 안 됩니다.',
      '설정 → 시스템 → 정품 인증 → "문제 해결"을 눌러 Microsoft 계정 로그인으로 해결하세요.',
      '메인보드 교체 후 인증이 풀린 경우 슬라이(slui.exe 4)로 전화 인증이 가능합니다.',
    ],
  },
  {
    q: '설치 후 Wi-Fi가 안 잡힙니다.',
    a: [
      '무선랜 드라이버가 없는 상태입니다. 유선으로 먼저 인터넷을 연결한 뒤 Windows Update를 돌리면 자동으로 설치됩니다.',
      '유선이 없다면: 다른 PC/스마트폰으로 제조사 공식 사이트에 접속해 Wi-Fi 드라이버를 USB로 받아 옮깁니다.',
      '노트북은 Fn + F? (비행기 모드) 키가 켜져 있는 경우도 있으니 꼭 확인하세요.',
    ],
  },
  {
    q: '부팅할 때 "Reboot and select proper boot device" 메시지가 뜹니다.',
    a: [
      '설치가 끝난 후 USB를 안 뽑으면 USB로 다시 부팅되려다 실패하는 경우가 많습니다. 먼저 USB부터 뽑으세요.',
      'BIOS에서 Boot Priority 1순위를 내장 SSD/HDD로 바꿔주세요.',
      '설치 시 파티션을 잘못 선택해서 부트로더가 엉뚱한 디스크에 설치됐을 수 있습니다. 이 경우 재설치가 빠릅니다.',
    ],
  },
  {
    q: '설치 도중 파란 화면(블루스크린)이 나왔어요.',
    a: [
      'RAM이 불안정한 경우가 많습니다. 메모리를 1개만 꽂고 다시 시도해 보세요.',
      'XMP/EXPO 오버클럭을 BIOS에서 끄고 기본 속도로 시도해 보세요.',
      'SSD의 상태도 확인하세요. 오래된 SSD라면 다른 드라이브에 설치해서 테스트합니다.',
    ],
  },
  {
    q: '설치는 끝났는데 장치 관리자에 노란 느낌표가 많이 뜹니다.',
    a: [
      '각각 칩셋, USB 컨트롤러, 네트워크 드라이버가 빠진 상태입니다.',
      '제조사 사이트에서 해당 모델의 칩셋 드라이버를 먼저 설치하면 대부분 한 번에 해결됩니다.',
      '그래도 남는다면 장치 관리자에서 해당 항목 우클릭 → "드라이버 업데이트"를 시도해 보세요.',
    ],
  },
]

export default function Troubleshoot() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">FAQ</div>
          <h1>자주 묻는 문제 해결</h1>
          <p className="muted">
            설치하면서 가장 자주 만나는 오류와 해결 방법을 정리했습니다.
            비슷한 증상이 있다면 여기부터 확인해 보세요.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Callout type="info" title="그래도 해결이 안 된다면">
            <strong>증상 + 오류 메시지 + 기종명</strong>을 검색하면 대부분 해결됩니다.
            예: <code>"필요한 미디어 드라이버가 없습니다" MSI B760</code>
          </Callout>

          <div className="steps">
            {faqs.map((f, i) => (
              <div key={i} className="step">
                <div className="num">Q</div>
                <div>
                  <h3>{f.q}</h3>
                  <ul>
                    {f.a.map((line, j) => <li key={j}>{line}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <PrevNext
            prev={{ to: '/post-install', label: '5단계. 설치 후 설정' }}
            next={{ to: '/', label: '홈으로' }}
          />
        </div>
      </section>
    </>
  )
}
