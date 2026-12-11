const GENRES = [
  "Action",
  "Adult",
  "Adventure",
  "Comedy",
  "Drama",
  "Ecchi",
  "Fantasy",
  "Martial Arts"
];

function createCoverArt(title, subTitle, palette, symbol) {
  const [c1, c2, accent] = palette;
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeSub = subTitle.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="55%" stop-color="${c2}" />
          <stop offset="100%" stop-color="#07080d" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.55" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="fade" x1="0%" y1="45%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#05060a" stop-opacity="0" />
          <stop offset="100%" stop-color="#05060a" stop-opacity="0.94" />
        </linearGradient>
      </defs>
      <rect width="400" height="600" fill="url(#bg)" />
      <circle cx="200" cy="230" r="190" fill="url(#glow)" />
      <!-- Dynamic speed lines -->
      <g stroke="${accent}" stroke-opacity="0.22" stroke-width="2">
        <line x1="30" y1="0" x2="140" y2="600" />
        <line x1="360" y1="0" x2="250" y2="600" />
        <line x1="0" y1="180" x2="400" y2="120" />
      </g>
      <!-- Stylized character silhouette / emblem -->
      <g transform="translate(200,255)">
        <circle cx="0" cy="-75" r="44" fill="#0d0f17" stroke="${accent}" stroke-width="2.5" stroke-opacity="0.7" />
        <path d="M-85,130 C-75,20 -45,-25 0,-25 C45,-25 75,20 85,130 Z" fill="#0d0f17" stroke="${accent}" stroke-width="2" stroke-opacity="0.5" />
        <text x="0" y="-62" text-anchor="middle" font-size="38" fill="${accent}" font-family="sans-serif" font-weight="800">${symbol}</text>
      </g>
      <rect width="400" height="600" fill="url(#fade)" />
      <text x="24" y="490" fill="#ffffff" font-family="'Noto Sans Thai', sans-serif" font-size="28" font-weight="800">${safeTitle}</text>
      <text x="24" y="524" fill="${accent}" font-family="'Noto Sans Thai', sans-serif" font-size="16" font-weight="700" letter-spacing="1">${safeSub}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createHeroBackdrop(palette) {
  const [c1, c2, accent] = palette;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 500">
      <defs>
        <linearGradient id="hbg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#090a0f" />
          <stop offset="50%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
        <radialGradient id="hglow" cx="72%" cy="45%" r="48%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1400" height="500" fill="url(#hbg)" />
      <rect width="1400" height="500" fill="url(#hglow)" />
      <g stroke="${accent}" stroke-opacity="0.18" stroke-width="2">
        <line x1="750" y1="0" x2="1150" y2="500" />
        <line x1="900" y1="0" x2="1320" y2="500" />
        <circle cx="1020" cy="230" r="170" fill="none" />
        <circle cx="1020" cy="230" r="230" fill="none" stroke-dasharray="10 12" />
      </g>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const SERIES_DATA = [
  {
    id: "nano-machine",
    title: "Nano Machine นาโนมาชิน",
    shortLabel: "NANO MACHINE",
    subLabel: "นาโนมาชิน",
    type: "Manhwa",
    latestChapter: 339,
    rating: 8.1,
    isColor: true,
    featured: true,
    genres: ["Action", "Adventure", "Fantasy", "Martial Arts"],
    extraTags: ["Sci-Fi"],
    palette: ["#2b1019", "#13182b", "#ef4444"],
    symbol: "魔",
    synopsis:
      "เรื่องย่อ Nano Machine นาโนมาชิน — ซอนยออุน ลูกนอกสมรสแห่งพรรคมารที่ถูกดูแคลนมาตลอดชีวิต จนกระทั่งทายาทจากอนาคตได้ฉีดนาโนมาชินรุ่นที่ 7 เข้าสู่ร่างกายของเขา เปลี่ยนชะตากรรมสู่จุดสูงสุดแห่งยุทธภพ"
  },
  {
    id: "overgeared",
    title: "Overgeared จ้าวแห่งยุทธภัณฑ์",
    shortLabel: "OVERGEARED",
    subLabel: "จ้าวแห่งยุทธภัณฑ์",
    type: "Manhwa",
    latestChapter: 347,
    rating: 7.8,
    isColor: true,
    featured: true,
    genres: ["Action", "Adventure", "Comedy", "Fantasy"],
    extraTags: ["Game"],
    palette: ["#10253b", "#1a1433", "#38bdf8"],
    symbol: "⚒",
    synopsis:
      "ชินยองอู ผู้เล่นอับโชคในเกม VRMMORPG ที่ชื่อว่า Satisfy บังเอิญได้พบกับคลาสในตำนาน 'ผู้สืบทอดของแพ็กมา' จากหนี้สินท่วมหัวสู่การเป็นช่างตีเหล็กในตำนานผู้สั่นคลอนทั้งโลกเสมือนจริง"
  },
  {
    id: "unrivaled-spear-ghost",
    title: "Unrivaled Spear Ghost ยอดทวนไร้เทียมทาน",
    shortLabel: "SPEAR GHOST",
    subLabel: "ยอดทวนไร้เทียมทาน",
    type: "Manhwa",
    latestChapter: 60,
    rating: 7,
    isColor: true,
    featured: false,
    genres: ["Action", "Drama", "Martial Arts"],
    extraTags: ["Historical"],
    palette: ["#3b1d14", "#1b141a", "#f97316"],
    symbol: "槍",
    synopsis:
      "เรื่องราวของนักรบผู้ถูกหักหลังและกลับชาติมาเกิดใหม่พร้อมความทรงจำและเพลงทวนที่เหนือกว่าผู้ใดในใต้หล้า เพื่อทวงคืนความยุติธรรมและขึ้นสู่จุดสูงสุดของยุทธจักร"
  },
  {
    id: "flowery-mountain-sect",
    title: "Return of the Flowery Mountain Sect หวนคืนสู่สำนักเขาฮวาซาน",
    shortLabel: "MOUNT HUA",
    subLabel: "หวนคืนสู่สำนักเขาฮวาซาน",
    type: "Manhwa",
    latestChapter: 187,
    rating: 8.6,
    isColor: true,
    featured: true,
    genres: ["Action", "Adventure", "Comedy", "Martial Arts"],
    extraTags: ["Reincarnation"],
    palette: ["#3d0f24", "#181224", "#f472b6"],
    symbol: "梅",
    synopsis:
      "ชองมยอง ยอดกระบี่ดอกเหมยแห่งสำนักเขาฮวาซาน สิ้นชีพหลังสังหารจอมมารสวรรค์ แต่กลับฟื้นขึ้นมาในอีก 100 ปีให้หลังในร่างของเด็กหนุ่มขอทาน และพบว่าสำนักอันยิ่งใหญ่ของเขากำลังจะล่มสลาย"
  },
  {
    id: "absolute-regression",
    title: "Absolute Regression หวนคืนสู่จุดเริ่มต้น",
    shortLabel: "REGRESSION",
    subLabel: "หวนคืนสู่จุดเริ่มต้น",
    type: "Manhwa",
    latestChapter: 129,
    rating: 8.6,
    isColor: true,
    featured: false,
    genres: ["Action", "Drama", "Fantasy", "Martial Arts"],
    extraTags: ["Time Travel"],
    palette: ["#191638", "#0d1321", "#818cf8"],
    symbol: "劍",
    synopsis:
      "เมื่อการย้อนเวลากลับมาไม่ใช่เพียงเพื่อแก้แค้น แต่เพื่อเปลี่ยนแปลงชะตากรรมของทุกคนที่เขารัก กอมมูจินจึงต้องฝึกฝนวิชาต้องห้ามและเผชิญหน้ากับเงามืดของยุทธภพอีกครั้ง"
  },
  {
    id: "fist-king",
    title: "Reincarnation of the Fist King ราชันหมัดหวนคืน",
    shortLabel: "FIST KING",
    subLabel: "ราชันหมัดหวนคืน",
    type: "Manhwa",
    latestChapter: 77,
    rating: 9,
    isColor: true,
    featured: false,
    genres: ["Action", "Fantasy", "Martial Arts"],
    extraTags: ["Op MC"],
    palette: ["#381313", "#1e1624", "#fbbf24"],
    symbol: "拳",
    synopsis:
      "ราชันหมัดผู้ไร้พ่ายกลับชาติมาเกิดในร่างของเด็กหนุ่มตระกูลตกอับ ด้วยหมัดเดียวที่สามารถทลายภูผา เขาจะทวงคืนศักดิ์ศรีและโค่นล้มผู้ที่เคยทรยศเขาให้สิ้นซาก"
  },
  {
    id: "solo-leveling-ragnarok",
    title: "Solo Leveling: Ragnarok โซโล่เลเวลลิ่ง แร็กนาร็อก",
    shortLabel: "RAGNAROK",
    subLabel: "โซโล่เลเวลลิ่ง",
    type: "Manhwa",
    latestChapter: 74,
    rating: 7.8,
    isColor: true,
    featured: true,
    genres: ["Action", "Adventure", "Fantasy"],
    extraTags: ["System"],
    palette: ["#1e1038", "#0b1426", "#a855f7"],
    symbol: "影",
    synopsis:
      "เรื่องราวภาคต่อของซองจินอู ผ่านสายตาของลูกชาย 'ซองซูโฮ' ที่ต้องปลุกพลังจักรพรรดิเงาที่หลับใหลอยู่ภายใน เพื่อปกป้องโลกจากภัยคุกคามครั้งใหม่ที่รุนแรงกว่าเดิม"
  },
  {
    id: "omniscient-reader-novel",
    title: "Omniscient Reader's Viewpoint มุมมองนักอ่านพระเจ้า (นิยาย)",
    shortLabel: "ORV NOVEL",
    subLabel: "นิยายแปลจบแล้ว",
    type: "Novel",
    latestChapter: 551,
    rating: 9.2,
    isColor: false,
    featured: false,
    genres: ["Action", "Adventure", "Drama", "Fantasy"],
    extraTags: ["Apocalypse"],
    palette: ["#0f2438", "#161b2e", "#60a5fa"],
    symbol: "頁",
    synopsis:
      "คิมดกจา พนักงานบริษัทธรรมดาที่เป็นผู้อ่านเพียงคนเดียวของนิยายออนไลน์เรื่องหนึ่ง จนกระทั่งวันหนึ่งโลกแห่งความเป็นจริงกลับกลายเป็นฉากในนิยายเรื่องนั้นทุกประการ"
  },
  {
    id: "academy-swordmaster-novel",
    title: "The Extra's Academy Survival Guide เอาตัวรอดในสถาบัน (นิยาย)",
    shortLabel: "ACADEMY",
    subLabel: "นิยายแฟนตาซี",
    type: "Novel",
    latestChapter: 215,
    rating: 8.4,
    isColor: false,
    featured: false,
    genres: ["Action", "Comedy", "Fantasy"],
    extraTags: ["School Life"],
    palette: ["#132a24", "#111827", "#34d399"],
    symbol: "聖",
    synopsis:
      "ตื่นขึ้นมาในร่างของตัวประกอบชั้นเลวในเกมที่ตัวเองเล่นจบไปนับครั้งไม่ถ้วน เป้าหมายเดียวของเขาคือการเอาชีวิตรอดและเรียนจบโดยไม่ไปขวางทางพระเอก!"
  },
  {
    id: "midnight-romance-doujin",
    title: "Midnight Atelier รัตติกาลแห่งศิลป์",
    shortLabel: "ATELIER",
    subLabel: "โดจินภาพสี",
    type: "Doujin",
    latestChapter: 24,
    rating: 8.3,
    isColor: true,
    featured: false,
    genres: ["Adult", "Comedy", "Drama", "Ecchi"],
    extraTags: ["Romance"],
    palette: ["#3b122b", "#1c1326", "#fb7185"],
    symbol: "桜",
    synopsis:
      "เรื่องราวความสัมพันธ์ชวนใจเต้นในสตูดิโอวาดภาพยามค่ำคืน เมื่อความลับของศิลปินสาวและผู้ช่วยหนุ่มค่อยๆ ถูกเปิดเผยผ่านปลายพู่กัน"
  },
  {
    id: "summer-island-doujin",
    title: "Summer Breeze on Coral Island ลมร้อนเกาะปะการัง",
    shortLabel: "CORAL",
    subLabel: "โดจินคอมเมดี้",
    type: "Doujin",
    latestChapter: 18,
    rating: 7.9,
    isColor: true,
    featured: false,
    genres: ["Adult", "Comedy", "Ecchi"],
    extraTags: ["Slice of Life"],
    palette: ["#0e2a38", "#1f1930", "#f43f5e"],
    symbol: "夏",
    synopsis:
      "ทริปพักร้อนสุดป่วนบนเกาะส่วนตัวที่เต็มไปด้วยเรื่องราวโรแมนติกคอเมดี้และสถานการณ์ชวนเข้าใจผิด ภาพสีคมชัดอ่านลื่นไหลทุกตอน"
  }
].map((item) => ({
  ...item,
  cover: createCoverArt(item.shortLabel, item.subLabel, item.palette, item.symbol),
  backdrop: createHeroBackdrop(item.palette)
}));
