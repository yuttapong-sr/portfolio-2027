const BASE = import.meta.env.BASE_URL || "/portfolio-2027/";

export const profileData = {
  brand: "YUTTAPONG S.",
  badge: "GRADUATE SCHOLARSHIP PRESENTATION",
  name: "นายยุทธพงศ์ ศรีประสม",
  role: "เจ้าหน้าที่บริหารข้อมูลวิจัย",
  department: "งานบริหารยุทธศาสตร์การวิจัยและบริหารความเสี่ยง สำนักบริหารวิจัยและนวัตกรรม",
  organization: "ราชวิทยาลัยจุฬาภรณ์",
  tagline: "ออกแบบระบบข้อมูลและเครื่องมือดิจิทัลที่เชื่อมโยงข้อมูลวิจัย ตัวชี้วัดเชิงกลยุทธ์ และการทำงานอย่างเป็นระบบ",
  coreDuties: [
    "รวบรวม วิเคราะห์ และรายงานข้อมูลให้สอดคล้องกับนโยบาย ประเด็นกลยุทธ์ และเป้าหมายพันธกิจขององค์กร",
    "พัฒนาระบบจัดเก็บข้อมูลและดูแลระบบฐานข้อมูลให้ปฏิบัติการได้อย่างถูกต้องและมีประสิทธิภาพ",
    "ประสานงาน ติดตาม บริหารข้อมูลตามแผน และรายงานนำเสนอต่อผู้บริหารและหน่วยงานที่เกี่ยวข้องตามรอบเวลา",
    "ปฏิบัติงานด้านอื่น ๆ ตามที่ผู้บังคับบัญชามอบหมาย"
  ]
};

export const backgroundData = {
  general: [
    { label: "ชื่อ–นามสกุล", value: "นายยุทธพงศ์ ศรีประสม" },
    { label: "วันเกิด / อายุ", value: "6 มีนาคม 2542 (27 ปี)" },
    { label: "สังกัดปัจจุบัน", value: "ราชวิทยาลัยจุฬาภรณ์" }
  ],
  education: [
    {
      period: "พ.ศ. 2554–2556",
      level: "มัธยมศึกษาตอนต้น",
      institution: "โรงเรียนนวมินทราชูทิศ ทักษิณ"
    },
    {
      period: "พ.ศ. 2557–2559",
      level: "มัธยมศึกษาตอนปลาย",
      institution: "โรงเรียนมหาวชิราวุธ จังหวัดสงขลา"
    },
    {
      period: "พ.ศ. 2560–2564",
      level: "ปริญญาตรี",
      program: "หลักสูตรเศรษฐศาสตรบัณฑิต",
      institution: "สำนักวิชาการจัดการ มหาวิทยาลัยวลัยลักษณ์"
    }
  ],
  experience: [
    {
      period: "1 ต.ค. 2567 – ปัจจุบัน (2 ปี 2 เดือน)",
      role: "เจ้าหน้าที่บริหารข้อมูลวิจัย",
      organization: "สำนักบริหารวิจัยและนวัตกรรม ราชวิทยาลัยจุฬาภรณ์",
      subUnit: "(งานบริหารยุทธศาสตร์การวิจัยและบริหารความเสี่ยง)",
      current: true
    },
    {
      period: "17 ม.ค. 2567 – 30 ก.ย. 2567 (8 เดือน)",
      role: "เจ้าหน้าที่บริหารงานทั่วไป",
      organization: "ศูนย์บริการการศึกษา มหาวิทยาลัยวลัยลักษณ์",
      current: false
    },
    {
      period: "1 พ.ย. 2564 – 15 ม.ค. 2567 (2 ปี 2 เดือน)",
      role: "เจ้าหน้าที่ศูนย์เครือข่าย สทศ. ประจำมหาวิทยาลัยวลัยลักษณ์",
      organization: "สถาบันทดสอบทางการศึกษาแห่งชาติ (องค์การมหาชน)",
      current: false
    }
  ],
  tenureSummary: {
    currentRoleTenure: "2 ปี 2 เดือน",
    totalTenure: "ประมาณ 5 ปี 3 เดือน (ณ ธ.ค. 2569)",
    startDateCurrent: "2024-10-01"
  }
};

export const statsData = [
  { label: "Corporate KPI ปัจจุบัน (2568–2570)", value: "5" },
  { label: "ระบบงานที่พัฒนา", value: "3+" },
  { label: "คอร์สและหลักสูตรอบรม", value: "3" },
  { label: "ชั่วโมงพัฒนาทักษะ", value: "200+" }
];

export const skillsBarData = [
  {
    name: "Economics & Statistics Foundations (B.Econ)",
    level: 75,
    description: "พื้นฐานเศรษฐศาสตร์และสถิติจากระดับปริญญาตรี พร้อมต่อยอดสู่การวิเคราะห์เชิงพยากรณ์และโมเดลในระดับ ป.โท"
  },
  {
    name: "Data Pipeline, ETL & Data Planning (Python / Power Query)",
    level: 40,
    description: "วางแผนจัดการข้อมูล ออกแบบท่อส่งข้อมูล (เช่น Scopus API) ทำความสะอาดข้อมูล ขจัดข้อมูลซ้ำ และทำ Quartile Mapping"
  },
  {
    name: "Database & Data Management (PostgreSQL / Supabase / Server)",
    level: 48,
    description: "ออกแบบโครงสร้างตาราง เชื่อมต่อฐานข้อมูล เก็บประวัติการใช้งาน (Audit Log) และดูแลความสอดคล้องของข้อมูล"
  },
  {
    name: "Data Visualization (Power BI)",
    level: 63,
    description: "จัดทำแดชบอร์ดรายงานผลงานวิจัยและตัวชี้วัด ตั้งค่ารอบรีเฟรชข้อมูล"
  },
  {
    name: "HTML/CSS/JS (Web Foundations)",
    level: 65,
    description: "จัดโครงสร้างหน้าเว็บ พอร์ทัลข้อมูล และสคริปต์ฝั่งไคลเอนต์สำหรับงานเผยแพร่และระบบสารสนเทศของหน่วยงาน"
  },
  {
    name: "React / Node.js / GAS (Web App & Full-Stack)",
    level: 45,
    description: "พัฒนาเว็บแอปพลิเคชัน รายงาน และเชื่อมต่อ API เบื้องต้น อยู่ระหว่างยกระดับเพิ่มเติม"
  },
  {
    name: "C Programming (No Prior Background)",
    level: 10,
    description: "ยังไม่มีความรู้เชิงปฏิบัติในภาษานี้ เป็นจุดที่ตั้งใจเติมเต็มและเรียนรู้เพิ่มเติมในอนาคต"
  }
];

export const responsibilitiesData = [
  {
    code: "01",
    title: "รวบรวม ศึกษาวิเคราะห์ และรายงานข้อมูลตามนโยบายและกลยุทธ์",
    summary: "รวบรวม ตรวจสอบ และวิเคราะห์ข้อมูลผลงานตีพิมพ์ (Scopus) รวมถึงติดตามตัวชี้วัดยุทธศาสตร์ (5 Corporate KPI ตามแผนปรับครึ่งแผน 2568–2570 และรองรับการขยายเป็น 11 ตัวชี้วัดในแผน 2571–2575) ให้สอดคล้องกับนโยบายและพันธกิจขององค์กร",
    deliverable: "Scopus Metrics • 5 CKPIs (2568–2570) → 11 KPIs (2571–2575)"
  },
  {
    code: "02",
    title: "พัฒนาระบบจัดเก็บและดูแลฐานข้อมูลให้มีประสิทธิภาพ",
    summary: "ออกแบบและพัฒนาระบบจัดเก็บข้อมูล Web Portal โปรแกรมเดสก์ท็อป และระบบอัตโนมัติ พร้อมดูแลฐานข้อมูลให้ปฏิบัติการได้อย่างถูกต้อง และต่อเนื่อง",
    deliverable: "Data Pipeline, Web Portal & Desktop Tools"
  },
  {
    code: "03",
    title: "ประสานงาน ติดตาม และรายงานผู้บริหารตามรอบเวลา",
    summary: "ประสานงานกับหน่วยงานที่เกี่ยวข้อง ติดตามบริหารข้อมูลให้เป็นไปตามแผนงาน และจัดทำรายงาน/Dashboard นำเสนอต่อผู้บริหารและหน่วยงานที่เกี่ยวข้องตามรอบระยะเวลาที่กำหนด",
    deliverable: "Periodic Executive Reporting"
  },
  {
    code: "04",
    title: "ปฏิบัติงานด้านอื่น ๆ ตามที่ผู้บังคับบัญชามอบหมาย",
    summary: "สนับสนุนภารกิจของส่วนงาน อาทิ การดูแลทะเบียนครุภัณฑ์ และการปฏิบัติงานอื่น ๆ ตามที่ผู้บังคับบัญชามอบหมายอย่างครบถ้วนและเป็นระบบ",
    deliverable: "Asset & Ad-hoc Governance Support"
  }
];

export const trainingsData = [
  {
    period: "Nov 2026 - Feb 2027",
    title: "Full-Stack Web Development for the AI Era (26 Sessions)",
    provider: "โครงการบัณฑิตพันธุ์ใหม่",
    detail: "พัฒนาเว็บแอปพลิเคชันยุคใหม่และประยุกต์ใช้เครื่องมือ AI"
  },
  {
    period: "Oct 2026",
    title: "Discovery Piscine: Core Python Programming",
    provider: "42 Bangkok @ KMITL Ladkrabang",
    detail: "ฝึกเขียน Python แบบเข้มข้นและแก้ปัญหาเชิงระบบ"
  },
  {
    period: "Nov 2025",
    title: "Data Science Foundations",
    provider: "Chulalongkorn Business School × PeopleDot",
    detail: "พื้นฐานวิทยาการข้อมูล การวิเคราะห์ข้อมูล และเครื่องมือเชิงสถิติ"
  }
];

export const projectsData = [
  {
    id: "scopus-sync",
    category: "PYTHON • SCOPUS API • ETL",
    year: "2026",
    role: "Data Pipeline & Automation Developer",
    title: "Scopus Sync — Research Data Pipeline",
    summary: "ระบบเดสก์ท็อปสำหรับดึงข้อมูลผลงานตีพิมพ์จาก Scopus API แบบอัตโนมัติ เชื่อมโยงตัวชี้วัดวารสารผ่าน Supabase ขจัดข้อมูลซ้ำ สร้างรายงานสรุป และสืบค้นรายผลงานได้ทันที",
    image: `${BASE}images/proj-scopus-sync.png`,
    metaCards: [
      { label: "DATA SOURCE", value: "Scopus API & Publication Records" },
      { label: "AUTOMATION", value: "Scheduled Fetch + Quartile Mapping" },
      { label: "DELIVERABLE", value: "Dashboard & Clean Dataset" }
    ],
    gallery: [
      { src: `${BASE}images/proj-scopus-sync-1.png`, caption: "หน้าจอควบคุมหลักและสถานะการซิงค์ข้อมูลอัตโนมัติ (Auto-Sync Dashboard)" },
      { src: `${BASE}images/proj-scopus-sync-2.png`, caption: "บันทึกการดึงข้อมูลผลงานวิจัยอัตโนมัติจาก Scopus API" },
      { src: `${BASE}images/proj-scopus-sync-3.png`, caption: "การเชื่อมโยงตัวชี้วัดวารสาร ขจัดข้อมูลซ้ำ และสร้างรายงานสรุป" },
      { src: `${BASE}images/proj-scopus-sync-4.png`, caption: "ผลลัพธ์การสืบค้นรายผลงาน พร้อมค่า CiteScore และระดับ Quartile" }
    ],
    problem: "การรวบรวมข้อมูลผลงานตีพิมพ์จาก Scopus จับคู่ระดับ Quartile และจัดทำรายงานสรุปด้วยมือใช้เวลานาน มีความซ้ำซ้อน และตรวจสอบย้อนหลังรายผลงานได้ยาก",
    solution: "พัฒนาโปรแกรมท่อส่งข้อมูล (ETL) ด้วย Python พร้อมหน้าจอควบคุมรอบ Auto-Sync ดึงข้อมูลจาก Scopus API เชื่อมโยงตัวชี้วัดวารสารจาก Supabase ขจัดรายการซ้ำ (Deduplication) สร้างรายงานสรุปหลายชีต และรองรับการสืบค้นรายผลงานตาม EID, Title, Author etc",
    impact: "ลดเวลาและข้อผิดพลาดจากการประมวลผลข้อมูลซ้ำซ้อน ทำให้ได้ชุดข้อมูลที่พร้อมใช้งานและตรวจสอบค่า CiteScore / Quartile ได้อย่างรวดเร็ว",
    tools: ["Python", "Scopus API", "Data Cleaning", "Data Mapping"]
  },
  {
    id: "strategic-kpi-webapp",
    title: "รายงานตัวชี้วัดยุทธศาสตร์ที่ 2 (GAS Web App)",
    category: "GOOGLE APPS SCRIPT • WEB APP • CKPIs",
    role: "Web App & Reporting Developer",
    year: "2026",
    image: `${BASE}images/proj-ckpi-webapp.png`,
    metaCards: [
      { label: "INDICATOR SCOPE", value: "Corporate KPIs 2-01 ถึง 2-05" },
      { label: "CAPABILITY", value: "Multi-Filter, Search & Export" },
      { label: "DELIVERABLE", value: "GAS Web App & Executive View" }
    ],
    gallery: [
      { src: `${BASE}images/proj-ckpi-webapp-1.png`, caption: "ภาพรวมระบบรายงานตัวชี้วัดยุทธศาสตร์ที่ 2 (CKPIs 2 Overview)" },
      { src: `${BASE}images/proj-ckpi-webapp-2.png`, caption: "รายละเอียดรายผลงานวิจัย (Publication & Indicator Record View)" },
      { src: `${BASE}images/proj-ckpi-webapp-3.png`, caption: "สรุปภาพรวมเชิงตัวชี้วัด (KPI Summary Metrics)" },
      { src: `${BASE}images/proj-ckpi-webapp-4.png`, caption: "การส่งออกรายงานสรุปตัวชี้วัด (Indicator Report Export)" }
    ],
    summary: "เว็บแอปพลิเคชันรายงานตัวชี้วัดยุทธศาสตร์ที่ 2 (CKPIs 2-01 ถึง 2-05) ที่แสดงภาพรวม รายละเอียดรายผลงาน สรุปเมตริก และส่งออกรายงานได้ในระบบเดียว",
    problem: "การติดตามความก้าวหน้าตัวชี้วัดยุทธศาสตร์ที่ 2 และตรวจสอบรายละเอียดรายผลงานจากหลายไฟล์แยกกันทำให้สรุปผลล่าช้าและไม่เอื้อต่อการส่งต่อข้อมูล",
    solution: "พัฒนาเว็บแอปพลิเคชันด้วย Google Apps Script แสดงภาพรวมตัวชี้วัด มุมมองรายละเอียดรายผลงาน (Record View) การสรุปภาพรวมด้วย Metrics และฟังก์ชันส่งออกไฟล์รายงานตัวชี้วัด",
    impact: "รวมการติดตามตัวชี้วัด CKPIs 2-01 ถึง 2-05 ไว้ในระบบเดียว ให้ผู้บริหารและผู้รับผิดชอบตรวจสอบสัดส่วนผลงาน รายละเอียดรายรายการ และส่งออกรายงานสรุปได้ทันทีโดยลดขั้นตอนการรวมข้อมูลด้วยมือ",
    tools: ["Google Apps Script", "Web App", "Data Filter", "Export File"]
  },
  {
    id: "hits-system",
    title: "HITS — Health Service Innovation Tracking System",
    category: "WEB APPLICATION • INNOVATION & CKPIs",
    role: "System & Dashboard Developer",
    year: "2026",
    image: `${BASE}images/proj-hits.png`,
    metaCards: [
      { label: "GOVERNANCE LINK", value: "CKPIs 2-03 & IP Classification" },
      { label: "WORKFLOW", value: "Review Queue & Audit Logs" },
      { label: "DELIVERABLE", value: "Innovation Tracking Dashboard" }
    ],
    gallery: [
      { src: `${BASE}images/proj-hits-1.png`, caption: "แดชบอร์ดภาพรวมของระบบติดตามข้อมูลนวัตกรรม" },
      { src: `${BASE}images/proj-hits-2.png`, caption: "ทะเบียนผลงานนวัตกรรม พร้อมตัวกรองค้นหาและสถานะการตรวจสอบ" },
      { src: `${BASE}images/proj-hits-3.png`, caption: "แบบฟอร์มลงทะเบียนผลงานนวัตกรรม ระดับ TRL/SRL และหมวดหมู่สุขภาพ" },
      { src: `${BASE}images/proj-hits-4.png`, caption: "ระบบบริหารจัดการคิวตรวจสอบความสอดคล้องตามตัวชี้วัด (Review Queue)" },
      { src: `${BASE}images/proj-hits-5.png`, caption: "บันทึกประวัติการใช้งานและการตรวจสอบย้อนหลัง (Audit Trail Logs)" }
    ],
    summary: "ระบบติดตามข้อมูลนวัตกรรมบริการสุขภาพที่เชื่อมโยงแดชบอร์ด CKPIs 2-03 ทะเบียนผลงาน แบบฟอร์มลงทะเบียน คิวตรวจสอบ และบันทึก Audit Trail Logs",
    problem: "กระบวนการรวบรวมข้อมูลนวัตกรรม การประเมินความสอดคล้องกับตัวชี้วัด และการบันทึกประวัติการแก้ไขกระจัดกระจายอยู่คนละส่วน ส่งผลให้เกิดความล่าช้าในการสรุปภาพรวมและขาดหลักฐานการตรวจสอบย้อนหลัง",
    solution: "พัฒนาเว็บแอปพลิเคชันบน Google Apps Script ที่เชื่อมโยงแดชบอร์ด CKPIs 2-03 ทะเบียนผลงานที่มีระบบค้นหา/กรองข้อมูล แบบฟอร์มบันทึกผลงาน และกลุ่มบริการสุขภาพ คิวตรวจสอบความสอดคล้อง (Review Queue) และระบบบันทึกกิจกรรมพร้อม Diff Snapshot",
    impact: "ยกระดับการรวบรวมข้อมูลนวัตกรรมให้เป็นระบบและลดขั้นตอนการทำงานที่ซ้ำซ้อน โดยเปิดให้ผู้ประสานงานแต่ละส่วนงานเข้ามาบันทึกผลงานนวัตกรรมที่คิดค้นหรือประดิษฐ์ขึ้นใหม่ได้โดยตรง และให้หน่วยงานผู้รับผิดชอบรับเรื่องดำเนินการต่อในขั้นตอนถัดไปได้ทันที ช่วยลดระยะเวลาในการรวบรวมข้อมูล ป้องกันข้อมูลสูญหาย และสามารถตรวจสอบสถานะรวมถึงประวัติการแก้ไขย้อนหลังได้อย่างครบถ้วน",
    tools: ["Google Apps Script", "Web App", "Dashboard", "Audit Logs"]
  },
  {
    id: "rsrm-asset",
    title: "RSRM-Asset Management",
    category: "DESKTOP APP • SUPABASE",
    role: "System Designer & Developer",
    year: "2026",
    image: `${BASE}images/proj-asset-2.png`,
    metaCards: [
      { label: "ARCHITECTURE", value: "Python Desktop + Supabase DB" },
      { label: "CONTROLS", value: "Role Login & Transfer Logs" },
      { label: "DELIVERABLE", value: "Standalone .exe Asset Tool" }
    ],
    gallery: [
      { src: `${BASE}images/proj-asset-2.png`, caption: "แดชบอร์ดสรุปสถานะครุภัณฑ์และตารางค้นหารายการในระบบ" },
      { src: `${BASE}images/proj-asset-3.png`, caption: "แบบฟอร์มบันทึกข้อมูลครุภัณฑ์ใหม่ สังกัด และสถานที่จัดเก็บ" },
      { src: `${BASE}images/proj-asset-4.png`, caption: "ระบบบันทึกการโอนย้ายครุภัณฑ์ระหว่างหน่วยงานพร้อมแนบเอกสาร" },
      { src: `${BASE}images/proj-asset-5.png`, caption: "ประวัติการทำรายการและตรวจสอบกิจกรรมการใช้งานระบบ (Audit Log)" }
    ],
    summary: "โปรแกรมเดสก์ท็อปบริหารจัดการทะเบียนครุภัณฑ์ (v1.0.3) รองรับการบันทึกข้อมูลใหม่ การโอนย้ายพร้อมแนบเอกสาร และตรวจสอบ Audit Log",
    problem: "การบันทึกทะเบียนครุภัณฑ์ ติดตามการโอนย้ายระหว่างหน่วยงาน และตรวจสอบประวัติการแก้ไขผ่านไฟล์แยกส่วนทำให้ข้อมูลคลาดเคลื่อนและตรวจสอบย้อนหลังได้ยาก",
    solution: "พัฒนาแอปพลิเคชัน Windows ด้วย Python เชื่อมต่อฐานข้อมูล Supabase PostgreSQL จัดทำแดชบอร์ดสรุปสถานะ แบบฟอร์มลงทะเบียนตามสังกัด/สถานที่ แบบฟอร์มโอนย้ายพร้อมแนบไฟล์ PDF และบันทึกประวัติการทำรายการ",
    impact: "ยกระดับการจัดเก็บและควบคุมทะเบียนครุภัณฑ์จากไฟล์แยกส่วนสู่ฐานข้อมูลกลางที่ถูกต้องและเป็นปัจจุบัน ช่วยลดความผิดพลาดและความซ้ำซ้อนในการบันทึกข้อมูล สนับสนุนการตรวจนับครุภัณฑ์ประจำปีให้รวดเร็วขึ้น พร้อมเก็บหลักฐานการโอนย้ายและประวัติการแก้ไขเพื่อใช้อ้างอิงในการตรวจสอบภายใน",
    tools: ["Python", "PyInstaller", "Supabase", "PostgreSQL"]
  },
  {
    id: "RSD-portal",
    title: "RSD-Portal",
    category: "WEB PORTAL • STRATEGY & GOVERNANCE",
    role: "Web & Information Architect",
    year: "2026",
    image: `${BASE}images/proj-rsd-portal-1.png`,
    metaCards: [
      { label: "CONTENT HUB", value: "Publications, IP & Regulations" },
      { label: "QUALITY & RISK", value: "ISO 9001:2015 & BI Links" },
      { label: "DELIVERABLE", value: "Unified Departmental Portal" }
    ],
    gallery: [
      { src: `${BASE}images/proj-rsd-portal-1.png`, caption: "หน้าหลักพอร์ทัลหน่วยงานและโครงสร้างเมนูบริการข้อมูลวิจัย" },
      { src: `${BASE}images/proj-rsd-portal-3.png`, caption: "สรุปบริการวิชาการ ผลงาน Scopus ทรัพย์สินทางปัญญา และกฎหมาย" },
      { src: `${BASE}images/proj-rsd-portal-2.png`, caption: "ปฏิทินกิจกรรม ประชุมติดตาม CKPI และการตรวจประเมิน ISO 9001" },
      { src: `${BASE}images/proj-rsd-portal-4.png`, caption: "ภารกิจ บทบาท และกรอบการดำเนินงานหลักของหน่วยงาน" }
    ],
    summary: "เว็บไซต์ศูนย์รวมข้อมูลของงานบริหารยุทธศาสตร์ฯ (อยู่ระหว่างพัฒนาภายใน) จัดโครงสร้างเมนูบริการข้อมูลวิจัย ตัวชี้วัด ปฏิทินกิจกรรม และกรอบภารกิจหน่วยงาน",
    problem: "งานบริหารยุทธศาสตร์การวิจัยและบริหารความเสี่ยงมีภารกิจรายงานข้อมูลตามตัวชี้วัดยุทธศาสตร์ที่ 2 ของราชวิทยาลัยจุฬาภรณ์ รวมถึงกำกับดูแลด้านการบริหารความเสี่ยง ผลงานวิจัยตีพิมพ์ ทรัพย์สินทางปัญญา และ ISO 9001:2015 ซึ่งจำเป็นต้องเผยแพร่และสืบค้นได้อย่างเป็นระบบ แต่แนวทางเดิมยังมีข้อจำกัดด้านการรวมศูนย์และการเข้าถึงข้อมูล",
    solution: "พัฒนาเว็บไซต์พอร์ทัลกลางของหน่วยงานเพื่อสนับสนุนการบริหารจัดการและการเผยแพร่สารสนเทศอย่างเป็นระบบ บูรณาการหน้าข้อมูลภารกิจ ปฏิทินการดำเนินงานและตัวชี้วัด บริการวิชาการ และจุดเชื่อมโยงระบบสารสนเทศเพื่อลดความซับซ้อนในการเข้าถึงข้อมูลของบุคลากรและผู้เกี่ยวข้อง",
    impact: "ยกระดับการสื่อสารและการเผยแพร่ข้อมูลด้านยุทธศาสตร์ ความเสี่ยง ผลงานวิจัยตีพิมพ์ ทรัพย์สินทางปัญญา และ ISO 9001:2015 ให้เข้าถึงได้สะดวกในช่องทางเดียว ลดข้อจำกัดในการสืบค้นและรายงานข้อมูลของหน่วยงาน พร้อมวางรากฐานรองรับการขยายระบบและการเปิดเผยข้อมูลต่อสาธารณะในระยะถัดไป",
    tools: ["Web Portal", "Dashboard Hub", "Strategy & Risk", "Quality Info"]
  }
];

export const studyPlanData = {
  targetDegree: "ปริญญาโท สาขาวิทยาการข้อมูล (Data Science) / เทคโนโลยีสารสนเทศ (Information Technology)",
  leadSummary:
    "ในฐานะสถาบันอุดมศึกษาและหน่วยงานหลักด้านการผลิตผลงานวิจัย ประสบการณ์หน้างานเพียงอย่างเดียวไม่เพียงพอต่อความซับซ้อนของข้อมูลที่เพิ่มขึ้น จึงตั้งใจนำความรู้ด้าน Data Science และ Data Engineering กลับมาวางระบบให้ราชวิทยาลัยจุฬาภรณ์ตัดสินใจได้แม่นยำขึ้น",
  currentChallenges: [
    "ข้อมูลผลงานตีพิมพ์ (Scopus) นวัตกรรม และตัวชี้วัดยังมาจากหลายแหล่ง ทำให้ต้องเสียเวลาทำ Entity Resolution, ตรวจทานชื่อสังกัด และจับคู่ Quartile/CKPIs อย่างระมัดระวัง",
    "ระบบงานที่พัฒนาขึ้นในระยะเริ่มต้น (เช่น ท่อส่งข้อมูล แดชบอร์ด GAS Web App และพอร์ทัล) ยังต้องยกระดับสถาปัตยกรรมข้อมูลกลางให้รองรับการขยายตัวชี้วัดสู่ 11 KPIs และปริมาณข้อมูลระยะยาว",
    "การพึ่งพาการปรับแต่งสคริปต์หรือกฎเกณฑ์ด้วยมือยังมีข้อจำกัดเมื่อโครงสร้างแหล่งข้อมูลหรือเกณฑ์การประเมินเปลี่ยนแปลง"
  ],
  objectives: [
    {
      title: "ยกระดับสถาปัตยกรรมข้อมูลกลาง (Data Engineering & Governance)",
      detail:
        "ออกแบบคลังข้อมูลวิจัยและโครงสร้าง Schema ที่เชื่อมโยงผลงานตีพิมพ์ ทรัพย์สินทางปัญญา งบประมาณ ความเสี่ยง และเอกสาร ISO 9001:2015 ลดความซ้ำซ้อนและรองรับการขยายตัวชี้วัดในอนาคต"
    },
    {
      title: "พยากรณ์ผลงานวิจัยและตัวชี้วัดเชิงกลยุทธ์ (Predictive Analytics)",
      detail:
        "ประยุกต์ใช้ Time-Series Forecasting และ Machine Learning เพื่อประเมินแนวโน้มปริมาณสิ่งพิมพ์ สัดส่วน Quartile การอ้างอิง และความเสี่ยงที่ตัวชี้วัดจะไม่เป็นไปตามเป้าล่วงหน้า"
    },
    {
      title: "สนับสนุนการวางแผนทรัพยากรและการกำกับดูแลความเสี่ยง",
      detail:
        "วิเคราะห์ความเชื่อมโยงระหว่างการสนับสนุนทุนวิจัย กลุ่มสาขาที่เติบโต และความพร้อมด้านนวัตกรรม (TRL/SRL) เพื่อช่วยให้ผู้บริหารจัดสรรทรัพยากรได้อย่างมีหลักฐานรองรับ"
    },
    {
      title: "ยกระดับระบบอัตโนมัติและคุณภาพข้อมูลอย่างยั่งยืน",
      detail:
        "สร้าง Pipeline ที่ตรวจสอบความผิดปกติของข้อมูล (Anomaly Detection) และลดภาระงานซ้ำซ้อนของบุคลากร เพื่อให้ราชวิทยาลัยจุฬาภรณ์ขับเคลื่อนองค์กรด้วยข้อมูลได้อย่างต่อเนื่อง"
    }
  ],
  contactEmail: "yuttapong.portfolio@example.com"
};