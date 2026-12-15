// ข้อมูล Data Center ในประเทศไทย 86 แห่ง (อัปเดตล่าสุด ธ.ค. 2569 / 2026)
// แหล่งข้อมูลอ้างอิง: BOI Thailand, ฐานข้อมูล JustPow, Rocket Media Lab, Data Center Map และประกาศบริษัท

window.THAILAND_CENTER = [13.55, 100.85];

window.REGIONS = [
  { id: 'all', label: 'ทั้งประเทศ', center: [13.55, 100.85], zoom: 6 },
  { id: 'bangkok', label: 'กรุงเทพฯ', center: [13.748, 100.575], zoom: 12 },
  { id: 'samut-prakan', label: 'สมุทรปราการ', center: [13.615, 100.705], zoom: 11 },
  { id: 'chonburi', label: 'ชลบุรี (EEC)', center: [13.32, 101.05], zoom: 10 },
  { id: 'rayong', label: 'ระยอง (EEC)', center: [12.90, 101.18], zoom: 10 },
  { id: 'chachoengsao', label: 'ฉะเชิงเทรา (EEC)', center: [13.66, 101.07], zoom: 11 },
  { id: 'central-north', label: 'นนทบุรี/ปทุมฯ/สระบุรี', center: [14.15, 100.72], zoom: 9 },
  { id: 'regional', label: 'ภูมิภาค', center: [13.55, 100.85], zoom: 6 }
];

// หมวดหมู่ที่อ้างอิงชุดสีจากธีมภาพ Reference (Peach, Yellow, Gray, Berry Pink)
window.CATEGORIES = {
  hyperscale: {
    id: 'hyperscale',
    label: 'Hyperscale & AI Campus',
    shortLabel: 'Hyperscale / AI',
    fill: '#F8C6AE',      // Peach
    accent: '#E09574',
    badgeBg: '#FDE8DD',
    description: 'ศูนย์ข้อมูลขนาดใหญ่พิเศษรองรับ Cloud และ AI (20 MW ขึ้นไป)'
  },
  jv_mega: {
    id: 'jv_mega',
    label: 'บริษัทร่วมทุน (Joint Venture)',
    shortLabel: 'Joint Venture',
    fill: '#FCEEA7',      // Butter Yellow
    accent: '#D8BD4B',
    badgeBg: '#FFF8D6',
    description: 'โครงการร่วมทุนระหว่างบริษัทไทยและต่างชาติ'
  },
  colocation: {
    id: 'colocation',
    label: 'Colocation & Network Hub',
    shortLabel: 'Colocation',
    fill: '#DCDFE3',      // Soft Cool Gray
    accent: '#98A0AB',
    badgeBg: '#EEF0F3',
    description: 'ศูนย์ข้อมูลเชื่อมต่อโครงข่าย Carrier-Neutral และ IDC ในเมือง'
  },
  cloud_region: {
    id: 'cloud_region',
    label: 'Global Cloud Region',
    shortLabel: 'Cloud Region',
    fill: '#F5B5CB',      // Soft Pink
    accent: '#E86F9A',
    badgeBg: '#FDE4EE',
    description: 'Cloud Region ระดับโลกที่ลงทุนสร้างในไทย (AWS, Google, Microsoft, TikTok)'
  }
};

window.STATUS_MAP = {
  operational: { label: 'เปิดให้บริการแล้ว', color: '#4E8B63', bg: '#E6F4EA' },
  construction: { label: 'กำลังก่อสร้าง', color: '#C47B2B', bg: '#FEF3E2' },
  planned: { label: 'มีแผน / อนุมัติ BOI', color: '#C44B78', bg: '#FCE6EE' }
};

// กลุ่ม 1: โครงการหลักระดับ Hyperscale, Joint Venture และ Cloud Region (อัปเดตตัวเลข MW จาก JustPow / Rocket Media Lab & BOI)
const FLAGSHIP_DATA_CENTERS = [
  {
    id: 'galaxy-dc-rayong',
    name: 'Galaxy DC (Silicon Tech Park)',
    nameTh: 'กาแล็กซี ดาต้า เซ็นเตอร์ (ซิลิคอน เทค พาร์ค ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'พื้นที่พิเศษ Silicon Tech Park อ.บ้านฉาง จ.ระยอง',
    lat: 12.7425,
    lng: 101.0720,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 404,
    capacityText: '404 MW (ใหญ่ที่สุดใน EEC จากข้อมูล JustPow)',
    investment: 'ประมาณ 22,310 ล้านบาท (ระยะเริ่มต้น BOI / แผนรวม ~2 พันล้านดอลลาร์)',
    tier: 'Mega AI Hyperscale Campus',
    year: '2025–2028',
    ownershipType: 'ทุนต่างชาติ (Singapore / China-Backed)',
    jvEntity: 'Galaxy Data Center (GDC Thailand)',
    partners: [
      { name: 'Galaxy Data Center (GDC)', country: 'สิงคโปร์ / จีน', share: '100%', role: 'ผู้พัฒนา Mega AI Data Center' },
      { name: 'Silicon Tech Park (STP)', country: 'ไทย', share: 'พันธมิตรพื้นที่', role: 'ผู้พัฒนาพื้นที่เทคโนโลยีบ้านฉาง ระยอง' }
    ],
    highlights: [
      'โครงการ Data Center ขนาดใหญ่ที่สุดใน จ.ระยอง ด้วยกำลังไฟ IT Load สูงถึง 404 MW',
      'ตั้งอยู่ใน Silicon Tech Park อ.บ้านฉาง จ.ระยอง (อ้างอิง JustPow / Rocket Media Lab)',
      'เน้นระบบรีไซเคิลน้ำระดับสูง (80%) และการเชื่อมต่อพลังงานหมุนเวียนในพื้นที่ระยอง'
    ]
  },
  {
    id: 'bgrimm-ntt-chonburi',
    name: 'B.Grimm × NTT AI Data Center',
    nameTh: 'บี.กริม × เอ็นทีที เอไอ ดาต้า เซ็นเตอร์ (EEC)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี (EEC)',
    lat: 13.4285,
    lng: 101.0268,
    category: 'jv_mega',
    status: 'planned',
    capacityMW: 400,
    capacityText: 'สูงสุด 400 MW (ความร่วมมือระยะยาว)',
    investment: 'ประมาณ 113,000 ล้านบาท (~3.3 พันล้านดอลลาร์)',
    tier: 'Mega AI Hyperscale / Green Power',
    year: '2026–2030',
    ownershipType: 'ความร่วมมือพันธมิตร (Strategic Partnership)',
    jvEntity: 'B.Grimm Power × NTT Global Data Centers',
    partners: [
      { name: 'B.Grimm Power (BGRIM)', country: 'ไทย', share: 'พันธมิตรหลัก', role: 'จัดหาไฟฟ้าพลังงานสะอาดและสาธารณูปโภค' },
      { name: 'NTT Global Data Centers', country: 'ญี่ปุ่น', share: 'พันธมิตรหลัก', role: 'พัฒนาและบริหารศูนย์ข้อมูลระดับโลก' }
    ],
    highlights: [
      'ความร่วมมือพัฒนา AI Data Center พลังงานสีเขียวขนาดมหึมาในเขต EEC',
      'ต่อยอดจากฐานเดิมของ NTT (BKK4 และ BKK5 ในอมตะซิตี้ ชลบุรี)',
      'ผสานพลังงานหมุนเวียนและระบบส่งไฟฟ้าเฉพาะทางของ B.Grimm'
    ]
  },
  {
    id: 'dayone-ctp1-chonburi',
    name: 'DayOne CTP1 (Chonburi Tech Park)',
    nameTh: 'เดย์วัน ซีทีพี 1 (นิคมอมตะ ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี (AMATA)',
    lat: 13.4510,
    lng: 101.0580,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 300,
    capacityText: '300 MW (ข้อมูล JustPow / Rocket Media Lab)',
    investment: 'ประมาณ 28,000–35,000 ล้านบาท (แผนรวม 1 พันล้านดอลลาร์)',
    tier: 'Mega Hyperscale Campus',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ (GDS International)',
    jvEntity: 'DayOne Data Centers (เดิม GDS International)',
    partners: [
      { name: 'DayOne (GDS International)', country: 'สิงคโปร์', share: 'ผู้พัฒนาหลัก', role: 'ผู้ให้บริการ Hyperscale DC ชั้นนำในอาเซียน' },
      { name: 'Amata Corporation', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'ผู้พัฒนานิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี' }
    ],
    highlights: [
      'โครงการที่กำลังก่อสร้างขนาดใหญ่ที่สุดใน จ.ชลบุรี (300 MW) ภายในนิคมอมตะซิตี้',
      'เชื่อมต่อโครงข่ายข้ามประเทศในกลุ่ม SIJORI–Bangkok Corridor',
      'รองรับความต้องการ Cloud และ AI ที่เติบโตอย่างก้าวกระโดดในเอเชียตะวันออกเฉียงใต้'
    ]
  },
  {
    id: 'haoyang-dc1-rayong',
    name: 'Haoyang DC1 (WHA ESIE 4)',
    nameTh: 'เห่าหยาง ดีซี 1 (นิคม WHA ESIE 4 ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'นิคมอุตสาหกรรม WHA อีสเทิร์นซีบอร์ด 4 (ปลวกแดง) จ.ระยอง',
    lat: 12.9920,
    lng: 101.2150,
    category: 'hyperscale',
    status: 'planned',
    capacityMW: 300,
    capacityText: '300 MW (เมกะแคมปัส AI & Cloud)',
    investment: '72,670 ล้านบาท (อนุมัติ BOI)',
    tier: 'Mega Hyperscale Campus',
    year: '2026–2029',
    ownershipType: 'ทุนต่างชาติ (China / Singapore)',
    jvEntity: 'Beijing Haoyang Cloud Data Technology',
    partners: [
      { name: 'Beijing Haoyang Cloud Data', country: 'จีน', share: '100%', role: 'ผู้พัฒนา Hyperscale Data Center รายใหญ่' },
      { name: 'WHA Industrial Development', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'นิคมอุตสาหกรรม WHA ESIE 4 ระยอง' }
    ],
    highlights: [
      'หนึ่งในโครงการ Data Center ที่ได้รับอนุมัติ BOI มูลค่าสูงถึง 7.26 หมื่นล้านบาท',
      'ตั้งอยู่ในนิคมอุตสาหกรรม WHA ESIE 4 จ.ระยอง กำลังไฟฟ้ารวม 300 MW',
      'รองรับแพลตฟอร์ม AI และ Cloud ระดับภูมิภาคเอเชียตะวันออกเฉียงใต้'
    ]
  },
  {
    id: 'true-idc-eec-rayong',
    name: 'True IDC (EEC Rayong)',
    nameTh: 'ทรู ไอดีซี อีอีซี ระยอง',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'จ.ระยอง (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 12.8850,
    lng: 101.1480,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 250,
    capacityText: '250 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'ส่วนหนึ่งของงบลงทุน BOI 45,300 ล้านบาท',
    tier: 'Mega AI Hyperscale (Arise IDC)',
    year: '2025–2028',
    ownershipType: 'กลุ่มทุนไทย (CP Group)',
    jvEntity: 'True Internet Data Center Co., Ltd.',
    partners: [
      { name: 'Charoen Pokphand (CP Group)', country: 'ไทย', share: 'ผู้ถือหุ้นหลัก', role: 'กลุ่มบริษัทแม่และผู้ลงทุนโครงสร้างพื้นฐานดิจิทัล' },
      { name: 'True IDC / Ascend', country: 'ไทย', share: 'ผู้บริหาร', role: 'ผู้ให้บริการ Data Center & Cloud ชั้นนำของไทย' }
    ],
    highlights: [
      'เมกะโปรเจกต์กำลังก่อสร้างใน จ.ระยอง ขนาดถึง 250 MW ตามข้อมูล JustPow',
      'รองรับงาน AI GPU ความหนาแน่นสูงพิเศษและลูกค้า Hyperscaler ระดับโลก',
      'เป็นส่วนหนึ่งของแผนขยายกำลังการผลิตขนาดใหญ่ของกลุ่ม True IDC ในเขต EEC'
    ]
  },
  {
    id: 'zdata-stratus-rayong',
    name: 'ZDATA Stratus (CPGC Rayong)',
    nameTh: 'ซีดาต้า สเตรตัส (นิคม CPGC ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'นิคมอุตสาหกรรม CPGC อ.นิคมพัฒนา จ.ระยอง',
    lat: 12.8360,
    lng: 101.1680,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 203,
    capacityText: '203 MW (กำลังก่อสร้าง)',
    investment: 'ประมาณ 24,000 ล้านบาท (~727 ล้านดอลลาร์ BOI)',
    tier: 'Hyperscale AI Campus',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ (China / Singapore)',
    jvEntity: 'Stratus Technology (ZDATA Cloud)',
    partners: [
      { name: 'ZDATA Cloud / Stratus Technology', country: 'จีน / สิงคโปร์', share: '100%', role: 'ผู้พัฒนา Hyperscale DC ชั้นนำ' },
      { name: 'CPGC Industrial Estate (CP Land × Guangxi)', country: 'ไทย / จีน', share: 'พันธมิตรนิคม', role: 'ผู้พัฒนานิคมอุตสาหกรรม CPGC ระยอง' }
    ],
    highlights: [
      'กำลังก่อสร้างภายในนิคมอุตสาหกรรม CPGC จ.ระยอง ขนาด 203 MW',
      'ได้รับอนุมัติส่งเสริมการลงทุนจาก BOI มูลค่ากว่า 727 ล้านดอลลาร์',
      'เป็นหนึ่งในกลุ่มโครงการ ZDATA ที่ขยายฐานทั้งในระยองและชลบุรี (Vistas)'
    ]
  },
  {
    id: 'bridge-qh101-chonburi',
    name: 'Bridge QH101 (Chonburi)',
    nameTh: 'บริดจ์ คิวเอช 101 (ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.2680,
    lng: 101.1240,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 200,
    capacityText: '200 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: '24,600+ ล้านบาท (~746 ล้านดอลลาร์ BOI)',
    tier: 'Hyperscale AI Campus',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ 100% (Bain Capital Backed)',
    jvEntity: 'Bridge Data Centres (Thailand)',
    partners: [
      { name: 'Bridge Data Centres (Chindata)', country: 'สิงคโปร์', share: '100%', role: 'ผู้พัฒนา Hyperscale DC ชั้นนำในเอเชีย' },
      { name: 'Bain Capital', country: 'สหรัฐอเมริกา', share: 'ผู้ถือหุ้นใหญ่', role: 'กองทุนลงทุนโครงสร้างพื้นฐานระดับโลก' }
    ],
    highlights: [
      'กำลังก่อสร้างใน จ.ชลบุรี ด้วยขนาดกำลังไฟฟ้าถึง 200 MW (ข้อมูล JustPow)',
      'ใช้ระบบก่อสร้างแบบ Modular ทำให้ขยายกำลังการผลิตได้อย่างรวดเร็ว',
      'รองรับลูกค้า Hyperscaler และ AI Computing ระดับภูมิภาค'
    ]
  },
  {
    id: 'skyline-damac-chachoengsao',
    name: 'Skyline DC (DAMAC Chachoengsao)',
    nameTh: 'สกายไลน์ ดาต้า เซ็นเตอร์ (ฉะเชิงเทรา)',
    region: 'chachoengsao',
    province: 'ฉะเชิงเทรา',
    locationDetail: 'จ.ฉะเชิงเทรา (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.6880,
    lng: 101.0720,
    category: 'hyperscale',
    status: 'planned',
    capacityMW: 200,
    capacityText: '200 MW (อนุมัติ BOI — ข้อมูล JustPow)',
    investment: '46,869 ล้านบาท (อนุมัติ BOI)',
    tier: 'Mega AI & Cloud Campus',
    year: '2026–2029',
    ownershipType: 'ทุนต่างชาติ (UAE / DAMAC Group)',
    jvEntity: 'Skyline Data Center and Cloud Services Co., Ltd.',
    partners: [
      { name: 'DAMAC Group (EDGNEX)', country: 'สหรัฐอาหรับเอมิเรตส์', share: '100%', role: 'ยักษ์ใหญ่โครงสร้างพื้นฐานดิจิทัลจากดูไบ' }
    ],
    highlights: [
      'โครงการ Data Center ขนาดใหญ่ที่สุดใน จ.ฉะเชิงเทรา (200 MW)',
      'ได้รับอนุมัติ BOI มูลค่าสูงถึง 46,869 ล้านบาท',
      'ออกแบบรองรับงานประมวลผล AI และ Cloud ระดับภูมิภาค'
    ]
  },
  {
    id: 'aws-bangkok-region',
    name: 'AWS Asia Pacific (Bangkok) Region',
    nameTh: 'อะเมซอน เว็บ เซอร์วิสเซส (AWS Bangkok Region)',
    region: 'samut-prakan',
    province: 'สมุทรปราการ / กรุงเทพฯ',
    locationDetail: '3 Availability Zones ในพื้นที่กรุงเทพฯ และปริมณฑล',
    lat: 13.6620,
    lng: 100.6540,
    category: 'cloud_region',
    status: 'operational',
    capacityMW: 150,
    capacityText: 'Multi-AZ Region (~150+ MW แผนระยะยาว)',
    investment: '190,000 ล้านบาท (5 พันล้านดอลลาร์ / 15 ปี)',
    tier: 'Global Cloud Region (3 AZs)',
    year: '2025',
    ownershipType: 'ลงทุนสร้างเอง 100% (Self-Build Hyperscaler)',
    jvEntity: 'Amazon Web Services (Thailand)',
    partners: [
      { name: 'Amazon Web Services (AWS)', country: 'สหรัฐอเมริกา', share: '100%', role: 'เจ้าของและผู้ให้บริการ Cloud อันดับ 1 ของโลก' }
    ],
    highlights: [
      'เปิดให้บริการ AWS Asia Pacific (Bangkok) Region อย่างเป็นทางการแล้ว',
      'ประกอบด้วย 3 Availability Zones แยกโครงสร้างพลังงานและโครงข่ายอิสระ',
      'ช่วยให้องค์กรและภาครัฐไทยจัดเก็บข้อมูลภายในประเทศ (Data Residency) ด้วยความหน่วงต่ำ'
    ]
  },
  {
    id: 'ctrls-chonburi-eec',
    name: 'CtrlS DC (Chonburi EEC)',
    nameTh: 'คอนโทรลเอส ดาต้า เซ็นเตอร์ (ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.1380,
    lng: 101.0950,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 150,
    capacityText: '150 MW (Rated-4 Hyperscale)',
    investment: 'กว่า 15,000 ล้านบาท',
    tier: 'Rated-4 / Tier IV Target',
    year: '2025–2028',
    ownershipType: 'ทุนต่างชาติ 100% (India)',
    jvEntity: 'CtrlS Datacenters (Thailand)',
    partners: [
      { name: 'CtrlS Datacenters', country: 'อินเดีย', share: '100%', role: 'ผู้ให้บริการ Rated-4 Data Center รายใหญ่แห่งเอเชีย' }
    ],
    highlights: [
      'แคมปัส Hyperscale ขนาด 150 MW ใน จ.ชลบุรี (ข้อมูล JustPow)',
      'ออกแบบตามมาตรฐาน Rated-4 ความเสถียรสูงพิเศษสำหรับ Cloud และ AI',
      'เป็นฐานขยายตัวสำคัญของ CtrlS ในภูมิภาคเอเชียตะวันออกเฉียงใต้'
    ]
  },
  {
    id: 'cloudhq-bkk-chonburi',
    name: 'CloudHQ BKK (AMATA Chonburi)',
    nameTh: 'คลาวด์เอชคิว แบงค็อก (นิคมอมตะ ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี (AMATA)',
    lat: 13.4370,
    lng: 101.0410,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 108,
    capacityText: '108 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กว่า 30,000 ล้านบาท',
    tier: 'Hyperscale Campus',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ 100% (USA)',
    jvEntity: 'CloudHQ (Thailand)',
    partners: [
      { name: 'CloudHQ LLC', country: 'สหรัฐอเมริกา', share: '100%', role: 'ผู้พัฒนา Hyperscale DC ระดับโลก' },
      { name: 'Amata Corporation', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี' }
    ],
    highlights: [
      'กำลังก่อสร้างภายในนิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี ขนาด 108 MW',
      'ออกแบบเพื่อรองรับลูกค้า Hyperscale Cloud ระดับโลกโดยเฉพาะ',
      'เป็น 1 ใน 3 โครงการขนาดใหญ่ที่กำลังก่อสร้างในนิคมอมตะร่วมกับ DayOne และ NTT'
    ]
  },
  {
    id: 'thai-dc-one-rayong',
    name: 'Thai DC One (CPGC Rayong)',
    nameTh: 'ไทย ดีซี วัน (นิคม CPGC ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'นิคมอุตสาหกรรม CPGC อ.นิคมพัฒนา จ.ระยอง',
    lat: 12.8280,
    lng: 101.1820,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 102.6,
    capacityText: '102.6 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'โครงการขนาดใหญ่ระดับ Hyperscale',
    tier: 'Hyperscale Campus',
    year: '2025–2027',
    ownershipType: 'โครงการร่วมทุน / พันธมิตรนิคม CPGC',
    jvEntity: 'Thai DC One',
    partners: [
      { name: 'Thai DC One Consortium', country: 'ไทย / ต่างชาติ', share: 'ผู้พัฒนาหลัก', role: 'ผู้พัฒนา Hyperscale Data Center' },
      { name: 'CPGC Industrial Estate', country: 'ไทย / จีน', share: 'พันธมิตรนิคม', role: 'พื้นที่นิคมอุตสาหกรรม CPGC ระยอง' }
    ],
    highlights: [
      'กำลังก่อสร้างภายในนิคมอุตสาหกรรม CPGC จ.ระยอง ขนาด 102.6 MW',
      'ตั้งอยู่ในคลัสเตอร์เดียวกับ ZDATA Stratus และ GEDC 01',
      'ออกแบบรองรับการเชื่อมต่อไฟฟ้าแรงสูงและระบบหล่อเย็นสำหรับ AI'
    ]
  },
  {
    id: 'gedc-01-rayong',
    name: 'GEDC 01 (Gulf Edge Rayong)',
    nameTh: 'จีอีดีซี 01 (กัลฟ์ เอดจ์ ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'Silicon Tech Park / CPGC อ.นิคมพัฒนา จ.ระยอง',
    lat: 12.7550,
    lng: 101.0880,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 100,
    capacityText: '100 MW (กำลังก่อสร้าง — เปิดบริการปลายปี 2027)',
    investment: 'โครงการ Hyperscale ของกลุ่ม Gulf Edge',
    tier: 'Hyperscale AI-Ready',
    year: '2025–2027',
    ownershipType: 'กลุ่มทุนไทย (Gulf Development)',
    jvEntity: 'Gulf Edge Data Center Co., Ltd.',
    partners: [
      { name: 'Gulf Edge (Gulf Development PCL)', country: 'ไทย', share: '100%', role: 'บริษัทลูกด้านโครงสร้างพื้นฐานดิจิทัลของกลุ่มกัลฟ์' }
    ],
    highlights: [
      'ศูนย์ข้อมูลขนาด 100 MW ของกลุ่ม Gulf Edge ที่กำลังก่อสร้างใน จ.ระยอง',
      'ตั้งเป้าหมายเปิดให้บริการเชิงพาณิชย์ช่วงปลายปี 2027',
      'เสริมแกร่งพอร์ต Data Center ของกลุ่มกัลฟ์นอกเหนือจากบริษัทร่วมทุน GSA'
    ]
  },
  {
    id: 'gsa-05-rayong',
    name: 'GSA DC 05 (WHA ESIE 5 Rayong)',
    nameTh: 'จีเอสเอ ดีซี 05 (นิคม WHA ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'นิคมอุตสาหกรรม WHA อีสเทิร์นซีบอร์ด 5 จ.ระยอง',
    lat: 12.9762,
    lng: 101.1895,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 100,
    capacityText: '100 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'ส่วนหนึ่งของงบ BOI 37,200 ล้านบาท',
    tier: 'Hyperscale AI Campus',
    year: '2025–2027',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'GSA Data Center 05 Co., Ltd.',
    partners: [
      { name: 'Gulf Development', country: 'ไทย', share: '40%', role: 'ผู้พัฒนาพลังงานและโครงสร้างพื้นฐาน' },
      { name: 'Singtel (Nxera)', country: 'สิงคโปร์', share: '35%', role: 'พันธมิตรเทคโนโลยี Hyperscale' },
      { name: 'AIS (ADVANC)', country: 'ไทย', share: '25%', role: 'โครงข่ายการเชื่อมต่อดิจิทัล' }
    ],
    highlights: [
      'โครงการเรือธงในนิคม WHA ระยอง ของกลุ่มร่วมทุน GSA (Gulf + Singtel + AIS)',
      'ได้รับการอนุมัติส่งเสริมการลงทุนจาก BOI มูลค่ากว่า 3.72 หมื่นล้านบาท',
      'ออกแบบเพื่อรองรับปริมาณงาน AI และ Hyperscale Cloud โดยเฉพาะ'
    ]
  },
  {
    id: 'gsa-03-rayong',
    name: 'GSA DC 03 (Rayong EEC)',
    nameTh: 'จีเอสเอ ดีซี 03 (ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'จ.ระยอง (คาดว่าอยู่ในพื้นที่นิคม WHA)',
    lat: 12.9620,
    lng: 101.1740,
    category: 'jv_mega',
    status: 'planned',
    capacityMW: 100,
    capacityText: '100 MW (มีแผนก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กลุ่มร่วมทุน GSA (Gulf + Singtel + AIS)',
    tier: 'Hyperscale AI Campus',
    year: '2026–2028',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'GSA Data Center Co., Ltd.',
    partners: [
      { name: 'Gulf Development', country: 'ไทย', share: '40%', role: 'พลังงานและโครงสร้างพื้นฐาน' },
      { name: 'Singtel (Nxera)', country: 'สิงคโปร์', share: '35%', role: 'เทคโนโลยีและบริหาร Data Center' },
      { name: 'AIS (ADVANC)', country: 'ไทย', share: '25%', role: 'โครงข่ายโทรคมนาคม' }
    ],
    highlights: [
      'โครงการขยายกำลังไฟอีก 100 MW ของกลุ่ม GSA ในพื้นที่ จ.ระยอง',
      'คาดว่าจะตั้งอยู่ในกลุ่มนิคมอุตสาหกรรม WHA เช่นเดียวกับ GSA DC 05',
      'รองรับความต้องการ Cloud & AI ที่เพิ่มขึ้นอย่างต่อเนื่องในเขต EEC'
    ]
  },
  {
    id: 'ntt-bkk4-chonburi',
    name: 'NTT BKK4 (AMATA Chonburi)',
    nameTh: 'เอ็นทีที บีเคเค 4 (นิคมอมตะ ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี (AMATA)',
    lat: 13.4180,
    lng: 101.0085,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 100,
    capacityText: '100 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กว่า 15,000 ล้านบาท',
    tier: 'Hyperscale Tier III+',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ 100% (Japan)',
    jvEntity: 'NTT Global Data Centers (Thailand)',
    partners: [
      { name: 'NTT Global Data Centers', country: 'ญี่ปุ่น', share: '100%', role: 'ผู้ให้บริการ Data Center รายใหญ่ระดับโลก' }
    ],
    highlights: [
      'แคมปัส Hyperscale ขนาด 100 MW ของ NTT ในนิคมอมตะซิตี้ ชลบุรี',
      'รองรับพลังงานสะอาดและการขยายกำลังการผลิตต่อเนื่องสู่ NTT BKK5',
      'เชื่อมต่อโครงข่ายตรงกับ NTT BKK1–3 ในกรุงเทพฯ'
    ]
  },
  {
    id: 'bgrimm-digital-edge-chonburi',
    name: 'Digital Edge DC (B.Grimm EEC)',
    nameTh: 'ดิจิทัล เอดจ์ × บี.กริม ชลบุรี',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.1920,
    lng: 101.0510,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 100,
    capacityText: '100 MW (กำลังก่อสร้าง)',
    investment: 'ประมาณ 29,000 ล้านบาท (~880 ล้านดอลลาร์)',
    tier: 'Hyperscale & Green Financing',
    year: '2025–2027',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'Digital Edge & B.Grimm JV',
    partners: [
      { name: 'Digital Edge (Stonepeak)', country: 'สิงคโปร์ / สหรัฐฯ', share: 'ร่วมทุนหลัก', role: 'แพลตฟอร์ม Data Center แห่งเอเชีย' },
      { name: 'B.Grimm Power', country: 'ไทย', share: 'ร่วมทุนหลัก', role: 'ที่ดิน โครงสร้างพื้นฐาน และพลังงานสะอาด' }
    ],
    highlights: [
      'ได้รับสินเชื่อสีเขียว (Green Financing) เพื่อพัฒนาแคมปัส 100 MW ในชลบุรี',
      'ออกแบบลดค่า PUE และรองรับการใช้พลังงานหมุนเวียนผ่าน Direct PPA',
      'เจาะกลุ่มลูกค้าผู้ให้บริการ Cloud ระดับโลกและแพลตฟอร์ม AI'
    ]
  },
  {
    id: 'stt-gdc-eec-chonburi',
    name: 'STT GDC EEC (Chonburi)',
    nameTh: 'เอสทีที จีดีซี อีอีซี (ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.3050,
    lng: 101.0620,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 100,
    capacityText: '100 MW (ขยายฐานสู่ EEC — ข้อมูล JustPow)',
    investment: 'ร่วมทุน Frasers Property × ST Telemedia GDC',
    tier: 'Hyperscale AI Campus',
    year: '2025–2028',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'STT GDC (Thailand)',
    partners: [
      { name: 'Frasers Property Thailand', country: 'ไทย', share: '51%', role: 'อสังหาริมทรัพย์และพัฒนาโครงการ' },
      { name: 'ST Telemedia Global Data Centres', country: 'สิงคโปร์', share: '49%', role: 'ผู้เชี่ยวชาญการออกแบบและบริหาร DC ระดับโลก' }
    ],
    highlights: [
      'การขยายฐาน Hyperscale ขนาด 100 MW ของ STT GDC สู่เขต EEC จ.ชลบุรี',
      'ต่อยอดความสำเร็จจากแคมปัส STT Bangkok 1–3 ในกรุงเทพฯ',
      'รองรับระบบระบายความร้อนประสิทธิภาพสูงสำหรับ AI Workload'
    ]
  },
  {
    id: 'google-dc-eec-chonburi',
    name: 'Google DC (EEC WHA Chonburi)',
    nameTh: 'กูเกิล ดาต้า เซ็นเตอร์ (นิคม WHA ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรม WHA จ.ชลบุรี (EEC)',
    lat: 13.3460,
    lng: 101.0780,
    category: 'cloud_region',
    status: 'planned',
    capacityMW: 80,
    capacityText: '80 MW (แผนพัฒนาในนิคม WHA — ข้อมูล JustPow)',
    investment: '36,000 ล้านบาท (1 พันล้านดอลลาร์)',
    tier: 'Global Hyperscale Cloud & AI',
    year: '2025–2028',
    ownershipType: 'ลงทุนสร้างเอง 100% (Self-Build Hyperscaler)',
    jvEntity: 'Google LLC / Quartz Computing (Thailand)',
    partners: [
      { name: 'Google LLC (Alphabet)', country: 'สหรัฐอเมริกา', share: '100%', role: 'เจ้าของและผู้พัฒนาโครงสร้างพื้นฐาน Cloud & AI' },
      { name: 'WHA Industrial Development', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'พื้นที่นิคมอุตสาหกรรม WHA ชลบุรี' }
    ],
    highlights: [
      'ส่วนหนึ่งของการลงทุน 1 พันล้านดอลลาร์สหรัฐของ Google ในประเทศไทย',
      'รองรับบริการ Google Cloud, Workspace, Search, YouTube และ Vertex AI',
      'ควบคู่กับโครงการก่อสร้าง Quartz CHN-1A และ CHN-2A ใน จ.ชลบุรี'
    ]
  },
  {
    id: 'vistas-zdata-chonburi',
    name: 'Vistas (ZDATA) AMATA Chonburi',
    nameTh: 'วิสตัส / ซีดาต้า (นิคมอมตะ ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี (AMATA)',
    lat: 13.4440,
    lng: 101.0320,
    category: 'hyperscale',
    status: 'planned',
    capacityMW: 80,
    capacityText: '80 MW (มีแผนก่อสร้าง — ข้อมูล JustPow)',
    investment: 'โครงการ Hyperscale ในกลุ่ม ZDATA',
    tier: 'Hyperscale Campus',
    year: '2026–2028',
    ownershipType: 'ทุนต่างชาติ (China / Singapore)',
    jvEntity: 'Vistas Technology / ZDATA Cloud',
    partners: [
      { name: 'Vistas Technology (ZDATA)', country: 'จีน / สิงคโปร์', share: '100%', role: 'ผู้พัฒนา Hyperscale Data Center' },
      { name: 'Amata Corporation', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี' }
    ],
    highlights: [
      'โครงการขยายฐานของกลุ่ม ZDATA ในนิคมอมตะซิตี้ ชลบุรี ขนาด 80 MW',
      'ทำงานเสริมกับแคมปัส ZDATA Stratus (203 MW) ในนิคม CPGC ระยอง',
      'ออกแบบรองรับ Cloud และ AI Computing ระดับภูมิภาค'
    ]
  },
  {
    id: 'supernap-chonburi',
    name: 'SUPERNAP (Thailand)',
    nameTh: 'ซุปเปอร์แนป (ประเทศไทย) ชลบุรี',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'นิคมอุตสาหกรรม WHA ชลบุรี 2 (บ่อวิน) จ.ชลบุรี',
    lat: 13.0652,
    lng: 101.1065,
    category: 'jv_mega',
    status: 'operational',
    capacityMW: 60,
    capacityText: 'สูงสุด 60 MW (รองรับ 33 kW/Rack)',
    investment: 'กว่า 10,000 ล้านบาท',
    tier: 'Tier IV Certified (Uptime Institute)',
    year: '2017–ปัจจุบัน',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'SUPERNAP (Thailand) Co., Ltd.',
    partners: [
      { name: 'Switch (USA)', country: 'สหรัฐอเมริกา', share: 'เทคโนโลยีหลัก', role: 'เจ้าของสิทธิบัตรสถาปัตยกรรม Tier IV Data Center' },
      { name: 'กลุ่มทุนไทย (KBANK, SCB, True, BFKT ฯลฯ)', country: 'ไทย', share: 'ร่วมทุนหลัก', role: 'พันธมิตรธนาคารและโทรคมนาคมชั้นนำของไทย' }
    ],
    highlights: [
      'Data Center มาตรฐาน Tier IV เชิงพาณิชย์แห่งแรกในภูมิภาคเอเชียแปซิฟิก',
      'ตั้งอยู่ในพื้นที่ปลอดน้ำท่วมและใกล้สถานีเคเบิลใต้น้ำฝั่งตะวันออก',
      'รองรับความหนาแน่นพลังงานสูงถึง 33 กิโลวัตต์ต่อตู้แร็ค'
    ]
  },
  {
    id: 'k2-dc-bkk31-32-rayong',
    name: 'K2 DC BKK31 & 32 (WHA ESIE 4)',
    nameTh: 'เคทู ดาต้า เซ็นเตอร์ บีเคเค 31&32 (WHA ระยอง)',
    region: 'rayong',
    province: 'ระยอง',
    locationDetail: 'นิคมอุตสาหกรรม WHA อีสเทิร์นซีบอร์ด 4 จ.ระยอง',
    lat: 12.9840,
    lng: 101.2020,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 50,
    capacityText: '50 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กลุ่ม K2 Strategic (Kuok Group)',
    tier: 'Hyperscale Campus',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ 100% (Kuok Group)',
    jvEntity: 'K2 Strategic (Thailand)',
    partners: [
      { name: 'K2 Strategic (Kuok Group)', country: 'สิงคโปร์ / มาเลเซีย', share: '100%', role: 'ผู้พัฒนา Hyperscale DC ชั้นนำในเอเชียและยุโรป' },
      { name: 'WHA Industrial Development', country: 'ไทย', share: 'พันธมิตรนิคม', role: 'นิคมอุตสาหกรรม WHA ESIE 4 ระยอง' }
    ],
    highlights: [
      'โครงการ Hyperscale ขนาด 50 MW ที่กำลังก่อสร้างในนิคม WHA ESIE 4 จ.ระยอง',
      'ดำเนินการโดย K2 Strategic ภายใต้กลุ่มทุนยักษ์ใหญ่ Kuok Group',
      'ออกแบบรองรับลูกค้า Cloud ระดับโลกด้วยมาตรฐานพลังงานสีเขียว'
    ]
  },
  {
    id: 'gsa-02-chonburi',
    name: 'GSA DC 02 (Chonburi)',
    nameTh: 'จีเอสเอ ดีซี 02 (ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.2250,
    lng: 101.0780,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 38.1,
    capacityText: '38.1 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กลุ่มร่วมทุน GSA (Gulf + Singtel + AIS)',
    tier: 'Hyperscale AI-Ready',
    year: '2025–2027',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'GSA Data Center Co., Ltd.',
    partners: [
      { name: 'Gulf Development', country: 'ไทย', share: '40%', role: 'พลังงานและโครงสร้างพื้นฐาน' },
      { name: 'Singtel (Nxera)', country: 'สิงคโปร์', share: '35%', role: 'เทคโนโลยีและบริหาร Data Center' },
      { name: 'AIS (ADVANC)', country: 'ไทย', share: '25%', role: 'โครงข่ายโทรคมนาคม' }
    ],
    highlights: [
      'โครงการแห่งที่ 2 ของกลุ่มร่วมทุน GSA ในพื้นที่ จ.ชลบุรี ขนาด 38.1 MW',
      'เชื่อมต่อโครงข่ายความเร็วสูงระหว่าง GSA 01 (สมุทรปราการ) และ GSA 03/05 (ระยอง)',
      'ออกแบบรองรับ Cloud และ AI Workload ความหนาแน่นสูง'
    ]
  },
  {
    id: 'gsa-01-samut-prakan',
    name: 'GSA DC 01 (Bang Phli)',
    nameTh: 'จีเอสเอ ดาต้า เซ็นเตอร์ 01 (บางพลี)',
    region: 'samut-prakan',
    province: 'สมุทรปราการ',
    locationDetail: 'อ.บางพลี จ.สมุทรปราการ',
    lat: 13.6125,
    lng: 100.7155,
    category: 'jv_mega',
    status: 'operational',
    capacityMW: 25,
    capacityText: '25 MW (เฟสแรก) → ขยายสู่ 50+ MW',
    investment: 'ประมาณ 15,000 ล้านบาท',
    tier: 'Tier III+ / AI-Ready',
    year: '2025',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'GSA Data Center Co., Ltd.',
    partners: [
      { name: 'Gulf Development', country: 'ไทย', share: '40%', role: 'พลังงานและโครงสร้างพื้นฐาน' },
      { name: 'Singtel (Nxera)', country: 'สิงคโปร์', share: '35%', role: 'เทคโนโลยีและบริหาร Data Center' },
      { name: 'AIS (ADVANC)', country: 'ไทย', share: '25%', role: 'โครงข่ายโทรคมนาคมและตลาดองค์กร' }
    ],
    highlights: [
      'เป็นโครงการเรือธงแห่งแรกของกลุ่ม GSA ที่เปิดให้บริการในพื้นที่สมุทรปราการ',
      'รองรับพลังงานสะอาดและเทคโนโลยีระบายความร้อนประสิทธิภาพสูงสำหรับ AI',
      'เชื่อมต่อโครงข่ายไฟเบอร์ความเร็วสูงตรงสู่จุดแลกเปลี่ยนข้อมูลหลักในกรุงเทพฯ'
    ]
  },
  {
    id: 'stt-bangkok-1',
    name: 'STT Bangkok 1 (Hua Mak)',
    nameTh: 'เอสทีที แบงค็อก 1 (หัวหมาก)',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'รามคำแหง / หัวหมาก เขตบางกะปิ กรุงเทพฯ',
    lat: 13.7582,
    lng: 100.6312,
    category: 'jv_mega',
    status: 'operational',
    capacityMW: 20,
    capacityText: '20 MW (Direct-to-Chip Liquid Cooling)',
    investment: 'กว่า 7,000 ล้านบาท',
    tier: 'Tier III / AI Liquid Cooling',
    year: '2021',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'STT GDC (Thailand)',
    partners: [
      { name: 'Frasers Property Thailand', country: 'ไทย', share: '51%', role: 'อสังหาริมทรัพย์และพัฒนาโครงการ' },
      { name: 'ST Telemedia Global Data Centres', country: 'สิงคโปร์', share: '49%', role: 'ผู้เชี่ยวชาญการออกแบบและบริหาร DC ระดับโลก' }
    ],
    highlights: [
      'ศูนย์ข้อมูล Hyperscale แห่งแรกของ STT GDC ในไทย ใจกลางย่านหัวหมาก',
      'รองรับระบบระบายความร้อนด้วยของเหลว (Liquid Cooling) สำหรับตู้แร็ค AI ความหนาแน่นสูง',
      'ผ่านมาตรฐานความปลอดภัยระดับโลกครบถ้วน (ISO 27001, PCI-DSS, TVRA)'
    ]
  },
  {
    id: 'stt-bangkok-2',
    name: 'STT Bangkok 2 (Hua Mak)',
    nameTh: 'เอสทีที แบงค็อก 2 (หัวหมาก)',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'แคมปัสหัวหมาก เขตบางกะปิ กรุงเทพฯ',
    lat: 13.7615,
    lng: 100.6348,
    category: 'jv_mega',
    status: 'operational',
    capacityMW: 24,
    capacityText: '24 MW (Hyperscale Expansion)',
    investment: 'กว่า 7,500 ล้านบาท',
    tier: 'Tier III / High-Density AI',
    year: '2025',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'STT GDC (Thailand)',
    partners: [
      { name: 'Frasers Property Thailand', country: 'ไทย', share: '51%', role: 'อสังหาริมทรัพย์และพัฒนาโครงการ' },
      { name: 'ST Telemedia Global Data Centres', country: 'สิงคโปร์', share: '49%', role: 'ผู้เชี่ยวชาญการออกแบบและบริหาร DC ระดับโลก' }
    ],
    highlights: [
      'อาคารขยายเฟส 2 ติดกับ STT Bangkok 1 เพิ่มกำลังไฟรวมแคมปัสเป็น 44 MW',
      'ออกแบบเพื่อรองรับลูกค้า Hyperscale Cloud และงานประมวลผล AI โดยเฉพาะ',
      'เชื่อมต่อไฟเบอร์ความหน่วงต่ำตรงสู่จุดแลกเปลี่ยนข้อมูลหลักในกรุงเทพฯ'
    ]
  },
  {
    id: 'true-idc-east-bangna',
    name: 'True IDC East Bangna (Thana City)',
    nameTh: 'ทรู ไอดีซี อีสต์ บางนา (ธนาซิตี้)',
    region: 'samut-prakan',
    province: 'สมุทรปราการ',
    locationDetail: 'บางนา-ตราด กม.14 (ธนาซิตี้) จ.สมุทรปราการ',
    lat: 13.6425,
    lng: 100.7332,
    category: 'hyperscale',
    status: 'operational',
    capacityMW: 80,
    capacityText: '80 MW (แคมปัสเรือธงบางนา-ตราด)',
    investment: 'กลุ่ม CP / True IDC',
    tier: 'Tier III / AI Hyperscale (Arise IDC)',
    year: 'เปิดให้บริการแล้ว',
    ownershipType: 'กลุ่มทุนไทย (CP Group)',
    jvEntity: 'True Internet Data Center Co., Ltd.',
    partners: [
      { name: 'Charoen Pokphand (CP Group)', country: 'ไทย', share: 'ผู้ถือหุ้นหลัก', role: 'กลุ่มบริษัทแม่และผู้ลงทุนโครงสร้างพื้นฐานดิจิทัล' },
      { name: 'True IDC / Ascend', country: 'ไทย', share: 'ผู้บริหาร', role: 'ผู้ให้บริการ Data Center & Cloud ชั้นนำของไทย' }
    ],
    highlights: [
      'ศูนย์ข้อมูลเรือธงขนาดใหญ่ที่สุดของ True IDC ย่านบางนา-ตราด',
      'ผ่านมาตรฐาน Uptime Institute Tier III ทั้ง Design, Facility และ Operations',
      'เปิดตัวโครงสร้างพื้นฐาน Arise IDC รองรับ AI GPU ความหนาแน่นสูงพิเศษ'
    ]
  },
  {
    id: 'evolution-cpn-samut-prakan',
    name: 'Evolution DC Bangkok 1',
    nameTh: 'อีโวลูชั่น ดาต้า เซ็นเตอร์ แบงค็อก 1 (แพรกษา)',
    region: 'samut-prakan',
    province: 'สมุทรปราการ',
    locationDetail: 'ต.แพรกษา อ.เมือง จ.สมุทรปราการ',
    lat: 13.5688,
    lng: 100.6542,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 34,
    capacityText: '34 MW (IT Load)',
    investment: 'ประมาณ 11,000 ล้านบาท',
    tier: 'Hyperscale / Sustainable DC',
    year: '2025–2026',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'Evolution Data Centres × Central Pattana',
    partners: [
      { name: 'Evolution Data Centres (Warburg Pincus)', country: 'สิงคโปร์', share: 'ร่วมทุนหลัก', role: 'ผู้พัฒนา Data Center ยั่งยืนแห่งอาเซียน' },
      { name: 'Central Pattana (CPN)', country: 'ไทย', share: 'ร่วมทุนหลัก', role: 'ยักษ์ใหญ่อสังหาริมทรัพย์ไทย (กลุ่มเซ็นทรัล)' }
    ],
    highlights: [
      'ความร่วมมือระหว่างกลุ่มเซ็นทรัลพัฒนา (CPN) และ Evolution Data Centres',
      'มุ่งเน้นความยั่งยืนและการใช้พลังงานสะอาดในพื้นที่ยุทธศาสตร์สมุทรปราการ',
      'รองรับทั้ง Hyperscale Cloud และองค์กรขนาดใหญ่ในไทย'
    ]
  },
  {
    id: 'stellar-dc-bangkok',
    name: 'Stellar DC (STECON × SC Zeus)',
    nameTh: 'สเตลลาร์ ดีซี กรุงเทพฯ',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'กรุงเทพมหานคร (เขตเศรษฐกิจและโครงข่ายหลัก)',
    lat: 13.7290,
    lng: 100.6720,
    category: 'jv_mega',
    status: 'planned',
    capacityMW: 25,
    capacityText: '25 MW (IT Load)',
    investment: '8,050 ล้านบาท (อนุมัติ BOI)',
    tier: 'Tier III+ AI-Ready',
    year: '2026–2027',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'Stellar DC Co., Ltd.',
    partners: [
      { name: 'STECON Group (ซิโน-ไทยฯ)', country: 'ไทย', share: 'ร่วมทุนหลัก', role: 'ผู้นำด้านวิศวกรรมและก่อสร้างโครงสร้างพื้นฐานไทย' },
      { name: 'SC Zeus Data Centers', country: 'สิงคโปร์', share: 'ร่วมทุนหลัก', role: 'ผู้พัฒนาและบริหาร Data Center แห่งเอเชียแปซิฟิก' }
    ],
    highlights: [
      'ได้รับอนุมัติส่งเสริมการลงทุน BOI มูลค่า 8,050 ล้านบาท',
      'ก้าวสำคัญของ STECON Group สู่ธุรกิจโครงสร้างพื้นฐานดิจิทัลและ AI',
      'ตั้งอยู่ในพื้นที่กรุงเทพฯ ตอบโจทย์งานที่ต้องการความหน่วงต่ำ (Low Latency)'
    ]
  },
  {
    id: 'edgnex-damac-bangkok',
    name: 'EDGNEX (DAMAC) × PROEN',
    nameTh: 'เอดจ์เน็กซ์ (ดามัค) × โปรเอ็น กรุงเทพฯ',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'ถนนพระราม 9 / ศรีนครินทร์ กรุงเทพฯ',
    lat: 13.7438,
    lng: 100.6425,
    category: 'jv_mega',
    status: 'construction',
    capacityMW: 20,
    capacityText: '20 MW (เฟสแรก) → แผนขยายรวม 100+ MW',
    investment: 'กว่า 32,000 ล้านบาท (แผนขยายในไทย)',
    tier: 'Tier III / AI & Cloud Ready',
    year: '2025–2027',
    ownershipType: 'บริษัทร่วมทุน (Joint Venture)',
    jvEntity: 'EDGNEX Data Centres by DAMAC × PROEN Corp',
    partners: [
      { name: 'EDGNEX (DAMAC Group)', country: 'สหรัฐอาหรับเอมิเรตส์', share: '70%', role: 'ผู้พัฒนาโครงสร้างพื้นฐานดิจิทัลระดับโลกจากดูไบ' },
      { name: 'PROEN Corp (PROEN)', country: 'ไทย', share: '30%', role: 'ผู้ให้บริการ Data Center และอินเทอร์เน็ตของไทย' }
    ],
    highlights: [
      'ร่วมทุนระหว่างยักษ์ใหญ่จากดูไบ DAMAC Group และ PROEN Corp ของไทย',
      'ออกแบบรองรับ AI Workload และ Cloud ความหนาแน่นสูงใจกลางกรุงเทพฯ',
      'เสริมพอร์ตในไทยร่วมกับโครงการ Skyline (200 MW) ในฉะเชิงเทรา'
    ]
  },
  {
    id: 'equinix-bangkok',
    name: 'Equinix IBX Bangkok',
    nameTh: 'อีควินิกซ์ ไอบีเอ็กซ์ กรุงเทพฯ',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'กรุงเทพมหานคร (ย่านธุรกิจและโครงข่ายหลัก)',
    lat: 13.7120,
    lng: 100.5980,
    category: 'colocation',
    status: 'construction',
    capacityMW: 20,
    capacityText: 'เฟสเริ่มต้น ~20 MW (ขยายต่อเนื่อง)',
    investment: '16,500 ล้านบาท (~500 ล้านดอลลาร์ / 10 ปี)',
    tier: 'IBX Global Interconnection',
    year: '2025–2027',
    ownershipType: 'ทุนต่างชาติ 100% (Equinix USA)',
    jvEntity: 'Equinix (Thailand)',
    partners: [
      { name: 'Equinix, Inc.', country: 'สหรัฐอเมริกา', share: '100%', role: 'ผู้นำระดับโลกด้านโครงสร้างพื้นฐานดิจิทัลและ IBX' }
    ],
    highlights: [
      'ประกาศแผนลงทุน 500 ล้านดอลลาร์ในประเทศไทยตลอด 10 ปี',
      'เชื่อมโยงระบบนิเวศดิจิทัล การเงิน และ Cloud ระดับโลกเข้ากับตลาดไทยโดยตรง',
      'รองรับ Equinix Fabric สำหรับการเชื่อมต่อ Multi-Cloud ความเร็วสูง'
    ]
  },
  {
    id: 'ais-dc-sila-chachoengsao',
    name: 'AIS DC SILA (Chachoengsao)',
    nameTh: 'เอไอเอส ดีซี ศิลา (ฉะเชิงเทรา)',
    region: 'chachoengsao',
    province: 'ฉะเชิงเทรา',
    locationDetail: 'จ.ฉะเชิงเทรา (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.6350,
    lng: 101.0280,
    category: 'hyperscale',
    status: 'construction',
    capacityMW: 20,
    capacityText: '20 MW (กำลังก่อสร้าง — ข้อมูล JustPow)',
    investment: 'กลุ่ม AIS (ADVANC)',
    tier: 'Tier III+ / Enterprise & Cloud',
    year: '2025–2027',
    ownershipType: 'กลุ่มทุนไทย (AIS / Gulf Group)',
    jvEntity: 'Advanced Info Service (AIS)',
    partners: [
      { name: 'AIS (ADVANC)', country: 'ไทย', share: '100%', role: 'ผู้ให้บริการโครงข่ายสื่อสารและคลาวด์ชั้นนำของไทย' }
    ],
    highlights: [
      'ศูนย์ข้อมูลขนาด 20 MW ของ AIS ที่กำลังก่อสร้างใน จ.ฉะเชิงเทรา (ข้อมูล JustPow)',
      'เป็น 1 ใน 2 โครงการขนาดใหญ่ (>=20 MW) ใน จ.ฉะเชิงเทรา ร่วมกับ Skyline',
      'เชื่อมต่อโครงข่ายไฟเบอร์หลักสู่กรุงเทพฯ และเขต EEC'
    ]
  },
  {
    id: 'seashore-chonburi',
    name: 'Seashore DC (Chonburi)',
    nameTh: 'ซีชอร์ ดาต้า เซ็นเตอร์ (ชลบุรี)',
    region: 'chonburi',
    province: 'ชลบุรี',
    locationDetail: 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)',
    lat: 13.1050,
    lng: 100.9450,
    category: 'hyperscale',
    status: 'planned',
    capacityMW: 20,
    capacityText: '20 MW (มีแผนก่อสร้าง — ข้อมูล JustPow)',
    investment: 'โครงการเอกชนในเขต EEC',
    tier: 'Hyperscale / Edge Campus',
    year: '2026–2028',
    ownershipType: 'เอกชน / ต่างชาติ',
    jvEntity: 'Seashore Data Center',
    partners: [
      { name: 'Seashore Data Center', country: 'ไทย / ต่างชาติ', share: '100%', role: 'ผู้พัฒนาโครงการศูนย์ข้อมูลในเขต EEC' }
    ],
    highlights: [
      'โครงการ Data Center ขนาด 20 MW ใน จ.ชลบุรี ตามฐานข้อมูล JustPow / Rocket Media Lab',
      'อยู่ใกล้แนวชายฝั่งตะวันออกและสถานีเชื่อมต่อเคเบิลใต้น้ำ',
      'อยู่ในกลุ่มโครงการขนาด 20 MW ขึ้นไปภายใต้เกณฑ์กำกับใหม่ของไทย'
    ]
  },
  {
    id: 'telehouse-bangkok',
    name: 'Telehouse Bangkok',
    nameTh: 'เทเลเฮาส์ แบงค็อก (พระราม 9)',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'ถนนพระราม 9 เขตห้วยขวาง กรุงเทพฯ',
    lat: 13.7535,
    lng: 100.5745,
    category: 'colocation',
    status: 'operational',
    capacityMW: 9.5,
    capacityText: '9.5 MW (Interconnection Hub)',
    investment: '2,700 ล้านบาท',
    tier: 'Tier III+ Carrier-Neutral Hub',
    year: '2023',
    ownershipType: 'ทุนต่างชาติ 100% (KDDI Japan)',
    jvEntity: 'Telehouse (Thailand) Ltd.',
    partners: [
      { name: 'KDDI Corporation', country: 'ญี่ปุ่น', share: '100%', role: 'ผู้ให้บริการโทรคมนาคมและ Data Center ชั้นนำจากญี่ปุ่น' }
    ],
    highlights: [
      'ศูนย์กลางการเชื่อมต่อโครงข่าย (Interconnection Hub) แห่งแรกของ Telehouse ในอาเซียน',
      'เชื่อมต่อผู้ให้บริการโทรคมนาคมไทยและต่างประเทศมากกว่า 15 ราย พร้อม 4 เส้นทางไฟเบอร์แยกอิสระ',
      'ตั้งอยู่ใจกลางย่านธุรกิจพระราม 9 เข้าถึงง่ายและมีความหน่วงต่ำมาก'
    ]
  },
  {
    id: 'nt-bangrak-bangkok',
    name: 'NT Data Center (Bangrak)',
    nameTh: 'เอ็นที ดาต้า เซ็นเตอร์ บางรัก (ศูนย์กลาง IX ไทย)',
    region: 'bangkok',
    province: 'กรุงเทพมหานคร',
    locationDetail: 'อาคารโทรคมนาคม บางรัก เขตบางรัก กรุงเทพฯ',
    lat: 13.7267,
    lng: 100.5158,
    category: 'colocation',
    status: 'operational',
    capacityMW: 8,
    capacityText: '8 MW (National IX & Telecom Hub)',
    investment: 'โครงสร้างพื้นฐานแห่งชาติ',
    tier: 'Tier III / National Internet Exchange',
    year: 'เปิดให้บริการแล้ว',
    ownershipType: 'รัฐวิสาหกิจไทย (100%)',
    jvEntity: 'National Telecom Public Company Limited (NT)',
    partners: [
      { name: 'บมจ. โทรคมนาคมแห่งชาติ (NT)', country: 'ไทย', share: '100%', role: 'รัฐวิสาหกิจโครงสร้างพื้นฐานโทรคมนาคมแห่งชาติ' }
    ],
    highlights: [
      'ศูนย์กลางแลกเปลี่ยนข้อมูลอินเทอร์เน็ตหลักของประเทศไทย (TH-IX / BKNIX)',
      'เชื่อมต่อผู้ให้บริการอินเทอร์เน็ต (ISP) และเคเบิลใต้น้ำระหว่างประเทศมากที่สุดแห่งหนึ่ง',
      'ตั้งอยู่ใจกลางย่านการเงินบางรัก-สีลม'
    ]
  },
  {
    id: 'inet-idc3-saraburi',
    name: 'INET-IDC3 (Kaeng Khoi, Saraburi)',
    nameTh: 'ไอเน็ต ไอดีซี 3 (แก่งคอย สระบุรี)',
    region: 'central-north',
    province: 'สระบุรี',
    locationDetail: 'อ.แก่งคอย จ.สระบุรี',
    lat: 14.5882,
    lng: 101.0025,
    category: 'colocation',
    status: 'operational',
    capacityMW: 12,
    capacityText: '12 MW (Enterprise Cloud & DR Hub)',
    investment: 'กว่า 3,200 ล้านบาท',
    tier: 'Tier III Certified (Design & Facility)',
    year: 'เปิดให้บริการแล้ว',
    ownershipType: 'บริษัทมหาชนไทย (INET)',
    jvEntity: 'Internet Thailand Public Co., Ltd. (INET)',
    partners: [
      { name: 'บมจ. อินเทอร์เน็ตประเทศไทย (INET)', country: 'ไทย', share: '100%', role: 'ผู้ให้บริการ Cloud และ Data Center สัญชาติไทยรายใหญ่' }
    ],
    highlights: [
      'ศูนย์ข้อมูลขนาดใหญ่ในพื้นที่สูงปลอดน้ำท่วม จ.สระบุรี เหมาะทำ Disaster Recovery',
      'ผ่านมาตรฐาน Uptime Institute Tier III ทั้งด้านการออกแบบและอาคาร',
      'เป็นศูนย์กลาง Cloud ภาครัฐและองค์กรไทยของ INET'
    ]
  }
];

// กลุ่ม 2: โครงการ EEC ที่ยังไม่เปิดเผยขนาด MW (9 แห่งจาก JustPow / Rocket Media Lab)
// + อาคาร Colocation ในกรุงเทพฯ, สมุทรปราการ, ปริมณฑล และศูนย์ข้อมูลภูมิภาคทั่วประเทศ (รวมอีก 50 แห่ง)
const COMPACT_SITES = [
  // --- 9 โครงการ EEC ยังไม่เปิดเผยขนาด MW (จากรายงาน JustPow / Rocket Media Lab) ---
  ['quartz-chn-1a-chonburi', 'Quartz CHN-1A (Google / Alphabet)', 'ควอตซ์ CHN-1A (กูเกิล ชลบุรี)', 'chonburi', 'ชลบุรี', 'จ.ชลบุรี (ก่อสร้างโดย STECON Group)', 13.3680, 101.0920, 'cloud_region', 'construction', null, 'ยังไม่เปิดเผยขนาด MW (อยู่ระหว่างก่อสร้าง)', 'ส่วนหนึ่งของงบ BOI 32,800 ล้านบาท (Quartz Computing)', 'Global Hyperscale Cloud', '2025–2027', 'ลงทุนสร้างเอง 100% (Alphabet / Google)', 'Quartz Computing Co., Ltd.', [['Google LLC (Alphabet)', 'สหรัฐอเมริกา', '100%'], ['STECON Group', 'ไทย', 'ผู้รับเหมาก่อสร้างหลัก']], 'โครงการ Data Center ของ Quartz Computing (บริษัทในเครือ Alphabet/Google) ที่กำลังก่อสร้างใน จ.ชลบุรี'],
  ['quartz-chn-2a-chonburi', 'Quartz CHN-2A (Google / Alphabet)', 'ควอตซ์ CHN-2A (กูเกิล ชลบุรี)', 'chonburi', 'ชลบุรี', 'จ.ชลบุรี (ก่อสร้างโดย STECON Group)', 13.3790, 101.1040, 'cloud_region', 'construction', null, 'ยังไม่เปิดเผยขนาด MW (อยู่ระหว่างก่อสร้าง)', 'ส่วนหนึ่งของงบ BOI 32,800 ล้านบาท (Quartz Computing)', 'Global Hyperscale Cloud', '2025–2027', 'ลงทุนสร้างเอง 100% (Alphabet / Google)', 'Quartz Computing Co., Ltd.', [['Google LLC (Alphabet)', 'สหรัฐอเมริกา', '100%'], ['STECON Group', 'ไทย', 'ผู้รับเหมาก่อสร้างหลัก']], 'โครงการเฟสต่อเนื่อง CHN-2A ของ Quartz Computing (Google) ใน จ.ชลบุรี ตามข้อมูล JustPow'],
  ['microsoft-dc-chonburi', 'Microsoft DC (Chonburi EEC)', 'ไมโครซอฟท์ ดาต้า เซ็นเตอร์ (ชลบุรี)', 'chonburi', 'ชลบุรี', 'จ.ชลบุรี (เขตพัฒนาพิเศษภาคตะวันออก EEC)', 13.2850, 101.0280, 'cloud_region', 'construction', null, 'ยังไม่เปิดเผยขนาด MW (กำลังก่อสร้าง — JustPow)', 'Microsoft Thailand Cloud Region Investment', 'Global Cloud Region', '2025–2028', 'ลงทุนระดับโลก (Hyperscaler)', 'Microsoft (Thailand)', [['Microsoft Corporation', 'สหรัฐอเมริกา', '100%']], 'โครงการ Data Center ของ Microsoft ใน จ.ชลบุรี เพื่อรองรับ Azure Thailand Region และ AI Cloud'],
  ['ntt-bkk5-chonburi', 'NTT BKK5 (Chonburi EEC)', 'เอ็นทีที บีเคเค 5 (ชลบุรี)', 'chonburi', 'ชลบุรี', 'จ.ชลบุรี (พื้นที่ขยายต่อจาก NTT BKK4)', 13.4080, 101.0220, 'hyperscale', 'planned', null, 'ยังไม่เปิดเผยขนาด MW (มีแผนก่อสร้าง — JustPow)', 'NTT Global Data Centers', 'Hyperscale Campus', '2026–2029', 'ทุนต่างชาติ 100% (Japan)', 'NTT Global Data Centers', [['NTT Corporation', 'ญี่ปุ่น', '100%']], 'โครงการขยายเฟสถัดไปของ NTT Global Data Centers ใน จ.ชลบุรี ต่อจาก NTT BKK4'],
  ['smart-megawatt-chonburi', 'Smart Megawatt (Chonburi)', 'สมาร์ท เมกะวัตต์ (ชลบุรี)', 'chonburi', 'ชลบุรี', 'จ.ชลบุรี (ไม่ระบุพื้นที่นิคม — JustPow)', 13.1620, 101.0250, 'hyperscale', 'planned', null, 'ยังไม่เปิดเผยขนาด MW (มีแผนก่อสร้าง — JustPow)', 'อยู่ระหว่างพัฒนาแผนโครงการ', 'Hyperscale Target', '2026–2028', 'เอกชน / ต่างชาติ', 'Smart Megawatt Co., Ltd.', [['Smart Megawatt Co., Ltd.', 'ไทย / ต่างชาติ', 'ผู้พัฒนาหลัก']], 'โครงการ Data Center ในแผนพัฒนาพื้นที่ จ.ชลบุรี จากฐานข้อมูล JustPow / Rocket Media Lab'],
  ['microsoft-dc-rayong', 'Microsoft DC (Rayong EEC)', 'ไมโครซอฟท์ ดาต้า เซ็นเตอร์ (ระยอง)', 'rayong', 'ระยอง', 'จ.ระยอง (เขตพัฒนาพิเศษภาคตะวันออก EEC)', 12.9120, 101.1420, 'cloud_region', 'construction', null, 'ยังไม่เปิดเผยขนาด MW (กำลังก่อสร้าง — JustPow)', 'Microsoft Thailand Cloud Region Investment', 'Global Cloud Region', '2025–2028', 'ลงทุนระดับโลก (Hyperscaler)', 'Microsoft (Thailand)', [['Microsoft Corporation', 'สหรัฐอเมริกา', '100%']], 'โครงการ Data Center ของ Microsoft ใน จ.ระยอง เพื่อรองรับการขยายตัวของ Azure Cloud ในไทย'],
  ['prime-megawatt-rayong', 'Prime Megawatt (Rayong)', 'ไพรม์ เมกะวัตต์ (ระยอง)', 'rayong', 'ระยอง', 'จ.ระยอง (ไม่ระบุพื้นที่นิคม — JustPow)', 12.8480, 101.1150, 'hyperscale', 'planned', null, 'ยังไม่เปิดเผยขนาด MW (มีแผนก่อสร้าง — JustPow)', 'อยู่ระหว่างพัฒนาแผนโครงการ', 'Hyperscale Target', '2026–2028', 'เอกชน / ต่างชาติ', 'Prime Megawatt Co., Ltd.', [['Prime Megawatt Co., Ltd.', 'ไทย / ต่างชาติ', 'ผู้พัฒนาหลัก']], 'โครงการ Data Center ในแผนพัฒนาพื้นที่ จ.ระยอง จากฐานข้อมูล JustPow / Rocket Media Lab'],
  ['freyr-rayong', 'Freyr Technology (Rayong)', 'เฟรย์ เทคโนโลยี (ระยอง)', 'rayong', 'ระยอง', 'จ.ระยอง (อนุมัติ BOI ร่วมกับสาขาสมุทรปราการ)', 12.9350, 101.2480, 'hyperscale', 'planned', null, 'ยังไม่เปิดเผยขนาด MW (มีแผนก่อสร้าง — JustPow)', 'ส่วนหนึ่งของงบ BOI 6,300 ล้านบาท', 'AI & Data Hosting', '2026–2028', 'ทุนต่างชาติ (สิงคโปร์)', 'Freyr Technology (Thailand) Co., Ltd.', [['Freyr Technology', 'สิงคโปร์', '100%']], 'โครงการ Data Hosting และ AI ใน จ.ระยอง ของ Freyr Technology ที่ได้รับอนุมัติจาก BOI'],
  ['td-data-chachoengsao', 'TD Data International (Chachoengsao)', 'ทีดี ดาต้า อินเตอร์เนชั่นแนล (ฉะเชิงเทรา)', 'chachoengsao', 'ฉะเชิงเทรา', 'จ.ฉะเชิงเทรา (กำลังก่อสร้าง — JustPow)', 13.6520, 101.1180, 'hyperscale', 'construction', null, 'ยังไม่เปิดเผยขนาด MW (กำลังก่อสร้าง — JustPow)', 'ทุนต่างชาติ / BOI', 'Hyperscale Campus', '2025–2027', 'ทุนต่างชาติ', 'TD Data International', [['TD Data International', 'ต่างประเทศ', '100%']], 'โครงการ Data Center ที่กำลังก่อสร้างใน จ.ฉะเชิงเทรา ตามรายงาน JustPow / Rocket Media Lab'],

  // --- กรุงเทพมหานคร (26 แห่งเพิ่มเติม) ---
  ['stt-bangkok-3', 'STT Bangkok 3 (One Bangkok)', 'เอสทีที แบงค็อก 3 (วัน แบงค็อก)', 'bangkok', 'กรุงเทพมหานคร', 'โครงการ One Bangkok ถ.วิทยุ เขตปทุมวัน กรุงเทพฯ', 13.7262, 100.5468, 'jv_mega', 'operational', 2, '2 MW (Inner-City Edge DC)', 'ร่วมทุนในโครงการ One Bangkok', 'Tier III Edge', '2025', 'บริษัทร่วมทุน (JV)', 'STT GDC (Thailand)', [['Frasers Property Thailand', 'ไทย', '51%'], ['ST Telemedia GDC', 'สิงคโปร์', '49%']], 'ศูนย์ข้อมูล Edge ใจกลาง CBD กรุงเทพฯ สำหรับสถาบันการเงินและองค์กร'],
  ['true-idc-rama9', 'True IDC Midtown (Rama 9)', 'ทรู ไอดีซี มิดทาวน์ (พระราม 9)', 'bangkok', 'กรุงเทพมหานคร', 'อาคารทรู ทาวเวอร์ ถ.รัชดาภิเษก-พระราม 9 กรุงเทพฯ', 13.7642, 100.5688, 'colocation', 'operational', 4, '4 MW (Carrier-Neutral Colocation)', 'กลุ่ม CP / True IDC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'True IDC', [['CP Group / True IDC', 'ไทย', '100%']], 'ศูนย์ข้อมูลใจกลางย่านพระราม 9 เชื่อมต่อโครงข่ายโทรคมนาคมหนาแน่น'],
  ['true-idc-ratchada', 'True IDC Ratchada', 'ทรู ไอดีซี รัชดาภิเษก', 'bangkok', 'กรุงเทพมหานคร', 'ถ.รัชดาภิเษก เขตห้วยขวาง กรุงเทพฯ', 13.7715, 100.5732, 'colocation', 'operational', 3.5, '3.5 MW (Enterprise Colocation)', 'กลุ่ม CP / True IDC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'True IDC', [['CP Group / True IDC', 'ไทย', '100%']], 'รองรับลูกค้าองค์กรและธนาคารในย่านรัชดาภิเษก'],
  ['true-idc-pattanakarn', 'True IDC Pattanakarn', 'ทรู ไอดีซี พัฒนาการ', 'bangkok', 'กรุงเทพมหานคร', 'ถ.พัฒนาการ เขตสวนหลวง กรุงเทพฯ', 13.7380, 100.6255, 'colocation', 'operational', 5, '5 MW (Enterprise & Cloud)', 'กลุ่ม CP / True IDC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'True IDC', [['CP Group / True IDC', 'ไทย', '100%']], 'ศูนย์ข้อมูลสำรองและคลาวด์ฝั่งกรุงเทพฯ ตะวันออก'],
  ['inet-idc1-bkk', 'INET-IDC1 (Thai Summit Tower)', 'ไอเน็ต ไอดีซี 1 (ไทยซัมมิท ทาวเวอร์)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.เพชรบุรีตัดใหม่ เขตห้วยขวาง กรุงเทพฯ', 13.7478, 100.5642, 'colocation', 'operational', 2.5, '2.5 MW (Colocation & ISP Hub)', 'บมจ. อินเทอร์เน็ตประเทศไทย', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'INET', [['INET (บมจ. อินเทอร์เน็ตประเทศไทย)', 'ไทย', '100%']], 'ศูนย์ข้อมูลแห่งแรกของ INET ใจกลางถนนเพชรบุรีตัดใหม่'],
  ['inet-idc2-bkk', 'INET-IDC2 (Bangkok Thai Tower)', 'ไอเน็ต ไอดีซี 2 (บางกอกไทย ทาวเวอร์)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.รางน้ำ เขตราชเทวี กรุงเทพฯ', 13.7586, 100.5415, 'colocation', 'operational', 3, '3 MW (Colocation & Cloud)', 'บมจ. อินเทอร์เน็ตประเทศไทย', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'INET', [['INET (บมจ. อินเทอร์เน็ตประเทศไทย)', 'ไทย', '100%']], 'ศูนย์ข้อมูลใจกลางอนุสาวรีย์ชัยฯ-รางน้ำ เชื่อมต่อโครงข่ายหลัก'],
  ['tcc-bangna', 'TCCtech Bangna Data Center (BNDC)', 'ทีซีซี เทคโนโลยี บางนา (BNDC)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.บางนา-ตราด กม.4.5 เขตบางนา กรุงเทพฯ', 13.6665, 100.6378, 'colocation', 'operational', 5, '5 MW (Carrier-Neutral Enterprise)', 'กลุ่ม TCC (ไทยเจริญคอร์ปอเรชั่น)', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'TCC Technology (TCCT)', [['TCC Group (กลุ่มไทยเจริญฯ)', 'ไทย', '100%']], 'ศูนย์ข้อมูลมาตรฐานสูงในย่านบางนา รองรับองค์กรขนาดใหญ่และ SAP Cloud'],
  ['tcc-empire', 'TCCtech Empire Tower (CBD)', 'ทีซีซี เทคโนโลยี เอ็มไพร์ ทาวเวอร์ (สาทร)', 'bangkok', 'กรุงเทพมหานคร', 'อาคารเอ็มไพร์ ทาวเวอร์ ถ.สาทรใต้ กรุงเทพฯ', 13.7204, 100.5303, 'colocation', 'operational', 2.5, '2.5 MW (CBD Financial Hub)', 'กลุ่ม TCC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'TCC Technology (TCCT)', [['TCC Group', 'ไทย', '100%']], 'ตั้งอยู่ใจกลางย่านการเงินสาทร ตอบโจทย์สถาบันการเงินและบริษัทข้ามชาติ'],
  ['tcc-northpark', 'TCCtech North Park (Vibhavadi)', 'ทีซีซี เทคโนโลยี นอร์ธปาร์ค (วิภาวดี)', 'bangkok', 'กรุงเทพมหานคร', 'โครงการนอร์ธปาร์ค ถ.วิภาวดีรังสิต เขตหลักสี่ กรุงเทพฯ', 13.8685, 100.5620, 'colocation', 'operational', 4, '4 MW (Enterprise & DR)', 'กลุ่ม TCC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'TCC Technology (TCCT)', [['TCC Group', 'ไทย', '100%']], 'ศูนย์ข้อมูลและพื้นที่สำรองธุรกิจฝั่งวิภาวดี-หลักสี่'],
  ['ntt-bkk1', 'NTT Bangkok 1 (BKK1)', 'เอ็นทีที แบงค็อก 1', 'bangkok', 'กรุงเทพมหานคร', 'เขตบางรัก / สาทร กรุงเทพฯ', 13.7240, 100.5245, 'colocation', 'operational', 3, '3 MW (Enterprise Colocation)', 'NTT Global Data Centers', 'Tier III', 'เปิดบริการแล้ว', 'ทุนต่างชาติ 100%', 'NTT Global Data Centers', [['NTT Corporation', 'ญี่ปุ่น', '100%']], 'ศูนย์ข้อมูลรุ่นบุกเบิกของ NTT ในกรุงเทพฯ รองรับลูกค้าองค์กรญี่ปุ่นและไทย'],
  ['ntt-bkk2-bkk', 'NTT Bangkok 2 (BKK2)', 'เอ็นทีที แบงค็อก 2', 'bangkok', 'กรุงเทพมหานคร', 'กรุงเทพมหานคร (ฝั่งตะวันออก)', 13.7325, 100.6480, 'colocation', 'operational', 12, '12 MW (Hyperscale-Ready)', 'NTT Global Data Centers', 'Tier III+', 'เปิดบริการแล้ว', 'ทุนต่างชาติ 100%', 'NTT Global Data Centers', [['NTT Corporation', 'ญี่ปุ่น', '100%']], 'ศูนย์ข้อมูลขนาดใหญ่ของ NTT รองรับ Cloud และสถาบันการเงิน'],
  ['ntt-bkk3', 'NTT Bangkok 3 (BKK3)', 'เอ็นทีที แบงค็อก 3', 'bangkok', 'กรุงเทพมหานคร', 'กรุงเทพมหานคร / ชานเมืองตะวันออก', 13.7010, 100.6780, 'hyperscale', 'operational', 12, '12 MW (High-Density Cloud)', 'NTT Global Data Centers', 'Tier III+', '2024', 'ทุนต่างชาติ 100%', 'NTT Global Data Centers', [['NTT Corporation', 'ญี่ปุ่น', '100%']], 'ศูนย์ข้อมูลเฟสใหม่ของ NTT รองรับการขยายตัวของ Hyperscale Cloud'],
  ['etix-bangkok-1', 'ETIX Bangkok #1 (ex-Genesis)', 'อีทิกซ์ แบงค็อก #1 (เดิม Genesis)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.บางนา-ตราด / ศรีนครินทร์ กรุงเทพฯ', 13.6795, 100.6495, 'jv_mega', 'operational', 5, '5 MW (ขยายสู่ 10+ MW)', 'ETIX Everywhere × Interlink', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทร่วมทุน (JV)', 'ETIX Everywhere (Thailand)', [['ETIX Everywhere (Eurazeo)', 'ฝรั่งเศส', 'ร่วมทุนหลัก'], ['Interlink Telecom (ITEL)', 'ไทย', 'พันธมิตรโครงข่าย']], 'ศูนย์ข้อมูล Edge & Carrier-Neutral ที่ขยายกำลังไฟต่อเนื่องในกรุงเทพฯ'],
  ['aims-bangkok', 'AIMS Bangkok (TIME dotCom × Symphony)', 'เอมส์ แบงค็อก (AIMS Thailand)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.พระราม 4 / คลองเตย กรุงเทพฯ', 13.7208, 100.5612, 'jv_mega', 'operational', 4, '4 MW (Interconnection Hub)', 'DigitalBridge / TIME × Symphony', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทร่วมทุน (JV)', 'AIMS Data Centre (Thailand)', [['AIMS (DigitalBridge / TIME)', 'มาเลเซีย / สหรัฐฯ', 'ร่วมทุนหลัก'], ['Symphony Communication', 'ไทย', 'พันธมิตรโครงข่าย']], 'ศูนย์กลางเชื่อมต่อโครงข่ายข้ามแดนไทย–มาเลเซีย–สิงคโปร์'],
  ['csl-cw-tower', 'AIS / CSL The Cloud (CW Tower)', 'เอไอเอส / ซีเอสแอล (ซีดับเบิลยู ทาวเวอร์)', 'bangkok', 'กรุงเทพมหานคร', 'อาคาร CW Tower ถ.รัชดาภิเษก กรุงเทพฯ', 13.7690, 100.5735, 'colocation', 'operational', 4, '4 MW (Enterprise & Telecom)', 'กลุ่ม AIS / CSL', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'CS LoxInfo / AIS', [['AIS (ADVANC)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักของ CSL ใจกลางรัชดาภิเษก เชื่อมต่อโครงข่าย AIS'],
  ['csl-ratchada', 'CSL CyberWorld IDC', 'ซีเอสแอล ไซเบอร์เวิลด์ ไอดีซี', 'bangkok', 'กรุงเทพมหานคร', 'เขตห้วยขวาง กรุงเทพฯ', 13.7765, 100.5740, 'colocation', 'operational', 3, '3 MW (Colocation)', 'กลุ่ม AIS / CSL', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'CS LoxInfo / AIS', [['AIS (ADVANC)', 'ไทย', '100%']], 'ศูนย์รับฝากเซิร์ฟเวอร์องค์กรและธุรกิจออนไลน์ย่านรัชดา'],
  ['uih-vibhavadi', 'UIH Data Center (BBH Vibhavadi)', 'ยูไอเอช ดาต้า เซ็นเตอร์ (วิภาวดี)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.วิภาวดีรังสิต เขตจตุจักร กรุงเทพฯ', 13.8295, 100.5582, 'colocation', 'operational', 3.5, '3.5 MW (Enterprise Broadband & DC)', 'กลุ่มเบญจจินดา (UIH)', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'United Information Highway (UIH)', [['Benchachinda Group (กลุ่มเบญจจินดา)', 'ไทย', '100%']], 'ศูนย์ข้อมูลและโครงข่ายไฟเบอร์องค์กรของกลุ่มเบญจจินดา'],
  ['proen-nt-tower', 'PROEN IDC (NT Bangrak)', 'โปรเอ็น ไอดีซี (อาคาร NT บางรัก)', 'bangkok', 'กรุงเทพมหานคร', 'อาคารโทรคมนาคม บางรัก กรุงเทพฯ', 13.7278, 100.5170, 'colocation', 'operational', 2, '2 MW (Carrier-Rich Colocation)', 'บมจ. โปรเอ็น คอร์ป', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'PROEN Corp', [['PROEN Corp (PROEN)', 'ไทย', '100%']], 'ตั้งอยู่ในอาคาร NT บางรัก เชื่อมต่อ IX หลักของประเทศโดยตรง'],
  ['itel-dc1', 'Interlink Data Center 1 (Ratchada)', 'อินเตอร์ลิ้งค์ ดาต้า เซ็นเตอร์ 1 (รัชดา)', 'bangkok', 'กรุงเทพมหานคร', 'ซ.รัชดาภิเษก 66 เขตบางซื่อ กรุงเทพฯ', 13.8255, 100.5310, 'colocation', 'operational', 3, '3 MW (Carrier-Neutral)', 'บมจ. อินเตอร์ลิ้งค์ เทเลคอม', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'Interlink Telecom (ITEL)', [['Interlink Telecom (ITEL)', 'ไทย', '100%']], 'ศูนย์ข้อมูลมาตรฐาน Tier III เชื่อมต่อโครงข่ายไฟเบอร์ตามแนวรางรถไฟทั่วประเทศ'],
  ['symphony-dc', 'Symphony Data Center (Rama 9)', 'ซิมโฟนี่ ดาต้า เซ็นเตอร์ (พระราม 9)', 'bangkok', 'กรุงเทพมหานคร', 'อาคารเอสเจ อินฟินิท / พระราม 9 กรุงเทพฯ', 13.7510, 100.5695, 'colocation', 'operational', 2.5, '2.5 MW (Network Hub)', 'TIME dotCom × Symphony', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทร่วมทุน (JV)', 'Symphony Communication (SYMC)', [['TIME dotCom', 'มาเลเซีย', '49%'], ['ผู้ถือหุ้นไทย (SYMC)', 'ไทย', '51%']], 'ศูนย์เชื่อมต่อวงจรสื่อสารความเร็วสูงระหว่างประเทศ'],
  ['jastel-dc', 'JASTEL Data Center (Chaengwattana)', 'จัสเทล ดาต้า เซ็นเตอร์ (แจ้งวัฒนะ)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.แจ้งวัฒนะ เขตหลักสี่ กรุงเทพฯ', 13.8902, 100.5650, 'colocation', 'operational', 2.5, '2.5 MW (Telecom & Gateway)', 'กลุ่มจัสมิน (JAS)', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'JasTel Network', [['Jasmine International (JAS)', 'ไทย', '100%']], 'ศูนย์ข้อมูลและเกตเวย์อินเทอร์เน็ตระหว่างประเทศฝั่งแจ้งวัฒนะ'],
  ['ksc-idc', 'KSC Commercial Internet IDC', 'เคเอสซี ไอดีซี (ลาดพร้าว)', 'bangkok', 'กรุงเทพมหานคร', 'ถ.ลาดพร้าว / รัชดาภิเษก กรุงเทพฯ', 13.7965, 100.5760, 'colocation', 'operational', 2, '2 MW (ISP & Enterprise DC)', 'กลุ่ม True / KSC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'KSC Commercial Internet', [['KSC / True Group', 'ไทย', '100%']], 'ผู้ให้บริการอินเทอร์เน็ตองค์กรและ Colocation รายแรก ๆ ของไทย'],
  ['nt-chaengwattana', 'NT Data Center Chaengwattana', 'เอ็นที ดาต้า เซ็นเตอร์ แจ้งวัฒนะ', 'bangkok', 'กรุงเทพมหานคร', 'สำนักงานใหญ่ NT ถ.แจ้งวัฒนะ เขตหลักสี่ กรุงเทพฯ', 13.8835, 100.5720, 'colocation', 'operational', 6, '6 MW (Gov Cloud & Enterprise)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักรองรับ GDCC (Government Data Center and Cloud Service)'],
  ['kirz-idc', 'Kirz / ReadyIDC Bangkok', 'เคิร์ซ / เรดดี้ ไอดีซี กรุงเทพฯ', 'bangkok', 'กรุงเทพมหานคร', 'ถ.รัชดาภิเษก / ศูนย์ราชการ กรุงเทพฯ', 13.7605, 100.5565, 'colocation', 'operational', 1.5, '1.5 MW (Enterprise Colocation)', 'Kirz Co., Ltd.', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทไทย', 'Kirz Co., Ltd.', [['Kirz Co., Ltd.', 'ไทย', '100%']], 'ศูนย์รับฝากเซิร์ฟเวอร์และ Managed Cloud สำหรับองค์กรธุรกิจในไทย'],
  ['microsoft-azure-thailand', 'Microsoft Azure Thailand Region (BKK)', 'ไมโครซอฟท์ อาชัวร์ รีเจียน (กรุงเทพฯ)', 'bangkok', 'กรุงเทพมหานคร', 'พื้นที่กรุงเทพฯ และปริมณฑล', 13.7395, 100.5520, 'cloud_region', 'planned', 100, 'Hyperscale Cloud Region (~100 MW แผนรวม)', 'Microsoft Global Investment', 'Global Cloud Region', '2026–2028', 'ลงทุนระดับโลก (Hyperscaler)', 'Microsoft (Thailand)', [['Microsoft Corporation', 'สหรัฐอเมริกา', '100%']], 'แผนจัดตั้ง Data Center Region แห่งแรกของ Microsoft ในไทย ควบคู่ไซต์ก่อสร้างในชลบุรีและระยอง'],
  ['nextdc-b1-bangkok', 'NEXTDC B1 Bangkok', 'เน็กซ์ดีซี บี1 กรุงเทพฯ', 'bangkok', 'กรุงเทพมหานคร', 'เขตเศรษฐกิจกรุงเทพฯ ตะวันออก', 13.7190, 100.6880, 'hyperscale', 'planned', 50, '50 MW (Hyperscale Expansion)', 'NEXTDC Australia', 'Tier IV Target', '2026–2028', 'ทุนต่างชาติ 100%', 'NEXTDC (Thailand)', [['NEXTDC Limited', 'ออสเตรเลีย', '100%']], 'แผนขยายฐาน Hyperscale Data Center ของยักษ์ใหญ่จากออสเตรเลียเข้าสู่ตลาดไทย'],

  // --- สมุทรปราการ (4 แห่งเพิ่มเติม) ---
  ['tiktok-thailand-hub', 'TikTok System (Thailand) Digital Hub', 'ติ๊กต็อก ซิสเต็มส์ ดิจิทัล ฮับ ประเทศไทย', 'samut-prakan', 'สมุทรปราการ', 'โซนกรุงเทพฯ–สมุทรปราการ–ฉะเชิงเทรา', 13.5950, 100.7850, 'cloud_region', 'planned', 200, 'Multi-Site Hosting (~200+ MW แผนระยะยาว)', 'อนุมัติ BOI รวมกว่า 8.42 แสนล้านบาท (ระยะยาว)', 'Mega Digital Hosting', '2026–2030', 'ทุนต่างชาติ (ByteDance)', 'TikTok Pte. Ltd. (Thailand)', [['ByteDance / TikTok', 'สิงคโปร์', '100%']], 'โครงการ Data Hosting ที่ได้รับอนุมัติ BOI มูลค่าสูงสุดเป็นประวัติการณ์ในไทย'],
  ['freyr-samut-prakan', 'Freyr Technology Samut Prakan', 'เฟรย์ เทคโนโลยี สมุทรปราการ', 'samut-prakan', 'สมุทรปราการ', 'จ.สมุทรปราการ (เขตอุตสาหกรรมบางพลี)', 13.5810, 100.7490, 'hyperscale', 'construction', 50, '50 MW (AI & Data Hosting)', 'ส่วนหนึ่งของงบ BOI 6,300 ล้านบาท', 'Hyperscale AI', '2025–2027', 'ทุนต่างชาติ (สิงคโปร์)', 'Freyr Technology (Thailand)', [['Freyr Technology', 'สิงคโปร์', '100%']], 'ศูนย์ข้อมูลรองรับงานประมวลผล AI และ Cloud ในพื้นที่สมุทรปราการ'],
  ['airtrunk-th1', 'AirTrunk TH1 (Greater Bangkok)', 'แอร์ทรังค์ ทีเอช1 (กรุงเทพฯ–สมุทรปราการ)', 'samut-prakan', 'สมุทรปราการ', 'พื้นที่บางนา–สมุทรปราการ', 13.6310, 100.6820, 'hyperscale', 'planned', 80, '80+ MW (Hyperscale Pipeline)', 'Blackstone / AirTrunk', 'Hyperscale Campus', '2026–2029', 'ทุนต่างชาติ 100%', 'AirTrunk (Thailand)', [['AirTrunk (Blackstone)', 'ออสเตรเลีย / สหรัฐฯ', '100%']], 'แพลตฟอร์ม Hyperscale DC ชั้นนำของเอเชียแปซิฟิกที่เตรียมขยายฐานสู่ไทย'],
  ['itel-bangna-trad', 'ITEL Genesis Bangna-Trad', 'ไอเทล บางนา-ตราด ดาต้า เซ็นเตอร์', 'samut-prakan', 'สมุทรปราการ', 'ถ.บางนา-ตราด กม.12 จ.สมุทรปราการ', 13.6490, 100.7080, 'colocation', 'operational', 4, '4 MW (Enterprise & Fiber Hub)', 'Interlink Telecom', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทมหาชนไทย', 'Interlink Telecom (ITEL)', [['Interlink Telecom (ITEL)', 'ไทย', '100%']], 'ศูนย์ข้อมูลและจุดเชื่อมต่อไฟเบอร์สายตะวันออกสู่เขต EEC'],

  // --- ชลบุรี / ระยอง เพิ่มเติม (2 แห่ง) ---
  ['tcc-amata-chonburi', 'TCCtech Amata Nakorn (ANDC)', 'ทีซีซี เทคโนโลยี อมตะนคร (ANDC)', 'chonburi', 'ชลบุรี', 'นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี', 13.4390, 101.0155, 'colocation', 'operational', 6, '6 MW (Industrial & DR Hub)', 'กลุ่ม TCC', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'TCC Technology (TCCT)', [['TCC Group', 'ไทย', '100%']], 'ศูนย์ข้อมูลสำรอง (DR) และโรงงานอัจฉริยะในนิคมอมตะนคร ชลบุรี'],
  ['wha-digital-rayong', 'WHA Industrial Digital Hub Rayong', 'ดับบลิวเอชเอ ดิจิทัล ฮับ ระยอง', 'rayong', 'ระยอง', 'นิคมอุตสาหกรรม WHA อีสเทิร์นซีบอร์ด จ.ระยอง', 12.9480, 101.2180, 'jv_mega', 'operational', 10, '10 MW (Industrial Cloud & Fiber)', 'กลุ่ม WHA × พันธมิตร', 'Tier III', 'เปิดบริการแล้ว', 'บริษัทร่วมทุน (JV)', 'WHA Infonite / WHA Digital', [['WHA Corporation', 'ไทย', 'พันธมิตรหลัก'], ['พันธมิตรโครงข่ายและคลาวด์', 'ไทย / สากล', 'ร่วมพัฒนา']], 'โครงสร้างพื้นฐานดิจิทัลและศูนย์ข้อมูลในนิคมอุตสาหกรรม WHA ระยอง'],

  // --- นนทบุรี / ปทุมธานี / สระบุรี (4 แห่งเพิ่มเติม) ---
  ['true-idc-north-muangthong', 'True IDC North Muang Thong', 'ทรู ไอดีซี นอร์ท เมืองทองธานี', 'central-north', 'นนทบุรี', 'เมืองทองธานี อ.ปากเกร็ด จ.นนทบุรี', 13.9128, 100.5515, 'colocation', 'operational', 12, '12 MW (Enterprise & Cloud Hub)', 'ประมาณ 3,500 ล้านบาท', 'Tier III Certified', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'True IDC', [['CP Group / True IDC', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักฝั่งกรุงเทพฯ ตอนเหนือ เชื่อมต่อตรงกับ True IDC East Bangna'],
  ['nt-nonthaburi', 'NT Data Center Nonthaburi', 'เอ็นที ดาต้า เซ็นเตอร์ นนทบุรี', 'central-north', 'นนทบุรี', 'ถ.งามวงศ์วาน / ติวานนท์ จ.นนทบุรี', 13.8610, 100.5180, 'colocation', 'operational', 5, '5 MW (Gov & Telecom DC)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลและระบบสื่อสารหลักฝั่งนนทบุรีของ NT'],
  ['ais-tellus-pathumthani', 'AIS SBN / Tellus Data Center 1', 'เอไอเอส เทลลัส ดาต้า เซ็นเตอร์ 1 (ปทุมธานี)', 'central-north', 'ปทุมธานี', 'อ.คลองหลวง จ.ปทุมธานี', 14.0650, 100.6080, 'colocation', 'operational', 10, '10 MW (Enterprise & 5G Core)', 'ประมาณ 3,000 ล้านบาท', 'Tier III Certified', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย (AIS / Gulf)', 'AIS (ADVANC)', [['AIS (ADVANC)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักโซนปทุมธานี ป้องกันน้ำท่วมระดับสูง รองรับลูกค้าองค์กรและ 5G'],
  ['ais-tellus-2-pathumthani', 'AIS Tellus Data Center 2', 'เอไอเอส เทลลัส ดาต้า เซ็นเตอร์ 2 (ปทุมธานี)', 'central-north', 'ปทุมธานี', 'อ.คลองหลวง จ.ปทุมธานี', 14.0725, 100.6140, 'colocation', 'operational', 8, '8 MW (Enterprise & Cloud Expansion)', 'กลุ่ม AIS', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'AIS (ADVANC)', [['AIS (ADVANC)', 'ไทย', '100%']], 'อาคารส่วนขยายของแคมปัส AIS Tellus รองรับบริการคลาวด์และ DR'],

  // --- ศูนย์ข้อมูลภูมิภาค (6 แห่ง: เหนือ / อีสาน / ใต้) ---
  ['nt-chiangmai', 'NT Data Center Chiang Mai', 'เอ็นที ดาต้า เซ็นเตอร์ เชียงใหม่', 'regional', 'เชียงใหม่', 'อ.เมือง จ.เชียงใหม่', 18.7883, 98.9853, 'colocation', 'operational', 3, '3 MW (Northern Regional Hub)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักของภาคเหนือ รองรับหน่วยงานภาครัฐ มหาวิทยาลัย และ DR ภูมิภาค'],
  ['ais-chiangmai', 'AIS / CSL Chiang Mai Edge DC', 'เอไอเอส / ซีเอสแอล เชียงใหม่ เอดจ์ ดีซี', 'regional', 'เชียงใหม่', 'อ.เมือง จ.เชียงใหม่', 18.8020, 99.0110, 'colocation', 'operational', 2, '2 MW (Northern Edge & Telecom)', 'กลุ่ม AIS', 'Tier III', 'เปิดบริการแล้ว', 'กลุ่มทุนไทย', 'AIS / CSL', [['AIS (ADVANC)', 'ไทย', '100%']], 'ศูนย์ข้อมูล Edge และโครงข่ายไฟเบอร์หลักของภาคเหนือตอนบน'],
  ['nt-khonkaen', 'NT Data Center Khon Kaen', 'เอ็นที ดาต้า เซ็นเตอร์ ขอนแก่น', 'regional', 'ขอนแก่น', 'อ.เมือง จ.ขอนแก่น', 16.4322, 102.8236, 'colocation', 'operational', 3, '3 MW (Northeast Regional Hub)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักภาคตะวันออกเฉียงเหนือ เชื่อมต่อโครงข่ายสู่ สปป.ลาว และเวียดนาม'],
  ['regional-korat-dc', 'Nakhon Ratchasima Regional IDC', 'ศูนย์ข้อมูลภูมิภาค นครราชสีมา (โคราช)', 'regional', 'นครราชสีมา', 'อ.เมือง จ.นครราชสีมา', 14.9799, 102.0978, 'colocation', 'operational', 2.5, '2.5 MW (Isan Gateway & DR)', 'NT / พันธมิตรโทรคมนาคม', 'Tier III', 'เปิดบริการแล้ว', 'โครงสร้างพื้นฐานภูมิภาค', 'Regional Telecom IDC Korat', [['NT & Local Telecom Operators', 'ไทย', '100%']], 'ประตูโครงข่ายดิจิทัลสู่ภาคอีสานและพื้นที่สำรองข้อมูลปลอดน้ำท่วม'],
  ['nt-phuket', 'NT Data Center Phuket', 'เอ็นที ดาต้า เซ็นเตอร์ ภูเก็ต', 'regional', 'ภูเก็ต', 'อ.เมือง จ.ภูเก็ต', 7.8804, 98.3923, 'colocation', 'operational', 2, '2 MW (Andaman Digital & Tourism Hub)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลหลักฝั่งอันดามัน รองรับธุรกิจท่องเที่ยวและโครงข่าย Smart City ภูเก็ต'],
  ['nt-songkhla-hatyai', 'NT Songkhla / Hat Yai Subsea Hub', 'เอ็นที สงขลา–หาดใหญ่ (สถานีเคเบิลใต้น้ำ)', 'regional', 'สงขลา', 'อ.หาดใหญ่ / สงขลา จ.สงขลา', 7.0086, 100.4747, 'colocation', 'operational', 4, '4 MW (Southern Hub & Subsea Gateway)', 'บมจ. โทรคมนาคมแห่งชาติ', 'Tier III / Subsea Landing', 'เปิดบริการแล้ว', 'รัฐวิสาหกิจไทย', 'National Telecom (NT)', [['บมจ. โทรคมนาคมแห่งชาติ (NT)', 'ไทย', '100%']], 'ศูนย์ข้อมูลภาคใต้และจุดเชื่อมต่อสถานีเคเบิลใต้น้ำระหว่างประเทศเชื่อมสิงคโปร์–มาเลเซีย']
];

const EXPANDED_DATA_CENTERS = COMPACT_SITES.map((s) => ({
  id: s[0],
  name: s[1],
  nameTh: s[2],
  region: s[3],
  province: s[4],
  locationDetail: s[5],
  lat: s[6],
  lng: s[7],
  category: s[8],
  status: s[9],
  capacityMW: s[10],
  capacityText: s[11],
  investment: s[12],
  tier: s[13],
  year: s[14],
  ownershipType: s[15],
  jvEntity: s[16],
  partners: s[17].map((p) => ({
    name: p[0],
    country: p[1],
    share: p[2],
    role: 'ผู้ถือหุ้น / ผู้ดำเนินโครงการ'
  })),
  highlights: [
    s[18],
    `ตั้งอยู่ในพื้นที่${s[5]}`,
    'อ้างอิงข้อมูลจากฐานข้อมูล JustPow, Rocket Media Lab, BOI Thailand และประกาศบริษัท'
  ]
}));

window.DATA_CENTERS = [...FLAGSHIP_DATA_CENTERS, ...EXPANDED_DATA_CENTERS];
