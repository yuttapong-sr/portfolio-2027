export const profileData = {
  brand: "YP.",
  badge: "GRADUATE SCHOLARSHIP PRESENTATION",
  name: "นายยุทธพงศ์ ศรีประสม (มีน)",
  role: "เจ้าหน้าที่บริหารข้อมูลวิจัย",
  department: "งานบริหารยุทธศาสตร์การวิจัยและบริหารความเสี่ยง สำนักบริหารวิจัยและนวัตกรรม",
  organization: "ราชวิทยาลัยจุฬาภรณ์",
  tagline: "ออกแบบระบบข้อมูลและเครื่องมือดิจิทัลที่เชื่อมโยงข้อมูลวิจัย ตัวชี้วัดเชิงกลยุทธ์ และการทำงานอย่างเป็นระบบ"
};

export const statsData = [
  { label: "ตัวชี้วัดที่ดูแล (CKPIs)", value: "11" },
  { label: "ระบบงานที่พัฒนา", value: "4+" },
  { label: "คอร์สและหลักสูตรอบรม", value: "4+" },
  { label: "ชั่วโมงพัฒนาทักษะ", value: "200+" }
];

export const skillsBarData = [
  { name: "Data Pipeline & ETL (Python / Power Query)", level: 88 },
  { name: "Dashboard & BI Visualization (Power BI)", level: 85 },
  { name: "Web & Desktop App Development (React / JS / Python)", level: 82 },
  { name: "Research Governance & ISO 9001:2015", level: 90 }
];

export const responsibilitiesData = [
  {
    code: "01",
    title: "การบริหารจัดการข้อมูลวิจัยและตัวชี้วัด (Research Data & CKPIs)",
    summary: "ดูแลความถูกต้องของข้อมูลผลงานตีพิมพ์ระดับนานาชาติ (Scopus Metrics) และติดตามตัวชี้วัดยุทธศาสตร์ (CKPIs) ทั้ง 11 ตัวชี้วัด"
  },
  {
    code: "02",
    title: "การพัฒนาระบบสารสนเทศและเครื่องมือภายใน (Internal Tools)",
    summary: "สร้างเว็บแอปพลิเคชัน โปรแกรมเดสก์ท็อป และสคริปต์อัตโนมัติ รวมถึงดูแลเว็บไซต์และศูนย์ข้อมูลของหน่วยงาน"
  },
  {
    code: "03",
    title: "การบริหารงบประมาณ พัสดุ และระบบคุณภาพ (ISO 9001:2015)",
    summary: "ควบคุมทะเบียนครุภัณฑ์ ติดตามงบประมาณ และจัดทำเอกสาร/ระบบงานให้สอดคล้องกับมาตรฐานคุณภาพ"
  }
];

export const trainingsData = [
  {
    period: "2026–2027",
    title: "Full-Stack Web Development for the AI Era (26 Sessions)",
    provider: "โครงการบัณฑิตพันธุ์ใหม่",
    detail: "พัฒนาเว็บแอปพลิเคชันยุคใหม่และประยุกต์ใช้เครื่องมือ AI"
  },
  {
    period: "Oct 2026",
    title: "Discovery Piscine: Core Python Programming",
    provider: "42 Bangkok @ KMITL Ladkrabang",
    detail: "ฝึกเขียน Python แบบเข้มข้นและแก้ปัญหาเชิงระบบ (ผ่าน rush00)"
  },
  {
    period: "Nov–Dec 2025",
    title: "Data Science Foundations",
    provider: "Chulalongkorn Business School × PeopleDot",
    detail: "พื้นฐานวิทยาการข้อมูล การวิเคราะห์ข้อมูล และเครื่องมือเชิงสถิติ"
  },
  {
    period: "2026",
    title: "English for Communication (160 Hours Plan)",
    provider: "AUA Language Center",
    detail: "ยกระดับทักษะภาษาอังกฤษเพื่อการทำงานด้านข้อมูลวิจัยสากล"
  }
];

export const projectsData = [
  {
    id: "cra-publication",
    title: "CRA-Publication-System",
    category: "DATA PIPELINE • POWER BI",
    role: "Data Pipeline & Dashboard Builder",
    year: "2026",
    summary: "ระบบดึงข้อมูลผลงานตีพิมพ์จาก Elsevier Scopus API อัตโนมัติ พร้อมแดชบอร์ดวิเคราะห์ค่า Quartile และสถิติการอ้างอิง",
    problem: "การรวบรวมข้อมูลผลงานตีพิมพ์และค่า Quartile ของวารสารทำด้วยมือ ใช้เวลานานและเสี่ยงต่อข้อมูลซ้ำซ้อน",
    solution: "พัฒนา Python Data Pipeline เชื่อมต่อ Scopus API เพื่อดึงและคัดกรองข้อมูลตามรอบเวลา แสดงผลผ่าน Power BI Dashboard",
    impact: "ลดระยะเวลาการจัดทำรายงานตัวชี้วัด และช่วยให้ผู้บริหารติดตามสถิติผลงานวิจัยได้อย่างแม่นยำและเป็นปัจจุบัน",
    tools: ["Python", "Scopus API", "Power BI", "Power Query"]
  },
  {
    id: "rsrm-asset",
    title: "RSRM-Asset Management",
    category: "DESKTOP APP • SUPABASE",
    role: "System Designer & Developer",
    year: "2026",
    summary: "โปรแกรมบริหารจัดการทะเบียนครุภัณฑ์ การโอนย้าย และการตรวจสอบสถานะพัสดุภายในหน่วยงาน",
    problem: "การติดตามประวัติการโอนย้ายและผู้ถือครองครุภัณฑ์ผ่านไฟล์เอกสารแยกส่วน ทำให้ตรวจสอบย้อนหลังได้ยาก",
    solution: "พัฒนาแอปพลิเคชันบน Windows ด้วย Python เชื่อมต่อฐานข้อมูล Supabase PostgreSQL พร้อมระบบยืนยันตัวตนและบันทึกประวัติ",
    impact: "เพิ่มความโปร่งใสและความรวดเร็วในการตรวจนับครุภัณฑ์ประจำปี ลดข้อผิดพลาดของข้อมูลทะเบียน",
    tools: ["Python", "PyInstaller", "Supabase", "PostgreSQL"]
  },
  {
    id: "rsrm-portal",
    title: "RSRM Information Portal",
    category: "WEB PORTAL • WORKSPACE",
    role: "Web & Information Architect",
    year: "2026",
    summary: "เว็บไซต์และศูนย์รวมข้อมูลสารสนเทศของหน่วยงาน รวบรวมแดชบอร์ดตัวชี้วัด งบประมาณ และคลังเอกสาร ISO",
    problem: "ข้อมูลสำคัญของหน่วยงานกระจัดกระจายอยู่ในหลายช่องทาง ทำให้บุคลากรเข้าถึงเอกสารและสถานะงานได้ไม่สะดวก",
    solution: "ออกแบบและพัฒนาเว็บพอร์ทัลกลางที่รวมข้อมูลตัวชี้วัด ระบบติดตามงบประมาณ และคลังเอกสารมาตรฐาน ISO 9001:2015",
    impact: "เป็นศูนย์กลางข้อมูลเดียวที่ช่วยสนับสนุนการตัดสินใจและการตรวจประเมินคุณภาพของหน่วยงาน",
    tools: ["HTML/CSS/JS", "Google Apps Script", "Google Sheets"]
  },
  {
    id: "innopass",
    title: "InnoPass & Event Allocation System",
    category: "WEB APP • AUTOMATION",
    role: "Full-Stack & Workflow Developer",
    year: "2026",
    summary: "ระบบลงทะเบียนเข้าร่วมงานสัมมนา สแกน QR Code/Barcode จัดสรรห้องพัก และออกรายงานสรุปอัตโนมัติ",
    problem: "การลงทะเบียนหน้างานและจัดสรรห้องพักผู้เข้าร่วมสัมมนาจำนวนมากเกิดความล่าช้าและเกิดความผิดพลาดในการจ่ายกุญแจ",
    solution: "พัฒนาระบบสแกนรหัสยืนยันตัวตน รองรับ Walk-in ติดตามสถานะห้องพัก และออกรายงาน PDF พร้อมลายเซ็นดิจิทัล",
    impact: "ลดระยะเวลารอคิวหน้างานได้อย่างชัดเจน และสรุปยอดผู้เข้าร่วมงานส่งผู้บริหารได้ทันทีหลังจบกิจกรรม",
    tools: ["Web App", "QR/Barcode", "PDF Generator"]
  }
];

export const studyPlanData = {
  targetDegree: "ปริญญาโท สาขาวิทยาการข้อมูล (Data Science) / เทคโนโลยีสารสนเทศ (Information Technology)",
  objectives: [
    "ยกระดับทักษะด้านการวิเคราะห์ข้อมูลขั้นสูง (Advanced Analytics) และ Machine Learning เพื่อพยากรณ์แนวโน้มผลงานวิจัยและตัวชี้วัดยุทธศาสตร์ของสถาบัน",
    "เรียนรู้สถาปัตยกรรมวิศวกรรมข้อมูล (Data Engineering) เพื่อออกแบบคลังข้อมูลวิจัยกลางที่มีประสิทธิภาพ รองรับข้อมูลขนาดใหญ่ในอนาคต",
    "นำองค์ความรู้ด้าน AI และระบบอัตโนมัติกลับมาพัฒนากระบวนการบริหารจัดการงานวิจัยและนวัตกรรมของราชวิทยาลัยจุฬาภรณ์ให้ลดภาระงานซ้ำซ้อน"
  ],
  contactEmail: "yuttapong.portfolio@example.com"
};