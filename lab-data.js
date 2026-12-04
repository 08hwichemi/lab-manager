// 예시 과학실 자료 (연수용 가상 자료)
// 이 파일만 고치면 배치도와 기자재 목록이 바뀝니다. 화면 코드는 index.html에 있습니다.
// 교사 실험대에서 뒤쪽 벽을 바라본 기준입니다.
//   x: 왼쪽 벽에서의 거리, d: 앞쪽 벽에서의 거리, w: 가로, dd: 앞뒤 길이, h: 높이 (과학실 가로를 1000으로 본 값)
// 주의: 시약 목록은 이 파일에 넣지 않습니다. 이 파일은 누구나 볼 수 있습니다.

window.LAB_DATA = {
  name: "예시 과학실",
  room: { width: 1000, depth: 720, height: 340 },

  // 구역 (바닥에 점선으로 표시)
  zones: [
    { id: "prep", name: "준비실", x: 756, d: 560, w: 244, dd: 160 }
  ],

  // 움직이지 않는 시설
  fixtures: [
    { id: "teacher", type: "table", name: "교사 실험대", x: 380, d: 30,  w: 240, dd: 60, h: 90 },
    { id: "t1", type: "table", name: "실험대 1", x: 140, d: 190, w: 180, dd: 80, h: 80 },
    { id: "t2", type: "table", name: "실험대 2", x: 410, d: 190, w: 180, dd: 80, h: 80 },
    { id: "t3", type: "table", name: "실험대 3", x: 680, d: 190, w: 180, dd: 80, h: 80 },
    { id: "t4", type: "table", name: "실험대 4", x: 140, d: 360, w: 180, dd: 80, h: 80 },
    { id: "t5", type: "table", name: "실험대 5", x: 410, d: 360, w: 180, dd: 80, h: 80 },
    { id: "t6", type: "table", name: "실험대 6", x: 680, d: 360, w: 180, dd: 80, h: 80 },
    { id: "sink1", type: "sink", name: "싱크대", x: 0,   d: 150, w: 90, dd: 100, h: 85 },
    { id: "sink2", type: "sink", name: "싱크대", x: 0,   d: 340, w: 90, dd: 100, h: 85 },
    { id: "hood",  type: "hood", name: "흄후드", x: 0,   d: 610, w: 90, dd: 110, h: 230 }
  ],

  // 문 (오른쪽 벽)
  doors: [
    { id: "door1", name: "앞문", d: 60,  dd: 90 },
    { id: "door2", name: "뒷문", d: 380, dd: 90 }
  ],

  // 안전 장비 (점으로 표시, 검색됨)
  safety: [
    { id: "s1", name: "소화기",      where: "앞문 옆",             x: 960, d: 190, aliases: ["소화"] },
    { id: "s2", name: "비상 세안기", where: "뒤쪽 싱크대 옆 창가", x: 45,  d: 540, aliases: ["세안기", "눈 세척", "샤워"] },
    { id: "s3", name: "구급함",      where: "교사 실험대 오른쪽",  x: 690, d: 85,  aliases: ["구급상자", "밴드", "응급"] }
  ],

  // 장: 모두 뒤쪽 벽에 붙어 있음 (x: 왼쪽 벽에서의 거리, shelves: 단 수, cols: 한 단의 칸 수)
  // 단은 위에서부터 1단, 칸은 왼쪽부터 1칸
  cabinets: [
    { id: "A1", name: "기자재장 1", theme: "측정 기구",       x: 106,  w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "A2", name: "기자재장 2", theme: "가열 · 교반",     x: 216, w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "A3", name: "기자재장 3", theme: "스탠드 · 소도구", x: 326, w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "A4", name: "기자재장 4", theme: "관찰 · 안전",     x: 436, w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "B1", name: "초자장 1",   theme: "비커 · 플라스크", x: 546, w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "B2", name: "초자장 2",   theme: "적정 · 여과",     x: 656, w: 104, h: 210, shelves: 4, cols: 3 },
    { id: "C1", name: "시약장 1",   theme: "잠금",            x: 766, w: 104, h: 210, shelves: 4, cols: 3, locked: true },
    { id: "C2", name: "시약장 2",   theme: "잠금",            x: 876, w: 104, h: 210, shelves: 4, cols: 3, locked: true }
  ],

  // 기자재 40종 (cabinet: 장 id, shelf: 단, col: 칸, aliases: 다른 이름으로도 검색되게)
  items: [
    // 초자장 1
    { name: "비커 100 mL",          cabinet: "B1", shelf: 1, col: 1, qty: "24개" },
    { name: "비커 250 mL",          cabinet: "B1", shelf: 1, col: 2, qty: "24개" },
    { name: "삼각 플라스크 250 mL", cabinet: "B1", shelf: 2, col: 1, qty: "24개" },
    { name: "눈금실린더 10 mL",     cabinet: "B1", shelf: 3, col: 1, qty: "12개", aliases: ["메스실린더", "매스실린더"] },
    { name: "눈금실린더 100 mL",    cabinet: "B1", shelf: 3, col: 2, qty: "12개", aliases: ["메스실린더", "매스실린더"] },
    { name: "부피 플라스크 100 mL", cabinet: "B1", shelf: 4, col: 1, qty: "12개", aliases: ["메스플라스크"] },
    // 초자장 2
    { name: "뷰렛 50 mL",     cabinet: "B2", shelf: 1, col: 1, qty: "12개" },
    { name: "홀 피펫 10 mL",  cabinet: "B2", shelf: 1, col: 2, qty: "12개" },
    { name: "피펫 필러",      cabinet: "B2", shelf: 2, col: 1, qty: "12개" },
    { name: "시험관",         cabinet: "B2", shelf: 2, col: 2, qty: "100개" },
    { name: "시험관대",       cabinet: "B2", shelf: 3, col: 1, qty: "12개" },
    { name: "깔때기",         cabinet: "B2", shelf: 3, col: 2, qty: "12개" },
    { name: "뷰흐너 깔때기",  cabinet: "B2", shelf: 4, col: 1, qty: "6개", aliases: ["부흐너"] },
    { name: "감압 플라스크",  cabinet: "B2", shelf: 4, col: 2, qty: "6개", aliases: ["흡인 플라스크", "여과 플라스크"] },
    // 기자재장 1
    { name: "전자저울",       cabinet: "A1", shelf: 1, col: 1, qty: "6대", aliases: ["저울"] },
    { name: "pH 미터",        cabinet: "A1", shelf: 1, col: 3, qty: "6대", aliases: ["피에이치", "ph"] },
    { name: "디지털 온도계",  cabinet: "A1", shelf: 2, col: 1, qty: "12개" },
    { name: "알코올 온도계",  cabinet: "A1", shelf: 2, col: 2, qty: "24개" },
    { name: "초시계",         cabinet: "A1", shelf: 3, col: 1, qty: "12개", aliases: ["스톱워치"] },
    { name: "멀티미터",       cabinet: "A1", shelf: 3, col: 2, qty: "6대", aliases: ["테스터"] },
    // 기자재장 2
    { name: "가열 교반기",    cabinet: "A2", shelf: 1, col: 1, qty: "6대", aliases: ["핫플레이트", "교반기"] },
    { name: "알코올램프",     cabinet: "A2", shelf: 2, col: 1, qty: "12개" },
    { name: "삼발이",         cabinet: "A2", shelf: 2, col: 2, qty: "12개" },
    { name: "세라믹 쇠그물",  cabinet: "A2", shelf: 2, col: 3, qty: "12개" },
    { name: "도가니",         cabinet: "A2", shelf: 3, col: 1, qty: "12개" },
    { name: "도가니 집게",    cabinet: "A2", shelf: 3, col: 2, qty: "12개" },
    { name: "증발 접시",      cabinet: "A2", shelf: 3, col: 3, qty: "12개" },
    { name: "막자사발",       cabinet: "A2", shelf: 4, col: 1, qty: "6개", aliases: ["유발"] },
    // 기자재장 3
    { name: "스탠드",         cabinet: "A3", shelf: 1, col: 1, qty: "12개" },
    { name: "뷰렛 클램프",    cabinet: "A3", shelf: 1, col: 2, qty: "12개" },
    { name: "약숟가락",       cabinet: "A3", shelf: 2, col: 1, qty: "24개", aliases: ["스패츌러", "시약스푼"] },
    { name: "핀셋",           cabinet: "A3", shelf: 2, col: 2, qty: "24개" },
    { name: "스포이트",       cabinet: "A3", shelf: 2, col: 3, qty: "48개" },
    { name: "유리 막대",      cabinet: "A3", shelf: 3, col: 1, qty: "24개" },
    { name: "거름종이",       cabinet: "A3", shelf: 3, col: 2, qty: "10갑" },
    { name: "시계 접시",      cabinet: "A3", shelf: 4, col: 1, qty: "12개" },
    // 기자재장 4
    { name: "광학 현미경",          cabinet: "A4", shelf: 1, col: 1, qty: "12대" },
    { name: "받침유리 · 덮개유리",  cabinet: "A4", shelf: 2, col: 1, qty: "각 5갑", aliases: ["슬라이드글라스", "커버글라스"] },
    { name: "보안경",               cabinet: "A4", shelf: 3, col: 1, qty: "30개", aliases: ["고글"] },
    { name: "실험복",               cabinet: "A4", shelf: 4, col: 2, qty: "30벌", aliases: ["가운"] }
  ]
};
