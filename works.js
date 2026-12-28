// 이 파일만 고치면 사이트 내용이 바뀝니다. ko 는 한국어, en 은 영어입니다.
const SITE = {
  // 사용 툴 아이콘. 이름은 마우스를 올리면 보입니다.
  tools: [
    { name: 'Maya', icon: 'icons/maya.png' },
    { name: 'ZBrush', icon: 'icons/zbrush.png' },
    { name: 'Unreal Engine', icon: 'icons/unreal.png' },
    { name: 'Marvelous Designer', icon: 'icons/marvelous.png' },
    { name: 'Substance Painter', icon: 'icons/painter.png' },
    { name: 'Photoshop', icon: 'icons/photoshop.png' },
    { name: 'After Effects', icon: 'icons/aftereffects.png' },
    { name: 'Arnold', icon: 'icons/arnold.png' },
    { name: 'V-Ray', icon: 'icons/vray.png' },
    { name: 'Knald', icon: 'icons/knald.png' },
    { name: 'Marmoset Toolbag', icon: 'icons/marmoset.png' }
  ],
  email: 'yeoum1131@gmail.com',
  // 쇼릴 목록. 2개 이상이면 아래에 고르는 썸네일이 자동으로 나타납니다. image 는 재생 전 그림이자 썸네일입니다.
  reels: [
    { title: 'Showreel', video: 'showreel.mp4', image: 'showreel.jpg' }
  ],
  links: { ArtStation: 'https://www.artstation.com/yeoum3d' }
};
// hero: 첫 화면과 상세 페이지 맨 위 이미지, heroFocus: 휴대폰에서 보일 가로 중심, heroWide: 첫 화면(넓은 화면)에만 쓸 이미지, heroShift: 첫 화면에서 제목과 겹칠 때 오른쪽으로 옮길 만큼, image: 카드 이미지, video: 턴테이블 mp4 (끌어서 돌려볼 수 있음), gallery: 상세 페이지 이미지 목록 (두 줄로 놓이고 누르면 크게 보임)
// phoneRatio: 휴대폰 상세 맨 위 이미지의 가로÷세로 비율 (가로로 긴 작품이 잘리지 않게), phoneFocus: 그때의 가로 중심
// clips: 상세 페이지 맨 아래 영상 목록  예) [{ video: 'turntable.mp4', image: 'turntable.jpg' }]  image 는 재생 전에 보이는 그림, speed 는 재생 속도 (0.5 는 절반, 없으면 1)
// spec 값을 비워 두면 '입력 예정'으로 보입니다. tools 는 위 SITE.tools 의 이름을 적으면 아이콘으로 나옵니다.
// 자료를 넣는 순서 (viking 과 같음): 이름1~4 = 이미지, 이름5~6 = 영상. 이름1 은 hero 와 카드 이미지로도 씁니다.
// '' 로 비워 둔 칸은 상세 페이지에 빈 자리로 보이고, 칸을 지우면 자리도 사라집니다.
const WORKS = [
  { id: 'viking', title: 'Viking', bg: '#0c1016', hero: 'viking-main.jpg', heroFocus: '49%', heroShift: '8%', image: 'viking-card.jpg', video: '',
    gallery: ['viking1.jpg', 'viking2.jpg', 'viking3.jpg', 'viking4.jpg'],
    clips: [{ video: 'viking5.mp4', image: 'viking5.jpg' }, { video: 'viking6.mp4', image: 'viking6.jpg' }],
    type: { ko: '리얼 캐릭터', en: 'Realistic character' }, engine: 'Arnold',
    note: { ko: '눈 덮인 숲에 선 바이킹 전사입니다. 모피와 수염, 땋은 머리의 결, 판금 갑옷의 문양과 긁힌 흔적을 살리는 데 공을 들였습니다.', en: 'A Viking warrior standing in a snow-covered forest. I focused on the texture of the fur, beard and braided hair, and on the patterns and scratches in the plate armor.' },
    spec: { tools: ['Maya', 'ZBrush', 'Knald', 'Substance Painter', 'Photoshop', 'Marvelous Designer', 'Arnold'] } },
  { id: 'moose', title: 'Moose', bg: '#0d0b0a', hero: 'moose-main.jpg', heroFocus: '52%', heroShift: '11%', image: 'moose-card.jpg', video: '',
    gallery: ['moose1.jpg', 'moose2.jpg', 'moose3.jpg', 'moose4.jpg', 'moose5.jpg', 'moose6.jpg'],
    clips: [{ video: 'moose7.mp4', image: 'moose7.jpg' }],
    type: { ko: '메카닉', en: 'Mech' }, engine: 'V-Ray',
    note: { ko: '영화 <채피>에 나오는 이족 보행 전투 메카닉 무스입니다. 관절과 무장의 기계 구조를 최대한 움직일 수 있도록 제작했습니다.', en: 'Moose, the bipedal combat mech from the film Chappie. I built the joints and weapons so that as much of the mechanical structure as possible can move.' },
    spec: { tools: ['Maya', 'Substance Painter', 'Photoshop'] } },
  { id: 'zinogre', title: 'Zinogre', bg: '#050506', hero: 'zinogre-main.jpg', heroFocus: '18%', heroShift: '12%', image: 'zinogre-card.jpg', video: '',
    gallery: ['zinogre1.jpg', 'zinogre2.jpg', 'zinogre3.jpg', 'zinogre4.jpg', 'zinogre5.jpg', 'zinogre6.jpg', 'zinogre7.jpg', 'zinogre8.jpg'],
    clips: [{ video: 'zinogre9.mp4', image: 'zinogre9.jpg' }],
    type: { ko: '크리처', en: 'Creature' }, engine: 'Arnold',
    note: { ko: '몬스터 헌터의 진오우거 팬아트입니다. 몬스터 헌터 시리즈 중 가장 좋아하는 몬스터입니다.', en: 'Fan art of Zinogre from Monster Hunter, my favorite monster in the series.' },
    spec: { tools: ['Maya', 'ZBrush', 'Substance Painter', 'Photoshop'] } },
  { id: 'sig-m7', title: 'SIG M7', bg: '#0f0f0f', hero: 'sigm7-main.jpg', heroWide: 'sigm7-wide.jpg', heroFocus: '58%', phoneRatio: '2.2', phoneFocus: '31%', image: 'sigm7-card.jpg', video: '',
    gallery: ['sigm7-1.jpg', 'sigm7-2.jpg', 'sigm7-3.jpg', 'sigm7-4.jpg', 'sigm7-5.jpg', 'sigm7-6.jpg', 'sigm7-7.jpg', 'sigm7-8.jpg'],
    clips: [{ video: 'sigm7-9.mp4', image: 'sigm7-9.jpg' }],
    type: { ko: '무기', en: 'Weapon' }, engine: 'Unreal Engine',
    note: { ko: '조준경과 소음기를 장착한 SIG M7 소총입니다.', en: 'A SIG M7 rifle fitted with an optic and a suppressor.' },
    spec: { tools: ['Maya', 'Substance Painter', 'Unreal Engine', 'Photoshop', 'Marmoset Toolbag'] } }
];
