// Bilingual values are ordered [English, Korean]. Keep paper IDs stable across files.
const scholar = 'https://scholar.google.com/citations?user=IHggtk0AAAAJ&hl=en';
const faculty = 'https://www.gnu.ac.kr/aie/pi/prfsr/selectPrfsrIntrdView.do?mi=13692';
const university = 'https://www.gnu.ac.kr/eng/main.do';
const areas = [
  {
    id: 'wireless',
    name: ['Wireless Communications', '무선통신'],
    topics: ['6G, massive MIMO, cell-free networks', '6G, 대규모 MIMO, 셀프리 네트워크'],
    summary: ['How can many antennas serve users who are spread across a city? We study how distributed access points coordinate their transmissions and how receivers learn the wireless channel.', '도시 곳곳에 흩어진 사용자를 여러 안테나가 함께 지원하려면 어떻게 해야 할까요? 분산된 무선 접속점이 전송을 조율하는 방법과 수신기가 무선 채널을 추정하는 방법을 연구합니다.'],
    papers: ['j10', 'j11', 'c15']
  },
  {
    id: 'signal',
    name: ['Signal Processing', '신호처리'],
    topics: ['Beamforming, resource allocation, optimization', '빔포밍, 자원 할당, 최적화'],
    summary: ['When users share the same spectrum, their signals can interfere. We study how to group users, divide bandwidth and steer beams to make better use of limited power and spectrum.', '같은 주파수 대역을 여러 사용자가 공유하면 신호 간에 간섭이 생깁니다. 사용자를 그룹으로 나누고 대역폭과 빔의 방향을 함께 조절해 한정된 전력과 주파수를 효율적으로 쓰는 방법을 연구합니다.'],
    papers: ['j12', 'j9', 'j4']
  },
  {
    id: 'learning',
    name: ['Machine Learning', '머신러닝'],
    topics: ['AI for next-generation wireless networks', '차세대 무선 네트워크를 위한 인공지능'],
    summary: ['How can wireless networks adapt to conditions they have never encountered? We study how AI can steer beams and allocate resources in real time as users move and traffic patterns change.', '무선 네트워크는 처음 접하는 환경에 어떻게 적응할 수 있을까요? 사용자의 이동과 트래픽 변화에 맞춰 인공지능이 실시간으로 빔의 방향을 조절하고 무선 자원을 할당하는 방법을 연구합니다.'],
    papers: ['j8', 'c13', 'j6']
  }
];

// Each date describes a publication, project start or appointment.
const updates = [
  ['2026-12', 'paper/j12', 'Our paper on user grouping and beamforming was published in <em>Sensors</em>.', '사용자 그룹화와 빔포밍에 관한 논문이 <em>Sensors</em>에 게재되었습니다.'],
  ['2026-09', 'project/physical', 'Started a project on safety in manufacturing with <em>physical AI</em>.', '제조 현장의 안전을 위한 <em>피지컬 AI</em> 연구과제를 시작했습니다.'],
  ['2026-05', 'paper/j11', 'Our work on 6G beamforming appeared in <em>IEEE Wireless Communications Letters</em>.', '6G 빔포밍 연구가 <em>IEEE Wireless Communications Letters</em>에 게재되었습니다.'],
  ['2026-04', 'project/flight', 'Launched an <em>IITP project</em> on reliable communications for high-speed aerospace vehicles.', '고속 항공우주 모빌리티의 통신 신뢰성 향상을 위한 <em>IITP 과제</em>를 시작했습니다.'],
  ['2026-03', 'project/robots', 'Started a project on <em>intrusion detection</em> for industrial robots.', '산업용 로봇의 <em>침입 탐지</em> 연구과제를 시작했습니다.'],
  ['2026-01', 'paper/j10', 'Our paper on cell-free massive MIMO appeared in <em>IEEE Transactions on Communications</em>.', '셀프리 대규모 MIMO 논문이 <em>IEEE Transactions on Communications</em>에 게재되었습니다.'],
  ['2025-08', 'project/uav', 'Started a project on <em>channel estimation</em> for robots and UAVs.', '로봇과 무인기의 <em>채널 추정</em> 연구과제를 시작했습니다.'],
  ['2025-03', 'paper/j9', 'Our work on collaborative sensing with UAVs appeared in <em>IEEE Internet of Things Journal</em>.', '무인기 협력 센싱 연구가 <em>IEEE Internet of Things Journal</em>에 게재되었습니다.'],
  ['2024-11', 'project/mimo', 'Began a Korea–Sweden project on <em>multi-antenna communications for 6G</em>.', '한국과 스웨덴의 공동 연구과제인 <em>6G 다중 안테나 통신</em> 연구를 시작했습니다.'],
  ['2023-09', 'profile', 'Joined <em>Gyeongsang National University</em> as an assistant professor.', '<em>경상국립대학교</em> 조교수로 부임했습니다.']
];

const projects = [
  {id: 'physical', period: '2026.09 – 2029.02', sponsor: 'GADIST 메가센터-02',
   title: ['Safety-assured manufacturing physical AI', '제조 현장의 안전을 보장하는 피지컬 AI']},
  {id: 'flight', period: '2026.04 – 2033.12', sponsor: 'IITP · 디지털콜럼버스',
   title: ['AI-enabled blackout mitigation technologies for communication reliability in future high-speed aerospace mobility', '미래 고속 항공우주 모빌리티의 통신 신뢰성을 위한 AI 기반 통신 두절 완화 기술']},
  {id: 'robots', period: '2026.03 – 2027.02', sponsor: 'Gyeongnam State · RISE 산공기',
   title: ['LLM-based network intrusion detection for securing industrial autonomous robots', '산업용 자율 로봇 보안을 위한 대규모 언어 모델 기반 네트워크 침입 탐지']},
  {id: 'mimo', period: '2024.11 – 2027.10', sponsor: 'NRF Korea · 글로벌매칭형-스웨덴',
   title: ['A new paradigm of multiple antenna communications for 6G', '6G를 위한 다중 안테나 통신의 새로운 패러다임']},
  {id: 'uav', period: '2025.08 – 2026.02', sponsor: 'Gyeongnam State · RISE 산공기', past: true,
   title: ['Learning-based channel estimation for mission-critical robot/UAV communications', '고신뢰 로봇 및 무인기 통신을 위한 학습 기반 채널 추정']}
];

// Asterisk denotes a graduate course. English course titles follow the teaching record.
const semesters = [
  ['2026', 'Fall', ['Circuit Theory', 'Mobile Programming II', 'Information and Communications & the Future', '*Advanced Artificial Intelligence', '*Advanced Digital Twin']],
  ['2026', 'Spring', ['Mobile Programming I', 'Computer Network', 'Machine Vision Theory and Applications', 'Data Analysis and LLM Applications', 'Capstone Design']],
  ['2025', 'Fall', ['Circuit Theory', 'Mobile Programming II', 'Information and Communications & the Future', '*Advanced Digital Twin', '*Introduction to Graph Neural Network']],
  ['2025', 'Spring', ['Engineering English', 'Computer Network', 'Data Science', 'Machine Vision Theory and Applications']],
  ['2024', 'Fall', ['Circuit Theory', 'Mobile Programming', 'Information and Communications & the Future', '*Deep Learning']],
  ['2024', 'Spring', ['Engineering English', 'Data Science', 'Computer Network']],
  ['2023', 'Fall', ['Circuit Theory', 'Engineering Mathematics', 'Mobile Programming', 'Data Science', 'Computer Network']]
];
const koreanCourses = {
  'Circuit Theory': '회로이론', 'Information and Communications & the Future': '정보통신과 미래',
  'Mobile Programming I': '모바일 프로그래밍 I', 'Mobile Programming II': '모바일 프로그래밍 II', 'Mobile Programming': '모바일 프로그래밍',
  'Advanced Artificial Intelligence': '고급 인공지능', 'Advanced Digital Twin': '고급 디지털 트윈',
  'Computer Network': '컴퓨터 네트워크', 'Machine Vision Theory and Applications': '머신비전 이론 및 응용',
  'Data Analysis and LLM Applications': '데이터 분석과 대규모 언어 모델 응용', 'Capstone Design': '캡스톤 디자인',
  'Introduction to Graph Neural Network': '그래프 신경망 입문', 'Engineering English': '공학 영어',
  'Data Science': '데이터 과학', 'Deep Learning': '딥러닝', 'Engineering Mathematics': '공학수학'
};
const students = { graduate: ['Daehwan Kim'], undergraduate: ['Donghwan Kim', 'Seokheon Yang', 'Hamin Chu'] };
const reviewers = ['IEEE Transactions on Wireless Communications', 'IEEE Journal on Selected Areas in Communications', 'IEEE Transactions on Communications', 'IEEE Transactions on Vehicular Technology', 'IEEE Communications Letters', 'IEEE Wireless Communications Letters', 'IEEE Internet of Things Journal'];
