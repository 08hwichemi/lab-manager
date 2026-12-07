// 부광고등학교 과학실 자료
// 이 파일에는 실험실 배치(방, 장, 안전 장비)만 있습니다. 화면 코드는 index.html에 있습니다.
// 배치도는 위에서 내려다본 모습이고 앞쪽 벽(칠판 쪽)이 위입니다. 크기와 간격은 사진으로 어림한 값입니다.
//   rooms: 방마다 배치도 그림(svg). 그림 안에서 data-id가 붙은 것이 누를 수 있는 장과 안전 장비입니다.
//   cabinets: 장. rows는 위에서부터 단마다 칸이 몇 개인지입니다 (예: [1, 1, 2]는 1단 1칸, 2단 1칸, 3단 2칸).
//             parts는 장을 정면에서 본 부분입니다 (예: [["유리문", 3], ["아래 문", 3]]은 위 3단이 유리문 안, 아래 3단이 아래 문 안).
//             top이 true이면 첫 줄은 장 위에 얹어 둔 것입니다. locked는 잠가 두는 시약장입니다.
// 기자재 목록은 Supabase의 lab_items 표에 있습니다.
// 시약 목록은 Supabase의 lab_reagents 표에 있습니다 (누구나 읽고, 고치기는 로그인한 선생님만).

window.LAB_DATA = {
  name: "부광고 과학실",          // 출력물에 찍히는 이름
  sub: "부광고등학교 실험실 관리",   // 로고 아래의 작은 글

  rooms: [
    { id: "CH", name: "생명화학실", floor: "1층", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1116">
<rect x="120.0" y="46.0" width="720.0" height="38.4" fill="#EEF0F3" stroke="#111318" stroke-width="2.5"/>
<rect x="120.0" y="84.4" width="720.0" height="992.0" fill="#FAFAFB" stroke="#111318" stroke-width="5"/>
<rect x="272.0" y="53.7" width="352.0" height="23.0" rx="3" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.5"/>
<text x="448.0" y="65.2" font-size="16.8" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">칠판</text>
<line x1="840.0" y1="236.4" x2="840.0" y2="388.4" stroke="#fff" stroke-width="7"/><line x1="840.0" y1="236.4" x2="840.0" y2="388.4" stroke="#5C9CCB" stroke-width="4" stroke-dasharray="14 4"/>
<line x1="840.0" y1="572.4" x2="840.0" y2="1036.4" stroke="#fff" stroke-width="7"/><line x1="840.0" y1="572.4" x2="840.0" y2="1036.4" stroke="#5C9CCB" stroke-width="4" stroke-dasharray="14 4"/>
<line x1="496.0" y1="1076.4" x2="816.0" y2="1076.4" stroke="#fff" stroke-width="7"/><line x1="496.0" y1="1076.4" x2="816.0" y2="1076.4" stroke="#5C9CCB" stroke-width="4" stroke-dasharray="14 4"/>
<line x1="136.0" y1="84.4" x2="216.0" y2="84.4" stroke="#fff" stroke-width="8"/>
<line x1="672.0" y1="84.4" x2="744.0" y2="84.4" stroke="#fff" stroke-width="8"/>
<line x1="120.0" y1="452.4" x2="120.0" y2="524.4" stroke="#fff" stroke-width="8"/>
<path d="M216.0 84.4 A80.0 80.0 0 0 1 136.0 164.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="136.0" y1="84.4" x2="136.0" y2="164.4" stroke="#E8551F" stroke-width="3"/>
<text x="176.0" y="34.0" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="middle" dominant-baseline="central">출입문</text>
<path d="M672.0 84.4 A72.0 72.0 0 0 0 744.0 156.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="744.0" y1="84.4" x2="744.0" y2="156.4" stroke="#E8551F" stroke-width="3"/>
<text x="708.0" y="34.0" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="middle" dominant-baseline="central">문</text>
<path d="M120.0 524.4 A72.0 72.0 0 0 1 48.0 452.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120.0" y1="452.4" x2="48.0" y2="452.4" stroke="#E8551F" stroke-width="3"/>
<text x="110.0" y="488.4" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="end" dominant-baseline="central">준비실</text>
<rect class="bf" x="784.0" y="184.4" width="48.0" height="16.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="784.0" y="136.4" width="48.0" height="48.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="808.0" y="151.9" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">고압</text><text x="808.0" y="168.9" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">멸균기</text>
<rect class="bf" x="316.0" y="264.4" width="60.0" height="12.0" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="316.0" y="216.4" width="60.0" height="48.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="346.0" y="240.4" font-size="16.1" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">PC</text>
<rect class="bf" x="376.0" y="262.0" width="192.0" height="14.4" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="376.0" y="190.0" width="192.0" height="72.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="472.0" y="226.0" font-size="19.6" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">교사 실험대</text>
<rect class="bf" x="568.0" y="262.0" width="68.0" height="14.4" fill="#C2DAEC" stroke="#5C9CCB" stroke-width="1.2"/>
<rect class="bt" x="568.0" y="190.0" width="68.0" height="72.0" fill="#E8F3FB" stroke="#5C9CCB" stroke-width="1.6"/>
<text x="602.0" y="226.0" font-size="16.1" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">싱크대</text>
<g class="safety" data-id="CH-sand" tabindex="0" role="button" aria-label="모래함">
<rect class="bf" x="126.4" y="278.0" width="40.0" height="6.4" fill="#BCE3CD" stroke="#2E9E62" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="238.0" width="40.0" height="40.0" fill="#E7F6EE" stroke="#2E9E62" stroke-width="1.6"/>
<text x="146.4" y="258.0" font-size="14.0" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">모래함</text>
</g>
<rect class="bf" x="126.4" y="327.6" width="52.0" height="27.2" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="279.6" width="52.0" height="48.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="152.4" y="303.6" font-size="16.1" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">냉장고</text>
<g class="cab" data-id="CH-safe" tabindex="0" role="button" aria-label="안전 용구함">
<rect class="bf" x="126.4" y="412.4" width="48.0" height="32.0" fill="#BCE3CD" stroke="#2E9E62" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="350.0" width="48.0" height="62.4" fill="#E7F6EE" stroke="#2E9E62" stroke-width="1.6"/>
<text x="150.4" y="371.8" font-size="15.4" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">안전</text><text x="150.4" y="390.6" font-size="15.4" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">용구함</text>
</g>
<rect class="bf" x="244.0" y="455.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="244.0" y="359.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="407.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="500.0" y="455.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="500.0" y="359.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="592.0" y="407.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="244.0" y="647.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="244.0" y="551.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="599.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="500.0" y="647.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="500.0" y="551.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="592.0" y="599.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="126.4" y="726.8" width="48.0" height="13.6" fill="#C2DAEC" stroke="#5C9CCB" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="534.8" width="48.0" height="192.0" fill="#E8F3FB" stroke="#5C9CCB" stroke-width="1.6"/>
<text x="150.4" y="609.4" font-size="17.5" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">싱</text><text x="150.4" y="630.8" font-size="17.5" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">크</text><text x="150.4" y="652.1" font-size="17.5" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">대</text>
<rect class="bf" x="126.4" y="828.4" width="40.0" height="12.0" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="776.4" width="40.0" height="52.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="146.4" y="802.4" font-size="14.7" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">정제수</text>
<rect class="bf" x="244.0" y="839.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="244.0" y="743.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="791.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="500.0" y="839.6" width="184.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="500.0" y="743.6" width="184.0" height="96.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="592.0" y="791.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<g class="cab" data-id="CH2-2" tabindex="0" role="button" aria-label="2-2">
<rect class="bf" x="126.4" y="906.0" width="40.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="850.0" width="40.0" height="56.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="146.4" y="878.0" font-size="18.2" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-2</text>
</g>
<rect class="bf" x="544.0" y="955.6" width="160.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="544.0" y="891.6" width="160.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="624.0" y="923.6" font-size="16.8" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">보조 실험대</text>
<g class="cab" data-id="CH2-1" tabindex="0" role="button" aria-label="2-1">
<rect class="bf" x="126.4" y="962.0" width="40.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="906.0" width="40.0" height="56.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="146.4" y="934.0" font-size="18.2" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-1</text>
</g>
<rect class="bf" x="789.6" y="1018.8" width="44.0" height="13.6" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="789.6" y="210.8" width="44.0" height="808.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<rect class="bf" x="488.0" y="1058.8" width="345.6" height="13.6" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="488.0" y="1014.8" width="345.6" height="44.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<g class="cab" data-id="CH1-4" tabindex="0" role="button" aria-label="1-4">
<rect class="bf" x="164.0" y="1044.4" width="64.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="164.0" y="1008.4" width="64.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="196.0" y="1026.4" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-4</text>
</g>
<g class="cab" data-id="CH1-3" tabindex="0" role="button" aria-label="1-3">
<rect class="bf" x="228.0" y="1044.4" width="64.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="228.0" y="1008.4" width="64.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="260.0" y="1026.4" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-3</text>
</g>
<g class="cab" data-id="CH1-2" tabindex="0" role="button" aria-label="1-2">
<rect class="bf" x="292.0" y="1044.4" width="64.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="292.0" y="1008.4" width="64.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="324.0" y="1026.4" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-2</text>
</g>
<g class="cab" data-id="CH1-1" tabindex="0" role="button" aria-label="1-1">
<rect class="bf" x="356.0" y="1044.4" width="64.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="356.0" y="1008.4" width="64.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="388.0" y="1026.4" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-1</text>
</g>
<rect class="bf" x="792.0" y="359.6" width="40.0" height="18.4" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="792.0" y="310.0" width="40.0" height="49.6" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="812.0" y="326.3" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">분광</text><text x="812.0" y="343.3" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">광도계</text>
<rect class="bf" x="792.0" y="755.6" width="40.0" height="20.8" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="792.0" y="711.6" width="40.0" height="44.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="812.0" y="733.6" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">배양기</text>
<rect class="bf" x="792.0" y="815.6" width="40.0" height="20.8" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="792.0" y="771.6" width="40.0" height="44.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="812.0" y="793.6" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">배양기</text>
<rect class="bf" x="792.0" y="958.8" width="40.0" height="21.6" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="792.0" y="902.8" width="40.0" height="56.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="812.0" y="922.3" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">클린</text><text x="812.0" y="939.3" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">벤치</text>
<text x="472.0" y="140.4" font-size="30.8" font-weight="700" fill="#C4C9D1" text-anchor="middle" dominant-baseline="central">생명화학실</text>
<g class="safety" data-id="CH-shower" tabindex="0" role="button" aria-label="비상 샤워"><circle cx="148.8" cy="769.2" r="17.4" fill="transparent"/>
<circle class="dot" cx="148.8" cy="769.2" r="7.9" fill="#2E9E62" stroke="#fff" stroke-width="1.5"/>
<text x="162.8" y="769.2" font-size="14.7" font-weight="700" fill="#2E9E62" text-anchor="start" dominant-baseline="central">비상 샤워</text>
</g>
<text x="177.6" y="936.4" font-size="16.8" font-weight="500" fill="#6B7280" text-anchor="start" dominant-baseline="central">서랍장</text>
<text x="292.0" y="994.8" font-size="16.8" font-weight="500" fill="#6B7280" text-anchor="middle" dominant-baseline="central">수납장</text>
<text x="780.0" y="640.4" font-size="16.8" font-weight="500" fill="#6B7280" text-anchor="end" dominant-baseline="central">창가 작업대</text>
<line x1="835.0" y1="408.4" x2="835.0" y2="504.4" stroke="#111318" stroke-width="5" stroke-linecap="round"/>
<text x="824.0" y="456.4" font-size="15.4" font-weight="700" fill="#374151" text-anchor="end" dominant-baseline="central">TV</text>
<g class="safety" data-id="CH-blanket" tabindex="0" role="button" aria-label="소방 담요"><circle cx="822.4" cy="538.8" r="17.4" fill="transparent"/>
<circle class="dot" cx="822.4" cy="538.8" r="7.9" fill="#2E9E62" stroke="#fff" stroke-width="1.5"/>
</g>
<text x="780.0" y="538.8" font-size="16.8" font-weight="700" fill="#2E9E62" text-anchor="end" dominant-baseline="central">소방 담요</text>
<g class="safety" data-id="CH-ext1" tabindex="0" role="button" aria-label="소화기"><circle cx="804.0" cy="118.0" r="17.4" fill="transparent"/>
<circle class="dot" cx="804.0" cy="118.0" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
<g class="safety" data-id="CH-ext2" tabindex="0" role="button" aria-label="소화기"><circle cx="460.0" cy="1022.0" r="17.4" fill="transparent"/>
<circle class="dot" cx="460.0" cy="1022.0" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
</svg>` },
    { id: "PR", name: "생명화학실 준비실", floor: "1층", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 792 902">
<rect x="70.0" y="46.0" width="572.0" height="62.4" fill="#EEF0F3" stroke="#111318" stroke-width="2.5"/>
<rect x="70.0" y="108.4" width="572.0" height="754.0" fill="#FAFAFB" stroke="#111318" stroke-width="5"/>
<line x1="642.0" y1="550.4" x2="642.0" y2="667.4" stroke="#fff" stroke-width="8"/>
<path d="M642.0 667.4 A117.0 117.0 0 0 0 759.0 550.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="642.0" y1="550.4" x2="759.0" y2="550.4" stroke="#E8551F" stroke-width="3"/>
<text x="652.0" y="608.9" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="start" dominant-baseline="central">생명화학실</text>
<g class="cab" data-id="PR2-1" tabindex="0" role="button" aria-label="2-1">
<rect class="bf" x="213.0" y="117.5" width="104.0" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="213.0" y="59.0" width="104.0" height="58.5" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="265.0" y="88.2" font-size="22.4" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-1</text>
</g>
<g class="cab" data-id="PR2-2" tabindex="0" role="button" aria-label="2-2">
<rect class="bf" x="317.0" y="117.5" width="104.0" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="317.0" y="59.0" width="104.0" height="58.5" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="369.0" y="88.2" font-size="22.4" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-2</text>
</g>
<g class="cab" data-id="PR-coat" tabindex="0" role="button" aria-label="실험복 보관장">
<rect class="bf" x="428.8" y="129.2" width="104.0" height="52.0" fill="#BCE3CD" stroke="#2E9E62" stroke-width="1.2"/>
<rect class="bt" x="428.8" y="64.2" width="104.0" height="65.0" fill="#E7F6EE" stroke="#2E9E62" stroke-width="1.6"/>
<text x="480.8" y="85.6" font-size="18.2" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">실험복</text><text x="480.8" y="107.8" font-size="18.2" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">보관장</text>
</g>
<g class="cab" data-id="PR1-6" tabindex="0" role="button" aria-label="1-6">
<rect class="bf" x="77.8" y="181.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="90.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="135.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-6</text>
</g>
<g class="cab" data-id="PR3-1" tabindex="0" role="button" aria-label="3-1">
<rect class="bf" x="575.7" y="260.5" width="58.5" height="52.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="575.7" y="166.9" width="58.5" height="93.6" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="605.0" y="213.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">3-1</text>
</g>
<g class="cab" data-id="PR1-5" tabindex="0" role="button" aria-label="1-5">
<rect class="bf" x="77.8" y="272.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="181.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="226.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-5</text>
</g>
<g class="cab" data-id="PR3-2" tabindex="0" role="button" aria-label="3-2">
<rect class="bf" x="575.7" y="354.1" width="58.5" height="52.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="575.7" y="260.5" width="58.5" height="93.6" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="605.0" y="307.3" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">3-2</text>
</g>
<g class="cab" data-id="PR1-4" tabindex="0" role="button" aria-label="1-4">
<rect class="bf" x="77.8" y="363.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="272.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="317.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-4</text>
</g>
<g class="cab" data-id="PR1-3" tabindex="0" role="button" aria-label="1-3">
<rect class="bf" x="77.8" y="454.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="363.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="408.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-3</text>
</g>
<g class="cab locked" data-id="PR-om" tabindex="0" role="button" aria-label="시약장 (유기·무기)">
<rect class="bf" x="569.2" y="482.8" width="65.0" height="49.4" fill="#F1DC8E" stroke="#C99700" stroke-width="1.2"/>
<rect class="bt" x="569.2" y="371.0" width="65.0" height="111.8" fill="#FFF5CC" stroke="#C99700" stroke-width="1.6"/>
<text x="601.7" y="405.5" font-size="17.5" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">시약장</text><text x="601.7" y="426.9" font-size="17.5" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">유기</text><text x="601.7" y="448.2" font-size="17.5" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">무기</text>
</g>
<rect class="bf" x="265.0" y="549.1" width="182.0" height="20.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="265.0" y="367.1" width="182.0" height="182.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="356.0" y="458.1" font-size="21.0" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">작업대</text>
<g class="cab" data-id="PR1-2" tabindex="0" role="button" aria-label="1-2">
<rect class="bf" x="77.8" y="545.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="454.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="499.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-2</text>
</g>
<g class="cab" data-id="PR1-1" tabindex="0" role="button" aria-label="1-1">
<rect class="bf" x="77.8" y="636.2" width="58.5" height="57.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="77.8" y="545.2" width="58.5" height="91.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="107.1" y="590.7" font-size="21.0" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-1</text>
</g>
<rect class="bf" x="569.2" y="783.1" width="65.0" height="23.4" fill="#F1DC8E" stroke="#C99700" stroke-width="1.2"/>
<rect class="bt" x="569.2" y="676.5" width="65.0" height="106.6" fill="#FFF5CC" stroke="#C99700" stroke-width="1.6"/>
<text x="601.7" y="720.0" font-size="16.1" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">폐수통</text><text x="601.7" y="739.6" font-size="16.1" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">보관함</text>
<rect class="bf" x="167.5" y="813.0" width="169.0" height="41.6" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="167.5" y="716.8" width="169.0" height="96.2" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="252.0" y="764.9" font-size="21.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">흄후드</text>
<g class="cab locked" data-id="PR-fl" tabindex="0" role="button" aria-label="인화성 보관함">
<rect class="bf" x="348.2" y="820.8" width="72.8" height="33.8" fill="#F1DC8E" stroke="#C99700" stroke-width="1.2"/>
<rect class="bt" x="348.2" y="758.4" width="72.8" height="62.4" fill="#FFF5CC" stroke="#C99700" stroke-width="1.6"/>
<text x="384.6" y="779.8" font-size="16.1" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">인화성</text><text x="384.6" y="799.4" font-size="16.1" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">보관함</text>
</g>
<g class="cab locked" data-id="PR-ab" tabindex="0" role="button" aria-label="시약장 (산·염기)">
<rect class="bf" x="439.2" y="805.2" width="91.0" height="49.4" fill="#F1DC8E" stroke="#C99700" stroke-width="1.2"/>
<rect class="bt" x="439.2" y="740.2" width="91.0" height="65.0" fill="#FFF5CC" stroke="#C99700" stroke-width="1.6"/>
<text x="484.7" y="762.0" font-size="17.5" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">시약장</text><text x="484.7" y="783.4" font-size="17.5" font-weight="700" fill="#6E5200" text-anchor="middle" dominant-baseline="central">산·염기</text>
</g>
<text x="356.0" y="283.9" font-size="30.8" font-weight="700" fill="#C4C9D1" text-anchor="middle" dominant-baseline="central">준비실</text>
<g class="safety" data-id="PR-ext" tabindex="0" role="button" aria-label="소화기"><circle cx="430.1" cy="829.9" r="17.4" fill="transparent"/>
<circle class="dot" cx="430.1" cy="829.9" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
</svg>` },
    { id: "PH", name: "물리지학실", floor: "1층", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1116">
<rect x="120.0" y="46.0" width="720.0" height="38.4" fill="#EEF0F3" stroke="#111318" stroke-width="2.5"/>
<rect x="120.0" y="84.4" width="720.0" height="992.0" fill="#FAFAFB" stroke="#111318" stroke-width="5"/>
<rect x="272.0" y="53.7" width="352.0" height="23.0" rx="3" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.5"/>
<text x="448.0" y="65.2" font-size="16.8" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">칠판</text>
<rect x="552.0" y="852.4" width="288.0" height="224.0" fill="#EEF6FB" stroke="#7FB2D6" stroke-width="2.5" stroke-dasharray="9 5"/>
<line x1="120.0" y1="116.4" x2="120.0" y2="192.4" stroke="#fff" stroke-width="8"/>
<line x1="120.0" y1="884.4" x2="120.0" y2="960.4" stroke="#fff" stroke-width="8"/>
<path d="M120.0 192.4 A76.0 76.0 0 0 0 196.0 116.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120.0" y1="116.4" x2="196.0" y2="116.4" stroke="#E8551F" stroke-width="3"/>
<text x="110.0" y="154.4" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="end" dominant-baseline="central">출입문</text>
<path d="M120.0 960.4 A76.0 76.0 0 0 0 196.0 884.4" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120.0" y1="884.4" x2="196.0" y2="884.4" stroke="#E8551F" stroke-width="3"/>
<text x="110.0" y="922.4" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="end" dominant-baseline="central">뒷문</text>
<rect class="bf" x="788.0" y="128.4" width="44.0" height="9.6" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="788.0" y="84.4" width="44.0" height="44.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="810.0" y="106.4" font-size="13.3" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">수납함</text>
<rect class="bf" x="792.0" y="216.4" width="40.0" height="24.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="792.0" y="136.4" width="40.0" height="80.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="812.0" y="167.9" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">공기</text><text x="812.0" y="184.9" font-size="14.0" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">청정기</text>
<rect class="bf" x="376.0" y="262.0" width="192.0" height="14.4" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="376.0" y="190.0" width="192.0" height="72.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="472.0" y="226.0" font-size="19.6" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">교사 실험대</text>
<rect class="bf" x="568.0" y="264.4" width="56.0" height="12.0" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="568.0" y="204.4" width="56.0" height="60.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="596.0" y="234.4" font-size="16.1" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">PC</text>
<g class="cab" data-id="PH2-2" tabindex="0" role="button" aria-label="2-2">
<rect class="bf" x="126.4" y="274.0" width="36.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="206.0" width="36.0" height="68.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="144.4" y="240.0" font-size="18.2" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-2</text>
</g>
<g class="cab" data-id="PH2-1" tabindex="0" role="button" aria-label="2-1">
<rect class="bf" x="126.4" y="342.0" width="36.0" height="30.4" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="274.0" width="36.0" height="68.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="144.4" y="308.0" font-size="18.2" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-1</text>
</g>
<rect class="bf" x="232.0" y="423.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="232.0" y="359.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="391.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="520.0" y="423.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="520.0" y="359.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="624.0" y="391.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="232.0" y="535.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="232.0" y="471.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="503.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="520.0" y="535.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="520.0" y="471.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="624.0" y="503.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="232.0" y="647.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="232.0" y="583.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="615.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="520.0" y="647.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="520.0" y="583.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="624.0" y="615.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="232.0" y="759.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="232.0" y="695.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="336.0" y="727.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<rect class="bf" x="520.0" y="759.6" width="208.0" height="12.8" fill="#DCE0E5" stroke="#BFC5CD" stroke-width="1.2"/>
<rect class="bt" x="520.0" y="695.6" width="208.0" height="64.0" fill="#F3F4F6" stroke="#BFC5CD" stroke-width="1.6"/>
<text x="624.0" y="727.6" font-size="18.2" font-weight="700" fill="#6B7280" text-anchor="middle" dominant-baseline="central">실험대</text>
<g class="cab" data-id="PH-wood" tabindex="0" role="button" aria-label="목공실 앞 수납장">
<rect class="bf" x="793.6" y="790.8" width="40.0" height="13.6" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="793.6" y="630.8" width="40.0" height="160.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="813.6" y="690.3" font-size="16.8" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">수</text><text x="813.6" y="710.8" font-size="16.8" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">납</text><text x="813.6" y="731.3" font-size="16.8" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">장</text>
</g>
<g class="safety" data-id="PH-sand" tabindex="0" role="button" aria-label="모래함">
<rect class="bf" x="126.4" y="862.0" width="40.0" height="6.4" fill="#BCE3CD" stroke="#2E9E62" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="810.0" width="40.0" height="52.0" fill="#E7F6EE" stroke="#2E9E62" stroke-width="1.6"/>
<text x="146.4" y="836.0" font-size="14.0" font-weight="700" fill="#1C6540" text-anchor="middle" dominant-baseline="central">모래함</text>
</g>
<rect class="bf" x="126.4" y="1058.8" width="44.0" height="13.6" fill="#C2DAEC" stroke="#5C9CCB" stroke-width="1.2"/>
<rect class="bt" x="126.4" y="962.8" width="44.0" height="96.0" fill="#E8F3FB" stroke="#5C9CCB" stroke-width="1.6"/>
<text x="148.4" y="991.2" font-size="16.1" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">싱</text><text x="148.4" y="1010.8" font-size="16.1" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">크</text><text x="148.4" y="1030.4" font-size="16.1" font-weight="700" fill="#2B5F86" text-anchor="middle" dominant-baseline="central">대</text>
<g class="cab" data-id="PH1-3" tabindex="0" role="button" aria-label="1-3">
<rect class="bf" x="336.0" y="1039.6" width="72.0" height="35.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="336.0" y="1003.6" width="72.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="372.0" y="1021.6" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-3</text>
</g>
<g class="cab" data-id="PH1-2" tabindex="0" role="button" aria-label="1-2">
<rect class="bf" x="408.0" y="1039.6" width="72.0" height="35.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="408.0" y="1003.6" width="72.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="444.0" y="1021.6" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-2</text>
</g>
<g class="cab" data-id="PH1-1" tabindex="0" role="button" aria-label="1-1">
<rect class="bf" x="480.0" y="1039.6" width="72.0" height="35.2" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="480.0" y="1003.6" width="72.0" height="36.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="516.0" y="1021.6" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-1</text>
</g>
<rect class="bf" x="272.0" y="1060.4" width="56.0" height="14.4" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="272.0" y="1020.4" width="56.0" height="40.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="300.0" y="1032.3" font-size="13.3" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">수면파</text><text x="300.0" y="1048.5" font-size="13.3" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">투영</text>
<text x="336.0" y="908.4" font-size="30.8" font-weight="700" fill="#C4C9D1" text-anchor="middle" dominant-baseline="central">물리지학실</text>
<text x="696.0" y="964.4" font-size="28.0" font-weight="700" fill="#7FB2D6" text-anchor="middle" dominant-baseline="central">목공실</text>
<text x="174.4" y="304.4" font-size="16.1" font-weight="500" fill="#6B7280" text-anchor="start" dominant-baseline="central">위에 지구본</text>
<text x="780.0" y="116.4" font-size="15.4" font-weight="500" fill="#6B7280" text-anchor="end" dominant-baseline="central">빈 수납함</text>
<line x1="125.0" y1="500.4" x2="125.0" y2="596.4" stroke="#111318" stroke-width="5" stroke-linecap="round"/>
<text x="136.0" y="548.4" font-size="15.4" font-weight="700" fill="#374151" text-anchor="start" dominant-baseline="central">TV</text>
<line x1="835.0" y1="436.4" x2="835.0" y2="532.4" stroke="#111318" stroke-width="5" stroke-linecap="round"/>
<text x="824.0" y="484.4" font-size="15.4" font-weight="700" fill="#374151" text-anchor="end" dominant-baseline="central">TV</text>
<text x="696.0" y="876.4" font-size="15.4" font-weight="500" fill="#5C9CCB" text-anchor="middle" dominant-baseline="central">접이식 유리문</text>
<text x="784.0" y="820.4" font-size="16.1" font-weight="500" fill="#6B7280" text-anchor="end" dominant-baseline="central">목공실 앞 수납장 (대형 재단기)</text>
<g class="safety" data-id="PH-ext1" tabindex="0" role="button" aria-label="소화기"><circle cx="145.6" cy="208.4" r="17.4" fill="transparent"/>
<circle class="dot" cx="145.6" cy="208.4" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
<g class="safety" data-id="PH-ext2" tabindex="0" role="button" aria-label="소화기"><circle cx="188.0" cy="968.4" r="17.4" fill="transparent"/>
<circle class="dot" cx="188.0" cy="968.4" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
</svg>` },
    { id: "SM", name: "지능형과학실 준비실", floor: "2층", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 594">
<rect x="80.0" y="46.0" width="940.0" height="48.0" fill="#EEF0F3" stroke="#111318" stroke-width="2.5"/>
<rect x="80.0" y="94.0" width="940.0" height="460.0" fill="#FAFAFB" stroke="#111318" stroke-width="5"/>
<line x1="1020.0" y1="124.0" x2="1020.0" y2="524.0" stroke="#fff" stroke-width="7"/><line x1="1020.0" y1="124.0" x2="1020.0" y2="524.0" stroke="#5C9CCB" stroke-width="4" stroke-dasharray="14 4"/>
<line x1="80.0" y1="109.0" x2="80.0" y2="199.0" stroke="#fff" stroke-width="8"/>
<line x1="125.0" y1="554.0" x2="220.0" y2="554.0" stroke="#fff" stroke-width="8"/>
<path d="M80.0 199.0 A90.0 90.0 0 0 0 170.0 109.0" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="80.0" y1="109.0" x2="170.0" y2="109.0" stroke="#E8551F" stroke-width="3"/>
<text x="70.0" y="154.0" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="end" dominant-baseline="central">복도 문</text>
<path d="M220.0 554.0 A95.0 95.0 0 0 0 125.0 459.0" fill="none" stroke="#E8551F" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="125.0" y1="554.0" x2="125.0" y2="459.0" stroke="#E8551F" stroke-width="3"/>
<g class="cab" data-id="SM1-1" tabindex="0" role="button" aria-label="1-1">
<rect class="bf" x="370.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="370.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="415.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-1</text>
</g>
<g class="cab" data-id="SM1-2" tabindex="0" role="button" aria-label="1-2">
<rect class="bf" x="460.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="460.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="505.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-2</text>
</g>
<g class="cab" data-id="SM1-3" tabindex="0" role="button" aria-label="1-3">
<rect class="bf" x="550.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="550.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="595.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-3</text>
</g>
<g class="cab" data-id="SM1-4" tabindex="0" role="button" aria-label="1-4">
<rect class="bf" x="640.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="640.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="685.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-4</text>
</g>
<g class="cab" data-id="SM1-5" tabindex="0" role="button" aria-label="1-5">
<rect class="bf" x="730.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="730.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="775.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-5</text>
</g>
<g class="cab" data-id="SM1-6" tabindex="0" role="button" aria-label="1-6">
<rect class="bf" x="820.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="820.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="865.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-6</text>
</g>
<g class="cab" data-id="SM1-7" tabindex="0" role="button" aria-label="1-7">
<rect class="bf" x="910.0" y="105.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="910.0" y="60.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="955.0" y="82.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">1-7</text>
</g>
<g class="cab" data-id="SM-vr" tabindex="0" role="button" aria-label="VR 보관함">
<rect class="bf" x="175.0" y="136.0" width="55.0" height="16.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="175.0" y="86.0" width="55.0" height="50.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="202.5" y="102.0" font-size="14.7" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">VR</text><text x="202.5" y="120.0" font-size="14.7" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">보관함</text>
</g>
<g class="cab" data-id="SM-mic" tabindex="0" role="button" aria-label="현미경 보관장">
<rect class="bf" x="240.0" y="124.0" width="120.0" height="38.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="240.0" y="64.0" width="120.0" height="60.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="300.0" y="83.8" font-size="16.8" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">현미경</text><text x="300.0" y="104.2" font-size="16.8" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">보관장</text>
</g>
<rect class="bf" x="88.0" y="255.0" width="70.0" height="34.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="88.0" y="190.0" width="70.0" height="65.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="123.0" y="222.5" font-size="15.4" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">냉장고</text>
<g class="cab" data-id="SM-A" tabindex="0" role="button" aria-label="선반 1">
<rect class="bf" x="400.0" y="326.0" width="210.0" height="28.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="400.0" y="266.0" width="210.0" height="60.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="505.0" y="289.6" font-size="18.2" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">선반 1</text>
<text x="505.0" y="303.9" font-size="14.7" font-weight="500" fill="#374151" text-anchor="middle" dominant-baseline="central">현미경 · 망원경</text>
</g>
<g class="cab" data-id="SM-B" tabindex="0" role="button" aria-label="선반 2">
<rect class="bf" x="670.0" y="326.0" width="210.0" height="28.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="670.0" y="266.0" width="210.0" height="60.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="775.0" y="289.6" font-size="18.2" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">선반 2</text>
<text x="775.0" y="303.9" font-size="14.7" font-weight="500" fill="#374151" text-anchor="middle" dominant-baseline="central">MBL</text>
</g>
<g class="cab" data-id="SM-nb" tabindex="0" role="button" aria-label="노트북·태블릿 보관함">
<rect class="bf" x="88.0" y="442.0" width="60.0" height="22.0" fill="#E3E6EA" stroke="#8E96A3" stroke-width="1.2"/>
<rect class="bt" x="88.0" y="312.0" width="60.0" height="130.0" fill="#FFFFFF" stroke="#8E96A3" stroke-width="1.6"/>
<text x="118.0" y="359.1" font-size="14.7" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">노트북</text><text x="118.0" y="377.0" font-size="14.7" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">태블릿</text><text x="118.0" y="394.9" font-size="14.7" font-weight="700" fill="#374151" text-anchor="middle" dominant-baseline="central">보관함</text>
</g>
<g class="cab" data-id="SM2-1" tabindex="0" role="button" aria-label="2-1">
<rect class="bf" x="370.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="370.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="415.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-1</text>
</g>
<g class="cab" data-id="SM2-2" tabindex="0" role="button" aria-label="2-2">
<rect class="bf" x="460.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="460.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="505.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-2</text>
</g>
<g class="cab" data-id="SM2-3" tabindex="0" role="button" aria-label="2-3">
<rect class="bf" x="550.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="550.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="595.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-3</text>
</g>
<g class="cab" data-id="SM2-4" tabindex="0" role="button" aria-label="2-4">
<rect class="bf" x="640.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="640.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="685.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-4</text>
</g>
<g class="cab" data-id="SM2-5" tabindex="0" role="button" aria-label="2-5">
<rect class="bf" x="730.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="730.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="775.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-5</text>
</g>
<g class="cab" data-id="SM2-6" tabindex="0" role="button" aria-label="2-6">
<rect class="bf" x="820.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="820.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="865.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-6</text>
</g>
<g class="cab" data-id="SM2-7" tabindex="0" role="button" aria-label="2-7">
<rect class="bf" x="910.0" y="504.0" width="90.0" height="42.0" fill="#F6C9B6" stroke="#E8551F" stroke-width="1.2"/>
<rect class="bt" x="910.0" y="459.0" width="90.0" height="45.0" fill="#FDF1ED" stroke="#E8551F" stroke-width="1.6"/>
<text x="955.0" y="481.5" font-size="19.6" font-weight="700" fill="#B83A0B" text-anchor="middle" dominant-baseline="central">2-7</text>
</g>
<text x="280.0" y="414.0" font-size="28.0" font-weight="700" fill="#C4C9D1" text-anchor="middle" dominant-baseline="central">준비실</text>
<text x="125.0" y="572.0" font-size="16.8" font-weight="700" fill="#E8551F" text-anchor="start" dominant-baseline="central">출입문 (지능형과학실 쪽)</text>
<text x="640.0" y="22.0" font-size="16.1" font-weight="500" fill="#6B7280" text-anchor="middle" dominant-baseline="central">1-1~1-6 위에 생물현미경 케이스</text>
<g class="safety" data-id="SM-ext" tabindex="0" role="button" aria-label="소화기"><circle cx="110.0" cy="509.0" r="17.4" fill="transparent"/>
<circle class="dot" cx="110.0" cy="509.0" r="7.9" fill="#D0331A" stroke="#fff" stroke-width="1.5"/>
</g>
</svg>` },
  ],

  cabinets: [
    { id: "CH1-1", room: "CH", name: "생명화학실 수납장 1-1", label: "수납장 1-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "CH1-2", room: "CH", name: "생명화학실 수납장 1-2", label: "수납장 1-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "CH1-3", room: "CH", name: "생명화학실 수납장 1-3", label: "수납장 1-3", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "CH1-4", room: "CH", name: "생명화학실 수납장 1-4", label: "수납장 1-4", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "CH2-1", room: "CH", name: "생명화학실 서랍장 2-1", label: "서랍장 2-1", theme: "서랍장", rows: [1, 1, 1, 2, 2, 1, 1], parts: [["유리문", 3], ["서랍", 4]] },
    { id: "CH2-2", room: "CH", name: "생명화학실 서랍장 2-2", label: "서랍장 2-2", theme: "서랍장", rows: [1, 1, 1, 2, 1, 1, 1], parts: [["유리문", 3], ["서랍", 4]] },
    { id: "CH-safe", room: "CH", name: "생명화학실 안전 용구함", label: "안전 용구함", theme: "안전 용구함", rows: [1, 2, 2, 2] },
    { id: "PR1-1", room: "PR", name: "생명화학실 준비실 수납장 1-1", label: "수납장 1-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "PR1-2", room: "PR", name: "생명화학실 준비실 수납장 1-2", label: "수납장 1-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR1-3", room: "PR", name: "생명화학실 준비실 수납장 1-3", label: "수납장 1-3", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR1-4", room: "PR", name: "생명화학실 준비실 수납장 1-4", label: "수납장 1-4", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR1-5", room: "PR", name: "생명화학실 준비실 수납장 1-5", label: "수납장 1-5", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR1-6", room: "PR", name: "생명화학실 준비실 수납장 1-6", label: "수납장 1-6", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR2-1", room: "PR", name: "생명화학실 준비실 수납장 2-1", label: "수납장 2-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "PR2-2", room: "PR", name: "생명화학실 준비실 수납장 2-2", label: "수납장 2-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "PR3-1", room: "PR", name: "생명화학실 준비실 수납장 3-1", label: "수납장 3-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]] },
    { id: "PR3-2", room: "PR", name: "생명화학실 준비실 수납장 3-2", label: "수납장 3-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PR-coat", room: "PR", name: "생명화학실 준비실 실험복 보관장", label: "실험복 보관장", theme: "보관장", rows: [1] },
    { id: "PR-ab", room: "PR", name: "생명화학실 준비실 시약장 (산·염기)", label: "시약장 (산·염기)", theme: "시약장", rows: [1], locked: true },
    { id: "PR-om", room: "PR", name: "생명화학실 준비실 시약장 (유기·무기)", label: "시약장 (유기·무기)", theme: "시약장", rows: [1], locked: true },
    { id: "PR-fl", room: "PR", name: "생명화학실 준비실 인화성 보관함", label: "인화성 보관함", theme: "시약장", rows: [1], locked: true },
    { id: "PH1-1", room: "PH", name: "물리지학실 수납장 1-1", label: "수납장 1-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["윗장", 1], ["유리문", 3], ["아래 문", 3]] },
    { id: "PH1-2", room: "PH", name: "물리지학실 수납장 1-2", label: "수납장 1-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["윗장", 1], ["유리문", 3], ["아래 문", 3]] },
    { id: "PH1-3", room: "PH", name: "물리지학실 수납장 1-3", label: "수납장 1-3", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["윗장", 1], ["유리문", 3], ["아래 문", 3]] },
    { id: "PH2-1", room: "PH", name: "물리지학실 수납장 2-1", label: "수납장 2-1", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PH2-2", room: "PH", name: "물리지학실 수납장 2-2", label: "수납장 2-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["유리문", 3], ["아래 문", 3]], top: true },
    { id: "PH-wood", room: "PH", name: "물리지학실 목공실 앞 수납장", label: "목공실 앞 수납장", theme: "수납장", rows: [1] },
    { id: "SM1-1", room: "SM", name: "지능형과학실 준비실 수납장 1-1", label: "수납장 1-1", theme: "수납장", rows: [1, 1, 1, 1, 2, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]], top: true },
    { id: "SM1-2", room: "SM", name: "지능형과학실 준비실 수납장 1-2", label: "수납장 1-2", theme: "수납장", rows: [1, 1, 1, 1, 2, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]], top: true },
    { id: "SM1-3", room: "SM", name: "지능형과학실 준비실 수납장 1-3", label: "수납장 1-3", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 6], ["아래쪽", 2]], top: true },
    { id: "SM1-4", room: "SM", name: "지능형과학실 준비실 수납장 1-4", label: "수납장 1-4", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]], top: true },
    { id: "SM1-5", room: "SM", name: "지능형과학실 준비실 수납장 1-5", label: "수납장 1-5", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]], top: true },
    { id: "SM1-6", room: "SM", name: "지능형과학실 준비실 수납장 1-6", label: "수납장 1-6", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 5], ["아래쪽", 2]], top: true },
    { id: "SM1-7", room: "SM", name: "지능형과학실 준비실 수납장 1-7", label: "수납장 1-7", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]], top: true },
    { id: "SM2-1", room: "SM", name: "지능형과학실 준비실 수납장 2-1", label: "수납장 2-1", theme: "수납장", rows: [1, 1, 1, 1, 2, 1, 1], parts: [["위쪽", 5], ["아래쪽", 2]] },
    { id: "SM2-2", room: "SM", name: "지능형과학실 준비실 수납장 2-2", label: "수납장 2-2", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["위쪽", 5], ["아래쪽", 1]] },
    { id: "SM2-3", room: "SM", name: "지능형과학실 준비실 수납장 2-3", label: "수납장 2-3", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 6], ["아래쪽", 2]] },
    { id: "SM2-4", room: "SM", name: "지능형과학실 준비실 수납장 2-4", label: "수납장 2-4", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 6], ["아래쪽", 2]] },
    { id: "SM2-5", room: "SM", name: "지능형과학실 준비실 수납장 2-5", label: "수납장 2-5", theme: "수납장", rows: [1, 1, 1, 1, 1, 1, 1, 1], parts: [["위쪽", 6], ["아래쪽", 2]] },
    { id: "SM2-6", room: "SM", name: "지능형과학실 준비실 수납장 2-6", label: "수납장 2-6", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]] },
    { id: "SM2-7", room: "SM", name: "지능형과학실 준비실 수납장 2-7", label: "수납장 2-7", theme: "수납장", rows: [1, 1, 1, 1, 1, 1], parts: [["위쪽", 4], ["아래쪽", 2]] },
    { id: "SM-vr", room: "SM", name: "지능형과학실 준비실 VR 보관함", label: "VR 보관함", theme: "보관함", rows: [1] },
    { id: "SM-mic", room: "SM", name: "지능형과학실 준비실 현미경 보관장", label: "현미경 보관장", theme: "보관장", rows: [1] },
    { id: "SM-A", room: "SM", name: "지능형과학실 준비실 선반 1", label: "선반 1", theme: "선반", rows: [1, 3, 3] },
    { id: "SM-B", room: "SM", name: "지능형과학실 준비실 선반 2", label: "선반 2", theme: "선반", rows: [2, 2, 2] },
    { id: "SM-nb", room: "SM", name: "지능형과학실 준비실 노트북·태블릿 보관함", label: "노트북·태블릿 보관함", theme: "보관함", rows: [1] },
  ],

  // 안전 장비 (배치도에 점으로 표시, 검색됨)
  safety: [
    { id: "CH-sand", room: "CH", name: "모래함", where: "생명화학실 · 출입문 쪽 왼쪽 벽, 냉장고 앞", aliases: ["소화", "모래"] },
    { id: "CH-shower", room: "CH", name: "비상 샤워", where: "생명화학실 · 왼쪽 벽 싱크대 옆", aliases: ["세안기", "눈 세척", "샤워", "세척"] },
    { id: "CH-blanket", room: "CH", name: "소방 담요", where: "생명화학실 · 창가 작업대, TV 옆", aliases: ["담요", "소화"] },
    { id: "CH-ext1", room: "CH", name: "소화기", where: "생명화학실 · 앞쪽 창가 구석, 고압 멸균기 옆", aliases: ["소화"] },
    { id: "CH-ext2", room: "CH", name: "소화기", where: "생명화학실 · 뒤쪽 벽, 수납장 1-1 옆", aliases: ["소화"] },
    { id: "PR-ext", room: "PR", name: "소화기", where: "생명화학실 준비실 · 시약장 (산·염기) 옆", aliases: ["소화"] },
    { id: "PH-sand", room: "PH", name: "모래함", where: "물리지학실 · 왼쪽 벽 뒤쪽, 뒷문 옆", aliases: ["소화", "모래"] },
    { id: "PH-ext1", room: "PH", name: "소화기", where: "물리지학실 · 출입문 옆, 수납장 2-2 앞", aliases: ["소화"] },
    { id: "PH-ext2", room: "PH", name: "소화기", where: "물리지학실 · 뒷문과 싱크대 사이", aliases: ["소화"] },
    { id: "SM-ext", room: "SM", name: "소화기", where: "지능형과학실 준비실 · 출입문 옆", aliases: ["소화"] },
  ],

  // 시약의 성상마다 넣어 두는 시약장 (관리에서 성상을 고르면 이 시약장이 먼저 골라집니다)
  reagentHome: {"산": "PR-ab", "염기": "PR-ab", "유기": "PR-om", "무기": "PR-om", "인화물": "PR-fl", "유독": "PR-om"}
};
