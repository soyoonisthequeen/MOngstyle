/* ============================================================================
   MONGMONG WORLD — INTERACTIVE PLAYGROUND
   - 100% 원본 몽몽이(generateCharacterSegments + drawPresetFaceOnCtx) 재사용
   - BATTLE: 16:9 70/30 대각선 스테이지 + 7규칙 입체화 UI 박스 (ATTACK/SKILL/ITEM/SWITCH)
   - MAKEUP & DRESS UP: 통일된 2단 분할 스타일링 레이아웃 (3열 썸네일 · 원형 컬러 팔레트)
     * DRESS UP: 신발 제외, 옷 아래 몽몽이 위로 80% 그림자 및 입체 볼륨 음영 적용
   ============================================================================ */
(function (global) {
  'use strict';

  const WORLD_STORAGE_KEY = 'mongmong_world_state_v4';
  const PALETTE_5 = ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'];
  const imageAssetPath = (name) => (global.location && global.location.protocol === 'file:' ? './public/images/' : './images/') + name;

  // ── 폴백 상대/소개팅 몽몽이 (7규칙 원본 생성기로 생성) ──
  const FALLBACK_CHALLENGERS = [
    {
      id: 'npc_coral',
      title: '코랄 바운서',
      artist: 'MONGMONG WORLD',
      characterData: {
        seed: 77101,
        shapeType: 'circle',
        baseSizeMultiplier: 1.0,
        sizeVariance: 0.85,
        densityMultiplier: 1.0,
        distribution: 'top',
        emotion: 'confident',
        customColors: ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'],
        lightAngleDeg: 135,
        faceMode: 'preset',
        face: { eye: 'sparkle', nose: 'dot', mouth: 'smile' },
        faceTransform: { offsetX: 0, offsetY: 0, scale: 1.0, eyeSpacing: 1.0 }
      }
    },
    {
      id: 'npc_square',
      title: '네온 큐브 가드',
      artist: 'MONGMONG WORLD',
      characterData: {
        seed: 88202,
        shapeType: 'square',
        baseSizeMultiplier: 1.02,
        sizeVariance: 0.8,
        densityMultiplier: 1.0,
        distribution: 'balanced',
        emotion: 'confident',
        customColors: ['#00F5D4', '#00BBF9', '#FEE440', '#F15BB5', '#9B5DE5'],
        lightAngleDeg: 135,
        faceMode: 'preset',
        face: { eye: 'cubist', nose: 'facet', mouth: 'zigzag' },
        faceTransform: { offsetX: 0, offsetY: 0, scale: 1.0, eyeSpacing: 1.0 }
      }
    },
    {
      id: 'npc_prism',
      title: '프리즘 몽상가',
      artist: 'MONGMONG WORLD',
      characterData: {
        seed: 99303,
        shapeType: 'triangle',
        baseSizeMultiplier: 0.98,
        sizeVariance: 0.9,
        densityMultiplier: 1.05,
        distribution: 'wings',
        emotion: 'confident',
        customColors: ['#E07A5F', '#F2CC8F', '#81B29A', '#3D405B', '#F4F1DE'],
        lightAngleDeg: 45,
        faceMode: 'preset',
        face: { eye: 'dreamy', nose: 'line', mouth: 'blush' },
        faceTransform: { offsetX: 0, offsetY: 0, scale: 1.0, eyeSpacing: 1.0 }
      }
    }
  ];

  // ── 메이크업 카탈로그 (아이섀도 · 블러셔 · 립 · 속눈썹 · 스티커 · 액세서리) ──
  const MAKEUP_CATALOG = {
    eyeshadow: {
      label: '아이섀도',
      hasColor: true,
      colors: ['#F48FB1', '#B39DDB', '#80CBC4', '#FFAB91', '#5C6BC0', '#8F1346', '#FFCA3A', '#117EAD'],
      items: [
        { id: 'shimmer', name: '내추럴 쉬머', icon: '🌙' },
        { id: 'smoky', name: '스모키 글램', icon: '🖤' },
        { id: 'twinkle', name: '트윙클 펄', icon: '✨' },
        { id: 'twotone', name: '투톤 팝', icon: '🎨' }
      ]
    },
    blush: {
      label: '볼터치',
      hasColor: true,
      hasIntensity: true,
      colors: ['#FF8FA3', '#FFAB91', '#E7BEAC', '#F06292', '#FF7043', '#CE93D8'],
      items: [
        { id: 'apple', name: '애플 볼터치', icon: '🍎' },
        { id: 'diagonal', name: '사선 무드', icon: '🌸' },
        { id: 'heart_cheek', name: '하트 치크', icon: '💗' }
      ]
    },
    lip: {
      label: '립',
      hasColor: true,
      colors: ['#E53935', '#8F1346', '#F06292', '#FF7043', '#AD1457', '#D84315'],
      items: [
        { id: 'velvet', name: '벨벳 립', icon: '💋' },
        { id: 'glossy', name: '글로시 틴트', icon: '🍒' },
        { id: 'heart_lip', name: '하트 립', icon: '🩷' }
      ]
    },
    lashes: {
      label: '속눈썹',
      hasColor: false,
      items: [
        { id: 'long', name: '롱 래쉬', icon: '👁️' },
        { id: 'doll', name: '인형 컬', icon: '🎀' },
        { id: 'cat', name: '캣아이 윙', icon: '🐱' },
        { id: 'spike', name: '스파이크 래쉬', icon: '⚡' }
      ]
    },
    stickers: {
      label: '페이스 데코',
      hasColor: false,
      multi: true,
      items: [
        { id: 'star', name: '별빛 스티커', icon: '⭐' },
        { id: 'heart', name: '하트 스티커', icon: '💖' },
        { id: 'sparkle', name: '글리터 펄', icon: '✨' },
        { id: 'butterfly', name: '나비 스티커', icon: '🦋' }
      ]
    },
    accessories: {
      label: '액세서리',
      hasColor: false,
      multi: true,
      items: [
        { id: 'pearl_pin', name: '진주 헤어핀', icon: '🤍' },
        { id: 'mini_ribbon', name: '미니 리본', icon: '🎀' },
        { id: 'glasses', name: '무테안경', icon: '👓' },
        { id: 'gem_drop', name: '젬스톤 드롭', icon: '💎' }
      ]
    }
  };

  // ── 드레스업 카탈로그 (신발 제외 · 6개 의상 카테고리: 상의 9 / 하의 8 / 원피스 8 / 아우터 8 / 모자·소품 9 / 스페셜 8) ──
  const DRESS_CATALOG = {
    top: {
      label: '상의',
      colors: ['#8F1346', '#117EAD', '#1FAB95', '#FAF7F2', '#322942', '#FFCA3A', '#FF6B9D'],
      items: [
        { id: 'tee', name: '그래픽 티셔츠', icon: '👕', theme: 'casual' },
        { id: 'shirt', name: '칼라 셔츠', icon: '👔', theme: 'classic' },
        { id: 'knit', name: '포근 니트', icon: '🧶', theme: 'casual' },
        { id: 'jacket_top', name: '크롭 재킷', icon: '🧥', theme: 'street' },
        { id: 'hoodie', name: '오버핏 후드티', icon: '🪢', theme: 'street' },
        { id: 'vest', name: '아가일 니트조끼', icon: '🦺', theme: 'classic' },
        { id: 'sailor_top', name: '세일러 블라우스', icon: '⛵', theme: 'fantasy' },
        { id: 'puff_blouse', name: '퍼프 소매 블라우스', icon: '👚', theme: 'fantasy' },
        { id: 'polo', name: '스트라이프 폴로', icon: '🎽', theme: 'casual' }
      ]
    },
    bottom: {
      label: '하의',
      colors: ['#322942', '#117EAD', '#E7BEAC', '#8F1346', '#1FAB95', '#F4F1DE'],
      items: [
        { id: 'pants', name: '와이드 팬츠', icon: '👖', theme: 'classic' },
        { id: 'skirt', name: '플리츠 스커트', icon: '👗', theme: 'fantasy' },
        { id: 'shorts', name: '스트리트 반바지', icon: '🩳', theme: 'street' },
        { id: 'denim_jeans', name: '스티치 데님진', icon: '👖', theme: 'casual' },
        { id: 'cargo', name: '카고 조거팬츠', icon: '🥾', theme: 'street' },
        { id: 'tiered_skirt', name: '티어드 캉캉스커트', icon: '🩰', theme: 'fantasy' },
        { id: 'culottes', name: '와이드 치마바지', icon: '🩳', theme: 'classic' },
        { id: 'tulle_skirt', name: '샤랄라 튜튜', icon: '🌟', theme: 'fantasy' }
      ]
    },
    onepiece: {
      label: '원피스',
      colors: ['#FF99C8', '#8F1346', '#1FAB95', '#A9DEF9', '#E7BEAC', '#322942'],
      items: [
        { id: 'frill_dress', name: '프릴 원피스', icon: '🩰', theme: 'fantasy' },
        { id: 'suspenders', name: '멜빵 원피스', icon: '🎀', theme: 'casual' },
        { id: 'cape_dress', name: '클래식 케이프룩', icon: '👑', theme: 'classic' },
        { id: 'overalls', name: '데님 멜빵바지', icon: '👖', theme: 'casual' },
        { id: 'maid_apron', name: '레이스 앞치마룩', icon: '🤍', theme: 'fantasy' },
        { id: 'hood_dress', name: '후드 원피스', icon: '👚', theme: 'street' },
        { id: 'princess_gown', name: '볼가운 드레스', icon: '👑', theme: 'fantasy' },
        { id: 'tweed_dress', name: '트위드 원피스', icon: '💎', theme: 'classic' }
      ]
    },
    outer: {
      label: '아우터',
      colors: ['#E7BEAC', '#322942', '#8F1346', '#1FAB95', '#117EAD', '#FF9F1C'],
      items: [
        { id: 'coat', name: '트렌치 코트', icon: '🧥', theme: 'classic' },
        { id: 'jumper', name: '바시티 점퍼', icon: '🏀', theme: 'street' },
        { id: 'cardigan', name: '소프트 가디건', icon: '🧶', theme: 'casual' },
        { id: 'denim_jacket', name: '크롭 데님재킷', icon: '🧥', theme: 'casual' },
        { id: 'puffer', name: '빵빵 숏패딩', icon: '❄️', theme: 'street' },
        { id: 'cape_coat', name: '망토 케이프 코트', icon: '🧣', theme: 'classic' },
        { id: 'blazer', name: '테일러드 블레이저', icon: '👔', theme: 'classic' },
        { id: 'fur_bolero', name: '퍼 볼레로', icon: '🐑', theme: 'fantasy' }
      ]
    },
    accessory: {
      label: '모자·소품',
      colors: ['#8F1346', '#FFCA3A', '#1FAB95', '#117EAD', '#322942', '#FF99C8'],
      items: [
        { id: 'hat', name: '아티스트 베레모', icon: '👒', theme: 'classic' },
        { id: 'shades', name: '틴트 안경', icon: '🕶️', theme: 'street' },
        { id: 'bag', name: '미니 크로스백', icon: '👜', theme: 'casual' },
        { id: 'necklace', name: '진주 목걸이', icon: '📿', theme: 'fantasy' },
        { id: 'headset', name: '레트로 헤드셋', icon: '🎧', theme: 'street' },
        { id: 'cat_ears', name: '고양이 귀 밴드', icon: '🐱', theme: 'fantasy' },
        { id: 'scarf', name: '포근 체크 머플러', icon: '🧣', theme: 'casual' },
        { id: 'crown', name: '미니 티아라 왕관', icon: '👑', theme: 'fantasy' },
        { id: 'bow_tie', name: '클래식 보타이', icon: '🎀', theme: 'classic' }
      ]
    },
    etc: {
      label: '스페셜',
      colors: ['#E7BEAC', '#FF99C8', '#1FAB95', '#FFCA3A', '#A9DEF9', '#8F1346'],
      items: [
        { id: 'ribbon', name: '오버사이즈 리본', icon: '🎀', theme: 'fantasy' },
        { id: 'wings', name: '천사 날개', icon: '🪽', theme: 'fantasy' },
        { id: 'halo', name: '별빛 후광', icon: '🌟', theme: 'fantasy' },
        { id: 'devil_wings', name: '꼬마 악마 날개', icon: '🦇', theme: 'street' },
        { id: 'fairy_wings', name: '요정 투명 날개', icon: '🦋', theme: 'fantasy' },
        { id: 'magic_wand', name: '별빛 요술봉', icon: '🪄', theme: 'fantasy' },
        { id: 'flower_crown', name: '꽃잎 화관', icon: '🌸', theme: 'casual' },
        { id: 'star_aura', name: '유성 오라 링', icon: '💫', theme: 'classic' }
      ]
    }
  };

  // ── 5가지 매거진 콜라주 코디 세트 (60~70s 세로 3:4 펄프 매거진 표지 + 의상/메이크업 통합) ──
  const MAGAZINE_LOOKS = [
    {
      id: 'disco_glam',
      index: 'LOOK 01',
      masthead: 'POP FASHION',
      issueNo: 'ISSUE 01',
      cents: '25¢',
      coverBg: '#E88AB0',
      coverAccent: '#D6AC4E',
      shortTags: '#별선글라스 #메탈릭베스트',
      title: '70s 디스코 글램',
      brand: 'STUDIO 54 COUTURE',
      price: '$48.00',
      summary: '별 모양 오버사이즈 선글라스 · 메탈릭 베스트 & 나팔바지',
      poseId: 'disco_star',
      spotlightBonus: 1.24,
      accent: '#A8382B',
      paperTint: '#FFF4C8',
      scrapSvg: `<svg viewBox="0 0 80 86" width="54" height="58" aria-hidden="true">
        <polygon points="18,16 22,23 30,23 24,28 26,35 18,31 10,35 12,28 6,23 14,23" fill="#D6AC4E" stroke="#2E2924" stroke-width="2.4"/>
        <polygon points="62,16 66,23 74,23 68,28 70,35 62,31 54,35 56,28 50,23 58,23" fill="#D6AC4E" stroke="#2E2924" stroke-width="2.4"/>
        <line x1="28" y1="24" x2="52" y2="24" stroke="#2E2924" stroke-width="2.6"/>
        <polygon points="22,38 58,38 54,58 40,51 26,58" fill="#C4C9D4" stroke="#2E2924" stroke-width="2.4"/>
        <polygon points="25,58 55,58 68,82 44,82 40,68 36,82 12,82" fill="#2D4F73" stroke="#2E2924" stroke-width="2.4"/>
      </svg>`
    },
    {
      id: 'pop_avant',
      index: 'LOOK 02',
      masthead: 'VARIETY LOOK',
      issueNo: 'ISSUE 02',
      cents: '25¢',
      coverBg: '#8CD1DF',
      coverAccent: '#A8382B',
      shortTags: '#컬러블록 #베레모',
      title: '아방가르드 팝아트',
      brand: 'MONDRIAN ATELIER',
      price: '$62.50',
      summary: '원색 컬러블록 박시 코트 · 기하학 베레모',
      poseId: 'avant_tilt',
      spotlightBonus: 1.26,
      accent: '#2D4F73',
      paperTint: '#E6F1FF',
      scrapSvg: `<svg viewBox="0 0 80 86" width="54" height="58" aria-hidden="true">
        <ellipse cx="38" cy="18" rx="22" ry="10" transform="rotate(-10 38 18)" fill="#2D4F73" stroke="#2E2924" stroke-width="2.5"/>
        <circle cx="34" cy="9" r="3" fill="#A8382B" stroke="#2E2924" stroke-width="2"/>
        <rect x="16" y="34" width="48" height="44" fill="#F6EFE0" stroke="#2E2924" stroke-width="2.8"/>
        <rect x="16" y="34" width="22" height="24" fill="#A8382B" stroke="#2E2924" stroke-width="2.4"/>
        <rect x="38" y="34" width="26" height="16" fill="#D6AC4E" stroke="#2E2924" stroke-width="2.4"/>
        <rect x="38" y="50" width="26" height="28" fill="#2D4F73" stroke="#2E2924" stroke-width="2.4"/>
      </svg>`
    },
    {
      id: 'retro_punk',
      index: 'LOOK 03',
      masthead: 'DISCO PULP',
      issueNo: 'ISSUE 03',
      cents: '30¢',
      coverBg: '#D6AC4E',
      coverAccent: '#2E2924',
      shortTags: '#라이더재킷 #체크머플러',
      title: '레트로 스트리트 펑크',
      brand: 'ANARCHY PRESS',
      price: '$39.90',
      summary: '가죽 라이더 재킷 · 옷핀 & 체크 머플러',
      poseId: 'punk_strut',
      spotlightBonus: 1.25,
      accent: '#2E2924',
      paperTint: '#FFE7EC',
      scrapSvg: `<svg viewBox="0 0 80 86" width="54" height="58" aria-hidden="true">
        <polygon points="18,22 28,6 38,18 48,4 58,18 66,10 60,26 22,26" fill="#A8382B" stroke="#2E2924" stroke-width="2.4"/>
        <path d="M16,36 L64,36 L68,78 L12,78 Z" fill="#3A332C" stroke="#2E2924" stroke-width="2.6"/>
        <polygon points="28,36 40,56 52,36" fill="#F6EFE0" stroke="#2E2924" stroke-width="2"/>
        <rect x="20" y="32" width="40" height="11" fill="#A8382B" stroke="#2E2924" stroke-width="2.2"/>
        <line x1="20" y1="37" x2="60" y2="37" stroke="#D6AC4E" stroke-width="2"/>
        <ellipse cx="52" cy="54" rx="7" ry="3" transform="rotate(-28 52 54)" fill="none" stroke="#E5E9F0" stroke-width="2.2"/>
      </svg>`
    },
    {
      id: 'vintage_preppy',
      index: 'LOOK 04',
      masthead: 'MOD ARCHIVE',
      issueNo: 'ISSUE 04',
      cents: '25¢',
      coverBg: '#F6E8BD',
      coverAccent: '#2D4F73',
      shortTags: '#아가일조끼 #뿔테안경',
      title: '빈티지 프레피 스쿨',
      brand: 'IVY ARCHIVE',
      price: '$44.00',
      summary: '아가일 니트 조끼 · 왕리본 · 뿔테안경',
      poseId: 'preppy_cross',
      spotlightBonus: 1.22,
      accent: '#2D4F73',
      paperTint: '#E6F9F3',
      scrapSvg: `<svg viewBox="0 0 80 86" width="54" height="58" aria-hidden="true">
        <rect x="14" y="14" width="21" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#2E2924" stroke-width="3.2"/>
        <rect x="45" y="14" width="21" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#2E2924" stroke-width="3.2"/>
        <line x1="35" y1="20" x2="45" y2="20" stroke="#2E2924" stroke-width="3.2"/>
        <polygon points="20,38 60,38 56,78 24,78" fill="#2D4F73" stroke="#2E2924" stroke-width="2.6"/>
        <polygon points="40,46 50,58 40,70 30,58" fill="#E7BEAC" stroke="#2E2924" stroke-width="2"/>
        <polygon points="25,38 40,44 25,50" fill="#A8382B" stroke="#2E2924" stroke-width="2"/>
        <polygon points="55,38 40,44 55,50" fill="#A8382B" stroke="#2E2924" stroke-width="2"/>
      </svg>`
    },
    {
      id: 'psychedelic_boho',
      index: 'LOOK 05',
      masthead: "BOHO '66",
      issueNo: 'ISSUE 05',
      cents: '35¢',
      coverBg: '#F4A982',
      coverAccent: '#A8382B',
      shortTags: '#프린지판초 #플로피햇',
      title: '사이키델릭 보헤미안',
      brand: 'SUNSET GROOVE',
      price: '$51.00',
      summary: '플라워 프린지 판초 · 챙 넓은 플로피 햇',
      poseId: 'boho_sway',
      spotlightBonus: 1.25,
      accent: '#A8382B',
      paperTint: '#FFF0DC',
      scrapSvg: `<svg viewBox="0 0 80 86" width="54" height="58" aria-hidden="true">
        <ellipse cx="40" cy="20" rx="32" ry="9" fill="#E7BEAC" stroke="#2E2924" stroke-width="2.4"/>
        <path d="M24,18 Q40,2 56,18 Z" fill="#A8382B" stroke="#2E2924" stroke-width="2.4"/>
        <polygon points="18,36 62,36 72,68 40,78 8,68" fill="#D6AC4E" stroke="#2E2924" stroke-width="2.6"/>
        <circle cx="40" cy="54" r="7" fill="#F6EFE0" stroke="#2E2924" stroke-width="2"/>
        <circle cx="40" cy="54" r="3" fill="#A8382B"/>
        <line x1="16" y1="68" x2="14" y2="79" stroke="#2E2924" stroke-width="2.2"/>
        <line x1="28" y1="72" x2="27" y2="83" stroke="#2E2924" stroke-width="2.2"/>
        <line x1="52" y1="72" x2="53" y2="83" stroke="#2E2924" stroke-width="2.2"/>
        <line x1="64" y1="68" x2="66" y2="79" stroke="#2E2924" stroke-width="2.2"/>
      </svg>`
    }
  ];

  // 하이패션 런웨이/화보 에디토리얼 포즈 (팔·꼬리 회전각을 얼굴 반경 침범 방지 범위 내로 제한)
  const FASHION_POSES = {
    runway_hip:   { id: 'runway_hip',   label: 'POSE 01 · HAND ON HIP',    rootY: 0.28,  rootZ: -0.05, torsoZ: -0.06, headZ: 0.09,  armL1Z: 0.44,  armL2Z: 0.24,  armR1Z: -0.40, armR2Z: -0.22, tailZ: -0.18 },
    disco_star:   { id: 'disco_star',   label: 'POSE 02 · DISCO FEVER',    rootY: -0.24, rootZ: 0.06,  torsoZ: 0.06,  headZ: -0.08, armL1Z: -0.20, armL2Z: 0.34,  armR1Z: 0.20,  armR2Z: -0.30, tailZ: 0.20 },
    avant_tilt:   { id: 'avant_tilt',   label: 'POSE 03 · AVANT DIAGONAL', rootY: 0.32,  rootZ: -0.09, torsoZ: 0.08,  headZ: 0.12,  armL1Z: 0.48,  armL2Z: -0.16, armR1Z: -0.48, armR2Z: 0.16,  tailZ: -0.18 },
    punk_strut:   { id: 'punk_strut',   label: 'POSE 04 · PUNK STRUT',     rootY: -0.30, rootZ: 0.05,  torsoZ: -0.07, headZ: 0.10,  armL1Z: 0.38,  armL2Z: 0.42,  armR1Z: -0.44, armR2Z: -0.38, tailZ: 0.18 },
    preppy_cross: { id: 'preppy_cross', label: 'POSE 05 · CROSSED IVY',    rootY: 0.20,  rootZ: -0.04, torsoZ: -0.05, headZ: -0.08, armL1Z: -0.18, armL2Z: 0.38,  armR1Z: 0.18,  armR2Z: -0.38, tailZ: 0.14 },
    boho_sway:    { id: 'boho_sway',    label: 'POSE 06 · BOHO SWAY',      rootY: -0.18, rootZ: 0.07,  torsoZ: 0.07,  headZ: -0.10, armL1Z: 0.46,  armL2Z: 0.26,  armR1Z: -0.46, armR2Z: -0.26, tailZ: 0.20 }
  };

  function getMagazineLook(lookId) {
    return MAGAZINE_LOOKS.find(l => l.id === lookId) || null;
  }

  const CROWD_PHOTO_SOURCES = [
    { id: 'crowd1', src: imageAssetPath('crowd1.png'), label: '옆모습 갤러리 관람객', polyClass: 'crowd-poly-1' },
    { id: 'crowd2', src: imageAssetPath('crowd2.png'), label: '카메라/폰 촬영 관람객', polyClass: 'crowd-poly-2' },
    { id: 'crowd3', src: imageAssetPath('crowd3.png'), label: '팔짱 낀 미대 관람객', polyClass: 'crowd-poly-3' },
    { id: 'crowd4', src: imageAssetPath('crowd4.png'), label: '리플렛 든 환호 관람객', polyClass: 'crowd-poly-4' }
  ];

  const PHOTOZONE_RIVAL_LINES = [
    '조명은 죄다 내 차지여유!',
    '잘 보슈! 각도가 딱 떨어졌구먼유!',
    '스포트라이트는 못 내주지유!'
  ];

  // ── 소개팅 질문 & 성격/취향 ──
  const DATE_QUESTIONS = [
    { id: 'color', label: '가장 좋아하는 색은?', key: 'favColor', icon: '🎨' },
    { id: 'weekend', label: '쉬는 날에는 무엇을 하고 싶어?', key: 'weekend', icon: '☕' },
    { id: 'food', label: '가장 좋아하는 음식은?', key: 'food', icon: '🍓' },
    { id: 'friend', label: '어떤 성격의 친구를 좋아해?', key: 'idealFriend', icon: '💫' },
    { id: 'travel', label: '함께 여행을 간다면 어디로 가고 싶어?', key: 'travel', icon: '✈️' }
  ];

  const DATE_TRAIT_POOL = {
    personality: ['햇살 같은 낙천가', '섬세한 몽상가', '엉뚱한 호기심쟁이', '다정한 분위기 메이커', '쿨한 아트 컬렉터'],
    weekend: ['노을 보며 전시회 산책하기', '아늑한 카페에서 멍때리며 수다', '랜덤 기차 타고 즉흥 여행 떠나기', '집에서 달콤한 디저트 만들어 먹기'],
    food: ['딸기 크림 크로플', '트러플 감자튀김', '진한 말차 라떼 & 마카롱', '치즈 듬뿍 화덕 피자'],
    idealFriend: ['사소한 이야기에도 잘 웃어주는 친구', '서로의 다름을 멋지게 존중하는 친구', '함께 있으면 시간이 순삭되는 유쾌한 친구', '조용히 곁을 지켜주는 든든한 친구'],
    travel: ['파스텔 노을이 예쁜 지중해 해변', '골목마다 갤러리가 숨어 있는 파리', '별이 쏟아지는 밤하늘 캠핑장', '아기자기한 소품샵 가득한 교토']
  };

  function defaultMakeupState() {
    return {
      eyeshadow: null, eyeshadowColor: '#F48FB1',
      blush: null, blushColor: '#FF8FA3', blushIntensity: 0.72,
      lip: null, lipColor: '#E53935',
      lashes: null, stickers: [], accessories: [],
      transforms: {}
    };
  }

  function getMakeupTransform(mk, cat) {
    const tf = (mk && mk.transforms && mk.transforms[cat]) || {};
    const scale = Math.max(0.5, Math.min(1.8, tf.scale !== undefined ? parseFloat(tf.scale) : 1.0));
    const rotDeg = Math.max(-45, Math.min(45, tf.rotDeg !== undefined ? parseFloat(tf.rotDeg) : 0));
    return { scale, rotDeg, rotRad: (rotDeg * Math.PI) / 180 };
  }

  function defaultDressState() {
    return { top: null, bottom: null, onepiece: null, outer: null, accessory: null, etc: null };
  }

  function defaultHiddenGrowthState() {
    return {
      combat: 0,
      fashion: 0,
      bond: 0,
      battleCount: 0,
      battleWins: 0,
      photoCount: 0,
      photoWins: 0,
      photoBestAccuracy: 0,
      photoBestIllusionPct: 0,
      photoLastIllusionPct: 0,
      photoLastWon: null,
      photoBestSpotlightPct: 0,
      photoLastSpotlightPct: 0,
      photoTotalFlashes: 0,
      photoBestCrowdScore: 0,
      lastFashionDressSig: '',
      lastFashionMakeupSig: '',
      seenDressSigs: [],
      seenMakeupSigs: [],
      seenMagazineLooks: [],
      lastFashionLookId: '',
      talkStepsCompleted: 0,
      talkSessionsCompleted: 0,
      awardHistory: []
    };
  }

  const STATE_STORE = {
    selectedArtId: null,
    mode: 'hub',
    customizations: {},
    savedOutfits: []
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(WORLD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.customizations) STATE_STORE.customizations = parsed.customizations;
          if (Array.isArray(parsed.savedOutfits)) STATE_STORE.savedOutfits = parsed.savedOutfits;
        }
      }
    } catch (e) {}
  }

  function persistState() {
    try {
      localStorage.setItem(WORLD_STORAGE_KEY, JSON.stringify({
        customizations: STATE_STORE.customizations,
        savedOutfits: STATE_STORE.savedOutfits
      }));
    } catch (e) {}
  }

  function getCustomization(artId) {
    if (!artId) artId = 'default';
    if (!STATE_STORE.customizations[artId]) {
      STATE_STORE.customizations[artId] = {
        makeup: defaultMakeupState(),
        dress: defaultDressState(),
        magazineLookId: null,
        fashionPose: 'runway_hip',
        hiddenGrowth: defaultHiddenGrowthState()
      };
    }
    const c = STATE_STORE.customizations[artId];
    if (!c.makeup) c.makeup = defaultMakeupState();
    if (!c.dress) c.dress = defaultDressState();
    if (c.magazineLookId === undefined) c.magazineLookId = null;
    if (!c.fashionPose) c.fashionPose = 'runway_hip';
    if (!c.hiddenGrowth) c.hiddenGrowth = defaultHiddenGrowthState();
    if (!Array.isArray(c.hiddenGrowth.seenDressSigs)) c.hiddenGrowth.seenDressSigs = [];
    if (!Array.isArray(c.hiddenGrowth.seenMakeupSigs)) c.hiddenGrowth.seenMakeupSigs = [];
    if (!Array.isArray(c.hiddenGrowth.seenMagazineLooks)) c.hiddenGrowth.seenMagazineLooks = [];
    if (!Array.isArray(c.hiddenGrowth.awardHistory)) c.hiddenGrowth.awardHistory = [];
    return c;
  }

  function getHiddenGrowth(artId) {
    return getCustomization(artId).hiddenGrowth;
  }

  // ── 제작소 2D-to-3D 모듈러 입체화 파라미터 분석기 (수치 비노출 조형 안정도 & 겹침률 계산) ──
  function getSculptSystemProfile(artData) {
    const cd = (artData && artData.characterData) || artData || {};
    const shapeType = (cd.shapeType === 'square' || cd.shapeType === 'triangle') ? cd.shapeType : 'circle';
    const shapeLabel = shapeType === 'square' ? '□ 사각 모듈' : (shapeType === 'triangle' ? '△ 삼각 모듈' : '○ 원형 모듈');
    const baseSizeMult = Math.max(0.45, Math.min(1.75, parseFloat(cd.baseSizeMultiplier) || 1.0));
    const sizeVariance = Math.max(0.30, Math.min(1.15, cd.sizeVariance !== undefined ? parseFloat(cd.sizeVariance) : 0.85));
    const densityMult = Math.max(0.60, Math.min(1.80, parseFloat(cd.densityMultiplier) || 1.0));
    const lightAngleDeg = cd.lightAngleDeg !== undefined ? parseFloat(cd.lightAngleDeg) : 135;

    const segs = (typeof generateCharacterSegments === 'function')
      ? generateCharacterSegments(cd, false)
      : (cd.segments || []);
    let overlapSum = 0;
    let overlapCount = 0;
    for (let i = 1; i < segs.length; i++) {
      const a = segs[i - 1];
      const b = segs[i];
      if (!a || !b || a.part !== b.part) continue;
      const dist = Math.hypot((b.x || 0) - (a.x || 0), (b.y || 0) - (a.y || 0));
      const avgDia = Math.max(10, ((a.size || 40) + (b.size || 40)) * 0.5);
      const ov = Math.max(0.40, Math.min(0.85, 1.0 - (dist / avgDia)));
      overlapSum += ov;
      overlapCount += 1;
    }
    const overlapRatio = overlapCount > 0 ? (overlapSum / overlapCount) : 0.66;
    const overlapPct = Math.round(overlapRatio * 100);
    const sizeVariancePct = Math.round(sizeVariance * 100);

    // 조형 안정도 (0.28 ~ 1.0): 40~85% 모듈 겹침 + 편차 + 기본 크기 조화 기반
    const overlapHarmony = 1.0 - Math.min(1.0, Math.abs(overlapRatio - 0.68) / 0.30);
    const varianceHarmony = 1.0 - Math.min(1.0, Math.abs(sizeVariance - 0.82) / 0.55);
    const sizeHarmony = 1.0 - Math.min(1.0, Math.abs(baseSizeMult - 1.02) / 0.72);
    const densityHarmony = Math.min(1.0, (segs.length >= 60 ? 0.92 : 0.68) * Math.min(1.15, densityMult));
    const angleHarmony = 1.0 - Math.min(1.0, Math.abs((((lightAngleDeg - 135) + 540) % 360) - 180) / 140);

    const stability = Math.max(0.30, Math.min(1.0,
      overlapHarmony * 0.34 +
      varianceHarmony * 0.24 +
      sizeHarmony * 0.18 +
      densityHarmony * 0.14 +
      angleHarmony * 0.10
    ));

    let stabilityTierLabel = '실험적 비례';
    if (stability >= 0.78) stabilityTierLabel = '조형 안정 최상';
    else if (stability >= 0.58) stabilityTierLabel = '조형 균형 양호';

    return {
      shapeType,
      shapeLabel,
      overlapRatio,
      overlapPct,
      sizeVariance,
      sizeVariancePct,
      baseSizeMult,
      densityMult,
      lightAngleDeg,
      unitCount: segs.length,
      stability,
      stabilityTierLabel,
      // 조형 안정도가 높을수록 135° 황금 조명 셔터 판정 구간이 넓어짐
      goldenWindowHalfWidth: 0.105 + stability * 0.068
    };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // HIDDEN GROWTH ENGINE & EXHIBITION AWARD JUDGMENT (비공개 육성 · 균형 심사)
  // ═══════════════════════════════════════════════════════════════════════════
  const PROFESSORS_PANEL = [
    { id: 'prof_kim', sheetNo: '01', axisKey: 'combat', name: '김조형 교수', role: '입체 조형 · 실전 퍼포먼스 심사', icon: '[01]', badgeBg: '#8F1346' },
    { id: 'prof_park', sheetNo: '02', axisKey: 'fashion', name: '박스타일 교수', role: '뷰티 · 룩 조합 & 미학 심사', icon: '[02]', badgeBg: '#147B8C' },
    { id: 'prof_lee', sheetNo: '03', axisKey: 'bond', name: '이교감 교수', role: '캐릭터 서사 · 교감 깊이 심사', icon: '[03]', badgeBg: '#2C2339' }
  ];

  const GrowthEngine = {
    // 3도형 속성 상성 (원 > 네모 > 세모 > 원)
    getShapeAffinity: function (attShape, defShape) {
      const a = attShape || 'circle';
      const d = defShape || 'circle';
      if ((a === 'circle' && d === 'square') || (a === 'square' && d === 'triangle') || (a === 'triangle' && d === 'circle')) {
        return { mult: 1.18, relation: 'adv', label: '상성 유리!' };
      }
      if ((a === 'square' && d === 'circle') || (a === 'triangle' && d === 'square') || (a === 'circle' && d === 'triangle')) {
        return { mult: 0.90, relation: 'dis', label: '상성 불리' };
      }
      return { mult: 1.0, relation: 'neutral', label: '' };
    },

    evaluateMakeupQuality: function (mk) {
      const m = mk || defaultMakeupState();
      const activeCats = [
        m.eyeshadow ? `eye:${m.eyeshadow}:${m.eyeshadowColor || ''}` : '',
        m.blush ? `blush:${m.blush}:${m.blushColor || ''}` : '',
        m.lip ? `lip:${m.lip}:${m.lipColor || ''}` : '',
        m.lashes ? `lash:${m.lashes}` : '',
        (m.stickers && m.stickers.length) ? `stk:${[...m.stickers].sort().join(',')}` : '',
        (m.accessories && m.accessories.length) ? `acc:${[...m.accessories].sort().join(',')}` : ''
      ].filter(Boolean);
      const colorsUsed = new Set([
        m.eyeshadow ? m.eyeshadowColor : '',
        m.blush ? m.blushColor : '',
        m.lip ? m.lipColor : ''
      ].filter(Boolean));
      return {
        coverage: activeCats.length, // 0..6
        colorVariety: colorsUsed.size,
        sig: activeCats.join('|') || 'EMPTY_MK'
      };
    },

    evaluateDressQuality: function (dr) {
      const d = dr || defaultDressState();
      const parts = [];
      let coverage = 0;
      const colorsUsed = new Set();
      if (d.onepiece) {
        coverage += 2; // 원피스는 상하의 동시 커버
        parts.push(`onepiece:${d.onepiece.id}:${d.onepiece.color || ''}`);
        if (d.onepiece.color) colorsUsed.add(d.onepiece.color);
      } else {
        if (d.top) {
          coverage += 1;
          parts.push(`top:${d.top.id}:${d.top.color || ''}`);
          if (d.top.color) colorsUsed.add(d.top.color);
        }
        if (d.bottom) {
          coverage += 1;
          parts.push(`bottom:${d.bottom.id}:${d.bottom.color || ''}`);
          if (d.bottom.color) colorsUsed.add(d.bottom.color);
        }
      }
      ['outer', 'accessory', 'etc'].forEach(k => {
        if (d[k]) {
          coverage += 1;
          parts.push(`${k}:${d[k].id}:${d[k].color || ''}`);
          if (d[k].color) colorsUsed.add(d[k].color);
        }
      });
      return {
        coverage, // 0..5
        colorVariety: colorsUsed.size,
        sig: parts.join('|') || 'EMPTY_DR'
      };
    },

    // 비공개 포토존 대결 지표 기록 -> localStorage 저장 & 교수님 심사 반영
    // (1) 3D 착시 유지율 -> 김조형(조형), (2) 스포트라이트 점유율 × 매거진 시너지 -> 박스타일(스타일), (3) 플래시/관중 호응 -> 이교감(교감)
    recordPhotozoneOutcome: function ({ artId, won, accuracyScore, illusionRetentionPct, spotlightHoldPct, spotlightSynergyPct, flashesCount, crowdReactionScore }) {
      const g = getHiddenGrowth(artId);
      const illusionPct = Math.max(0, Math.min(100, Math.round(
        illusionRetentionPct !== undefined ? illusionRetentionPct : (accuracyScore || 0)
      )));
      const synPct = Math.max(0, Math.min(100, Math.round(
        spotlightSynergyPct !== undefined ? spotlightSynergyPct : (spotlightHoldPct || 0)
      )));
      const flashes = Math.max(0, Math.round(flashesCount || 0));
      const crowdVal = Math.max(0, Math.min(100, Math.round(
        crowdReactionScore !== undefined ? crowdReactionScore : (flashes * 12 + (won ? 20 : 6))
      )));

      const sculptGain = Math.min(30, (won ? 10 : 3) + Math.round(illusionPct * 0.20));
      const styleGain = Math.min(26, (won ? 6 : 2) + Math.round(synPct * 0.18));
      const charmGain = Math.min(24, (won ? 5 : 2) + Math.round(crowdVal * 0.14) + Math.min(8, flashes));

      g.combat = Math.min(100, Math.round((g.combat || 0) + sculptGain));
      g.fashion = Math.min(100, Math.round((g.fashion || 0) + styleGain));
      g.bond = Math.min(100, Math.round((g.bond || 0) + charmGain));

      g.battleCount = (g.battleCount || 0) + 1;
      g.photoCount = (g.photoCount || 0) + 1;
      if (won) {
        g.battleWins = (g.battleWins || 0) + 1;
        g.photoWins = (g.photoWins || 0) + 1;
      }
      g.photoLastWon = !!won;
      g.photoLastIllusionPct = illusionPct;
      g.photoBestIllusionPct = Math.max(g.photoBestIllusionPct || 0, illusionPct);
      g.photoBestAccuracy = Math.max(g.photoBestAccuracy || 0, Math.round(accuracyScore || illusionPct));
      g.photoLastSpotlightPct = synPct;
      g.photoBestSpotlightPct = Math.max(g.photoBestSpotlightPct || 0, synPct);
      g.photoTotalFlashes = (g.photoTotalFlashes || 0) + flashes;
      g.photoBestCrowdScore = Math.max(g.photoBestCrowdScore || 0, crowdVal);

      persistState();
      this.refreshDebugPanel();
      return { won, illusionPct, synPct, flashes, crowdVal };
    },

    recordBattleOutcome: function ({ artId, won }) {
      return this.recordPhotozoneOutcome({
        artId,
        won,
        accuracyScore: won ? 75 : 40,
        spotlightHoldPct: won ? 65 : 35,
        flashesCount: won ? 5 : 2
      });
    },

    recordFashionActivity: function ({ artId, kind, lookId, trigger }) {
      const custom = getCustomization(artId);
      const g = custom.hiddenGrowth;

      if (kind === 'magazine') {
        if (!Array.isArray(g.seenMagazineLooks)) g.seenMagazineLooks = [];
        const look = getMagazineLook(lookId || custom.magazineLookId);
        if (!look) {
          this.refreshDebugPanel();
          return { balanced: false, novel: false, hint: '오른쪽 잡지 표지 하나 뜯어서 입혀 보슈!' };
        }
        const isSameAsLast = g.lastFashionLookId === look.id;
        const isNovel = !g.seenMagazineLooks.includes(look.id);
        let gain = 0;
        if (trigger === 'pose') {
          gain = 2;
        } else if (isNovel) {
          gain = 26;
          g.seenMagazineLooks.push(look.id);
        } else if (!isSameAsLast) {
          gain = 8;
        } else {
          gain = 2;
        }
        g.lastFashionLookId = look.id;
        g.fashion = Math.min(100, Math.round((g.fashion || 0) + gain));
        persistState();
        this.refreshDebugPanel();
        return {
          balanced: true,
          novel: isNovel,
          hint: isNovel
            ? `'${look.title}' 옷을 걸치니 때깔이 아주 곱구먼유!`
            : `'${look.title}' 맵시가 몸에 딱 들어맞는구먼유!`
        };
      }

      const isMakeup = kind === 'makeup';
      const q = isMakeup ? this.evaluateMakeupQuality(custom.makeup) : this.evaluateDressQuality(custom.dress);

      if (q.coverage === 0) {
        this.refreshDebugPanel();
        return { balanced: false, novel: false, hint: '이것저것 걸쳐서 맵시를 내 보슈!' };
      }

      const lastKey = isMakeup ? 'lastFashionMakeupSig' : 'lastFashionDressSig';
      const seenKey = isMakeup ? 'seenMakeupSigs' : 'seenDressSigs';
      const seen = g[seenKey];
      const isSameAsLast = g[lastKey] === q.sig;
      const isNovel = !seen.includes(q.sig);
      const isBalanced = q.coverage >= (isMakeup ? 4 : 3) && q.colorVariety >= 2;

      let gain = 0;
      if (trigger === 'save') {
        const base = 6;
        const balanceBonus = q.coverage >= (isMakeup ? 4 : 4) ? 8 : (q.coverage === 3 ? 4 : (q.coverage >= 2 ? 2 : 0));
        const colorBonus = q.colorVariety >= 3 ? 3 : (q.colorVariety === 2 ? 1 : 0);
        const noveltyBonus = isNovel ? 6 : (isSameAsLast ? 1 : 3);
        gain = base + balanceBonus + colorBonus + noveltyBonus;
      } else {
        // 'apply' / 'preset'
        if (isSameAsLast) {
          this.refreshDebugPanel();
          return { balanced: isBalanced, novel: false, hint: '' };
        }
        const base = q.coverage >= 2 ? 3 : 2;
        const balanceBonus = isBalanced ? 3 : (q.coverage === 3 ? 1 : 0);
        const noveltyBonus = isNovel ? 3 : 1;
        gain = base + balanceBonus + noveltyBonus;
      }

      g[lastKey] = q.sig;
      if (isNovel) {
        seen.push(q.sig);
        if (seen.length > 36) seen.shift();
      }
      g.fashion = Math.min(100, Math.round(g.fashion + gain));
      persistState();
      this.refreshDebugPanel();

      let hint = '산뜻한 스타일 변화가 멋지게 스며들었어요!';
      if (isBalanced && isNovel) {
        hint = '여러 부위와 컬러를 조화롭게 맞춘 새로운 스타일링! 패션 감각이 크게 피어났어요!';
      } else if (isSameAsLast && trigger === 'save') {
        hint = '깔끔하게 저장되었어요! 새로운 소품이나 다른 컬러 조합을 시도해보면 더욱 다채로워져요!';
      } else if (!isBalanced) {
        hint = '다른 부위 포인트도 함께 조합하면 한결 완성도 높은 룩이 될 거예요!';
      }
      return { balanced: isBalanced, novel: isNovel, hint };
    },

    recordTalkStep: function ({ artId, delta, step, totalSteps, score }) {
      const g = getHiddenGrowth(artId);
      const base = 3;
      const empathyBonus = delta >= 11 ? 10 : (delta >= 6 ? 6 : (delta > 0 ? 3 : 0));
      let completionBonus = 0;
      if (step >= totalSteps) {
        g.talkSessionsCompleted = (g.talkSessionsCompleted || 0) + 1;
        if (score >= 70) completionBonus = 5;
      }
      const gain = delta <= 0 ? 1 : (base + empathyBonus + completionBonus);

      g.bond = Math.min(100, Math.round(g.bond + gain));
      g.talkStepsCompleted = (g.talkStepsCompleted || 0) + 1;
      persistState();
      this.refreshDebugPanel();

      if (delta >= 11) return '진심 어린 한마디에 1970년 구들장처럼 마음이 뜨끈해졌구먼유!';
      if (delta >= 6) return '정겨운 얘기 덕분에 주인님이랑 한결 가까워졌구먼유!';
      if (delta <= 0) return '조금 쑥스럽지만 주인님 속마음은 잘 알겠구먼유.';
      return '오손도손 말벗이 되어 주시니 참 좋구먼유.';
    },

    getEvaluationNumbers: function (artId) {
      const g = getHiddenGrowth(artId);
      const combat = Math.min(100, Math.max(0, Math.round(g.combat || 0)));
      const fashion = Math.min(100, Math.max(0, Math.round(g.fashion || 0)));
      const bond = Math.min(100, Math.max(0, Math.round(g.bond || 0)));
      const total = combat + fashion + bond;
      const min = Math.min(combat, fashion, bond);
      const max = Math.max(combat, fashion, bond);
      const avg = total / 3;
      const spread = max - min;
      return { combat, fashion, bond, total, min, max, avg, spread };
    },

    evaluateExhibitionAward: function (artId) {
      const art = getAllAvailableMongmongs().find(a => a.id === artId) || getSelectedArtwork();
      const s = this.getEvaluationNumbers(art.id);
      const name = art.title || '몽몽이';

      // 등수 판정 기준 (종합 + 균형도 반영)
      let rank = 'third';
      if ((s.combat >= 52 && s.fashion >= 52 && s.bond >= 52 && s.avg >= 60 && s.spread <= 36) || s.min >= 66) {
        rank = 'first';
      } else if (s.total >= 115 && (s.avg >= 40 || s.max >= 58)) {
        rank = 'second';
      } else if (s.total < 42 && s.max < 28) {
        rank = 'last';
      }

      const axes = [
        { key: 'combat', label: '전투 퍼포먼스', val: s.combat },
        { key: 'fashion', label: '패션 & 스타일', val: s.fashion },
        { key: 'bond', label: '교감 & 유대감', val: s.bond }
      ];
      const sortedAxes = [...axes].sort((a, b) => b.val - a.val);
      const strongest = sortedAxes[0];
      const weakest = sortedAxes[2];

      const tierLevel = (val) => (val >= 58 ? 'high' : (val >= 28 ? 'mid' : 'low'));
      const cLv = tierLevel(s.combat);
      const fLv = tierLevel(s.fashion);
      const bLv = tierLevel(s.bond);
      const g = getHiddenGrowth(art.id);
      const sculptProf = getSculptSystemProfile(art);
      const hasPhotoWin = (g.photoWins || 0) > 0;
      const bestIllusion = g.photoBestIllusionPct || g.photoBestAccuracy || 0;
      const lastIllusion = g.photoLastIllusionPct || bestIllusion;
      const hasPlayedPhoto = (g.photoCount || 0) > 0;
      const collapsedTo2D = hasPlayedPhoto && lastIllusion < 45;
      const highIllusion = bestIllusion >= 62;
      const highSpot = (g.photoBestSpotlightPct || 0) >= 56;
      const highFlash = (g.photoTotalFlashes || 0) >= 6 || (g.photoBestCrowdScore || 0) >= 60;

      const equippedLook = getMagazineLook(getCustomization(art.id).magazineLookId);
      const lookTag = equippedLook ? `'${equippedLook.index} [${equippedLook.title}]'` : '매거진 콜라주 룩';
      const critiques = {
        prof_kim: (cLv === 'high' && !collapsedTo2D)
          ? (highIllusion || hasPhotoWin
            ? `플래시 세례가 쏟아지는 가운데서도 ${sculptProf.overlapPct}% 겹침 비율과 135° 그림자 착시가 흐트러짐 없이 완벽한 3D 입체감을 유지했습니다. 단위 도형들의 깊이 위계가 살아 있어 평면에서 공간으로 튀어나오는 조형 설득력이 대단하군요. ${hasPhotoWin ? '시선강탈 무대에서 라이벌을 평면 종이로 압도한 무대 장악력 또한 단연 돋보였습니다.' : '반복 크기 편차와 모서리 음영 처리까지 전시작으로 손색없는 완성도입니다.'}`
            : `${sculptProf.shapeLabel}의 모듈 반복과 ${sculptProf.overlapPct}% 겹침 구조가 빚어낸 조형 밀도가 매우 탄탄합니다. 135° 기준 조명 아래에서도 각 파츠의 앞뒤 거리감이 또렷하게 분리되어 흔들림 없는 입체 비례를 보여주었습니다. 기본 도형만으로 이만큼 구조적인 공간감을 끌어낸 점이 인상적입니다.`)
          : (collapsedTo2D
            ? `시선강탈 무대에서 조명 각도가 흔들리자 겹침 레이어가 평면 도형으로 납작하게 눌러앉아 조형 밀도가 크게 떨어졌습니다. ${sculptProf.overlapPct}% 겹침 구조 자체의 잠재력은 나쁘지 않으니 기본 비례를 한 번 더 다듬어 보세요. 다음에는 135° 황금 조명 타이밍을 지켜 그림자 깊이를 끝까지 방어해 보길 바랍니다.`
            : (cLv === 'mid'
              ? `기본적인 ${sculptProf.shapeLabel} 반복과 ${sculptProf.overlapPct}% 겹침 골격은 안정적으로 잡혀 있습니다. 다만 시선강탈 무대에서 135° 황금 조명 각도를 맞춰 3D 그림자 깊이를 끝까지 유지하는 조형 지구력이 조금 아쉽네요. 레이어 편차와 포토존 실전 감각을 보완하면 훨씬 입체적인 작품으로 도약할 것입니다.`
              : `모듈 골격의 출발은 좋지만, 시선강탈 무대 경험이 적어 조명 변화에 대응하는 3D 깊이감이 아직 충분히 드러나지 않았습니다. 평면 도형들이 서로 기대어 입체로 솟아오르려면 135° 셔터 타이밍 훈련이 더 필요합니다. 놀이터에서 입체 착시 감각을 단련한 뒤 다시 무대에 세워 보세요.`)),
        prof_park: fLv === 'high'
          ? (highSpot
            ? `135° 스포트라이트 점유율과 ${lookTag}의 조화가 시너지를 내며 런웨이 화보 한 장면을 그대로 옮겨놓은 듯 빛났습니다. 종이 콜라주 의상의 실루엣과 기하 모듈의 색감 대비가 정교하게 맞물려 미술관 걸작 같은 균형감을 보여주었군요. 레트로 펄프 감성을 가장 세련되게 소화한 스타일링입니다.`
            : `${lookTag}의 에디토리얼 레이어드 균형이 전시 화보처럼 매우 정교하게 떨어졌습니다. 종이 질감의 액세서리와 기하 조형 컬러가 서로 부딪치지 않고 세련된 레트로 룩을 완성했네요. 조형에 패션 서사를 입히는 감각이 심사위원단의 시선을 단번에 사로잡았습니다.`)
          : (fLv === 'mid'
            ? `개성 있는 ${lookTag} 포인트 연출로 전체 분위기는 제법 살려냈습니다. 하지만 매거진 스타일링의 다양한 코디 조각을 조금 더 과감하게 겹쳐 입고 스포트라이트까지 끌어오면 화보 완성도가 훨씬 높아질 겁니다. 의상과 소품의 색 대비를 조금 더 선명하게 정리해 보세요.`
            : `아직 스타일링의 흔적이 거의 보이지 않아 무대 조명 아래서 실루엣이 다소 단조롭고 허전하게 느껴집니다. 매거진 스타일링에서 1970년대 화보 스크랩 코디를 직접 찢어 입혀 주면 캐릭터의 개성이 즉시 살아날 거예요. 의상과 스포트라이트 연출을 함께 챙겨 다시 도전해 보길 바랍니다.`),
        prof_lee: bLv === 'high'
          ? (highFlash
            ? `파파라치의 잦은 플래시 세례와 관중들의 뜨거운 환호 속에서도 주인장과의 깊은 신뢰를 바탕으로 당당한 카리스마를 뿜어냈습니다. 1970년의 아날로그 종이 감성과 3026년의 생동감이 표정 하나하나에 고스란히 살아 숨 쉬고 있네요. 관객과 감정을 주고받는 무대 매너가 정말 감동적이었습니다.`
            : `눈빛과 미소에 주인장과 함께 쌓아 온 다정한 교감의 시간이 그대로 배어 있습니다. '${name}'이(가) 단순한 조형물을 넘어 무대 위에서 살아 호흡하는 존재처럼 느껴졌어요. 천 년의 시간을 건너온 따뜻한 서사가 심사위원의 마음까지 깊이 울렸습니다.`)
          : (bLv === 'mid'
            ? `작품이 품은 따뜻한 온기는 어느 정도 전해지지만, 무대 위에서 감정을 더 크게 표현하는 여유는 아직 조금 부족해 보입니다. 대화하기 살롱에서 더 진솔한 이야기를 나누고 시선강탈 무대에서도 관중과 당당히 호응해 보세요. 그러면 표정과 동작에 훨씬 생생한 매력이 깃들 것입니다.`
            : `표정과 몸짓에서 주인장과의 교감이 아직 어색하고 긴장한 기색이 남아 있습니다. 무대 점수 이전에 대화하기 공간에서 먼저 차분히 마음을 열어 주는 시간이 꼭 필요해 보여요. 서로 충분히 친해진 뒤 다시 무대에 오르면 관중을 끌어당기는 스타성이 자연스럽게 살아날 것입니다.`)
      };

      const rankConfig = {
        first: {
          rank: 'first',
          rankLabel: '1등 · 대상 (우승)',
          awardTitle: '[대상] MONGMONG-ISM 그랑프리 대상',
          badgeBg: '#D6AC4E',
          badgeColor: '#3A332C',
          accentHex: '#8F1346',
          sfx: 'ceremonyWin',
          mood: 'maxjoy',
          isEyeSmile: true,
          summary: `세 교수님 만장일치! 포토존 무대 장악력·패션 스타일·깊은 유대감이 완벽한 삼위일체를 이룬 최고 완성작입니다.`,
          charQuote: `아이고메 주인님!! 1970년 종이 쪼가리가 3026년에서 1등 대상을 다 타 먹었구먼유! 세상에서 제일 고마운 우리 주인님 덕분이지유!`
        },
        second: {
          rank: 'second',
          rankLabel: '2등 · 최우수상',
          awardTitle: '[최우수] MONGMONG-ISM 최우수 예술상',
          badgeBg: '#2D4F73',
          badgeColor: '#FFFFFF',
          accentHex: '#2D4F73',
          sfx: 'ceremonyMid',
          mood: 'excited',
          isEyeSmile: true,
          summary: `전반적인 역량과 존재감이 아주 뛰어나지만, '${strongest.label}'에 비해 '${weakest.label}' 분야를 조금만 더 보완하면 대상이 눈앞입니다!`,
          charQuote: `어이구, 2등 최우수상이라니 경사로구먼유! 부족하다는 '${weakest.label}' 몫까지 더 닦아 놓으면 다음엔 기어이 대상도 타겠지유!`
        },
        third: {
          rank: 'third',
          rankLabel: '3등 · 장려상',
          awardTitle: '[장려] MONGMONG-ISM 기대주 장려상',
          badgeBg: '#356B5F',
          badgeColor: '#FFFFFF',
          accentHex: '#356B5F',
          sfx: 'ceremonyMid',
          mood: 'happy',
          isEyeSmile: false,
          summary: `기본적인 성장의 싹이 예쁘게 자리 잡았어요. 세 영역 중 아직 빈틈이 있는 '${weakest.label}'을(를) 고르게 채워보면 훨씬 눈부신 도약이 가능합니다!`,
          charQuote: `3등 장려상도 감지덕지여유! 주인님이랑 놀이터에서 좀 더 노닥거리며 '${weakest.label}' 채우면 다음번엔 때깔이 더 고와질 거구먼유.`
        },
        last: {
          rank: 'last',
          rankLabel: '꼴찌 · 분발 특별상',
          awardTitle: '[새싹] MONGMONG-ISM 내일의 새싹상',
          badgeBg: '#3A332C',
          badgeColor: '#F6EFE0',
          accentHex: '#3A332C',
          sfx: 'ceremonyLow',
          mood: 'gloomy',
          isEyeSmile: false,
          summary: `아직 본격적인 육성 없이 무대에 올라와 잠재력이 잠들어 있어요! 놀이터의 시선강탈·스타일링·대화하기를 두루 경험하고 다시 도전해 주세요.`,
          charQuote: `아이고메, 주인님... 아직 몸도 덜 풀고 무대에 섰더니 꼴찌를 해버렸구먼유. 광장에 나가서 나 좀 더 근사하게 키워 주슈!`
        }
      };

      const cfg = rankConfig[rank];
      return {
        ...cfg,
        art,
        name,
        strongestLabel: strongest.label,
        weakestLabel: weakest.label,
        critiques,
        statsSnapshot: s
      };
    },

    // 화면에 수치를 직접 띄우지 않고, 말투·상태 배지·오라 연출로만 성장감을 전달
    getGrowthProfile: function (artId) {
      const s = this.getEvaluationNumbers(artId);
      let badgeLabel = 'MY MONGMONG · 새싹 조형';
      let auraTier = 0;
      let hubGreet = '어이구, 우리 주인님 솜씨가 갈수록 물이 오르구먼유! 화보도 찍고 노닥거리면서 나 좀 더 근사하게 키워 주슈.';
      let exhibitionSub = '놀이터의 시선강탈·스타일링·대화로 성장한 몽몽이를 교수님들께 선보이세요!';
      let isReady = false;

      if ((s.combat >= 52 && s.fashion >= 52 && s.bond >= 52 && s.avg >= 60 && s.spread <= 36) || s.min >= 66) {
        badgeLabel = 'MY MONGMONG · 전시회 대상 유망주';
        auraTier = 3;
        isReady = true;
        hubGreet = '아이고 주인님! 덩치도 멋도 마음씨도 아주 꽉꽉 채웠구먼유! 이제 교수님들 앞에 서서 상장 한 번 타 봅시다유!';
        exhibitionSub = '모든 준비가 무르익었어요! 지금 바로 전시회에서 대상에 도전해 보세요!';
      } else if (s.total >= 115) {
        badgeLabel = 'MY MONGMONG · 눈부신 상승세';
        auraTier = 2;
        hubGreet = s.min < 35
          ? `어이구 많이 자랐구먼유! 허나 ${s.combat === s.min ? '포토존 시선강탈' : (s.fashion === s.min ? '거울 앞 멋 부리기' : '마주 앉은 두런두런 수다')}이(가) 쪼금 더 아쉽잖유.`
          : '어이구, 우리 주인님 솜씨가 갈수록 물이 오르구먼유! 화보도 찍고 노닥거리면서 나 좀 더 근사하게 키워 주슈.';
        exhibitionSub = '꽤 멋지게 자랐어요! 부족한 부분을 더 채우거나 전시회 심사를 받아볼까요?';
      } else if (s.total >= 42) {
        badgeLabel = 'MY MONGMONG · 성장의 싹';
        auraTier = 1;
        hubGreet = '어이구, 우리 주인님 솜씨가 갈수록 물이 오르구먼유! 화보도 찍고 노닥거리면서 나 좀 더 근사하게 키워 주슈.';
      }

      return { badgeLabel, auraTier, isReady, hubGreet, exhibitionSub };
    },

    debugInspect: function (artId) {
      const art = artId ? (getAllAvailableMongmongs().find(a => a.id === artId) || getSelectedArtwork()) : getSelectedArtwork();
      const evalRes = this.evaluateExhibitionAward(art.id);
      const report = {
        artId: art.id,
        title: art.title || '몽몽이',
        combat: evalRes.statsSnapshot.combat,
        fashion: evalRes.statsSnapshot.fashion,
        bond: evalRes.statsSnapshot.bond,
        total: evalRes.statsSnapshot.total,
        avg: Math.round(evalRes.statsSnapshot.avg * 10) / 10,
        spread: evalRes.statsSnapshot.spread,
        predictedRank: evalRes.rankLabel
      };
      if (typeof console !== 'undefined' && console.table) {
        console.log('[MONGMONG Hidden Growth Debug]', report);
      }
      return report;
    },

    toggleDebugPanel: function (forceState) {
      const el = document.getElementById('worldGrowthDebugPanel');
      if (!el) return;
      const next = typeof forceState === 'boolean' ? forceState : !el.classList.contains('visible');
      el.classList.toggle('visible', next);
      el.setAttribute('aria-hidden', String(!next));
      if (next) this.refreshDebugPanel();
    },

    refreshDebugPanel: function () {
      if (typeof MongmongWorld !== 'undefined' && MongmongWorld.syncGrowthAtmosphere) {
        MongmongWorld.syncGrowthAtmosphere(STATE_STORE.selectedArtId);
      }
      const el = document.getElementById('worldGrowthDebugPanel');
      if (!el || !el.classList.contains('visible')) return;
      const r = this.debugInspect(STATE_STORE.selectedArtId);
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="color: #D8B052;">🧪 HIDDEN GROWTH (DEV ONLY)</strong>
          <button type="button" onclick="MongmongWorld.Growth.toggleDebugPanel(false)" style="background:none;border:none;color:#FFF;cursor:pointer;font-weight:900;">✕</button>
        </div>
        <div>대상: <b>${r.title}</b></div>
        <div>⚔️ 전투(combat): <b>${r.combat}</b> / 100</div>
        <div>👗 패션(fashion): <b>${r.fashion}</b> / 100</div>
        <div>💬 유대감(bond): <b>${r.bond}</b> / 100</div>
        <div style="margin-top:4px;border-top:1px solid rgba(255,255,255,0.2);padding-top:4px;">
          합계 ${r.total} · 편차 ${r.spread} → <b style="color:#356B5F;">${r.predictedRank}</b>
        </div>
      `;
    }
  };

  function getAllAvailableMongmongs() {
    const userList = (typeof MuseumStorage !== 'undefined') ? MuseumStorage.getAll() : [];
    return userList.length > 0 ? userList : [FALLBACK_CHALLENGERS[0]];
  }

  function getSelectedArtwork() {
    const list = getAllAvailableMongmongs();
    let found = list.find(a => a.id === STATE_STORE.selectedArtId);
    if (!found) {
      found = list[0];
      STATE_STORE.selectedArtId = found.id;
    }
    return found;
  }

  function getPartnerCandidates(excludeId) {
    const userOthers = ((typeof MuseumStorage !== 'undefined') ? MuseumStorage.getAll() : []).filter(a => a.id !== excludeId);
    return [...userOthers, ...FALLBACK_CHALLENGERS.filter(n => n.id !== excludeId)];
  }

  function shadeHex(hex, factor) {
    const clean = (hex || '#322942').replace('#', '');
    const r = Math.min(255, Math.max(0, Math.round((parseInt(clean.slice(0, 2), 16) || 0) * factor)));
    const g = Math.min(255, Math.max(0, Math.round((parseInt(clean.slice(2, 4), 16) || 0) * factor)));
    const b = Math.min(255, Math.max(0, Math.round((parseInt(clean.slice(4, 6), 16) || 0) * factor)));
    return `rgb(${r},${g},${b})`;
  }

  function drawShape2D(ctx, shape, x, y, size) {
    ctx.beginPath();
    if (shape === 'square') {
      ctx.rect(x - size * 0.5, y - size * 0.5, size, size);
    } else if (shape === 'triangle') {
      const h = size * 0.866;
      ctx.moveTo(x, y - h * 0.58);
      ctx.lineTo(x - size * 0.5, y + h * 0.42);
      ctx.lineTo(x + size * 0.5, y + h * 0.42);
      ctx.closePath();
    } else {
      ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    }
  }

  /* ── 7규칙 기하학 입체 조형 UI 박스 SVG 생성기 (상태창 & 하단 행동 명령창용) ──
     원/사각/삼각 10개 이상 반복, 40–85% 겹침, 30–115% 크기 편차,
     135도 빛 방향 80% 그림자 + 3–15% 흰색 하이라이트 + 12% 음영 도형 */
  function buildSculpturalBoxSVG(variant, width, height) {
    const shapes = [];
    const pad = 14;
    const W = width + pad * 2;
    const H = height + pad * 2;
    const lightX = -0.707, lightY = -0.707; // 135° (좌상단)
    const shadX = 0.707, shadY = 0.707;    // 우하단 80% 그림자

    const cfg = variant === 'rival'
      ? { baseCols: ['#E7BEAC', '#322942', '#117EAD', '#8F1346', '#1FAB95'], perimeterCount: 14, seedShift: 11 }
      : (variant === 'player'
        ? { baseCols: ['#1FAB95', '#8F1346', '#117EAD', '#322942', '#E7BEAC'], perimeterCount: 15, seedShift: 27 }
        : { baseCols: ['#322942', '#8F1346', '#117EAD', '#1FAB95', '#E7BEAC'], perimeterCount: 20, seedShift: 43 });

    // 박스 외곽을 따라 반복·겹침 배치 (크기 30%~115%, 겹침 40%~85%)
    for (let i = 0; i < cfg.perimeterCount; i++) {
      const frac = i / cfg.perimeterCount;
      const perim = (width + height) * 2;
      let d = (frac * perim + cfg.seedShift * 7) % perim;
      let cx, cy;
      if (d < width) { cx = pad + d; cy = pad + 4; }
      else if (d < width + height) { cx = pad + width - 4; cy = pad + (d - width); }
      else if (d < width * 2 + height) { cx = pad + width - (d - width - height); cy = pad + height - 4; }
      else { cx = pad + 4; cy = pad + height - (d - width * 2 - height); }

      const kind = variant === 'rival'
        ? (i % 3 === 0 ? 'circle' : (i % 3 === 1 ? 'square' : 'triangle'))
        : (variant === 'player'
          ? (i % 2 === 0 ? 'circle' : 'triangle')
          : (i % 3 === 0 ? 'square' : 'circle'));
      const sizeScale = 0.35 + ((i * 37 + cfg.seedShift) % 80) / 100; // 0.35 ~ 1.15
      const baseR = 26 * sizeScale;
      const col = cfg.baseCols[i % cfg.baseCols.length];
      const sideCol = shadeHex(col, 0.56);
      const hlR = Math.max(2.5, baseR * (0.08 + (i % 5) * 0.015));

      const emitShape = (sh, x, y, r, fill, op = 1) => {
        if (sh === 'square') {
          return `<rect x="${(x - r).toFixed(1)}" y="${(y - r).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 2).toFixed(1)}" rx="3" fill="${fill}" fill-opacity="${op}"/>`;
        } else if (sh === 'triangle') {
          const p1 = `${x.toFixed(1)},${(y - r * 1.15).toFixed(1)}`;
          const p2 = `${(x - r).toFixed(1)},${(y + r * 0.85).toFixed(1)}`;
          const p3 = `${(x + r).toFixed(1)},${(y + r * 0.85).toFixed(1)}`;
          return `<polygon points="${p1} ${p2} ${p3}" fill="${fill}" fill-opacity="${op}"/>`;
        }
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${op}"/>`;
      };

      // 80% 그림자 + 입체 두께 측면 + 본체 + 3~15% 하이라이트
      shapes.push(emitShape(kind, cx + shadX * 6.5, cy + shadY * 7.5, baseR, '#1A1526', '0.80'));
      shapes.push(emitShape(kind, cx + shadX * 2.8, cy + shadY * 3.2, baseR, sideCol, '1'));
      shapes.push(emitShape(kind, cx, cy, baseR, col, '1'));
      shapes.push(emitShape(kind, cx + lightX * baseR * 0.42, cy + lightY * baseR * 0.42, hlR, '#FFFFFF', '0.94'));
      if (i % 2 === 0) {
        shapes.push(emitShape(kind, cx + shadX * baseR * 0.42, cy + shadY * baseR * 0.42, Math.max(2.5, baseR * 0.12), '#322942', '1'));
      }
    }

    return `<svg class="sculpt-geom-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${shapes.join('')}</svg>`;
  }

  // ── 공통 3D 미술관 동일 조형 렌더러 (공유 오프스크린 WebGLRenderer + 실시간 3D 움직임/메이크업/의상 합성) ──
  const World3DRenderer = {
    renderer: null,
    scene: null,
    camera: null,
    rigCache: {},
    sizePx: 820,

    ensureInit: function () {
      if (this.renderer) return true;
      if (typeof THREE === 'undefined' || typeof threeEngine === 'undefined') return false;
      try {
        if (!threeEngine.sharedUnitGeoms) threeEngine.initSharedGeoms();
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
        this.renderer.setPixelRatio(1);
        this.renderer.setSize(this.sizePx, this.sizePx, false);
        this.renderer.setClearColor(0x000000, 0);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 45);
        this.camera.position.set(0, 0, 5.4);
        this.camera.lookAt(0, 0, 0);
        return true;
      } catch (e) {
        return false;
      }
    },

    makeSegSignature: function (artData, segments, charData) {
      return `${artData.id || 'cur'}_${segments.length}_${charData.shapeType || ''}_${charData.lightAngleDeg || 135}_${JSON.stringify(charData.partColors || {})}_${JSON.stringify(charData.customColors || [])}_${JSON.stringify(charData.unitColorOverrides || {})}_${charData.faceMode || ''}_${JSON.stringify(charData.face || {})}_${JSON.stringify(charData.faceTransform || {})}`;
    },

    buildRig: function (artData, segments, charData) {
      const layout = threeEngine.computeCharacterLayout(segments, charData);
      const rad = ((charData.lightAngleDeg || 135) * Math.PI) / 180;
      const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
      const shadowDir = { x: -lightDir.x, y: -lightDir.y };

      const root = new THREE.Group();
      const partsMap = {
        head: new THREE.Group(),
        torso: new THREE.Group(),
        arm_l1: new THREE.Group(),
        arm_r1: new THREE.Group(),
        arm_l2: new THREE.Group(),
        arm_r2: new THREE.Group(),
        tail: new THREE.Group()
      };
      Object.values(partsMap).forEach(g => root.add(g));

      const castShadows = [];
      const illusionUnits = [];
      const partBoxes3D = {
        all: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity },
        head: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity },
        torso: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity },
        arm_r2: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity }
      };
      const expand3D = (b, x, y, z, r) => {
        if (x - r < b.minX) b.minX = x - r;
        if (x + r > b.maxX) b.maxX = x + r;
        if (y - r < b.minY) b.minY = y - r;
        if (y + r > b.maxY) b.maxY = y + r;
        if (z - r < b.minZ) b.minZ = z - r;
        if (z + r > b.maxZ) b.maxZ = z + r;
      };

      segments.forEach((seg, sIdx) => {
        const x3d = (seg.x - layout.boxMidX) * layout.worldScale;
        const y3d = -(seg.y - layout.boxMidY) * layout.worldScale;
        const partName = seg.part || 'torso';
        const depthNorm = THREE.MathUtils.clamp(((seg.depth || 1.0) - 0.6) / 0.85, 0, 1);
        // 머리 그룹이 몸통·팔·꼬리 최대 Z보다 항상 앞쪽에 위치하도록 계층별 Z 분리
        let zPop = 0.06 + depthNorm * 0.14;
        if (partName === 'tail') zPop = -0.04 + depthNorm * 0.11;
        else if (partName.startsWith('arm_')) zPop = 0.10 + depthNorm * 0.13;
        else if (partName === 'head') zPop = 0.36 + depthNorm * 0.20;

        const s3d = Math.max(0.08, (seg.size || 40) * layout.worldScale);
        const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;
        const thickness = 0.052 + (sIdx % 4) * 0.011;
        const hex = seg.hex || '#8F1346';

        const unit = threeEngine.createGeometricUnit(seg.shape || 'circle', s3d, hex, thickness, hlRatio, lightDir, shadowDir, false, false);
        unit.position.set(x3d, y3d, zPop);

        // 뒤통수/백뷰에서도 고유 컬러 + 측면 음영이 선명히 보이도록 백 캡 명도 보정 & 그림자/하이라이트/본체 레이어 태깅
        const backMat = new THREE.MeshBasicMaterial({ color: threeEngine.shadeHexColor(hex, 0.84) });
        let shMesh = null;
        let bodyMesh = null;
        let hlMesh = null;
        let baseThickness = thickness;
        unit.children.forEach((ch, ci) => {
          if (ci === 0 && ch.material && ch.material.opacity === 0.8) {
            shMesh = ch;
            ch.userData.baseShadowZ = ch.position.z;
            castShadows.push(ch);
          } else if (ch.userData && ch.userData.isExtrudedBody) {
            bodyMesh = ch;
            baseThickness = ch.userData.baseThickness || thickness;
            if (Array.isArray(ch.material)) {
              if (ch.material.length === 3) ch.material[2] = backMat;
              else if (ch.material.length === 6) ch.material[5] = backMat;
            }
          } else if (ch.userData && ch.userData.isHighlight) {
            hlMesh = ch;
          }
        });
        illusionUnits.push({
          unit, shMesh, bodyMesh, hlMesh, baseThickness,
          unitSize: s3d, baseX: 0, baseY: 0, baseZ: zPop,
          partName, isHead: partName === 'head'
        });

        if (partName.startsWith('arm_l1')) partsMap.arm_l1.add(unit);
        else if (partName.startsWith('arm_r1')) partsMap.arm_r1.add(unit);
        else if (partName.startsWith('arm_l2')) partsMap.arm_l2.add(unit);
        else if (partName.startsWith('arm_r2')) partsMap.arm_r2.add(unit);
        else if (partName === 'tail') partsMap.tail.add(unit);
        else if (partName === 'head') partsMap.head.add(unit);
        else partsMap.torso.add(unit);

        expand3D(partBoxes3D.all, x3d, y3d, zPop, s3d * 0.5);
        if (partBoxes3D[partName]) expand3D(partBoxes3D[partName], x3d, y3d, zPop, s3d * 0.5);
      });

      if (partBoxes3D.torso.minX === Infinity) partBoxes3D.torso = { ...partBoxes3D.all };
      if (partBoxes3D.head.minX === Infinity) partBoxes3D.head = { ...partBoxes3D.all };

      // 관절(팔·다리·꼬리·머리) 피벗을 몸통과 맞닿은 근위점으로 재정렬 -> 런웨이 포즈 회전 시 몸에서 떨어지지 않음
      const tcxPivot = (partBoxes3D.torso.minX + partBoxes3D.torso.maxX) * 0.5;
      const tcyPivot = (partBoxes3D.torso.minY + partBoxes3D.torso.maxY) * 0.5;
      const partPivots = {};
      ['head', 'torso', 'arm_l1', 'arm_r1', 'arm_l2', 'arm_r2', 'tail'].forEach(pk => {
        const g = partsMap[pk];
        if (!g || g.children.length === 0) {
          partPivots[pk] = { x: 0, y: 0, z: 0 };
          return;
        }
        let bestX = g.children[0].position.x;
        let bestY = g.children[0].position.y;
        if (pk !== 'torso') {
          let bestDist = Infinity;
          g.children.forEach(ch => {
            const dx = ch.position.x - tcxPivot;
            const dy = ch.position.y - tcyPivot;
            const d = dx * dx + dy * dy;
            if (d < bestDist) {
              bestDist = d;
              bestX = ch.position.x;
              bestY = ch.position.y;
            }
          });
        } else {
          bestX = tcxPivot;
          bestY = tcyPivot;
        }
        g.children.forEach(ch => {
          ch.position.x -= bestX;
          ch.position.y -= bestY;
        });
        g.position.set(bestX, bestY, 0);
        partPivots[pk] = { x: bestX, y: bestY, z: 0 };
      });
      illusionUnits.forEach(u => {
        u.baseX = u.unit.position.x;
        u.baseY = u.unit.position.y;
        u.baseZ = u.unit.position.z;
      });

      // 규칙 7: 12% 어두운 명암 강조 도형 10개 (머리보다 앞쪽을 침범하지 않도록 Z 제한)
      threeEngine.appendDarkShadingUnits(segments, layout, lightDir, shadowDir, partsMap.torso, [], false);
      partsMap.torso.children.forEach(ch => {
        if (ch.userData && ch.userData.originalZ !== undefined && ch.position.z === ch.userData.originalZ) {
          ch.position.z = Math.min(0.26, Math.max(0.04, ch.userData.originalZ * 1.4));
          ch.position.x -= partPivots.torso.x;
          ch.position.y -= partPivots.torso.y;
        }
      });

      // 얼굴 + 메이크업 통합 512x512 3D 텍스처 플레인 (몸통·팔·머리 최대 Z보다 항상 앞쪽 배치)
      const faceCanvas = document.createElement('canvas');
      faceCanvas.width = 512;
      faceCanvas.height = 512;
      const faceCtx = faceCanvas.getContext('2d');
      const faceTex = new THREE.CanvasTexture(faceCanvas);
      faceTex.minFilter = THREE.LinearFilter;
      faceTex.magFilter = THREE.LinearFilter;

      const fx3d = ((layout.headCenterPos.x + (layout.ft ? layout.ft.offsetX : 0)) - layout.boxMidX) * layout.worldScale - partPivots.head.x;
      const fy3d = -((layout.headCenterPos.y + (layout.ft ? layout.ft.offsetY : 0)) - layout.boxMidY) * layout.worldScale - partPivots.head.y;
      let maxHeadZPop = 0.52;
      partsMap.head.children.forEach(ch => {
        if (ch.position.z > maxHeadZPop) maxHeadZPop = ch.position.z;
      });
      const basePlane = Math.max(0.32, layout.cSize * 0.28 * layout.worldScale) * ((layout.ft && layout.ft.scale) || 1.0);
      const texExpand = 1.42;
      const faceMat = new THREE.MeshBasicMaterial({
        map: faceTex,
        transparent: true,
        opacity: 0.99,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });
      const faceZ = maxHeadZPop + 0.095;
      const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(basePlane * texExpand, basePlane * texExpand), faceMat);
      faceMesh.position.set(fx3d, fy3d, faceZ);
      faceMesh.renderOrder = 60;
      partsMap.head.add(faceMesh);

      return {
        sig: this.makeSegSignature(artData, segments, charData),
        root,
        partsMap,
        partPivots,
        castShadows,
        illusionUnits,
        layout,
        lightDir,
        shadowDir,
        partBoxes3D,
        fx3d,
        fy3d,
        faceZ,
        currentFaceZ: faceZ,
        faceCanvas,
        faceCtx,
        faceTex,
        faceMesh,
        texExpand,
        lastFaceKey: ''
      };
    },

    updateFaceTexture: function (rig, charData, makeup, opts) {
      const mouthQ = Math.round((opts.mouthOpenRatio || 0) * 10);
      const isSmile = !!opts.isEyeSmile;
      const mood = opts.dateMood || '';
      const magLookId = opts.magazineLookId || '';
      const faceKey = `${isSmile}_${mouthQ}_${mood}_${magLookId}_${charData.faceMode || ''}_${JSON.stringify(makeup || {})}_${JSON.stringify(charData.face || {})}`;
      if (rig.lastFaceKey === faceKey) return;
      rig.lastFaceKey = faceKey;

      const fctx = rig.faceCtx;
      fctx.clearRect(0, 0, 512, 512);
      const padScale = 2 / rig.texExpand; // 512x512 안에서 중앙 256/1.42 영역 기준으로 여유 공간 확보
      const cxLog = 256 / padScale;
      const cyLog = 256 / padScale;
      const eyeSpacing = 46 * ((charData.faceTransform && charData.faceTransform.eyeSpacing) || 1.0);

      let faceDrawData = charData;
      let effectiveSmile = isSmile;
      if (mood) {
        const moodFace = { ...(charData.face || {}) };
        if (mood === 'excited' || mood === 'happy' || mood === 'maxjoy') { effectiveSmile = true; moodFace.mouth = 'smile'; }
        else if (mood === 'shy') { moodFace.eye = 'sparkle'; moodFace.mouth = 'blush'; }
        else if (mood === 'surprised') { moodFace.mouth = 'surprised'; }
        else if (mood === 'flustered') { moodFace.mouth = 'zigzag'; }
        else if (mood === 'gloomy') { moodFace.eye = 'dreamy'; moodFace.mouth = 'sad'; }
        faceDrawData = { ...charData, face: moodFace };
      }

      const anchorsLocal = {
        fx: cxLog,
        fy: cyLog,
        fScale: 1.0,
        eyeSpacing,
        eyeY: cyLog - 22,
        cheekY: cyLog + 2,
        mouthY: cyLog + 48
      };

      fctx.save();
      fctx.scale(padScale, padScale);
      if (magLookId) drawMagazineFacePre(fctx, anchorsLocal, magLookId);
      else if (makeup) drawMakeupPreFace(fctx, anchorsLocal, makeup);

      if (charData.faceMode === 'doodle' && charData.doodleDataUrl && !mood) {
        if (!renderMongmongOnCanvas._doodleCache) renderMongmongOnCanvas._doodleCache = {};
        let img = renderMongmongOnCanvas._doodleCache[charData.doodleDataUrl];
        if (!img) {
          img = new Image();
          img.onload = () => { rig.lastFaceKey = ''; };
          img.src = charData.doodleDataUrl;
          renderMongmongOnCanvas._doodleCache[charData.doodleDataUrl] = img;
        }
        if (img.complete) fctx.drawImage(img, cxLog - 128, cyLog - 128, 256, 256);
      } else if (typeof threeEngine !== 'undefined' && threeEngine.drawPresetFaceOnCtx) {
        threeEngine.drawPresetFaceOnCtx(fctx, faceDrawData, cxLog, cyLog, 1.0, effectiveSmile, opts.mouthOpenRatio || 0);
      }

      if (magLookId) drawMagazineFacePost(fctx, anchorsLocal, magLookId);
      else if (makeup) drawMakeupPostFace(fctx, anchorsLocal, makeup);
      fctx.restore();
      rig.faceTex.needsUpdate = true;
    },

    render: function (canvas, artData, opts, charData, segments, dress, makeup) {
      if (!this.ensureInit()) return null;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      const cacheId = artData.id || '_preview';
      const sig = this.makeSegSignature(artData, segments, charData);
      let rig = this.rigCache[cacheId];
      if (!rig || rig.sig !== sig) {
        rig = this.buildRig(artData, segments, charData);
        this.rigCache[cacheId] = rig;
      }

      const aspect = w / Math.max(1, h);
      const renderW = Math.min(1280, Math.max(400, Math.round(w)));
      const renderH = Math.min(960, Math.max(400, Math.round(h)));
      if (this._lastRW !== renderW || this._lastRH !== renderH) {
        this.renderer.setSize(renderW, renderH, false);
        this._lastRW = renderW;
        this._lastRH = renderH;
      }
      if (Math.abs(this.camera.aspect - aspect) > 0.001) {
        this.camera.aspect = aspect;
        this.camera.updateProjectionMatrix();
      }

      while (this.scene.children.length > 0) this.scene.remove(this.scene.children[0]);
      this.scene.add(rig.root);

      const zoom = opts.zoom || 1.0;
      const camZ = 5.4 / zoom;
      const visH = 2 * camZ * Math.tan((17 * Math.PI) / 180);
      const visW = visH * aspect;
      let camTargetY = 0;
      if (opts.focusFace && rig.layout.headCenterPos) {
        const head3dY = -(rig.layout.headCenterPos.y - rig.layout.boxMidY) * rig.layout.worldScale;
        camTargetY = head3dY - (0.5 - (opts.faceTargetYFrac || 0.52)) * visH;
      }
      this.camera.position.set(0, camTargetY, camZ);
      this.camera.lookAt(0, camTargetY, 0);
      this.camera.updateMatrixWorld(true);

      const isBackView = !!opts.backView;
      const t = opts.animTime !== undefined ? opts.animTime : (performance.now() * 0.001);
      const act = charData.action || 'flying';
      const bobY = ((opts.offsetY || 0) / h) * -visH + (opts.bobAmp === 0 ? 0 : Math.sin(t * 2.2) * (opts.bobAmp || 0.032));
      const shiftX = ((opts.offsetX || 0) / w) * visW;

      // 백뷰/프론트뷰 3D 회전 & 관절 모션 (하이패션 에디토리얼 포즈 지원 + 3D 미술관 입체 움직임)
      const pv = rig.partPivots || {};
      ['head', 'torso', 'arm_l1', 'arm_r1', 'arm_l2', 'arm_r2', 'tail'].forEach(pk => {
        const g = rig.partsMap[pk];
        if (!g) return;
        const bp = pv[pk] || { x: 0, y: 0, z: 0 };
        g.position.set(bp.x, bp.y, bp.z);
        g.rotation.set(0, 0, 0);
      });
      rig.root.rotation.set(0, 0, 0);

      const fashionPose = opts.fashionPose ? (FASHION_POSES[opts.fashionPose] || FASHION_POSES.runway_hip) : null;

      if (fashionPose && !isBackView) {
        const sway = Math.sin(t * 2.1) * 0.04;
        const armBreath = Math.sin(t * 2.6) * 0.05;
        rig.root.rotation.y = fashionPose.rootY + sway;
        rig.root.rotation.z = fashionPose.rootZ;
        rig.root.rotation.x = 0.04 + Math.cos(t * 1.4) * 0.02;
        rig.partsMap.torso.rotation.z = fashionPose.torsoZ;
        rig.partsMap.head.rotation.z = fashionPose.headZ + Math.sin(t * 1.7) * 0.03;
        rig.partsMap.arm_l1.rotation.z = fashionPose.armL1Z + armBreath;
        rig.partsMap.arm_l2.rotation.z = fashionPose.armL2Z - armBreath * 0.7;
        rig.partsMap.arm_r1.rotation.z = fashionPose.armR1Z - armBreath;
        rig.partsMap.arm_r2.rotation.z = fashionPose.armR2Z + armBreath * 0.7;
        rig.partsMap.tail.rotation.z = fashionPose.tailZ + Math.sin(t * 2.3) * 0.08;
      } else if (opts.disableMotion) {
        rig.root.rotation.set(isBackView ? 0.08 : 0.04, isBackView ? Math.PI - 0.36 : 0.22, 0);
      } else {
        const amp = 0.85;
        if (act === 'flying') {
          const flap = Math.sin(t * 3.2) * 0.14 * amp;
          rig.partsMap.arm_l1.rotation.z = THREE.MathUtils.clamp(0.06 + flap, -0.10, 0.22);
          rig.partsMap.arm_r1.rotation.z = THREE.MathUtils.clamp(-0.06 - flap, -0.22, 0.10);
          rig.partsMap.arm_l2.rotation.z = THREE.MathUtils.clamp(flap * 0.65, -0.14, 0.18);
          rig.partsMap.arm_r2.rotation.z = THREE.MathUtils.clamp(-flap * 0.65, -0.18, 0.14);
          rig.partsMap.tail.rotation.z = Math.cos(t * 2.3) * 0.08 * amp;
        } else if (act === 'eating') {
          const headBase = pv.head ? pv.head.y : 0;
          rig.partsMap.head.position.y = headBase + Math.sin(t * 5.0) * 0.022 * amp;
          const bArm = Math.sin(t * 4.2) * 0.11 * amp;
          rig.partsMap.arm_l1.rotation.z = THREE.MathUtils.clamp(0.06 + bArm, -0.08, 0.20);
          rig.partsMap.arm_r1.rotation.z = THREE.MathUtils.clamp(-0.06 - bArm, -0.20, 0.08);
        } else {
          rig.partsMap.arm_l1.rotation.z = THREE.MathUtils.clamp(0.08 + Math.cos(t * 2.2) * 0.14 * amp, -0.08, 0.24);
          rig.partsMap.arm_r1.rotation.z = THREE.MathUtils.clamp(-0.08 - Math.sin(t * 2.2) * 0.14 * amp, -0.24, 0.08);
          rig.partsMap.tail.rotation.z = Math.sin(t * 1.8) * 0.12 * amp;
        }
        if (isBackView) {
          rig.root.rotation.y = Math.PI - 0.36 + Math.sin(t * 1.25) * 0.14;
          rig.root.rotation.x = 0.08 + Math.cos(t * 0.95) * 0.04;
        } else {
          const rotAmp = opts.rotAmp !== undefined ? opts.rotAmp : 0.26;
          rig.root.rotation.y = Math.sin(t * 0.92) * rotAmp;
          rig.root.rotation.x = Math.cos(t * 0.70) * (rotAmp * 0.24);
        }
      }
      rig.root.position.set(shiftX, bobY, 0);

      // 2D-to-3D 입체 착시 물리 연출 + 머리·얼굴 그룹이 항상 몸통·팔보다 앞쪽 Z 유지
      const ill = opts.illusionState || null;
      let activeFaceZ = rig.faceZ;
      if (rig.illusionUnits && rig.illusionUnits.length > 0) {
        if (ill) {
          const depthPop = Math.max(0.04, Math.min(2.2, ill.depthPopScale !== undefined ? ill.depthPopScale : 1.0));
          const spread = Math.max(0.92, Math.min(1.18, ill.layerSpread !== undefined ? ill.layerSpread : 1.0));
          const shOp = Math.max(0.05, Math.min(0.96, ill.shadowOpacity !== undefined ? ill.shadowOpacity : 0.80));
          const shDist = Math.max(0.28, Math.min(1.90, ill.shadowDistMult !== undefined ? ill.shadowDistMult : 1.0));
          const lDeg = ill.lightAngleDeg !== undefined ? ill.lightAngleDeg : (charData.lightAngleDeg || 135);
          const lRad = (lDeg * Math.PI) / 180;
          const dlx = Math.cos(lRad), dly = Math.sin(lRad);
          const dsx = -dlx, dsy = -dly;
          let maxBodyFrontZ = -Infinity;
          let maxHeadFrontZ = -Infinity;
          const updateUnitIllusion = (u, minZFloor) => {
            let zVal = u.baseZ * depthPop;
            if (minZFloor !== undefined && zVal < minZFloor) zVal = minZFloor;
            u.unit.position.set(u.baseX * spread, u.baseY * spread, zVal);
            const curThick = Math.max(0.002, u.baseThickness * depthPop);
            if (u.bodyMesh) u.bodyMesh.scale.z = curThick;
            if (u.shMesh) {
              u.shMesh.material.opacity = shOp;
              u.shMesh.position.set(dsx * u.unitSize * 0.12 * shDist, dsy * u.unitSize * 0.12 * shDist, -curThick * 0.5 - 0.008);
            }
            if (u.hlMesh) {
              u.hlMesh.position.set(dlx * u.unitSize * 0.30, dly * u.unitSize * 0.30, curThick * 0.5 + 0.004);
            }
            return zVal + curThick * 0.5;
          };
          rig.illusionUnits.forEach(u => {
            if (!u.isHead) {
              const fz = updateUnitIllusion(u);
              if (fz > maxBodyFrontZ) maxBodyFrontZ = fz;
            }
          });
          if (!isFinite(maxBodyFrontZ)) maxBodyFrontZ = 0.06;
          const headFloorZ = maxBodyFrontZ + 0.045 * Math.max(0.35, depthPop);
          rig.illusionUnits.forEach(u => {
            if (u.isHead) {
              const fz = updateUnitIllusion(u, headFloorZ);
              if (fz > maxHeadFrontZ) maxHeadFrontZ = fz;
            }
          });
          if (!isFinite(maxHeadFrontZ)) maxHeadFrontZ = headFloorZ + 0.06;
          activeFaceZ = maxHeadFrontZ + 0.065 * Math.max(0.45, Math.min(1.5, depthPop));
          if (depthPop < 0.28) {
            rig.root.rotation.y *= 0.14;
            rig.root.scale.set(0.96, 0.90, 0.16);
          } else if (depthPop > 1.18) {
            rig.root.scale.set(1.03, 1.03, 1.06 + Math.min(0.32, (depthPop - 1.18) * 0.36));
          } else {
            rig.root.scale.set(1, 1, 1);
          }
        } else {
          rig.illusionUnits.forEach(u => {
            u.unit.position.set(u.baseX, u.baseY, u.baseZ);
            if (u.bodyMesh) u.bodyMesh.scale.z = u.baseThickness;
            if (u.shMesh) {
              u.shMesh.material.opacity = 0.80;
              u.shMesh.position.set(rig.shadowDir.x * u.unitSize * 0.12, rig.shadowDir.y * u.unitSize * 0.12, -u.baseThickness * 0.5 - 0.008);
            }
            if (u.hlMesh) {
              u.hlMesh.position.set(rig.lightDir.x * u.unitSize * 0.30, rig.lightDir.y * u.unitSize * 0.30, u.baseThickness * 0.5 + 0.004);
            }
          });
          rig.root.scale.set(1, 1, 1);
        }
      }
      rig.currentFaceZ = activeFaceZ;
      if (rig.faceMesh) {
        rig.faceMesh.position.z = activeFaceZ;
      }
      rig.root.updateMatrixWorld(true);

      // 백뷰 시 그림자 레이어가 등을 가리지 않도록 반대 Z축으로 배치
      rig.castShadows.forEach(sh => {
        if (sh.userData.baseShadowZ !== undefined) {
          sh.position.z = isBackView ? Math.abs(sh.userData.baseShadowZ) : sh.userData.baseShadowZ;
        }
      });

      rig.faceMesh.visible = !isBackView;
      if (!isBackView) {
        this.updateFaceTexture(rig, charData, makeup, opts);
      }

      // 3D 좌표를 2D 캔버스 픽셀 좌표로 투영 (의상/날개/바닥 그림자 동기화용)
      const proj = (x, y, z, partGroup) => {
        const v = new THREE.Vector3(x, y, z);
        if (partGroup) partGroup.localToWorld(v);
        else rig.root.localToWorld(v);
        v.project(this.camera);
        return { x: (0.5 + v.x * 0.5) * w, y: (0.5 - v.y * 0.5) * h };
      };

      const hb = rig.partBoxes3D.head;
      const tb = rig.partBoxes3D.torso;
      const ab = rig.partBoxes3D.all;
      const hpv = pv.head || { x: 0, y: 0, z: 0 };
      const tpv = pv.torso || { x: 0, y: 0, z: 0 };
      const apv2 = pv.arm_r2 || { x: 0, y: 0, z: 0 };
      const headCenterPt = proj(rig.fx3d, rig.fy3d, rig.currentFaceZ || rig.faceZ, rig.partsMap.head);
      const headTopPt = proj((hb.minX + hb.maxX) * 0.5 - hpv.x, hb.maxY - hpv.y, 0.2, rig.partsMap.head);
      const torsoLPt = proj(tb.minX - tpv.x, (tb.minY + tb.maxY) * 0.5 - tpv.y, 0.2, rig.partsMap.torso);
      const torsoRPt = proj(tb.maxX - tpv.x, (tb.minY + tb.maxY) * 0.5 - tpv.y, 0.2, rig.partsMap.torso);
      const torsoTPt = proj((tb.minX + tb.maxX) * 0.5 - tpv.x, tb.maxY - tpv.y, 0.2, rig.partsMap.torso);
      const torsoBPt = proj((tb.minX + tb.maxX) * 0.5 - tpv.x, tb.minY - tpv.y, 0.2, rig.partsMap.torso);
      const allBPt = proj((ab.minX + ab.maxX) * 0.5, ab.minY, 0.2, rig.root);
      const ab2 = rig.partBoxes3D.arm_r2;
      const armR2Pt = isFinite(ab2.minX)
        ? proj((ab2.minX + ab2.maxX) * 0.5 - apv2.x, (ab2.minY + ab2.maxY) * 0.5 - apv2.y, 0.2, rig.partsMap.arm_r2)
        : proj(tb.maxX - tpv.x, (tb.minY + tb.maxY) * 0.5 - tpv.y, 0.2, rig.partsMap.torso);

      const torsoCX = (torsoLPt.x + torsoRPt.x) * 0.5;
      const torsoCY = (torsoTPt.y + torsoBPt.y) * 0.5;
      const torsoW = Math.max(52, Math.abs(torsoRPt.x - torsoLPt.x));
      const torsoH = Math.max(52, Math.abs(torsoBPt.y - torsoTPt.y));
      const unitPxApprox = Math.min(w, h) * 0.305 * zoom;
      const planePx = Math.max(0.32, rig.layout.cSize * 0.28 * rig.layout.worldScale) * unitPxApprox * ((rig.layout.ft && rig.layout.ft.scale) || 1.0);
      const fScale = planePx / 256;
      const eyeSpacing = 46 * ((charData.faceTransform && charData.faceTransform.eyeSpacing) || 1.0) * fScale;

      const anchors = {
        fx: headCenterPt.x,
        fy: headCenterPt.y,
        fScale,
        eyeSpacing,
        eyeY: headCenterPt.y - 22 * fScale,
        cheekY: headCenterPt.y + 2 * fScale,
        mouthY: headCenterPt.y + 48 * fScale,
        headTop: headTopPt.y,
        headW: Math.max(54, torsoW * 0.9),
        headCX: headCenterPt.x,
        headCY: headCenterPt.y,
        torsoCX,
        torsoCY,
        torsoW,
        torsoH,
        neckY: Math.max(headCenterPt.y + 38 * fScale, torsoTPt.y + torsoH * 0.14),
        waistY: torsoTPt.y + torsoH * 0.64,
        armR2X: isFinite(armR2Pt.x) ? armR2Pt.x : (torsoCX + torsoW * 0.66),
        armR2Y: isFinite(armR2Pt.y) ? armR2Pt.y : torsoCY,
        lightDir: rig.lightDir,
        shadowDir: rig.shadowDir,
        backView: isBackView
      };

      // 1. 발밑 바닥 그림자 + 성장 오라(간접 피드백) + 정면 날개 (캐릭터 뒤 레이어)
      if (opts.growthAuraTier && opts.growthAuraTier > 0) {
        const tier = opts.growthAuraTier;
        const pulse = 1 + Math.sin(t * 2.8) * 0.05;
        const baseR = Math.min(w, h) * (0.28 + tier * 0.04) * pulse;
        ctx.save();
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, baseR * 0.25, w * 0.5, h * 0.5, baseR);
        grad.addColorStop(0, tier >= 3 ? 'rgba(255, 202, 58, 0.28)' : (tier === 2 ? 'rgba(31, 171, 149, 0.20)' : 'rgba(231, 190, 172, 0.16)'));
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, baseR, 0, Math.PI * 2);
        ctx.fill();
        if (tier >= 2) {
          const stars = tier >= 3 ? 6 : 3;
          for (let si = 0; si < stars; si++) {
            const ang = t * 0.8 + (si * Math.PI * 2) / stars;
            const sx = w * 0.5 + Math.cos(ang) * baseR * 0.86;
            const sy = h * 0.48 + Math.sin(ang) * baseR * 0.72;
            ctx.fillStyle = si % 2 === 0 ? '#FFCA3A' : '#1FAB95';
            ctx.beginPath();
            ctx.arc(sx, sy, tier >= 3 ? 6 : 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
      if (opts.showGroundShadow) {
        ctx.save();
        ctx.fillStyle = 'rgba(50, 41, 66, 0.18)';
        ctx.beginPath();
        ctx.ellipse(w * 0.5 + (opts.offsetX || 0), Math.min(h - 18, allBPt.y + 14), torsoW * 0.72, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (!isBackView && dress && dress.etc && dress.etc.id === 'wings') {
        drawDimensionalWings(ctx, torsoCX, torsoCY - torsoH * 0.08, torsoW, dress.etc.color || '#E7BEAC', rig.shadowDir);
      }

      // 2. 실제 3D 미술관 WebGL 조형 본체 + 얼굴·메이크업 합성
      this.renderer.render(this.scene, this.camera);
      ctx.drawImage(this.renderer.domElement, 0, 0, w, h);

      // 3. 매거진 종이 콜라주 의상/모자/소품 OR 기존 의상 + 액세서리
      if (opts.magazineLookId) {
        drawMagazineLookCollageOverlay(ctx, anchors, opts.magazineLookId);
      } else if (dress) {
        drawDimensionalGarmentsOverlay(ctx, anchors, dress);
        if (isBackView && dress.etc && dress.etc.id === 'wings') {
          drawDimensionalWings(ctx, torsoCX, torsoCY - torsoH * 0.08, torsoW, dress.etc.color || '#E7BEAC', rig.shadowDir);
        }
        drawDimensionalAccOverlay(ctx, anchors, dress);
      }

      if (!isBackView && opts.dateMood) {
        if (opts.dateMood === 'shy' || opts.dateMood === 'excited' || opts.dateMood === 'maxjoy') {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 132, 162, 0.45)';
          ctx.beginPath();
          ctx.ellipse(anchors.fx - eyeSpacing * 1.08, anchors.cheekY + 6 * fScale, 20 * fScale, 11 * fScale, 0, 0, Math.PI * 2);
          ctx.ellipse(anchors.fx + eyeSpacing * 1.08, anchors.cheekY + 6 * fScale, 20 * fScale, 11 * fScale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (opts.dateMood === 'flustered') {
          ctx.save();
          const sx = anchors.fx + eyeSpacing * 1.45, sy = anchors.eyeY - 18 * fScale;
          ctx.fillStyle = '#117EAD'; ctx.strokeStyle = '#322942'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy - 14 * fScale);
          ctx.quadraticCurveTo(sx + 10 * fScale, sy, sx, sy + 12 * fScale);
          ctx.quadraticCurveTo(sx - 10 * fScale, sy, sx, sy - 14 * fScale);
          ctx.fill(); ctx.stroke();
          ctx.restore();
        } else if (opts.dateMood === 'gloomy') {
          ctx.save();
          ctx.strokeStyle = '#117EAD'; ctx.lineWidth = 3;
          for (let i = 0; i < 3; i++) {
            const gx = anchors.fx + eyeSpacing * 1.15 + i * 10 * fScale;
            ctx.beginPath();
            ctx.moveTo(gx, anchors.headTop + 12 * fScale);
            ctx.lineTo(gx, anchors.headTop + 38 * fScale);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      return anchors;
    }
  };

  // ── 공통 100% 원본 몽몽이 렌더러 + 메이크업 + 그림자/입체 음영 의상 (3D 우선 · 폴백 2D) ──
  function renderMongmongOnCanvas(canvas, artData, opts = {}) {
    if (!canvas || !artData) return null;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const charData = artData.characterData || artData;
    const segments = (typeof generateCharacterSegments === 'function')
      ? generateCharacterSegments(charData, false)
      : (charData.segments || []);
    if (!segments || segments.length === 0) return null;

    const custom = opts.custom || (artData.id ? getCustomization(artData.id) : null);
    const dress = opts.dress !== undefined ? opts.dress : (custom ? custom.dress : null);
    const makeup = opts.makeup !== undefined ? opts.makeup : (custom ? custom.makeup : null);
    const magLookId = opts.magazineLookId !== undefined ? opts.magazineLookId : (custom ? custom.magazineLookId : null);
    const effectiveOpts = { ...opts, magazineLookId: magLookId };
    if (!effectiveOpts.fashionPose && STATE_STORE.mode === 'styling' && custom && custom.magazineLookId && custom.fashionPose) {
      effectiveOpts.fashionPose = custom.fashionPose;
    }

    if (!effectiveOpts.force2D) {
      const res3D = World3DRenderer.render(canvas, artData, effectiveOpts, charData, segments, dress, makeup);
      if (res3D) return res3D;
    }

    const layout = threeEngine.computeCharacterLayout(segments, charData);
    const zoom = opts.zoom || 1.0;
    const unitPx = Math.min(w, h) * 0.305 * zoom;
    const cx = w * 0.5 + (opts.offsetX || 0);
    let cy = h * 0.5 + (opts.offsetY || 0);
    if (opts.focusFace && layout.headCenterPos) {
      cy = h * (opts.faceTargetYFrac || 0.52) - (layout.headCenterPos.y - layout.boxMidY) * layout.worldScale * unitPx + (opts.offsetY || 0);
    }

    const isBackView = !!opts.backView;
    const toPxX = (sx) => isBackView
      ? (cx - (sx - layout.boxMidX) * layout.worldScale * unitPx)
      : (cx + (sx - layout.boxMidX) * layout.worldScale * unitPx);
    const toPxY = (sy) => cy + (sy - layout.boxMidY) * layout.worldScale * unitPx;
    const toPxS = (ss) => Math.max(0.08, (ss || 40) * layout.worldScale) * unitPx;

    const ill = opts.illusionState || null;
    const rad = (((ill && ill.lightAngleDeg !== undefined) ? ill.lightAngleDeg : (charData.lightAngleDeg || 135)) * Math.PI) / 180;
    const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
    const shadowDir = { x: -lightDir.x, y: -lightDir.y };
    const illDepthPop = ill ? Math.max(0.05, Math.min(2.0, ill.depthPopScale !== undefined ? ill.depthPopScale : 1.0)) : 1.0;
    const illSpread = ill ? Math.max(0.92, Math.min(1.18, ill.layerSpread !== undefined ? ill.layerSpread : 1.0)) : 1.0;
    const illShadowOp = ill ? Math.max(0.05, Math.min(0.96, ill.shadowOpacity !== undefined ? ill.shadowOpacity : 0.80)) : 0.80;
    const illShadowDist = ill ? Math.max(0.28, Math.min(1.90, ill.shadowDistMult !== undefined ? ill.shadowDistMult : 1.0)) : 1.0;

    const partBounds = {
      all: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
      head: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
      torso: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
      arm_r2: { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
    };
    const expandBox = (b, px, py, ps) => {
      const r = ps * 0.5;
      if (px - r < b.minX) b.minX = px - r;
      if (px + r > b.maxX) b.maxX = px + r;
      if (py - r < b.minY) b.minY = py - r;
      if (py + r > b.maxY) b.maxY = py + r;
    };

    const spreadX = (x) => cx + (x - cx) * illSpread;
    const spreadY = (y) => cy + (y - cy) * illSpread * (illDepthPop < 0.25 ? 0.92 : 1.0);

    // 백뷰(뒷모습)에서는 깊이 순서를 반전하고, 정면에서는 머리 파츠가 항상 몸통·팔보다 마지막(최상위)에 그려지도록 보장
    const partDrawOrder = (part) => {
      if (!part || part === 'torso') return 1;
      if (part === 'tail') return 0;
      if (part.startsWith('arm_')) return 2;
      if (part === 'head') return 3;
      return 1;
    };
    const sortedSegs = [...segments].sort((a, b) => {
      if (isBackView) return (b.depth || 1) - (a.depth || 1);
      const pa = partDrawOrder(a.part);
      const pb = partDrawOrder(b.part);
      if (pa !== pb) return pa - pb;
      return (a.depth || 1) - (b.depth || 1);
    });
    sortedSegs.forEach(seg => {
      const px = spreadX(toPxX(seg.x));
      const py = spreadY(toPxY(seg.y));
      const ps = toPxS(seg.size);
      expandBox(partBounds.all, px, py, ps);
      if (seg.part === 'head') expandBox(partBounds.head, px, py, ps);
      else if (seg.part === 'torso') expandBox(partBounds.torso, px, py, ps);
      else if (seg.part === 'arm_r2') expandBox(partBounds.arm_r2, px, py, ps);
    });

    if (partBounds.torso.minX === Infinity) partBounds.torso = { ...partBounds.all };
    if (partBounds.head.minX === Infinity) partBounds.head = { ...partBounds.all };

    const torsoCX = (partBounds.torso.minX + partBounds.torso.maxX) * 0.5;
    const torsoCY = (partBounds.torso.minY + partBounds.torso.maxY) * 0.5;
    const torsoW = Math.max(54, partBounds.torso.maxX - partBounds.torso.minX);
    const torsoH = Math.max(54, partBounds.torso.maxY - partBounds.torso.minY);

    // 전신 구도 발밑 은은한 그림자
    if (opts.showGroundShadow) {
      ctx.save();
      ctx.fillStyle = `rgba(50, 41, 66, ${(0.18 * Math.min(1.5, Math.max(0.25, illShadowOp))).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cx, Math.min(h - 18, partBounds.all.maxY + 14), torsoW * 0.72, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 0. ETC 날개류 (천사/악마/요정 날개: 정면에서는 등 뒤, 뒷모습에서는 등 위로)
    if (!isBackView && dress && dress.etc && ['wings', 'devil_wings', 'fairy_wings'].includes(dress.etc.id)) {
      drawDimensionalWings(ctx, torsoCX, torsoCY - torsoH * 0.08, torsoW, dress.etc.color || '#E7BEAC', shadowDir, dress.etc.id);
    }

    // 1. 7단계 기하학 원본 캐릭터 레이어 (형태/색상/겹침/실시간 그림자 불투명도/3-15% 하이라이트)
    sortedSegs.forEach((seg, sIdx) => {
      const px = spreadX(toPxX(seg.x));
      const py = spreadY(toPxY(seg.y));
      const ps = toPxS(seg.size);
      const shape = seg.shape || 'circle';
      const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;
      const segColor = isBackView ? shadeHex(seg.hex || '#8F1346', 0.90) : (seg.hex || '#8F1346');

      ctx.save();
      ctx.fillStyle = `rgba(26, 21, 38, ${illShadowOp.toFixed(2)})`;
      drawShape2D(ctx, shape, px + shadowDir.x * ps * 0.12 * illShadowDist, py - shadowDir.y * ps * 0.12 * illShadowDist, ps);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = segColor;
      drawShape2D(ctx, shape, px, py, ps);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      drawShape2D(ctx, shape, px + lightDir.x * ps * 0.30, py - lightDir.y * ps * 0.30, ps * hlRatio);
      ctx.fill();
      ctx.restore();
    });

    // 규칙 7: 어두운 12% 명암 보강 10개
    const ranked = segments
      .map(seg => ({
        seg,
        proj: (seg.x - layout.boxMidX) * lightDir.x + (-(seg.y - layout.boxMidY)) * lightDir.y
      }))
      .sort((a, b) => a.proj - b.proj);
    for (let i = 0; i < Math.min(10, ranked.length); i++) {
      const ref = ranked[i].seg;
      const rx = toPxX(ref.x);
      const ry = toPxY(ref.y);
      const rs = toPxS(ref.size);
      ctx.save();
      ctx.fillStyle = '#322942';
      drawShape2D(ctx, ref.shape || 'circle', rx + shadowDir.x * rs * 0.30, ry - shadowDir.y * rs * 0.30, rs * 0.12);
      ctx.fill();
      ctx.restore();
    }

    // 2. 원본 이목구비 + 메이크업 + 의상 (옷 아래 몽몽이 위로 떨어지는 입체 그림자 & 볼륨)
    const fx = toPxX(layout.headCenterPos.x + layout.ft.offsetX);
    const fy = toPxY(layout.headCenterPos.y + layout.ft.offsetY);
    const planePx = Math.max(0.32, layout.cSize * 0.28 * layout.worldScale) * unitPx * (layout.ft.scale || 1.0);
    const fScale = planePx / 256;
    const eyeSpacing = 46 * ((charData.faceTransform && charData.faceTransform.eyeSpacing) || 1.0) * fScale;
    const eyeY = fy - 22 * fScale;
    const cheekY = fy + 2 * fScale;
    const mouthY = fy + 48 * fScale;

    const anchors = {
      fx, fy, fScale, eyeSpacing, eyeY, cheekY, mouthY,
      headTop: partBounds.head.minY,
      headW: Math.max(54, partBounds.head.maxX - partBounds.head.minX),
      headCX: (partBounds.head.minX + partBounds.head.maxX) * 0.5,
      headCY: (partBounds.head.minY + partBounds.head.maxY) * 0.5,
      torsoCX, torsoCY, torsoW, torsoH,
      neckY: Math.max(fy + 38 * fScale, partBounds.torso.minY + torsoH * 0.14),
      waistY: partBounds.torso.minY + torsoH * 0.64,
      armR2X: partBounds.arm_r2.maxX !== -Infinity ? partBounds.arm_r2.maxX : (torsoCX + torsoW * 0.66),
      armR2Y: partBounds.arm_r2.maxY !== -Infinity ? (partBounds.arm_r2.minY + partBounds.arm_r2.maxY) * 0.5 : torsoCY,
      lightDir, shadowDir,
      backView: isBackView
    };

    if (dress) {
      drawDimensionalGarmentsOverlay(ctx, anchors, dress);
    }

    if (isBackView) {
      // 3/4 쿼터 백뷰(뒷모습): 앞면 표정 대신 뒤통수 조형 레이어 및 음영 캡을 강조
      const hcX = anchors.headCX;
      const hcY = anchors.headCY;
      const hw = anchors.headW;
      const hSegs = sortedSegs.filter(s => s.part === 'head');
      if (hSegs.length > 0) {
        ctx.save();
        hSegs.slice(0, Math.min(8, hSegs.length)).forEach((seg, idx) => {
          const hx = toPxX(seg.x) - hw * 0.04;
          const hy = toPxY(seg.y) - 2;
          const hs = toPxS(seg.size) * 0.96;
          ctx.fillStyle = shadeHex(seg.hex || '#8F1346', 0.86);
          drawShape2D(ctx, seg.shape || 'circle', hx, hy, hs);
          ctx.fill();
          if (idx % 2 === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            drawShape2D(ctx, seg.shape || 'circle', hx + lightDir.x * hs * 0.25, hy - lightDir.y * hs * 0.25, hs * 0.12);
            ctx.fill();
          }
        });
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = 'rgba(50, 41, 66, 0.22)';
        ctx.beginPath();
        ctx.ellipse(hcX, hcY, hw * 0.34, hw * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (dress && dress.etc && ['wings', 'devil_wings', 'fairy_wings'].includes(dress.etc.id)) {
        drawDimensionalWings(ctx, torsoCX, torsoCY - torsoH * 0.08, torsoW, dress.etc.color || '#E7BEAC', shadowDir, dress.etc.id);
      }
    } else {
      // 소개팅/감정 표정 임시 오버라이드 (원본 캐릭터 데이터 보존)
      let faceDrawData = charData;
      let effectiveSmile = !!opts.isEyeSmile;
      if (opts.dateMood) {
        const moodFace = { ...(charData.face || {}) };
        if (opts.dateMood === 'excited' || opts.dateMood === 'happy') {
          effectiveSmile = true;
          moodFace.mouth = 'smile';
        } else if (opts.dateMood === 'shy') {
          moodFace.eye = 'sparkle';
          moodFace.mouth = 'blush';
        } else if (opts.dateMood === 'surprised') {
          moodFace.mouth = 'surprised';
        } else if (opts.dateMood === 'flustered') {
          moodFace.mouth = 'zigzag';
        } else if (opts.dateMood === 'gloomy') {
          moodFace.eye = 'dreamy';
          moodFace.mouth = 'sad';
        }
        faceDrawData = { ...charData, face: moodFace };
      }

      if (magLookId) drawMagazineFacePre(ctx, anchors, magLookId);
      else if (makeup) drawMakeupPreFace(ctx, anchors, makeup);

      if (charData.faceMode === 'doodle' && charData.doodleDataUrl && !opts.dateMood) {
        if (!renderMongmongOnCanvas._doodleCache) renderMongmongOnCanvas._doodleCache = {};
        let img = renderMongmongOnCanvas._doodleCache[charData.doodleDataUrl];
        if (!img) {
          img = new Image();
          img.src = charData.doodleDataUrl;
          renderMongmongOnCanvas._doodleCache[charData.doodleDataUrl] = img;
        }
        if (img.complete) ctx.drawImage(img, fx - planePx * 0.5, fy - planePx * 0.5, planePx, planePx);
      } else if (typeof threeEngine !== 'undefined' && threeEngine.drawPresetFaceOnCtx) {
        threeEngine.drawPresetFaceOnCtx(ctx, faceDrawData, fx, fy, fScale, effectiveSmile, opts.mouthOpenRatio || 0);
      }

      if (magLookId) drawMagazineFacePost(ctx, anchors, magLookId);
      else if (makeup) drawMakeupPostFace(ctx, anchors, makeup);

      // 비주얼 노벨 표정 보조 연출 (볼터치·당황 땀방울·시무룩 빗금)
      if (opts.dateMood === 'shy' || opts.dateMood === 'excited') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 132, 162, 0.55)';
        ctx.beginPath();
        ctx.ellipse(fx - eyeSpacing * 1.08, cheekY + 6 * fScale, 20 * fScale, 11 * fScale, 0, 0, Math.PI * 2);
        ctx.ellipse(fx + eyeSpacing * 1.08, cheekY + 6 * fScale, 20 * fScale, 11 * fScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (opts.dateMood === 'flustered') {
        ctx.save();
        const sx = fx + eyeSpacing * 1.45, sy = eyeY - 18 * fScale;
        ctx.fillStyle = '#117EAD';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 14 * fScale);
        ctx.quadraticCurveTo(sx + 10 * fScale, sy, sx, sy + 12 * fScale);
        ctx.quadraticCurveTo(sx - 10 * fScale, sy, sx, sy - 14 * fScale);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (opts.dateMood === 'gloomy') {
        ctx.save();
        ctx.strokeStyle = '#117EAD';
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
          const gx = fx + eyeSpacing * 1.15 + i * 10 * fScale;
          ctx.beginPath();
          ctx.moveTo(gx, anchors.headTop + 12 * fScale);
          ctx.lineTo(gx, anchors.headTop + 38 * fScale);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    if (magLookId) drawMagazineLookCollageOverlay(ctx, anchors, magLookId);
    else if (dress) drawDimensionalAccOverlay(ctx, anchors, dress);

    return anchors;
  }

  /* ── 입체 볼륨 & 옷 아래 그림자(Drop Shadow under Garment)가 적용된 의상 렌더러 (신발 제외) ── */
  function withGarmentShadow(ctx, shadowDir, drawPathFn, fillStyle) {
    // 1. 옷 아래 몽몽이 위로 떨어지는 짙은 입체 그림자 (옷이 납작하게 붙지 않고 떠 보이게)
    ctx.save();
    ctx.translate(shadowDir.x * 8, -shadowDir.y * 8 + 4);
    ctx.fillStyle = 'rgba(26, 21, 38, 0.54)';
    drawPathFn();
    ctx.fill();
    ctx.restore();

    // 2. 의상 입체 볼륨 그라데이션 & 아웃라인 + 빛 하이라이트
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.strokeStyle = '#322942';
    ctx.lineWidth = 3;
    drawPathFn();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function makeGarmentGrad(ctx, cx, y, w, h, hex) {
    const grad = ctx.createLinearGradient(cx - w * 0.5, y, cx + w * 0.5, y + h);
    grad.addColorStop(0, shadeHex(hex, 1.12));
    grad.addColorStop(0.55, hex);
    grad.addColorStop(1, shadeHex(hex, 0.72));
    return grad;
  }

  function drawDimensionalWings(ctx, cx, cy, torsoW, color, shadowDir, kind = 'wings') {
    const drawW = (ox, oy) => {
      [-1, 1].forEach(side => {
        ctx.beginPath();
        if (kind === 'devil_wings') {
          ctx.moveTo(cx + side * torsoW * 0.20 + ox, cy + oy);
          ctx.lineTo(cx + side * torsoW * 1.08 + ox, cy - torsoW * 0.62 + oy);
          ctx.quadraticCurveTo(cx + side * torsoW * 0.92 + ox, cy - torsoW * 0.10 + oy, cx + side * torsoW * 1.12 + ox, cy + torsoW * 0.16 + oy);
          ctx.quadraticCurveTo(cx + side * torsoW * 0.72 + ox, cy + torsoW * 0.08 + oy, cx + side * torsoW * 0.68 + ox, cy + torsoW * 0.34 + oy);
          ctx.quadraticCurveTo(cx + side * torsoW * 0.44 + ox, cy + torsoW * 0.16 + oy, cx + side * torsoW * 0.28 + ox, cy + torsoW * 0.28 + oy);
          ctx.closePath();
        } else if (kind === 'fairy_wings') {
          ctx.ellipse(cx + side * torsoW * 0.72 + ox, cy - torsoW * 0.24 + oy, torsoW * 0.50, torsoW * 0.28, side * -0.42, 0, Math.PI * 2);
          ctx.moveTo(cx + side * torsoW * 0.76 + ox, cy + torsoW * 0.16 + oy);
          ctx.ellipse(cx + side * torsoW * 0.62 + ox, cy + torsoW * 0.16 + oy, torsoW * 0.36, torsoW * 0.22, side * 0.38, 0, Math.PI * 2);
        } else {
          ctx.moveTo(cx + side * torsoW * 0.22 + ox, cy + oy);
          ctx.bezierCurveTo(cx + side * torsoW * 1.15 + ox, cy - torsoW * 0.72 + oy, cx + side * torsoW * 1.24 + ox, cy + torsoW * 0.14 + oy, cx + side * torsoW * 0.34 + ox, cy + torsoW * 0.28 + oy);
          ctx.closePath();
        }
      });
    };
    ctx.save();
    ctx.fillStyle = 'rgba(26, 21, 38, 0.55)';
    drawW(shadowDir.x * 7, -shadowDir.y * 7 + 4);
    ctx.fill();
    if (kind === 'fairy_wings') ctx.globalAlpha = 0.82;
    ctx.fillStyle = makeGarmentGrad(ctx, cx, cy - torsoW * 0.5, torsoW * 2, torsoW, color);
    ctx.strokeStyle = '#322942';
    ctx.lineWidth = 3;
    drawW(0, 0);
    ctx.fill();
    ctx.stroke();
    if (kind === 'fairy_wings') {
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.moveTo(cx + side * torsoW * 0.30, cy - torsoW * 0.12);
        ctx.lineTo(cx + side * torsoW * 0.92, cy - torsoW * 0.36);
        ctx.stroke();
      });
    }
    ctx.restore();
  }

  function drawDimensionalGarmentsOverlay(ctx, a, dr) {
    const { torsoCX: cx, torsoW: w, neckY, waistY, shadowDir, backView } = a;

    // 1. ONEPIECE (원피스 8종)
    if (dr.onepiece) {
      const col = dr.onepiece.color || '#FF99C8';
      const id = dr.onepiece.id;
      const topH = Math.max(40, waistY - neckY + 4);
      const grad = makeGarmentGrad(ctx, cx, neckY, w, topH + 54, col);

      if (id === 'overalls') {
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.roundRect(cx - w * 0.26, neckY + 10, w * 0.52, topH - 6, 8);
          ctx.roundRect(cx - w * 0.33, waistY - 4, w * 0.29, 48, 8);
          ctx.roundRect(cx + w * 0.04, waistY - 4, w * 0.29, 48, 8);
        }, grad);
        ctx.save();
        ctx.fillStyle = col;
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.4;
        [-1, 1].forEach(side => {
          ctx.fillRect(cx + side * w * 0.18 - 4, neckY, 8, 16);
          ctx.strokeRect(cx + side * w * 0.18 - 4, neckY, 8, 16);
          ctx.fillStyle = '#FFCA3A';
          ctx.beginPath();
          ctx.arc(cx + side * w * 0.18, neckY + 14, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = col;
        });
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.strokeRect(cx - w * 0.12, neckY + 20, w * 0.24, 14);
        ctx.restore();
      } else {
        const flareW = (id === 'princess_gown') ? 0.66 : (id === 'hood_dress' ? 0.42 : 0.52);
        const dressDrop = (id === 'princess_gown') ? 56 : 46;
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.moveTo(cx - w * 0.28, neckY);
          ctx.lineTo(cx + w * 0.28, neckY);
          ctx.lineTo(cx + w * 0.33, neckY + topH * 0.72);
          ctx.lineTo(cx + w * flareW, waistY + dressDrop);
          ctx.quadraticCurveTo(cx, waistY + dressDrop + 12, cx - w * flareW, waistY + dressDrop);
          ctx.lineTo(cx - w * 0.33, neckY + topH * 0.72);
          ctx.closePath();
        }, grad);

        ctx.save();
        ctx.strokeStyle = 'rgba(50, 41, 66, 0.35)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.14, waistY + 4); ctx.lineTo(cx - w * 0.22, waistY + dressDrop);
        ctx.moveTo(cx + w * 0.14, waistY + 4); ctx.lineTo(cx + w * 0.22, waistY + dressDrop);
        ctx.stroke();

        if (id === 'maid_apron') {
          ctx.fillStyle = '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(cx - w * 0.20, neckY + 8);
          ctx.lineTo(cx + w * 0.20, neckY + 8);
          ctx.lineTo(cx + w * 0.34, waistY + dressDrop - 6);
          ctx.quadraticCurveTo(cx, waistY + dressDrop + 4, cx - w * 0.34, waistY + dressDrop - 6);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        } else if (id === 'princess_gown') {
          ctx.fillStyle = '#FFCA3A';
          ctx.beginPath();
          ctx.arc(cx, neckY + topH * 0.45, 5.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'tweed_dress') {
          ctx.fillStyle = '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 1.8;
          for (let b = 0; b < 3; b++) {
            ctx.beginPath();
            ctx.arc(cx, neckY + 12 + b * 11, 3.8, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
          }
        } else if (id === 'hood_dress') {
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.beginPath();
          ctx.roundRect(cx - w * 0.20, waistY + 4, w * 0.40, 18, 6);
          ctx.fill();
        } else if (id === 'cape_dress') {
          ctx.fillStyle = shadeHex(col, 0.85);
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(cx - w * 0.34, neckY);
          ctx.lineTo(cx + w * 0.34, neckY);
          ctx.lineTo(cx + w * 0.42, neckY + topH * 0.72);
          ctx.quadraticCurveTo(cx, neckY + topH * 0.9, cx - w * 0.42, neckY + topH * 0.72);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        }

        ctx.fillStyle = (id === 'suspenders' || id === 'maid_apron') ? '#FAF7F2' : '#E7BEAC';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.33, waistY - 4, w * 0.66, 9, 5);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. BOTTOM (하의 8종)
    if (dr.bottom) {
      const col = dr.bottom.color || '#117EAD';
      const id = dr.bottom.id;
      const grad = makeGarmentGrad(ctx, cx, waistY, w, 54, col);
      withGarmentShadow(ctx, shadowDir, () => {
        ctx.beginPath();
        if (id === 'skirt') {
          ctx.moveTo(cx - w * 0.31, waistY - 4);
          ctx.lineTo(cx + w * 0.31, waistY - 4);
          ctx.lineTo(cx + w * 0.49, waistY + 44);
          ctx.lineTo(cx - w * 0.49, waistY + 44);
          ctx.closePath();
        } else if (id === 'tiered_skirt' || id === 'tulle_skirt') {
          const flare = id === 'tulle_skirt' ? 0.58 : 0.52;
          ctx.moveTo(cx - w * 0.32, waistY - 4);
          ctx.lineTo(cx + w * 0.32, waistY - 4);
          ctx.lineTo(cx + w * flare, waistY + 46);
          ctx.quadraticCurveTo(cx + w * 0.25, waistY + 54, cx, waistY + 47);
          ctx.quadraticCurveTo(cx - w * 0.25, waistY + 54, cx - w * flare, waistY + 46);
          ctx.closePath();
        } else if (id === 'culottes') {
          ctx.moveTo(cx - w * 0.32, waistY - 4);
          ctx.lineTo(cx + w * 0.32, waistY - 4);
          ctx.lineTo(cx + w * 0.46, waistY + 44);
          ctx.lineTo(cx + w * 0.05, waistY + 44);
          ctx.lineTo(cx, waistY + 24);
          ctx.lineTo(cx - w * 0.05, waistY + 44);
          ctx.lineTo(cx - w * 0.46, waistY + 44);
          ctx.closePath();
        } else if (id === 'shorts') {
          ctx.roundRect(cx - w * 0.33, waistY - 4, w * 0.66, 30, 8);
        } else {
          ctx.roundRect(cx - w * 0.33, waistY - 4, w * 0.29, 48, 8);
          ctx.roundRect(cx + w * 0.04, waistY - 4, w * 0.29, 48, 8);
        }
      }, grad);

      ctx.save();
      if (id === 'denim_jeans') {
        ctx.strokeStyle = '#FFCA3A';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(cx - w * 0.30, waistY + 2, w * 0.23, 38);
        ctx.strokeRect(cx + w * 0.07, waistY + 2, w * 0.23, 38);
      } else if (id === 'cargo') {
        ctx.fillStyle = shadeHex(col, 0.85);
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2;
        ctx.fillRect(cx - w * 0.35, waistY + 14, w * 0.14, 15);
        ctx.strokeRect(cx - w * 0.35, waistY + 14, w * 0.14, 15);
        ctx.fillRect(cx + w * 0.21, waistY + 14, w * 0.14, 15);
        ctx.strokeRect(cx + w * 0.21, waistY + 14, w * 0.14, 15);
      } else if (id === 'tiered_skirt') {
        ctx.strokeStyle = 'rgba(50, 41, 66, 0.42)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.40, waistY + 18); ctx.lineTo(cx + w * 0.40, waistY + 18);
        ctx.moveTo(cx - w * 0.46, waistY + 33); ctx.lineTo(cx + w * 0.46, waistY + 33);
        ctx.stroke();
      } else if (id === 'tulle_skirt') {
        ctx.fillStyle = '#FAF7F2';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.32, waistY - 4, w * 0.64, 9, 4);
        ctx.fill(); ctx.stroke();
      } else if (id === 'culottes') {
        ctx.fillStyle = '#E7BEAC';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.33, waistY - 4, w * 0.66, 8, 4);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. TOP (상의 9종)
    if (dr.top) {
      const col = dr.top.color || '#8F1346';
      const id = dr.top.id;
      const topH = Math.max(38, waistY - neckY + 6);
      const grad = makeGarmentGrad(ctx, cx, neckY, w, topH, col);

      withGarmentShadow(ctx, shadowDir, () => {
        ctx.beginPath();
        if (id === 'puff_blouse') {
          ctx.roundRect(cx - w * 0.32, neckY, w * 0.64, topH, 15);
          ctx.arc(cx - w * 0.33, neckY + 14, 13, 0, Math.PI * 2);
          ctx.arc(cx + w * 0.33, neckY + 14, 13, 0, Math.PI * 2);
        } else {
          ctx.roundRect(cx - w * 0.32, neckY, w * 0.64, topH, 15);
        }
      }, grad);

      // 3D 의상 주름/하이라이트 디테일 (정면 vs 뒷모습 등판 절개선)
      ctx.save();
      if (backView) {
        ctx.strokeStyle = 'rgba(50, 41, 66, 0.32)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, neckY + 8);
        ctx.lineTo(cx, neckY + topH - 6);
        ctx.stroke();
        if (id === 'hoodie') {
          ctx.fillStyle = shadeHex(col, 0.88);
          ctx.strokeStyle = '#322942';
          ctx.beginPath();
          ctx.roundRect(cx - w * 0.22, neckY - 8, w * 0.44, 18, 8);
          ctx.fill(); ctx.stroke();
        }
      } else if (id === 'shirt') {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - 14, neckY); ctx.lineTo(cx, neckY + 15); ctx.lineTo(cx - 18, neckY + 18); ctx.closePath();
        ctx.moveTo(cx + 14, neckY); ctx.lineTo(cx, neckY + 15); ctx.lineTo(cx + 18, neckY + 18); ctx.closePath();
        ctx.fill(); ctx.stroke();
      } else if (id === 'knit') {
        ctx.strokeStyle = 'rgba(255,255,255,0.42)';
        ctx.lineWidth = 2.4;
        for (let r = -1; r <= 1; r++) {
          ctx.beginPath(); ctx.moveTo(cx + r * 12, neckY + 10); ctx.lineTo(cx + r * 12, neckY + topH - 8); ctx.stroke();
        }
      } else if (id === 'jacket_top') {
        ctx.strokeStyle = '#FFCA3A';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + 6, neckY + 6); ctx.lineTo(cx + 6, neckY + topH - 4); ctx.stroke();
      } else if (id === 'hoodie') {
        ctx.strokeStyle = '#FAF7F2';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - 8, neckY + 4); ctx.lineTo(cx - 10, neckY + 22);
        ctx.moveTo(cx + 8, neckY + 4); ctx.lineTo(cx + 10, neckY + 22);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.18, neckY + topH - 18, w * 0.36, 13, 5);
        ctx.fill();
      } else if (id === 'vest') {
        ctx.fillStyle = '#FAF7F2';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 14, neckY); ctx.lineTo(cx, neckY + 16); ctx.lineTo(cx + 14, neckY); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#E7BEAC';
        ctx.beginPath();
        ctx.moveTo(cx, neckY + 19); ctx.lineTo(cx + 9, neckY + 28); ctx.lineTo(cx, neckY + 37); ctx.lineTo(cx - 9, neckY + 28); ctx.closePath();
        ctx.fill();
      } else if (id === 'sailor_top') {
        ctx.fillStyle = '#117EAD';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.28, neckY);
        ctx.lineTo(cx, neckY + 22);
        ctx.lineTo(cx + w * 0.28, neckY);
        ctx.lineTo(cx + w * 0.32, neckY + 12);
        ctx.lineTo(cx, neckY + 26);
        ctx.lineTo(cx - w * 0.32, neckY + 12);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        drawBow(ctx, cx, neckY + 22, 10, '#8F1346');
      } else if (id === 'puff_blouse') {
        ctx.fillStyle = '#FAF7F2';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.arc(cx, neckY + 12 + i * 10, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      } else if (id === 'polo') {
        ctx.fillStyle = '#FAF7F2';
        ctx.fillRect(cx - w * 0.30, neckY + topH * 0.42, w * 0.60, 7);
        ctx.fillRect(cx - w * 0.30, neckY + topH * 0.68, w * 0.60, 5);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.86)';
        ctx.beginPath(); ctx.arc(cx, neckY + topH * 0.48, 8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 4. OUTER (아우터 8종 — 정면 오픈 라펠 vs 뒷모습 등판 코트 실루엣)
    if (dr.outer) {
      const col = dr.outer.color || '#E7BEAC';
      const id = dr.outer.id;
      const outH = (id === 'coat' || id === 'cape_coat') ? Math.max(68, (waistY - neckY) + 34)
        : (id === 'fur_bolero' ? Math.max(30, (waistY - neckY) * 0.72) : Math.max(44, (waistY - neckY) + 10));
      const grad = makeGarmentGrad(ctx, cx, neckY, w, outH, col);

      withGarmentShadow(ctx, shadowDir, () => {
        ctx.beginPath();
        if (id === 'cape_coat') {
          ctx.moveTo(cx - w * 0.32, neckY - 2);
          ctx.lineTo(cx + w * 0.32, neckY - 2);
          ctx.lineTo(cx + w * 0.56, neckY + outH);
          ctx.quadraticCurveTo(cx, neckY + outH + 8, cx - w * 0.56, neckY + outH);
          ctx.closePath();
        } else if (backView) {
          ctx.roundRect(cx - w * 0.37, neckY - 2, w * 0.74, outH, 12);
        } else {
          ctx.roundRect(cx - w * 0.37, neckY - 2, w * 0.25, outH, 10);
          ctx.roundRect(cx + w * 0.12, neckY - 2, w * 0.25, outH, 10);
        }
      }, grad);

      ctx.save();
      if (backView) {
        ctx.strokeStyle = 'rgba(50, 41, 66, 0.35)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, neckY + 8); ctx.lineTo(cx, neckY + outH - 8);
        ctx.stroke();
      } else if (id === 'puffer') {
        ctx.strokeStyle = 'rgba(50, 41, 66, 0.38)';
        ctx.lineWidth = 2.4;
        [0.34, 0.66].forEach(frac => {
          ctx.beginPath();
          ctx.moveTo(cx - w * 0.37, neckY + outH * frac); ctx.lineTo(cx - w * 0.12, neckY + outH * frac);
          ctx.moveTo(cx + w * 0.12, neckY + outH * frac); ctx.lineTo(cx + w * 0.37, neckY + outH * frac);
          ctx.stroke();
        });
      } else if (id === 'denim_jacket') {
        ctx.fillStyle = '#FFCA3A';
        [-1, 1].forEach(s => {
          ctx.beginPath(); ctx.arc(cx + s * w * 0.24, neckY + 14, 3, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(cx + s * w * 0.24, neckY + 28, 3, 0, Math.PI * 2); ctx.fill();
        });
      } else if (id === 'blazer') {
        ctx.fillStyle = '#322942';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.13, neckY + 2); ctx.lineTo(cx - w * 0.22, neckY + 18); ctx.lineTo(cx - w * 0.13, neckY + 24);
        ctx.moveTo(cx + w * 0.13, neckY + 2); ctx.lineTo(cx + w * 0.22, neckY + 18); ctx.lineTo(cx + w * 0.13, neckY + 24);
        ctx.fill();
      } else if (id === 'cape_coat') {
        ctx.fillStyle = '#FFCA3A';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, neckY + 10, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawDimensionalAccOverlay(ctx, a, dr) {
    const { fx, eyeY, eyeSpacing, fScale, headTop, headW, torsoCX, neckY, armR2X, armR2Y, shadowDir, backView } = a;

    if (dr.accessory) {
      const col = dr.accessory.color || '#8F1346';
      const id = dr.accessory.id;
      if (id === 'hat') {
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.ellipse(fx + (backView ? 4 : -4) * fScale, headTop + 4, 42 * fScale, 20 * fScale, backView ? 0.12 : -0.15, 0, Math.PI * 2);
        }, makeGarmentGrad(ctx, fx, headTop - 16, 80, 40, col));
      } else if (id === 'shades' && !backView) {
        drawRoundGlasses(ctx, fx, eyeY, eyeSpacing, fScale, '#322942', col + '88');
      } else if (id === 'bag') {
        const bx = armR2X - 8, by = armR2Y + 8;
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.roundRect(bx - 16, by - 12, 32, 28, 7);
        }, makeGarmentGrad(ctx, bx, by - 12, 32, 28, col));
      } else if (id === 'necklace' && !backView) {
        ctx.save();
        for (let i = -2; i <= 2; i++) {
          ctx.fillStyle = i === 0 ? col : '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(torsoCX + i * 9, neckY + 6 - Math.abs(i) * 1.5, i === 0 ? 6 : 4.5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      } else if (id === 'headset') {
        ctx.save();
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 7 * fScale;
        ctx.beginPath();
        ctx.arc(fx, headTop + 34 * fScale, 46 * fScale, Math.PI * 1.05, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = col;
        ctx.lineWidth = 4 * fScale;
        ctx.stroke();
        [-1, 1].forEach(side => {
          withGarmentShadow(ctx, shadowDir, () => {
            ctx.beginPath();
            ctx.roundRect(fx + side * 44 * fScale - 9 * fScale, headTop + 26 * fScale, 18 * fScale, 28 * fScale, 7 * fScale);
          }, makeGarmentGrad(ctx, fx + side * 44 * fScale, headTop + 26 * fScale, 18, 28, col));
        });
        ctx.restore();
      } else if (id === 'cat_ears') {
        [-1, 1].forEach(side => {
          const ex = fx + side * 26 * fScale;
          const ey = headTop + 10 * fScale;
          withGarmentShadow(ctx, shadowDir, () => {
            ctx.beginPath();
            ctx.moveTo(ex - side * 12 * fScale, ey + 6 * fScale);
            ctx.lineTo(ex + side * 4 * fScale, ey - 22 * fScale);
            ctx.lineTo(ex + side * 16 * fScale, ey + 10 * fScale);
            ctx.closePath();
          }, makeGarmentGrad(ctx, ex, ey - 20, 26, 30, col));
          ctx.save();
          ctx.fillStyle = '#FFCAD4';
          ctx.beginPath();
          ctx.moveTo(ex - side * 5 * fScale, ey + 5 * fScale);
          ctx.lineTo(ex + side * 4 * fScale, ey - 12 * fScale);
          ctx.lineTo(ex + side * 10 * fScale, ey + 7 * fScale);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      } else if (id === 'scarf') {
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.roundRect(torsoCX - 36 * fScale, neckY - 8, 72 * fScale, 18 * fScale, 8);
          ctx.roundRect(torsoCX + 8 * fScale, neckY + 4, 18 * fScale, 34 * fScale, 6);
        }, makeGarmentGrad(ctx, torsoCX, neckY - 8, 72, 46, col));
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(torsoCX - 28 * fScale, neckY + 1); ctx.lineTo(torsoCX + 28 * fScale, neckY + 1);
        ctx.stroke();
        ctx.restore();
      } else if (id === 'crown') {
        const cy = headTop + 6 * fScale;
        withGarmentShadow(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.moveTo(fx - 26 * fScale, cy + 4 * fScale);
          ctx.lineTo(fx - 30 * fScale, cy - 16 * fScale);
          ctx.lineTo(fx - 12 * fScale, cy - 4 * fScale);
          ctx.lineTo(fx, cy - 22 * fScale);
          ctx.lineTo(fx + 12 * fScale, cy - 4 * fScale);
          ctx.lineTo(fx + 30 * fScale, cy - 16 * fScale);
          ctx.lineTo(fx + 26 * fScale, cy + 4 * fScale);
          ctx.closePath();
        }, makeGarmentGrad(ctx, fx, cy - 22, 60, 26, col));
        ctx.save();
        ctx.fillStyle = '#FAF7F2';
        ctx.beginPath(); ctx.arc(fx, cy - 5 * fScale, 4 * fScale, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (id === 'bow_tie' && !backView) {
        ctx.save();
        ctx.translate(shadowDir.x * 4, -shadowDir.y * 4 + 2);
        drawBow(ctx, torsoCX, neckY + 5, 16 * fScale, 'rgba(26,21,38,0.45)');
        ctx.restore();
        drawBow(ctx, torsoCX, neckY + 5, 16 * fScale, col);
      }
    }

    if (dr.etc) {
      const col = dr.etc.color || '#FF99C8';
      const id = dr.etc.id;
      if (id === 'ribbon') {
        ctx.save();
        ctx.translate(shadowDir.x * 5, -shadowDir.y * 5 + 3);
        drawBow(ctx, fx, headTop + 10, 24 * fScale, 'rgba(26,21,38,0.45)');
        ctx.restore();
        drawBow(ctx, fx, headTop + 10, 24 * fScale, col);
      } else if (id === 'halo') {
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = 5;
        ctx.shadowColor = col;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.ellipse(fx, headTop - 10, 40 * fScale, 11 * fScale, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (id === 'magic_wand') {
        const wx = armR2X + 10, wy = armR2Y - 26;
        ctx.save();
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(armR2X - 4, armR2Y + 12); ctx.lineTo(wx, wy); ctx.stroke();
        ctx.strokeStyle = '#E7BEAC';
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.4;
        drawSparkleStar(ctx, wx, wy - 4, 15 * fScale);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (id === 'flower_crown') {
        ctx.save();
        [-28, -14, 0, 14, 28].forEach((dx, idx) => {
          const px = fx + dx * fScale;
          const py = headTop + (Math.abs(dx) * 0.22 + 2) * fScale;
          ctx.fillStyle = idx % 2 === 0 ? col : '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(px, py, 8.5 * fScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFCA3A';
          ctx.beginPath(); ctx.arc(px, py, 3.2 * fScale, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
      } else if (id === 'star_aura') {
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = 3.2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.ellipse(fx, headTop + (headW || 90) * 0.35, 76 * fScale, 24 * fScale, -0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFCA3A';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 1.8;
        drawSparkleStar(ctx, fx - 72 * fScale, headTop + 14 * fScale, 9 * fScale);
        ctx.fill(); ctx.stroke();
        drawSparkleStar(ctx, fx + 72 * fScale, headTop - 2 * fScale, 11 * fScale);
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 2D 종이 콜라주(PAPER CUTOUT) 5종 매거진 코디 & 메이크업 렌더러
  // - 가위로 오린 듯한 흰 종이 여백(4~5px) + 진한 잉크 테두리 + 드롭 섀도우 적용
  // ═══════════════════════════════════════════════════════════════════════════
  function withPaperCutout(ctx, shadowDir, drawPathFn, paintInnerFn) {
    ctx.save();
    ctx.translate((shadowDir ? shadowDir.x : -0.7) * 6, -(shadowDir ? shadowDir.y : 0.7) * 6 + 5);
    ctx.fillStyle = 'rgba(22, 18, 26, 0.76)';
    drawPathFn();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'butt';
    ctx.strokeStyle = '#FFFDF7';
    ctx.lineWidth = 10;
    drawPathFn();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    drawPathFn();
    ctx.save();
    ctx.clip();
    paintInnerFn();
    ctx.restore();
    ctx.strokeStyle = '#2E2924';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'miter';
    drawPathFn();
    ctx.stroke();
    ctx.restore();
  }

  function drawMagazineFacePre(ctx, a, lookId) {
    const { fx, eyeY, cheekY, eyeSpacing, fScale } = a;
    if (lookId === 'disco_glam') {
      [-1, 1].forEach(side => {
        const ex = fx + side * eyeSpacing;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 194, 42, 0.68)';
        ctx.beginPath();
        ctx.ellipse(ex, eyeY - 12 * fScale, 28 * fScale, 17 * fScale, side * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        drawSparkleStar(ctx, ex - 9 * fScale, eyeY - 16 * fScale, 5.5 * fScale);
        drawSparkleStar(ctx, ex + 10 * fScale, eyeY - 14 * fScale, 4.2 * fScale);
        ctx.restore();
      });
    } else if (lookId === 'pop_avant') {
      [-1, 1].forEach(side => {
        const bx = fx + side * (eyeSpacing * 1.1);
        const by = cheekY + 8 * fScale;
        ctx.save();
        ctx.fillStyle = 'rgba(225, 37, 27, 0.24)';
        ctx.beginPath();
        ctx.ellipse(bx, by, 21 * fScale, 13 * fScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E1251B';
        [[-8, -4], [0, -6], [8, -4], [-5, 3], [5, 3], [0, 8]].forEach(([dx, dy]) => {
          ctx.beginPath();
          ctx.arc(bx + dx * fScale, by + dy * fScale, 2.3 * fScale, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      });
    } else if (lookId === 'retro_punk') {
      [-1, 1].forEach(side => {
        const ex = fx + side * eyeSpacing;
        ctx.save();
        ctx.fillStyle = 'rgba(30, 22, 42, 0.78)';
        ctx.beginPath();
        ctx.ellipse(ex, eyeY - 6 * fScale, 29 * fScale, 20 * fScale, side * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    } else if (lookId === 'vintage_preppy') {
      [-1, 1].forEach(side => {
        const bx = fx + side * (eyeSpacing * 1.06);
        const by = cheekY + 7 * fScale;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 118, 146, 0.56)';
        ctx.beginPath();
        ctx.ellipse(bx, by, 22 * fScale, 13 * fScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    } else if (lookId === 'psychedelic_boho') {
      [-1, 1].forEach(side => {
        const ex = fx + side * eyeSpacing;
        ctx.save();
        const grad = ctx.createLinearGradient(ex, eyeY - 26 * fScale, ex, eyeY + 8 * fScale);
        grad.addColorStop(0, 'rgba(255, 95, 65, 0.75)');
        grad.addColorStop(1, 'rgba(255, 209, 0, 0.58)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(ex, eyeY - 11 * fScale, 28 * fScale, 18 * fScale, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
  }

  function drawMagazineFacePost(ctx, a, lookId) {
    const { fx, eyeY, cheekY, mouthY, eyeSpacing, fScale } = a;
    if (lookId === 'disco_glam') {
      ctx.save();
      ctx.fillStyle = '#E11D48';
      ctx.strokeStyle = '#2E2924';
      ctx.lineWidth = 2.2 * fScale;
      ctx.beginPath();
      ctx.ellipse(fx, mouthY + 6 * fScale, 20 * fScale, 10 * fScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.ellipse(fx - 5 * fScale, mouthY + 3 * fScale, 6 * fScale, 2.5 * fScale, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (lookId === 'pop_avant') {
      [-1, 1].forEach(side => {
        const ex = fx + side * eyeSpacing;
        ctx.save();
        ctx.strokeStyle = '#2E2924';
        ctx.lineWidth = 4.6 * fScale;
        ctx.lineCap = 'square';
        ctx.beginPath();
        ctx.moveTo(ex - side * 14 * fScale, eyeY - 12 * fScale);
        ctx.lineTo(ex + side * 22 * fScale, eyeY - 18 * fScale);
        ctx.lineTo(ex + side * 34 * fScale, eyeY - 30 * fScale);
        ctx.stroke();
        ctx.restore();
      });
    } else if (lookId === 'retro_punk') {
      ctx.save();
      ctx.fillStyle = '#8F1346';
      ctx.strokeStyle = '#2E2924';
      ctx.lineWidth = 2.4 * fScale;
      ctx.beginPath();
      ctx.ellipse(fx, mouthY + 6 * fScale, 19 * fScale, 9 * fScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (lookId === 'psychedelic_boho') {
      [-1, 1].forEach(side => {
        const sx = fx + side * (eyeSpacing + 18 * fScale);
        const sy = cheekY + 9 * fScale;
        ctx.save();
        ctx.translate(sx, sy);
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3;
          ctx.fillStyle = '#FFFDF8';
          ctx.strokeStyle = '#2E2924';
          ctx.lineWidth = 1.5 * fScale;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * 7.5 * fScale, Math.sin(ang) * 7.5 * fScale, 4.4 * fScale, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = '#FFD100';
        ctx.beginPath();
        ctx.arc(0, 0, 4.2 * fScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
    }
  }

  function drawMagazineLookCollageOverlay(ctx, a, lookId) {
    const { torsoCX: cx, torsoW: w, neckY, waistY, fx, eyeY, eyeSpacing, fScale, headTop, shadowDir, backView } = a;
    const bodyTop = neckY - 2;
    const bodyH = Math.max(46, waistY - neckY + 14);

    if (lookId === 'disco_glam') {
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.28, waistY - 4);
        ctx.lineTo(cx + w * 0.28, waistY - 4);
        ctx.lineTo(cx + w * 0.56, waistY + 54);
        ctx.lineTo(cx + w * 0.08, waistY + 54);
        ctx.lineTo(cx, waistY + 18);
        ctx.lineTo(cx - w * 0.08, waistY + 54);
        ctx.lineTo(cx - w * 0.56, waistY + 54);
        ctx.closePath();
      }, () => {
        const g = ctx.createLinearGradient(cx - w * 0.5, waistY, cx + w * 0.5, waistY + 54);
        g.addColorStop(0, '#0093D5');
        g.addColorStop(0.5, '#117EAD');
        g.addColorStop(1, '#0A4B78');
        ctx.fillStyle = g;
        ctx.fillRect(cx - w * 0.6, waistY - 8, w * 1.2, 68);
        ctx.strokeStyle = '#FFD100';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.26, waistY); ctx.lineTo(cx - w * 0.48, waistY + 54);
        ctx.moveTo(cx + w * 0.26, waistY); ctx.lineTo(cx + w * 0.48, waistY + 54);
        ctx.stroke();
      });

      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.34, bodyTop);
        ctx.lineTo(cx - w * 0.09, bodyTop);
        ctx.lineTo(cx, bodyTop + bodyH * 0.44);
        ctx.lineTo(cx + w * 0.09, bodyTop);
        ctx.lineTo(cx + w * 0.34, bodyTop);
        ctx.lineTo(cx + w * 0.38, bodyTop + bodyH);
        ctx.lineTo(cx - w * 0.38, bodyTop + bodyH);
        ctx.closePath();
      }, () => {
        const g = ctx.createLinearGradient(cx - w * 0.38, bodyTop, cx + w * 0.38, bodyTop + bodyH);
        g.addColorStop(0, '#F5F7FA');
        g.addColorStop(0.45, '#CBD2DF');
        g.addColorStop(1, '#8D99AE');
        ctx.fillStyle = g;
        ctx.fillRect(cx - w * 0.45, bodyTop - 6, w * 0.9, bodyH + 12);
        ctx.fillStyle = '#FFD100';
        for (let i = 0; i < 4; i++) {
          drawSparkleStar(ctx, cx + (i % 2 === 0 ? -w * 0.19 : w * 0.19), bodyTop + 14 + i * 10, 5.5);
        }
      });

      if (!backView) {
        withPaperCutout(ctx, shadowDir, () => {
          ctx.beginPath();
          [-1, 1].forEach(side => {
            const sx = fx + side * eyeSpacing;
            const rOuter = 30 * fScale;
            const rInner = 14 * fScale;
            for (let i = 0; i < 10; i++) {
              const ang = (i * Math.PI) / 5 - Math.PI / 2;
              const rr = i % 2 === 0 ? rOuter : rInner;
              const px = sx + Math.cos(ang) * rr;
              const py = eyeY + Math.sin(ang) * rr;
              if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
          });
        }, () => {
          ctx.fillStyle = '#FFD100';
          ctx.fillRect(fx - 120 * fScale, eyeY - 44 * fScale, 240 * fScale, 88 * fScale);
          ctx.fillStyle = 'rgba(225, 37, 27, 0.32)';
          ctx.fillRect(fx - 120 * fScale, eyeY - 44 * fScale, 240 * fScale, 44 * fScale);
          ctx.strokeStyle = '#2E2924';
          ctx.lineWidth = 3.2 * fScale;
          ctx.beginPath();
          ctx.moveTo(fx - eyeSpacing * 0.45, eyeY);
          ctx.lineTo(fx + eyeSpacing * 0.45, eyeY);
          ctx.stroke();
        });
      }
    } else if (lookId === 'pop_avant') {
      const coatH = bodyH + 34;
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.42, bodyTop);
        ctx.lineTo(cx + w * 0.42, bodyTop);
        ctx.lineTo(cx + w * 0.48, bodyTop + coatH);
        ctx.lineTo(cx - w * 0.48, bodyTop + coatH);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#FAF7F2';
        ctx.fillRect(cx - w * 0.52, bodyTop - 4, w * 1.04, coatH + 10);
        ctx.fillStyle = '#E1251B';
        ctx.fillRect(cx - w * 0.48, bodyTop, w * 0.44, coatH * 0.48);
        ctx.fillStyle = '#FFD100';
        ctx.fillRect(cx - w * 0.04, bodyTop, w * 0.52, coatH * 0.34);
        ctx.fillStyle = '#0047BB';
        ctx.fillRect(cx - w * 0.04, bodyTop + coatH * 0.34, w * 0.52, coatH * 0.66);
        ctx.fillStyle = '#FFD100';
        ctx.fillRect(cx - w * 0.48, bodyTop + coatH * 0.48, w * 0.22, coatH * 0.52);
        ctx.strokeStyle = '#2E2924';
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.04, bodyTop); ctx.lineTo(cx - w * 0.04, bodyTop + coatH);
        ctx.moveTo(cx - w * 0.48, bodyTop + coatH * 0.48); ctx.lineTo(cx - w * 0.04, bodyTop + coatH * 0.48);
        ctx.moveTo(cx - w * 0.04, bodyTop + coatH * 0.34); ctx.lineTo(cx + w * 0.48, bodyTop + coatH * 0.34);
        ctx.moveTo(cx - w * 0.26, bodyTop + coatH * 0.48); ctx.lineTo(cx - w * 0.26, bodyTop + coatH);
        ctx.stroke();
      });

      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(fx - 44 * fScale, headTop + 10 * fScale);
        ctx.lineTo(fx - 26 * fScale, headTop - 18 * fScale);
        ctx.lineTo(fx + 28 * fScale, headTop - 16 * fScale);
        ctx.lineTo(fx + 44 * fScale, headTop + 6 * fScale);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#0047BB';
        ctx.fillRect(fx - 56 * fScale, headTop - 26 * fScale, 112 * fScale, 42 * fScale);
        ctx.fillStyle = '#E1251B';
        ctx.beginPath();
        ctx.arc(fx + 6 * fScale, headTop - 16 * fScale, 5.5 * fScale, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (lookId === 'retro_punk') {
      const jH = bodyH + 14;
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.40, bodyTop);
        ctx.lineTo(cx + w * 0.40, bodyTop);
        ctx.lineTo(cx + w * 0.45, bodyTop + jH);
        ctx.lineTo(cx - w * 0.45, bodyTop + jH);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#231D2B';
        ctx.fillRect(cx - w * 0.48, bodyTop - 4, w * 0.96, jH + 8);
        ctx.fillStyle = '#383044';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.28, bodyTop);
        ctx.lineTo(cx, bodyTop + 26);
        ctx.lineTo(cx - w * 0.34, bodyTop + 28);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#E5E9F0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.08, bodyTop + 6);
        ctx.lineTo(cx + w * 0.18, bodyTop + jH - 6);
        ctx.stroke();
        [-1, 1].forEach(s => {
          ctx.strokeStyle = '#FFD100';
          ctx.lineWidth = 2.2;
          ctx.strokeRect(cx + s * w * 0.24 - 7, bodyTop + 28, 14, 5);
        });
      });

      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.34, neckY - 8, w * 0.68, 22, 3);
        ctx.roundRect(cx + w * 0.08, neckY + 8, w * 0.18, 36, 3);
      }, () => {
        ctx.fillStyle = '#E1251B';
        ctx.fillRect(cx - w * 0.4, neckY - 10, w * 0.8, 60);
        ctx.strokeStyle = '#2E2924';
        ctx.lineWidth = 3;
        for (let k = -3; k <= 3; k++) {
          ctx.beginPath();
          ctx.moveTo(cx + k * 14, neckY - 10);
          ctx.lineTo(cx + k * 14, neckY + 50);
          ctx.stroke();
        }
        ctx.strokeStyle = '#FFD100';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.38, neckY + 2);
        ctx.lineTo(cx + w * 0.38, neckY + 2);
        ctx.stroke();
      });

      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(fx - 38 * fScale, headTop + 12 * fScale);
        ctx.lineTo(fx - 32 * fScale, headTop - 16 * fScale);
        ctx.lineTo(fx - 12 * fScale, headTop - 2 * fScale);
        ctx.lineTo(fx, headTop - 28 * fScale);
        ctx.lineTo(fx + 14 * fScale, headTop - 4 * fScale);
        ctx.lineTo(fx + 32 * fScale, headTop - 18 * fScale);
        ctx.lineTo(fx + 38 * fScale, headTop + 12 * fScale);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#8F1346';
        ctx.fillRect(fx - 46 * fScale, headTop - 34 * fScale, 92 * fScale, 52 * fScale);
      });
    } else if (lookId === 'vintage_preppy') {
      const vestH = bodyH + 16;
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.36, bodyTop);
        ctx.lineTo(cx + w * 0.36, bodyTop);
        ctx.lineTo(cx + w * 0.39, bodyTop + vestH);
        ctx.lineTo(cx - w * 0.39, bodyTop + vestH);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#1FAB95';
        ctx.fillRect(cx - w * 0.45, bodyTop - 4, w * 0.9, vestH + 8);
        for (let row = 0; row < 2; row++) {
          for (let colI = -1; colI <= 1; colI++) {
            const dx = cx + colI * 22;
            const dy = bodyTop + 18 + row * 22;
            ctx.fillStyle = (row + colI) % 2 === 0 ? '#E7BEAC' : '#FFFDF8';
            ctx.beginPath();
            ctx.moveTo(dx, dy - 9); ctx.lineTo(dx + 9, dy); ctx.lineTo(dx, dy + 9); ctx.lineTo(dx - 9, dy);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.fillStyle = '#FFFDF8';
        ctx.strokeStyle = '#2E2924';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 18, bodyTop); ctx.lineTo(cx, bodyTop + 14); ctx.lineTo(cx + 18, bodyTop);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      });

      if (!backView) {
        withPaperCutout(ctx, shadowDir, () => {
          ctx.beginPath();
          ctx.moveTo(cx, neckY + 10);
          ctx.lineTo(cx - 24, neckY - 2);
          ctx.lineTo(cx - 22, neckY + 22);
          ctx.lineTo(cx, neckY + 13);
          ctx.lineTo(cx + 22, neckY + 22);
          ctx.lineTo(cx + 24, neckY - 2);
          ctx.closePath();
        }, () => {
          ctx.fillStyle = '#E1251B';
          ctx.fillRect(cx - 30, neckY - 6, 60, 34);
          ctx.fillStyle = '#FFD100';
          ctx.beginPath();
          ctx.arc(cx, neckY + 10, 5, 0, Math.PI * 2);
          ctx.fill();
        });

        withPaperCutout(ctx, shadowDir, () => {
          ctx.beginPath();
          [-1, 1].forEach(side => {
            const gx = fx + side * eyeSpacing;
            ctx.roundRect(gx - 26 * fScale, eyeY - 21 * fScale, 52 * fScale, 40 * fScale, 7 * fScale);
          });
        }, () => {
          ctx.fillStyle = 'rgba(255, 253, 248, 0.35)';
          ctx.fillRect(fx - 95 * fScale, eyeY - 26 * fScale, 190 * fScale, 52 * fScale);
          ctx.strokeStyle = '#2E2924';
          ctx.lineWidth = 6 * fScale;
          [-1, 1].forEach(side => {
            const gx = fx + side * eyeSpacing;
            ctx.strokeRect(gx - 24 * fScale, eyeY - 19 * fScale, 48 * fScale, 36 * fScale);
          });
          ctx.beginPath();
          ctx.moveTo(fx - eyeSpacing + 24 * fScale, eyeY - 6 * fScale);
          ctx.lineTo(fx + eyeSpacing - 24 * fScale, eyeY - 6 * fScale);
          ctx.stroke();
        });
      }
    } else if (lookId === 'psychedelic_boho') {
      const ponchoH = bodyH + 26;
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.32, bodyTop);
        ctx.lineTo(cx + w * 0.32, bodyTop);
        ctx.lineTo(cx + w * 0.62, bodyTop + ponchoH - 12);
        ctx.lineTo(cx, bodyTop + ponchoH + 10);
        ctx.lineTo(cx - w * 0.62, bodyTop + ponchoH - 12);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#FF7B54';
        ctx.fillRect(cx - w * 0.66, bodyTop - 6, w * 1.32, ponchoH + 22);
        [[0, 26], [-22, 42], [22, 42]].forEach(([dx, dy]) => {
          const px = cx + dx, py = bodyTop + dy;
          ctx.fillStyle = '#FFFDF8';
          ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFD100';
          ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.4;
        for (let tX = -w * 0.50; tX <= w * 0.50; tX += 11) {
          ctx.beginPath();
          ctx.moveTo(cx + tX, bodyTop + ponchoH - 6);
          ctx.lineTo(cx + tX, bodyTop + ponchoH + 9);
          ctx.stroke();
        }
      });

      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.ellipse(fx, headTop + 6 * fScale, 60 * fScale, 15 * fScale, -0.06, 0, Math.PI * 2);
      }, () => {
        ctx.fillStyle = '#E7BEAC';
        ctx.fillRect(fx - 70 * fScale, headTop - 16 * fScale, 140 * fScale, 44 * fScale);
      });
      withPaperCutout(ctx, shadowDir, () => {
        ctx.beginPath();
        ctx.moveTo(fx - 26 * fScale, headTop + 3 * fScale);
        ctx.quadraticCurveTo(fx, headTop - 26 * fScale, fx + 26 * fScale, headTop + 3 * fScale);
        ctx.closePath();
      }, () => {
        ctx.fillStyle = '#D97706';
        ctx.fillRect(fx - 32 * fScale, headTop - 30 * fScale, 64 * fScale, 38 * fScale);
        ctx.fillStyle = '#8F1346';
        ctx.fillRect(fx - 28 * fScale, headTop - 3 * fScale, 56 * fScale, 6 * fScale);
      });
    }
  }

  // ── 메이크업 레이어 (원본 얼굴 좌표 위에 정렬 + 부위별 크기·회전 변환 적용) ──
  function drawMakeupPreFace(ctx, a, mk) {
    if (mk.blush) {
      const tf = getMakeupTransform(mk, 'blush');
      const alpha = Math.max(0.18, Math.min(0.95, mk.blushIntensity !== undefined ? mk.blushIntensity : 0.72));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = mk.blushColor || '#FF8FA3';
      [-1, 1].forEach(side => {
        const bx = a.fx + side * (a.eyeSpacing * 1.06);
        const by = a.cheekY + 6 * a.fScale;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(-side * tf.rotRad);
        ctx.scale(tf.scale, tf.scale);
        if (mk.blush === 'heart_cheek') {
          drawTinyHeart(ctx, 0, 0, 14 * a.fScale, mk.blushColor || '#FF8FA3');
        } else if (mk.blush === 'diagonal') {
          ctx.rotate(side * -0.35);
          ctx.beginPath();
          ctx.ellipse(0, 0, 22 * a.fScale, 10 * a.fScale, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, 20 * a.fScale, 13 * a.fScale, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      ctx.restore();
    }

    if (mk.eyeshadow) {
      const tf = getMakeupTransform(mk, 'eyeshadow');
      ctx.save();
      [-1, 1].forEach((side, idx) => {
        const ex = a.fx + side * a.eyeSpacing;
        const ey = a.eyeY - 11 * a.fScale;
        const col = (mk.eyeshadow === 'twotone' && idx === 1) ? '#1FAB95' : (mk.eyeshadowColor || '#F48FB1');
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(-side * tf.rotRad);
        ctx.scale(tf.scale, tf.scale);
        ctx.fillStyle = col;
        ctx.globalAlpha = mk.eyeshadow === 'smoky' ? 0.78 : 0.62;
        ctx.beginPath();
        ctx.ellipse(0, 0, 30 * a.fScale, mk.eyeshadow === 'smoky' ? 22 * a.fScale : 17 * a.fScale, side * 0.12, Math.PI, Math.PI * 2);
        ctx.fill();
        if (mk.eyeshadow === 'twinkle') {
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#FFFFFF';
          drawSparkleStar(ctx, -10 * a.fScale, -8 * a.fScale, 5 * a.fScale);
          drawSparkleStar(ctx, 11 * a.fScale, -10 * a.fScale, 3.8 * a.fScale);
        }
        ctx.restore();
      });
      ctx.restore();
    }
  }

  function drawMakeupPostFace(ctx, a, mk) {
    if (mk.lashes) {
      const tf = getMakeupTransform(mk, 'lashes');
      ctx.save();
      ctx.strokeStyle = '#18181B';
      ctx.lineCap = 'round';
      [-1, 1].forEach(side => {
        const ex = a.fx + side * a.eyeSpacing;
        const ey = a.eyeY - 22 * a.fScale;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(-side * tf.rotRad);
        ctx.scale(tf.scale, tf.scale);
        const count = mk.lashes === 'doll' ? 5 : (mk.lashes === 'spike' ? 4 : 3);
        ctx.lineWidth = (mk.lashes === 'doll' ? 4.2 : 3.2) * a.fScale;
        for (let i = 0; i < count; i++) {
          const frac = (i / Math.max(1, count - 1)) - 0.5;
          const sx = frac * 34 * a.fScale;
          const sy = Math.abs(frac) * 6 * a.fScale;
          const len = (mk.lashes === 'long' ? 18 : (mk.lashes === 'cat' ? 14 + (side > 0 ? i * 3 : (count - 1 - i) * 3) : 16)) * a.fScale;
          const ang = -Math.PI / 2 + frac * 0.95 + (mk.lashes === 'cat' ? side * 0.28 : 0);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
          ctx.stroke();
        }
        ctx.restore();
      });
      ctx.restore();
    }

    if (mk.lip) {
      const tf = getMakeupTransform(mk, 'lip');
      ctx.save();
      const col = mk.lipColor || '#E53935';
      const my = a.mouthY + 6 * a.fScale;
      ctx.translate(a.fx, my);
      ctx.rotate(tf.rotRad);
      ctx.scale(tf.scale, tf.scale);
      ctx.fillStyle = col;
      ctx.strokeStyle = '#322942';
      ctx.lineWidth = 2.2 * a.fScale;
      if (mk.lip === 'heart_lip') {
        drawTinyHeart(ctx, 0, 0, 15 * a.fScale, col);
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, 20 * a.fScale, 10 * a.fScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (mk.lip === 'glossy') {
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.ellipse(-5 * a.fScale, -3 * a.fScale, 6 * a.fScale, 2.5 * a.fScale, -0.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (Array.isArray(mk.stickers) && mk.stickers.length > 0) {
      const tf = getMakeupTransform(mk, 'stickers');
      mk.stickers.forEach(sid => {
        if (sid === 'star') {
          const sx = a.fx - a.eyeSpacing - 18 * a.fScale, sy = a.cheekY + 12 * a.fScale;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          drawFiveStar(ctx, 0, 0, 10 * a.fScale, '#FFCA3A', '#322942');
          ctx.restore();
        } else if (sid === 'heart') {
          const sx = a.fx + a.eyeSpacing + 18 * a.fScale, sy = a.cheekY + 11 * a.fScale;
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          drawTinyHeart(ctx, 0, 0, 10 * a.fScale, '#FF595E');
          ctx.restore();
        } else if (sid === 'sparkle') {
          ctx.save(); ctx.fillStyle = '#FFFFFF';
          [-1, 1].forEach(side => {
            const sx = a.fx + side * (a.eyeSpacing + 7 * a.fScale), sy = a.eyeY + 25 * a.fScale;
            ctx.save(); ctx.translate(sx, sy); ctx.rotate(-side * tf.rotRad); ctx.scale(tf.scale, tf.scale);
            drawSparkleStar(ctx, 0, 0, 7 * a.fScale);
            ctx.restore();
          });
          ctx.restore();
        } else if (sid === 'butterfly') {
          const bx = a.fx + a.eyeSpacing + 16 * a.fScale, by = a.eyeY - 28 * a.fScale;
          ctx.save(); ctx.translate(bx, by); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          ctx.fillStyle = '#B39DDB'; ctx.strokeStyle = '#322942'; ctx.lineWidth = 1.8 * a.fScale;
          [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(s * 6 * a.fScale, 0, 7 * a.fScale, 5 * a.fScale, s * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
          ctx.restore();
        }
      });
    }

    if (Array.isArray(mk.accessories) && mk.accessories.length > 0) {
      const tf = getMakeupTransform(mk, 'accessories');
      mk.accessories.forEach(aid => {
        if (aid === 'pearl_pin') {
          const px = a.fx - a.eyeSpacing * 0.8, py = a.eyeY - 46 * a.fScale;
          ctx.save(); ctx.translate(px, py); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          for (let i = 0; i < 3; i++) {
            ctx.fillStyle = '#FFFDF9'; ctx.strokeStyle = '#322942'; ctx.lineWidth = 1.8 * a.fScale;
            ctx.beginPath(); ctx.arc(i * 9 * a.fScale, -i * 2 * a.fScale, 5.2 * a.fScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
        } else if (aid === 'mini_ribbon') {
          const rx = a.fx + a.eyeSpacing * 0.95, ry = a.eyeY - 44 * a.fScale;
          ctx.save(); ctx.translate(rx, ry); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          drawBow(ctx, 0, 0, 15 * a.fScale, '#FF6B9D');
          ctx.restore();
        } else if (aid === 'glasses') {
          ctx.save(); ctx.translate(a.fx, a.eyeY - 2 * a.fScale); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          drawRoundGlasses(ctx, 0, 0, a.eyeSpacing, a.fScale, '#322942', 'rgba(255,255,255,0.2)');
          ctx.restore();
        } else if (aid === 'gem_drop') {
          const gx = a.fx + a.eyeSpacing * 0.95, gy = a.eyeY + 28 * a.fScale;
          ctx.save(); ctx.translate(gx, gy); ctx.rotate(tf.rotRad); ctx.scale(tf.scale, tf.scale);
          ctx.fillStyle = '#00F5D4'; ctx.strokeStyle = '#322942'; ctx.lineWidth = 1.8 * a.fScale;
          ctx.beginPath(); ctx.moveTo(0, -7 * a.fScale); ctx.lineTo(5.5 * a.fScale, 0); ctx.lineTo(0, 7 * a.fScale); ctx.lineTo(-5.5 * a.fScale, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      });
    }
  }

  function drawTinyHeart(ctx, x, y, r, color) {
    ctx.save(); ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(x, y + r * 0.45);
    ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.55, y - r * 0.9, x, y - r * 0.3);
    ctx.bezierCurveTo(x + r * 0.55, y - r * 0.9, x + r, y - r * 0.2, x, y + r * 0.45);
    ctx.fill(); ctx.restore();
  }
  function drawSparkleStar(ctx, x, y, r) {
    ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
  }
  function drawFiveStar(ctx, x, y, r, fill, stroke) {
    ctx.save(); ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = (i * Math.PI) / 5 - Math.PI / 2, dist = i % 2 === 0 ? r : r * 0.45;
      const px = x + Math.cos(rad) * dist, py = y + Math.sin(rad) * dist;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function drawBow(ctx, x, y, size, color) {
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = '#322942'; ctx.lineWidth = 2.5;
    [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * size, y - size * 0.55); ctx.lineTo(x + s * size * 0.92, y + size * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    ctx.beginPath(); ctx.arc(x, y, size * 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function drawRoundGlasses(ctx, fx, ey, eyeSpacing, fScale, frameCol, lensFill) {
    ctx.save(); ctx.strokeStyle = frameCol; ctx.fillStyle = lensFill; ctx.lineWidth = 3.5 * fScale;
    ctx.beginPath(); ctx.moveTo(fx - eyeSpacing + 24 * fScale, ey); ctx.lineTo(fx + eyeSpacing - 24 * fScale, ey); ctx.stroke();
    [-1, 1].forEach(side => { const ex = fx + side * eyeSpacing; ctx.beginPath(); ctx.arc(ex, ey, 28 * fScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    ctx.restore();
  }

  // ── 배틀 능력치 & 독자적 기술 생성 ──
  function deriveBattleProfile(art) {
    const cd = art.characterData || art;
    const shape = cd.shapeType || 'circle';
    const seed = Math.abs(cd.seed || 20261125);
    const dens = cd.densityMultiplier || 1.0;
    const level = 14 + (seed % 12);

    let attr = '바운스', attrColor = '#8F1346', atk = 24, def = 16, spd = 22, hp = 124;
    let skills = [
      { id: 'basic', name: '도형 톡톡 어택', cost: 0, gain: 25, power: 1.0, kind: 'attack', fx: 'orb', desc: '기본 겹침 타격 (+25 EN)' },
      { id: 'special', name: '85% 겹침 러시', cost: 25, gain: 0, power: 1.48, kind: 'attack', fx: 'burst', desc: '연속 원형 파동 (25 EN)' },
      { id: 'guard', name: '평면 실드 가드', cost: 0, gain: 30, power: 0, kind: 'guard', fx: 'shield', desc: '피해 65% 방어 + HP10 & +30 EN' },
      { id: 'ult', name: '초입체 레이어 폭발', cost: 50, gain: 0, power: 2.15, kind: 'attack', fx: 'mega', desc: '10중첩 필살기! (50 EN)' }
    ];

    if (shape === 'square') {
      attr = '솔리드'; attrColor = '#117EAD';
      atk = 23 + (seed % 5); def = 21 + ((seed >> 2) % 4); spd = 16 + (seed % 4); hp = 136;
      skills = [
        { id: 'basic', name: '각진 모서리 펀치', cost: 0, gain: 25, power: 1.0, kind: 'attack', fx: 'orb', desc: '단단한 사각 타격 (+25 EN)' },
        { id: 'special', name: '그림자 80% 봉인', cost: 25, gain: 0, power: 1.45, kind: 'attack', fx: 'burst', desc: '깊은 음영 압축 (25 EN)' },
        { id: 'guard', name: '큐브 철벽 가드', cost: 0, gain: 30, power: 0, kind: 'guard', fx: 'shield', desc: '피해 65% 방어 + HP10 & +30 EN' },
        { id: 'ult', name: '큐비즘 풀 스윙', cost: 50, gain: 0, power: 2.12, kind: 'attack', fx: 'mega', desc: '거대 슬랩 강타! (50 EN)' }
      ];
    } else if (shape === 'triangle') {
      attr = '프리즘'; attrColor = '#1FAB95';
      atk = 27 + (seed % 5); def = 14 + ((seed >> 2) % 3); spd = 26 + (seed % 4); hp = 116;
      skills = [
        { id: 'basic', name: '삼각 뾰족 찌르기', cost: 0, gain: 25, power: 1.02, kind: 'attack', fx: 'orb', desc: '날렵한 꼭짓점 타격 (+25 EN)' },
        { id: 'special', name: '하이라이트 섬광', cost: 25, gain: 0, power: 1.52, kind: 'attack', fx: 'burst', desc: '15% 빛 반사 공격 (25 EN)' },
        { id: 'guard', name: '프리즘 회피 장막', cost: 0, gain: 30, power: 0, kind: 'guard', fx: 'shield', desc: '피해 65% 방어 + HP10 & +30 EN' },
        { id: 'ult', name: '프리즘 빅뱅 스트라이크', cost: 50, gain: 0, power: 2.22, kind: 'attack', fx: 'mega', desc: '삼각 파편 전방위 쇄도! (50 EN)' }
      ];
    } else {
      atk += (seed % 5);
      def += ((seed >> 2) % 4);
      spd += ((seed >> 3) % 5);
      hp += Math.round((dens - 1) * 14);
    }

    return { art, name: art.title || '몽몽이', level, attr, attrColor, maxHp: hp, atk, def, spd, skills };
  }

  function deriveDateProfile(art) {
    const cd = art.characterData || art;
    const seed = Math.abs(cd.seed || 20261125);
    const cols = cd.customColors || PALETTE_5;
    return {
      art,
      name: art.title || '몽몽이',
      personality: DATE_TRAIT_POOL.personality[seed % DATE_TRAIT_POOL.personality.length],
      favColor: cols[0] || '#8F1346',
      weekend: DATE_TRAIT_POOL.weekend[(seed >> 2) % DATE_TRAIT_POOL.weekend.length],
      food: DATE_TRAIT_POOL.food[(seed >> 3) % DATE_TRAIT_POOL.food.length],
      idealFriend: DATE_TRAIT_POOL.idealFriend[(seed >> 4) % DATE_TRAIT_POOL.idealFriend.length],
      travel: DATE_TRAIT_POOL.travel[(seed >> 5) % DATE_TRAIT_POOL.travel.length]
    };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // MONGMONG WORLD CONTROLLER
  // ═══════════════════════════════════════════════════════════════════════════
  const HUB_GREETINGS = [
    '어이구, 우리 주인님 솜씨가 갈수록 물이 오르구먼유! 화보도 찍고 노닥거리면서 나 좀 더 근사하게 키워 주슈.',
    '1970년 종이 뭉치 속에서 천 년을 기다렸잖유! 어서 화보도 찍고 시선강탈 한 판 혀 봅시다유.',
    '세상에나 마상에나, 3026년 광장은 별천지구먼유! 주인님이 때깔 곱게 꾸며 주실 거쥬?'
  ];

  const MongmongWorld = {
    CROWD_PHOTO_SOURCES,
    isTransitioning: false,
    lastClickOrigin: { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 },
    hubTalkUntil: 0,
    rafId: null,

    init: function () {
      loadPersistedState();
      this.bindCursorLight();
      this.renderExhibitionCrowd();
      this.bindCrowdCheerEvents();
      if (!this._debugShortcutBound) {
        this._debugShortcutBound = true;
        global.addEventListener('keydown', (e) => {
          if (e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
            e.preventDefault();
            GrowthEngine.toggleDebugPanel();
          }
        });
      }
    },

    buildGutterCutoutHTML: function (slotCfg, side) {
      const photo = CROWD_PHOTO_SOURCES[slotCfg.photoIdx % CROWD_PHOTO_SOURCES.length] || CROWD_PHOTO_SOURCES[0];
      const flipCls = side === 'right' ? 'crowd-flip-left' : '';
      const depthCls = slotCfg.depth === 'fore' ? 'depth-fore' : 'depth-mid';
      return `
        <div class="world-crowd-cutout ${depthCls} ${photo.polyClass}"
             style="display:none;width:${slotCfg.w}px;height:${slotCfg.h}px;top:${slotCfg.top};left:${slotCfg.left || 'auto'};right:${slotCfg.right || 'auto'};--base-tilt:${slotCfg.tilt}deg;animation-delay:${slotCfg.delay}s;">
          <div class="world-crowd-cutout-orient ${flipCls}">
            <div class="world-crowd-cutout-paper">
              <div class="world-crowd-cutout-clip">
                <img class="world-crowd-cutout-img" src="${photo.src}" alt="${photo.label} 실사 종이 콜라주" draggable="false" onload="var c=this.closest('.world-crowd-cutout');if(c)c.style.display='';" onerror="var c=this.closest('.world-crowd-cutout');if(c)c.style.display='none';" />
                <div class="world-crowd-cutout-halftone" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    renderExhibitionCrowd: function () {
      const leftSlots = [
        // 슬림 여백 폭(115~165px)에 맞춘 중경·전경 관객 배치
        { photoIdx: 2, depth: 'mid', w: 124, h: 162, top: '4%', left: '2px', tilt: -3.0, delay: 0.1 },
        { photoIdx: 3, depth: 'mid', w: 132, h: 170, top: '28%', left: '10px', tilt: 2.0, delay: 0.6 },
        { photoIdx: 0, depth: 'fore', w: 158, h: 204, top: '49%', left: '-6px', tilt: 1.5, delay: 0.3 },
        { photoIdx: 1, depth: 'fore', w: 146, h: 186, top: '68%', left: '14px', tilt: -2.0, delay: 0.9 }
      ];
      const rightSlots = [
        { photoIdx: 3, depth: 'mid', w: 126, h: 164, top: '5%', right: '2px', tilt: 3.0, delay: 0.25 },
        { photoIdx: 0, depth: 'mid', w: 134, h: 172, top: '27%', right: '10px', tilt: -2.0, delay: 0.75 },
        { photoIdx: 1, depth: 'fore', w: 158, h: 204, top: '48%', right: '-6px', tilt: -1.5, delay: 0.45 },
        { photoIdx: 2, depth: 'fore', w: 148, h: 190, top: '67%', right: '12px', tilt: 2.0, delay: 1.05 }
      ];

      const leftGutter = document.getElementById('worldGutterCrowdLeft');
      if (leftGutter) {
        leftGutter.innerHTML = leftSlots.map(s => this.buildGutterCutoutHTML(s, 'left')).join('');
      }
      const rightGutter = document.getElementById('worldGutterCrowdRight');
      if (rightGutter) {
        rightGutter.innerHTML = rightSlots.map(s => this.buildGutterCutoutHTML(s, 'right')).join('');
      }
    },

    triggerCrowdCheer: function (clientX, clientY) {
      if (global.MongmongAudio) {
        global.MongmongAudio.unlock();
        global.MongmongAudio.playSfx('crowdCheer');
      }

      const worldEl = document.getElementById('viewMongmongWorld');
      if (!worldEl || !worldEl.classList.contains('active')) return;

      const cutouts = worldEl.querySelectorAll('.world-crowd-cutout');
      cutouts.forEach((el, idx) => {
        el.classList.remove('is-cutout-nodding');
        el.style.animationDelay = '';
        if (idx % 2 === 0 || Math.random() > 0.22) {
          void el.offsetWidth;
          el.classList.add('is-cutout-nodding');
        }
      });
      clearTimeout(this._cheerResetTimer);
      this._cheerResetTimer = setTimeout(() => {
        worldEl.querySelectorAll('.world-crowd-cutout.is-cutout-nodding').forEach(el => {
          el.classList.remove('is-cutout-nodding');
        });
      }, 1150);

      const fxLayer = document.getElementById('worldCheerFxLayer');
      if (!fxLayer) return;
      const icons = ['어이구!', '찰칵!', '때깔 곱다!', '좋구나!', '얼씨구!', '최고여!'];
      const w = worldEl.clientWidth || window.innerWidth;
      const h = worldEl.clientHeight || window.innerHeight;

      for (let i = 0; i < 4; i++) {
        const pop = document.createElement('div');
        pop.className = 'world-cheer-pop';
        pop.textContent = icons[(Math.floor(Math.random() * icons.length))];
        let px;
        let py;
        if (i === 0 && typeof clientX === 'number' && typeof clientY === 'number' && (clientX > 0 || clientY > 0)) {
          const rect = worldEl.getBoundingClientRect();
          px = clientX - rect.left;
          py = clientY - rect.top - 10;
        } else {
          px = (i % 2 === 0) ? (36 + Math.random() * 140) : (w - 36 - Math.random() * 140);
          py = h * (0.22 + Math.random() * 0.56);
        }
        pop.style.left = Math.max(24, Math.min(w - 24, px)) + 'px';
        pop.style.top = Math.max(50, Math.min(h - 24, py)) + 'px';
        pop.style.animationDelay = (i * 0.06) + 's';
        fxLayer.appendChild(pop);
        setTimeout(() => pop.remove(), 950);
      }
    },

    bindCrowdCheerEvents: function () {
      if (this._crowdCheerBound) return;
      this._crowdCheerBound = true;
      const worldEl = document.getElementById('viewMongmongWorld');
      if (!worldEl) return;

      worldEl.addEventListener('click', (e) => {
        if (!worldEl.classList.contains('active')) return;
        const target = e.target;
        if (!target || !target.closest) return;
        if (target.closest('#btnAudioWorld')) return;
        const interactive = target.closest(
          'button, [role="button"], canvas, .world-room-bubble, .vn-dialogue-shell, .world-dialogue-box, input[type="range"], input[type="text"], .world-mode-card, .world-char-chip'
        );
        if (!interactive) return;
        this.triggerCrowdCheer(e.clientX, e.clientY);
      }, true);
    },
    Growth: GrowthEngine,

    // 마우스 커서 광원 연동 -> 80% 하드 그림자 & 하이라이트 포인트 실시간 이동
    bindCursorLight: function () {
      if (this._cursorLightBound) return;
      this._cursorLightBound = true;
      const shell = document.getElementById('viewMongmongWorld');
      if (!shell) return;
      let pending = false;
      let lastX = window.innerWidth * 0.25;
      let lastY = window.innerHeight * 0.25;
      const updateLightVars = () => {
        pending = false;
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        const nx = (lastX / w - 0.5) * 2;
        const ny = (lastY / h - 0.5) * 2;
        const sx = Math.max(-11, Math.min(11, -nx * 9.0));
        const sy = Math.max(-11, Math.min(11, -ny * 9.0 + 2.5));
        const hx = Math.max(6, Math.min(24, 14 + nx * 6));
        const hy = Math.max(6, Math.min(24, 12 + ny * 5));
        shell.style.setProperty('--w-lx', nx.toFixed(3));
        shell.style.setProperty('--w-ly', ny.toFixed(3));
        shell.style.setProperty('--w-sx', sx.toFixed(1) + 'px');
        shell.style.setProperty('--w-sy', sy.toFixed(1) + 'px');
        shell.style.setProperty('--w-sx-sm', (sx * 0.52).toFixed(1) + 'px');
        shell.style.setProperty('--w-sy-sm', (sy * 0.52).toFixed(1) + 'px');
        shell.style.setProperty('--w-hx', hx.toFixed(1) + '%');
        shell.style.setProperty('--w-hy', hy.toFixed(1) + '%');
      };
      shell.addEventListener('pointermove', (e) => {
        lastX = e.clientX;
        lastY = e.clientY;
        if (!pending) {
          pending = true;
          requestAnimationFrame(updateLightVars);
        }
      }, { passive: true });
    },

    // 숨겨진 능력치 수준에 따라 배경·프레임 상단 기하 도형 밀도와 부유 높이를 간접 조절
    syncGrowthAtmosphere: function (artId) {
      const container = document.getElementById('worldSculptOrbits');
      const shell = document.getElementById('viewMongmongWorld');
      const targetArt = artId || (getSelectedArtwork() && getSelectedArtwork().id);
      if (!container || !targetArt) return;
      const gp = GrowthEngine.getGrowthProfile(targetArt);
      const tier = gp.auraTier || 0;
      if (shell) shell.dataset.growthTier = String(tier);
      if (container.dataset.renderedTier === String(tier)) return;
      container.dataset.renderedTier = String(tier);

      const presets = {
        0: [
          { left: '2%', top: '80%', op: 0.12, items: [{ w: 54, r: '50%', bg: '#E7BEAC' }, { w: 28, r: '50%', bg: '#2C2339', ml: -12, mt: 18 }] },
          { left: '91%', top: '82%', op: 0.12, items: [{ w: 48, r: '10px', bg: '#147B8C' }] }
        ],
        1: [
          { left: '2.5%', top: '62%', op: 0.16, items: [{ w: 68, r: '50%', bg: '#E7BEAC' }, { w: 36, r: '50%', bg: '#8F1346', ml: -14, mt: 24 }] },
          { left: '90%', top: '58%', op: 0.16, items: [{ w: 58, r: '12px', bg: '#147B8C' }, { w: 32, r: '50%', bg: '#E7BEAC', ml: -12, mt: -20 }] },
          { left: '48%', top: '84%', op: 0.13, items: [{ w: 42, r: '50%', bg: '#2C2339' }] }
        ],
        2: [
          { left: '2%', top: '24%', op: 0.20, items: [{ w: 76, r: '50%', bg: '#E7BEAC' }, { w: 44, r: '50%', bg: '#8F1346', ml: -16, mt: 26 }] },
          { left: '91%', top: '28%', op: 0.20, items: [{ w: 66, r: '12px', bg: '#147B8C' }, { w: 38, r: '50%', bg: '#E7BEAC', ml: -14, mt: -22 }] },
          { left: '4%', top: '76%', op: 0.16, items: [{ w: 54, r: '10px', bg: '#2C2339' }, { w: 30, r: '50%', bg: '#147B8C', ml: -10, mt: 16 }] },
          { left: '89%', top: '78%', op: 0.16, items: [{ w: 62, r: '50%', bg: '#8F1346' }] }
        ],
        3: [
          { left: '2%', top: '12%', op: 0.24, items: [{ w: 84, r: '50%', bg: '#E7BEAC' }, { w: 50, r: '50%', bg: '#8F1346', ml: -18, mt: 28 }, { w: 24, r: '50%', bg: '#FFFFFF', ml: -10, mt: -20 }] },
          { left: '42%', top: '6%', op: 0.19, items: [{ w: 48, r: '50%', bg: '#147B8C' }, { w: 30, r: '10px', bg: '#E7BEAC', ml: -12, mt: 14 }] },
          { left: '91%', top: '14%', op: 0.24, items: [{ w: 74, r: '14px', bg: '#147B8C' }, { w: 44, r: '50%', bg: '#8F1346', ml: -16, mt: -22 }] },
          { left: '3%', top: '74%', op: 0.18, items: [{ w: 58, r: '10px', bg: '#2C2339' }, { w: 34, r: '50%', bg: '#E7BEAC', ml: -12, mt: 18 }] },
          { left: '90%', top: '76%', op: 0.19, items: [{ w: 68, r: '50%', bg: '#8F1346' }, { w: 34, r: '50%', bg: '#147B8C', ml: -12, mt: -18 }] }
        ]
      };

      const clusters = presets[tier] || presets[0];
      container.innerHTML = clusters.map(cl => `
        <div class="world-orbit-cluster" style="left:${cl.left};top:${cl.top};opacity:${cl.op};">
          ${cl.items.map(it => `<div class="world-orbit-shape" style="width:${it.w}px;height:${it.w}px;border-radius:${it.r};background:${it.bg};margin-left:${it.ml || 0}px;margin-top:${it.mt || 0}px;"></div>`).join('')}
        </div>
      `).join('');
    },

    enterFromClick: function (artData, clientX, clientY) {
      if (this.isTransitioning) return;
      this.isTransitioning = true;

      if (artData && artData.id) STATE_STORE.selectedArtId = artData.id;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ox = (typeof clientX === 'number') ? Math.max(0, Math.min(vw, clientX)) : vw * 0.5;
      const oy = (typeof clientY === 'number') ? Math.max(0, Math.min(vh, clientY)) : vh * 0.5;
      this.lastClickOrigin = { x: ox, y: oy };

      const worldEl = document.getElementById('viewMongmongWorld');
      const ringEl = document.getElementById('worldRevealRing');
      if (!worldEl) { this.isTransitioning = false; return; }
      if (global.MongmongAudio) {
        global.MongmongAudio.unlock();
        global.MongmongAudio.playSfx('reveal');
      }

      this.setMode('hub');
      this.startLoop();
      this.hubTalkUntil = performance.now() + 1800;
      setTimeout(() => {
        if (STATE_STORE.mode === 'hub' && global.MongmongAudio) {
          const b = document.getElementById('worldHubBubble');
          global.MongmongAudio.playVoiceBurst({
            art: getSelectedArtwork(),
            text: b ? b.textContent : '반가워!',
            tag: 'hubGreet',
            contour: 'rising'
          });
        }
      }, 360);

      const maxR = Math.ceil(Math.hypot(Math.max(ox, vw - ox), Math.max(oy, vh - oy))) + 48;
      worldEl.classList.add('active');
      worldEl.style.pointerEvents = 'none';
      worldEl.style.clipPath = `circle(0px at ${ox}px ${oy}px)`;

      if (ringEl && typeof ringEl.animate === 'function') {
        ringEl.style.left = ox + 'px';
        ringEl.style.top = oy + 'px';
        ringEl.animate([
          { transform: 'scale(0.1)', opacity: 0.95 },
          { transform: `scale(${Math.max(20, maxR / 10)})`, opacity: 0 }
        ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
      }

      const finish = () => {
        worldEl.style.clipPath = 'none';
        worldEl.style.pointerEvents = 'auto';
        this.isTransitioning = false;
        if (global.GlobalChannelDial) global.GlobalChannelDial.syncFromCurrentState();
      };

      if (typeof worldEl.animate === 'function') {
        const anim = worldEl.animate([
          { clipPath: `circle(0px at ${ox}px ${oy}px)` },
          { clipPath: `circle(${maxR}px at ${ox}px ${oy}px)` }
        ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
        const safeFinish = () => {
          try { anim.cancel(); } catch (e) {}
          finish();
        };
        anim.onfinish = safeFinish;
        setTimeout(() => { if (this.isTransitioning) safeFinish(); }, 760);
      } else {
        finish();
      }
    },

    openDirectMode: function (modeName) {
      const worldEl = document.getElementById('viewMongmongWorld');
      if (!worldEl) return;
      this.isTransitioning = false;
      worldEl.classList.add('active');
      worldEl.style.clipPath = 'none';
      worldEl.style.pointerEvents = 'auto';
      this.setMode(modeName || 'hub');
      this.startLoop();
      if (global.GlobalChannelDial) global.GlobalChannelDial.syncFromCurrentState();
    },

    returnToMuseum: function () {
      if (this.isTransitioning) return;
      this.isTransitioning = true;
      if (this.Battle && typeof this.Battle.cleanup === 'function') {
        this.Battle.cleanup();
      }
      if (this.MagazineStyling && typeof this.MagazineStyling.stopGhostTutorial === 'function') {
        this.MagazineStyling.stopGhostTutorial();
      }
      if (STATE_STORE.mode === 'styling' && typeof this.resetStylingPose === 'function') {
        this.resetStylingPose(false);
      }
      if (typeof switchView === 'function') {
        switchView('3d');
      }
      if (global.MongmongAudio) {
        global.MongmongAudio.playSfx('reveal');
        global.MongmongAudio.setTrack('museum3d');
      }

      const worldEl = document.getElementById('viewMongmongWorld');
      if (!worldEl) { this.isTransitioning = false; return; }
      const vw = window.innerWidth, vh = window.innerHeight;
      const ox = this.lastClickOrigin ? this.lastClickOrigin.x : vw * 0.5;
      const oy = this.lastClickOrigin ? this.lastClickOrigin.y : vh * 0.5;
      const maxR = Math.ceil(Math.hypot(Math.max(ox, vw - ox), Math.max(oy, vh - oy))) + 48;

      worldEl.style.pointerEvents = 'none';
      const finish = () => {
        worldEl.classList.remove('active');
        worldEl.style.clipPath = '';
        worldEl.style.pointerEvents = '';
        this.stopLoop();
        this.isTransitioning = false;
        if (typeof threeEngine !== 'undefined') threeEngine.onResize();
        if (global.GlobalChannelDial) global.GlobalChannelDial.syncFromCurrentState();
      };

      if (typeof worldEl.animate === 'function') {
        const anim = worldEl.animate([
          { clipPath: `circle(${maxR}px at ${ox}px ${oy}px)` },
          { clipPath: `circle(0px at ${ox}px ${oy}px)` }
        ], { duration: 460, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' });
        const safeFinish = () => {
          try { anim.cancel(); } catch (e) {}
          finish();
        };
        anim.onfinish = safeFinish;
        setTimeout(() => { if (this.isTransitioning) safeFinish(); }, 540);
      } else {
        finish();
      }
    },

    resetStylingPose: function (reRenderNow) {
      const art = getSelectedArtwork();
      if (!art) return;
      const custom = getCustomization(art.id);
      if (custom && (custom.fashionPose || custom.poseIndex)) {
        custom.fashionPose = null;
        custom.poseIndex = 0;
        persistState();
      }
      if (reRenderNow) {
        if (STATE_STORE.mode === 'hub') {
          const c = document.getElementById('worldHubCanvas');
          const gp = GrowthEngine.getGrowthProfile(art.id);
          if (c) renderMongmongOnCanvas(c, art, { zoom: 1.18, growthAuraTier: gp.auraTier, isEyeSmile: gp.isReady, fashionPose: null });
        } else if (STATE_STORE.mode === 'exhibition') {
          const ec = document.getElementById('exhibitionCharCanvas');
          if (ec) renderMongmongOnCanvas(ec, art, { zoom: 1.0, showGroundShadow: true, fashionPose: null });
        }
      }
    },

    setMode: function (modeName) {
      const prevMode = STATE_STORE.mode;
      if (modeName === 'dressup' || modeName === 'makeup') {
        modeName = 'styling';
      }
      if (prevMode === 'styling' && modeName !== 'styling') {
        this.resetStylingPose(false);
      }
      if (this.MagazineStyling && typeof this.MagazineStyling.stopGhostTutorial === 'function' && modeName !== 'styling') {
        this.MagazineStyling.stopGhostTutorial();
      }
      if (this.Battle && typeof this.Battle.cleanup === 'function' && modeName !== 'battle') {
        this.Battle.cleanup();
      }
      if (this.Date && typeof this.Date.clearTyping === 'function' && modeName !== 'date') {
        this.Date.clearTyping();
        if (typeof this.Date.clearChoiceTimers === 'function') this.Date.clearChoiceTimers();
      }
      if (this.Exhibition && typeof this.Exhibition.clearJudgingTimers === 'function' && modeName !== 'exhibition') {
        this.Exhibition.clearJudgingTimers();
      }
      STATE_STORE.mode = modeName;
      const worldShellEl = document.getElementById('viewMongmongWorld');
      if (worldShellEl) worldShellEl.dataset.worldMode = modeName;
      if (global.MongmongAudio) {
        const trackMap = { hub: 'hub', battle: 'battle', styling: 'styling', date: 'styling', exhibition: 'exhibition' };
        global.MongmongAudio.setTrack(trackMap[modeName] || 'hub');
        global.MongmongAudio.syncUI();
      }
      document.querySelectorAll('.world-screen').forEach(scr => scr.classList.remove('active'));
      const target = document.getElementById(`worldScreen-${modeName}`);
      if (target) target.classList.add('active');

      const art = getSelectedArtwork();
      const titleEl = document.getElementById('worldActiveTitle');
      if (titleEl) {
        const modeMap = {
          hub: '나만의 몽몽이 놀이터',
          styling: 'POP FASHION · 매거진 스타일링',
          battle: 'NO. 03 · SCENE STEALER (시선강탈)',
          date: 'MONGMONG TALK · 대화하기',
          exhibition: 'MONGMONG EXHIBITION'
        };
        titleEl.textContent = `${art.title || '몽몽이'} · ${modeMap[modeName] || ''}`;
      }

      if (modeName === 'hub') this.renderHub();
      else if (modeName === 'battle') this.Battle.mount();
      else if (modeName === 'styling') this.MagazineStyling.mount();
      else if (modeName === 'date') this.Date.mount();
      else if (modeName === 'exhibition') this.Exhibition.mount();
      this.syncGrowthAtmosphere(art.id);
      GrowthEngine.refreshDebugPanel();
      if (global.GlobalChannelDial) global.GlobalChannelDial.syncFromCurrentState();
    },

    selectCharacter: function (artId) {
      STATE_STORE.selectedArtId = artId;
      this.setMode(STATE_STORE.mode);
      if (STATE_STORE.mode === 'hub') {
        this.pokeHubCharacter();
      }
    },

    lastHubGreetingIdx: -1,
    formatMagazineBubbleHTML: function (rawText) {
      const esc = String(rawText || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
      const highlights = [
        { term: '우리 주인님 솜씨', cls: 'mag-bubble-hl-r' },
        { term: '포토존 시선강탈', cls: 'mag-bubble-hl-r' },
        { term: '거울 앞 멋 부리기', cls: 'mag-bubble-hl-y' },
        { term: '두런두런 수다', cls: 'mag-bubble-hl-y' },
        { term: '시선강탈', cls: 'mag-bubble-hl-r' },
        { term: '때깔 곱게', cls: 'mag-bubble-hl-y' },
        { term: '근사하게', cls: 'mag-bubble-hl-y' },
        { term: '노닥거리면서', cls: 'mag-bubble-hl-y' },
        { term: '화보', cls: 'mag-bubble-hl-r' },
        { term: '상장', cls: 'mag-bubble-hl-y' },
        { term: '대상', cls: 'mag-bubble-hl-y' }
      ];
      let out = esc;
      for (let i = 0; i < highlights.length; i++) {
        const h = highlights[i];
        if (out.indexOf(h.term) !== -1 && out.indexOf('mag-bubble-hl-') === -1) {
          out = out.replace(h.term, '<span class="' + h.cls + '">' + h.term + '</span>');
          break;
        }
      }
      return out;
    },

    pokeHubCharacter: function () {
      const art = getSelectedArtwork();
      const gp = GrowthEngine.getGrowthProfile(art.id);
      const pool = [gp.hubGreet, ...HUB_GREETINGS];
      let idx = Math.floor(Math.random() * pool.length);
      if (pool.length > 1 && idx === this.lastHubGreetingIdx) {
        idx = (idx + 1) % pool.length;
      }
      this.lastHubGreetingIdx = idx;
      const phrase = pool[idx];
      const b = document.getElementById('worldHubBubble');
      if (b) b.innerHTML = this.formatMagazineBubbleHTML(phrase);
      this.hubTalkUntil = performance.now() + 1800;
      if (global.MongmongAudio) {
        global.MongmongAudio.playVoiceBurst({
          art,
          text: phrase,
          tag: 'hubBubble',
          contour: 'rising'
        });
      }
    },

    renderHub: function () {
      const art = getSelectedArtwork();
      const arcText = document.getElementById('worldHubArcTextPath');
      const custom = getCustomization(art.id);
      const gp = GrowthEngine.getGrowthProfile(art.id);

      const equippedLook = getMagazineLook(custom.magazineLookId);
      const metaStr = equippedLook
        ? `${art.title || '몽몽이'} · ${equippedLook.index} (${equippedLook.title})`
        : `${art.title || '몽몽이'} · 매거진 스타일링 미착용`;
      if (arcText) arcText.textContent = metaStr;

      const pill = document.getElementById('worldHubStagePill');
      if (pill) {
        pill.innerHTML = `<span class="tag-dot" style="background:${gp.isReady ? '#A8382B' : '#2E2924'};"></span>${gp.badgeLabel}`;
      }
      const b = document.getElementById('worldHubBubble');
      if (b) b.innerHTML = this.formatMagazineBubbleHTML(gp.hubGreet);

      this.renderHubBook(gp);

      const c = document.getElementById('worldHubCanvas');
      if (c) renderMongmongOnCanvas(c, art, { zoom: 1.04, growthAuraTier: gp.auraTier, isEyeSmile: gp.isReady, fashionPose: null });
      this.syncGrowthAtmosphere(art.id);
    },

    HUB_PAGES: [
      {
        idx: 0,
        no: '01',
        bmLabel: '스타일링',
        mode: 'styling',
        masthead: 'POP FASHION',
        sub: 'NO. 01 · MAGAZINE STYLING',
        ktitle: '01 · 매거진 스타일링',
        catchphrase: '세로 매거진 표지를 찢어 모델 몽몽이에게 직접 붙여 입혀라!',
        issueTag: 'VOL. 78 · 25¢',
        accent: '#A8382B'
      },
      {
        idx: 1,
        no: '02',
        bmLabel: '대화하기',
        mode: 'date',
        masthead: 'YOUNG TALK',
        sub: 'NO. 02 · HEART TO HEART',
        ktitle: '02 · 대화하기',
        catchphrase: '내 몽몽이와 마주 앉아 5단계 밀착 토크로 교감을 쌓는 시간!',
        issueTag: 'VOL. 79 · 25¢',
        accent: '#2D4F73'
      },
      {
        idx: 2,
        no: '03',
        bmLabel: '시선강탈',
        mode: 'battle',
        masthead: 'SCENE STEALER',
        sub: 'NO. 03 · SCENE STEALER',
        ktitle: '03 · 시선강탈',
        catchphrase: '135° 황금 조명 각도로 파파라치 스포트라이트를 독점하라!',
        issueTag: 'VOL. 80 · 30¢',
        accent: '#A8382B'
      },
      {
        idx: 3,
        no: '04',
        bmLabel: '전시회',
        mode: 'exhibition',
        masthead: 'GRAND JURY',
        sub: 'NO. 04 · FINAL CRITIQUE',
        ktitle: '04 · 전시회 심사',
        catchphrase: '교수진 3인의 스톱모션 크리틱 & 전시회 대상 시상식!',
        issueTag: 'FINAL · PASS',
        accent: '#2D4F73'
      }
    ],
    activeHubPageIdx: 0,
    _isHubFlipping: false,

    buildHubPageInnerHTML: function (page) {
      return `
        <div class="hub-pulp-head">
          <span class="hub-pulp-issue">${page.issueTag}</span>
          <span class="hub-pulp-price">PAGE ${page.no} / 04</span>
        </div>
        <div class="hub-pulp-body">
          <span class="hub-pulp-sub" style="background:${page.accent};">${page.sub}</span>
          <div class="hub-pulp-title">${page.masthead}</div>
          <div class="hub-pulp-ktitle">${page.ktitle}</div>
          <p class="hub-pulp-catch">${page.catchphrase}</p>
        </div>
        <div class="hub-pulp-footer">
          <button type="button" class="hub-pulp-enter-btn" onclick="MongmongWorld.setMode('${page.mode}')">입장하기 ↗</button>
          <button type="button" class="hub-pulp-flip-btn" onclick="MongmongWorld.turnHubPage(${(page.idx + 1) % 4})">다음 페이지 넘기기 ↗</button>
        </div>
      `;
    },

    renderHubBook: function (gp, flipPrevIdx) {
      const mount = document.getElementById('worldHubBookMount');
      if (!mount) return;
      const pages = this.HUB_PAGES;
      const curIdx = Math.max(0, Math.min(pages.length - 1, this.activeHubPageIdx || 0));
      const curPage = pages[curIdx];
      const flipLeafHtml = (typeof flipPrevIdx === 'number' && pages[flipPrevIdx])
        ? `<div class="world-pulp-flip-leaf">${this.buildHubPageInnerHTML(pages[flipPrevIdx])}</div>`
        : '';

      mount.innerHTML = `
        <div class="world-pulp-book-stage">
          <article class="world-pulp-page-card">
            ${this.buildHubPageInnerHTML(curPage)}
          </article>
          ${flipLeafHtml}
        </div>
        <nav class="hub-bookmark-rail" aria-label="잡지 책갈피 메뉴">
          ${pages.map((p, idx) => `
            <button type="button"
              class="hub-bookmark-tab ${idx === curIdx ? 'active' : ''}"
              onclick="MongmongWorld.turnHubPage(${idx})">
              <span class="bm-no">${p.no}</span>
              <span>${p.bmLabel}</span>
            </button>
          `).join('')}
        </nav>
      `;
    },

    turnHubPage: function (targetIdx) {
      const len = this.HUB_PAGES.length;
      const nextIdx = ((targetIdx % len) + len) % len;
      if (nextIdx === this.activeHubPageIdx || this._isHubFlipping) return;

      const prevIdx = this.activeHubPageIdx;
      this.activeHubPageIdx = nextIdx;
      this._isHubFlipping = true;

      if (global.MongmongAudio) {
        global.MongmongAudio.unlock();
        global.MongmongAudio.playSfx('pageFlip');
      }

      const gp = GrowthEngine.getGrowthProfile(getSelectedArtwork().id);
      this.renderHubBook(gp, prevIdx);

      setTimeout(() => {
        const leaf = document.querySelector('#worldHubBookMount .world-pulp-flip-leaf');
        if (leaf) leaf.remove();
        this._isHubFlipping = false;
      }, 540);
    },

    startLoop: function () {
      if (this.rafId) return;
      const tick = () => {
        const worldEl = document.getElementById('viewMongmongWorld');
        if (!worldEl || !worldEl.classList.contains('active')) {
          this.rafId = null;
          return;
        }
        const now = performance.now();
        const t = now * 0.001;
        if (STATE_STORE.mode === 'hub') {
          const c = document.getElementById('worldHubCanvas');
          const art = getSelectedArtwork();
          const gp = GrowthEngine.getGrowthProfile(art.id);
          const isTalking = now < this.hubTalkUntil;
          const mouthOpen = isTalking ? ((Math.sin(t * 18) + 1) * 0.48) : 0;
          if (c) renderMongmongOnCanvas(c, art, { zoom: 1.04, animTime: t, growthAuraTier: gp.auraTier, isEyeSmile: isTalking || gp.isReady, mouthOpenRatio: mouthOpen });
        } else if (STATE_STORE.mode === 'battle') {
          this.Battle.tickLoop(now);
          const st = this.Battle.state;
          if (st) {
            const pc = document.getElementById('photoPlayerCanvas');
            const rc = document.getElementById('photoRivalCanvas');
            const pIllusion = this.Battle.getFighterIllusionState(true, now);
            const rIllusion = this.Battle.getFighterIllusionState(false, now);
            if (pc && st.playerArt) {
              renderMongmongOnCanvas(pc, st.playerArt, {
                zoom: pIllusion.depthPopScale > 1.25 ? 1.15 : (pIllusion.depthPopScale < 0.28 ? 1.05 : 1.12),
                showGroundShadow: true,
                animTime: t,
                isEyeSmile: now < (st.playerSmileUntil || 0) || st.winner === 'player',
                dateMood: pIllusion.depthPopScale < 0.25 ? 'flustered' : (now < (st.playerSmileUntil || 0) ? 'maxjoy' : 'happy'),
                illusionState: pIllusion
              });
            }
            if (rc && st.rivalArt) {
              renderMongmongOnCanvas(rc, st.rivalArt, {
                zoom: rIllusion.depthPopScale > 1.25 ? 1.10 : (rIllusion.depthPopScale < 0.28 ? 1.0 : 1.06),
                showGroundShadow: true,
                animTime: t + 1.2,
                isEyeSmile: now < (st.rivalFlexUntil || 0) || st.winner === 'rival',
                dateMood: rIllusion.depthPopScale < 0.25 ? 'gloomy' : (now < (st.rivalFlexUntil || 0) ? 'excited' : 'happy'),
                illusionState: rIllusion
              });
            }
          }
        } else if (STATE_STORE.mode === 'styling') {
          const c = document.getElementById('worldStylingCanvas');
          const art = getSelectedArtwork();
          const custom = getCustomization(art.id);
          const isSmiling = this.MagazineStyling.flashSmileUntil && now < this.MagazineStyling.flashSmileUntil;
          if (c) {
            renderMongmongOnCanvas(c, art, {
              zoom: 0.96,
              showGroundShadow: true,
              animTime: t,
              fashionPose: custom.fashionPose || 'runway_hip',
              isEyeSmile: !!isSmiling
            });
          }
        } else if (STATE_STORE.mode === 'date' && this.Date.state && this.Date.state.subPhase !== 'result') {
          const c = document.getElementById('dateVnCanvas');
          const st = this.Date.state;
          const targetArt = (st && st.char && st.char.art) || (st && st.partner && st.partner.art);
          if (c && targetArt) {
            const isTyping = st.typedCount < (st.fullLine ? st.fullLine.length : 0);
            const mouthOpen = isTyping ? ((Math.sin(t * 20) + 1) * 0.44) : 0;
            renderMongmongOnCanvas(c, targetArt, {
              zoom: 0.92,
              focusFace: true,
              faceTargetYFrac: 0.45,
              rotAmp: st.mood === 'maxjoy' ? 0.24 : 0.18,
              animTime: t,
              dateMood: st.mood || 'happy',
              mouthOpenRatio: mouthOpen
            });
          }
        } else if (STATE_STORE.mode === 'exhibition') {
          const c = document.getElementById('exhibitionCharCanvas');
          const est = this.Exhibition.state;
          const art = (est && est.art) || getSelectedArtwork();
          if (c) {
            const isRes = est && est.stage === 'ceremony' && est.result;
            renderMongmongOnCanvas(c, art, {
              zoom: 1.05,
              showGroundShadow: true,
              animTime: t,
              growthAuraTier: isRes && est.result.rank === 'first' ? 3 : (isRes && est.result.rank === 'second' ? 2 : 0),
              dateMood: isRes ? est.result.mood : 'happy',
              isEyeSmile: isRes ? est.result.isEyeSmile : false,
              rotAmp: isRes && est.result.rank === 'last' ? 0.08 : 0.25
            });
          }
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    },

    stopLoop: function () {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.MagazineStyling && typeof this.MagazineStyling.stopGhostTutorial === 'function') {
        this.MagazineStyling.stopGhostTutorial();
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 2. MONGMONG BATTLE — 16:9 70/30 대각선 구도 + 7규칙 입체 조형 UI 박스
    // ═════════════════════════════════════════════════════════════════════════
    // 2. PHOTOZONE DUEL — 파파라치 & 스포트라이트 대결 (15초 셔터 리듬 · 수치 미표시)
    // ═════════════════════════════════════════════════════════════════════════
    // 2. 3D ILLUSION SPOTLIGHT CLASH (입체 착시 포토존 대결 — 2D-to-3D 모듈러 입체화 + 135° 조명 타이밍)
    // ═════════════════════════════════════════════════════════════════════════
    Battle: {
      state: null,
      _keyBound: false,

      cleanup: function () {
        if (this.state && this.state.running) {
          this.state.running = false;
        }
      },

      bindKeys: function () {
        if (this._keyBound) return;
        this._keyBound = true;
        global.addEventListener('keydown', (e) => {
          const worldEl = document.getElementById('viewMongmongWorld');
          if (!worldEl || !worldEl.classList.contains('active')) return;
          if (STATE_STORE.mode !== 'battle') return;
          const st = this.state;
          if (!st || !st.running || st.winner) return;
          if (e.code === 'Space' || e.key === ' ') {
            const activeTag = document.activeElement && document.activeElement.tagName;
            if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
            e.preventDefault();
            this.strikePose();
          }
        });
      },

      mount: function () {
        this.bindKeys();
        const playerArt = getSelectedArtwork();
        const rivals = getPartnerCandidates(playerArt.id);
        const prevRivalId = this.state && this.state.rivalArt && this.state.rivalArt.id;
        const rivalArt = rivals.find(r => r.id === prevRivalId) || rivals[0];
        this.initMatch(playerArt, rivalArt);
      },

      pickOpponent: function (rivalId) {
        const pArt = getSelectedArtwork();
        const rivalArt = getPartnerCandidates(pArt.id).find(r => r.id === rivalId);
        if (rivalArt) this.initMatch(pArt, rivalArt);
      },

      initMatch: function (playerArt, rivalArt) {
        const now = performance.now();
        const activeLook = getMagazineLook(getCustomization(playerArt.id).magazineLookId);
        const sculptProfile = getSculptSystemProfile(playerArt);
        const rivalProfile = getSculptSystemProfile(rivalArt);
        // 조형 안정도와 매거진 스타일에 따라 초기 스포트라이트 끌어당김 보정
        const stabilityBoost = (sculptProfile.stability - 0.52) * 10;
        const startDom = Math.max(44, Math.min(62, Math.round(50 + stabilityBoost + (activeLook ? 4 : 0))));
        this.state = {
          playerArt,
          rivalArt,
          activeLook,
          sculptProfile,
          rivalProfile,
          running: true,
          winner: null,
          durationMs: 15000,
          startMs: now,
          lastTickMs: now,
          remainingSec: 15,
          ringPhase: 0.4,
          ringScale: 0.92,
          goldenAngleDeg: 135,
          illusionPopPulse: 0,
          // 우세 비율 (0 = 완전 라이벌 3D / 플레이어 2D 평면, 50 = 균형, 100 = 플레이어 3D Pop-Out / 라이벌 2D 평면)
          dominance: startDom,
          illusionAccum: 0,
          synergyAccum: 0,
          domSamples: 0,
          flashesCount: 0,
          crowdCheerPulses: 0,
          poseAttempts: 0,
          poseAccuracySum: 0,
          nextRivalActMs: now + 1120,
          playerSmileUntil: 0,
          rivalFlexUntil: 0
        };
        this.renderUI();
        this.updateVisualStage();
      },

      getFighterIllusionState: function (isPlayer, now) {
        const st = this.state;
        if (!st) {
          return { lightAngleDeg: 135, shadowOpacity: 0.80, depthPopScale: 1.0, layerSpread: 1.0, shadowDistMult: 1.0 };
        }
        const dom = isPlayer ? st.dominance : (100 - st.dominance);
        const pulse = isPlayer ? (st.illusionPopPulse || 0) : 0;
        const baseLight = isPlayer ? st.sculptProfile.lightAngleDeg : st.rivalProfile.lightAngleDeg;

        // 우세할수록 80~95% 그림자 + 레이어 Z 팽창 + 135° 조명 고정 / 열세할수록 10% 이하 그림자 + 평면 2D 종이 위축
        if (dom >= 54) {
          const t = Math.min(1, (dom - 54) / 42);
          return {
            mode: 'popout',
            lightAngleDeg: baseLight + (135 - baseLight) * (0.65 + t * 0.35),
            shadowOpacity: Math.min(0.95, 0.80 + t * 0.15 + pulse * 0.04),
            depthPopScale: 1.14 + t * 0.64 + pulse * 0.48,
            layerSpread: 1.03 + t * 0.11 + pulse * 0.07,
            shadowDistMult: 1.16 + t * 0.56 + pulse * 0.25
          };
        }
        if (dom >= 40) {
          const t = (dom - 40) / 14;
          return {
            mode: 'balanced',
            lightAngleDeg: 95 + t * 40,
            shadowOpacity: 0.46 + t * 0.32,
            depthPopScale: 0.56 + t * 0.52 + pulse * 0.35,
            layerSpread: 0.98 + t * 0.05,
            shadowDistMult: 0.72 + t * 0.42
          };
        }
        const flatT = Math.max(0, Math.min(1, (40 - dom) / 34));
        return {
          mode: 'flat2d',
          lightAngleDeg: isPlayer ? (42 - flatT * 22) : (218 + flatT * 22),
          shadowOpacity: Math.max(0.05, 0.10 - flatT * 0.04),
          depthPopScale: Math.max(0.05, 0.24 - flatT * 0.18),
          layerSpread: Math.max(0.93, 0.97 - flatT * 0.04),
          shadowDistMult: Math.max(0.28, 0.48 - flatT * 0.20)
        };
      },

      triggerCameraFlash: function (side, withCheer) {
        const flashEl = document.getElementById('photoFlashOverlay');
        if (flashEl) {
          flashEl.classList.remove('is-flashing');
          void flashEl.offsetWidth;
          flashEl.classList.add('is-flashing');
        }
        const pLeft = document.getElementById('photoPaparazziLeft');
        const pRight = document.getElementById('photoPaparazziRight');
        [pLeft, pRight].forEach((el, idx) => {
          if (!el) return;
          if (!side || (side === 'left' && idx === 0) || (side === 'right' && idx === 1) || side === 'both') {
            el.classList.remove('is-shooting');
            void el.offsetWidth;
            el.classList.add('is-shooting');
          }
        });
        if (withCheer) {
          document.querySelectorAll('#viewMongmongWorld .world-crowd-cutout').forEach(node => {
            node.classList.remove('is-cutout-nodding');
            void node.offsetWidth;
            node.classList.add('is-cutout-nodding');
          });
        }
      },

      spawnComicPop: function (text, side, tone) {
        const layer = document.getElementById('photoComicLayer');
        if (!layer) return;
        const pop = document.createElement('div');
        pop.className = 'photozone-comic-pop' + (tone ? ` ${tone}` : '');
        pop.textContent = text;
        const xPct = side === 'left'
          ? (16 + Math.random() * 20)
          : (side === 'right' ? (64 + Math.random() * 20) : (42 + Math.random() * 16));
        const yPct = 20 + Math.random() * 28;
        pop.style.left = xPct + '%';
        pop.style.top = yPct + '%';
        layer.appendChild(pop);
        setTimeout(() => pop.remove(), 860);
      },

      strikePose: function () {
        const st = this.state;
        if (!st || !st.running || st.winner) return;
        const now = performance.now();

        // 타겟 골든 링(0.515, 135° 황금 조명 각도) 오차 측정 — 제작소 조형 안정도에 따라 판정 구간 확장
        const diff = Math.abs(st.ringScale - 0.515);
        const goldenHalf = (st.sculptProfile && st.sculptProfile.goldenWindowHalfWidth) || 0.125;
        st.poseAttempts += 1;

        const styleBonus = (st.activeLook && st.activeLook.spotlightBonus) ? st.activeLook.spotlightBonus : 1.0;
        const sculptPull = 0.92 + ((st.sculptProfile && st.sculptProfile.stability) || 0.6) * 0.34;
        const spotMult = styleBonus * sculptPull;

        const pCanvas = document.getElementById('photoPlayerCanvas');
        if (diff <= goldenHalf) {
          // 135° GOLDEN 3D ILLUSION!
          st.poseAccuracySum += 100;
          st.flashesCount += 1;
          st.crowdCheerPulses += 2;
          st.illusionPopPulse = 0.62;
          st.dominance = Math.min(97, st.dominance + 13.0 * spotMult);
          st.playerSmileUntil = now + 960;
          this.triggerCameraFlash('both', true);
          const ovTag = `OVERLAP ${(st.sculptProfile && st.sculptProfile.overlapPct) || 85}%!`;
          const sticker = ['LIGHT 135°!', '3D ILLUSION!', ovTag, 'DEPTH!', '찰칵!'][Math.floor(Math.random() * 5)];
          this.spawnComicPop(sticker, 'left', 'is-iconic');
          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx('photo');
            global.MongmongAudio.playSfx('popout');
            global.MongmongAudio.playSfx('crowdCheer');
          }
          if (pCanvas) {
            pCanvas.classList.remove('is-posing');
            void pCanvas.offsetWidth;
            pCanvas.classList.add('is-posing');
            setTimeout(() => pCanvas.classList.remove('is-posing'), 280);
          }
        } else if (diff <= goldenHalf + 0.12) {
          // GOOD MODULAR POP!
          st.poseAccuracySum += 70;
          st.flashesCount += 1;
          st.crowdCheerPulses += 1;
          st.illusionPopPulse = 0.32;
          st.dominance = Math.min(95, st.dominance + 7.2 * spotMult);
          st.playerSmileUntil = now + 640;
          this.triggerCameraFlash('left', true);
          const goodStickers = ['SHADOW 80%!', '3D POP-OUT!', 'MODULAR 찰칵!'];
          this.spawnComicPop(goodStickers[Math.floor(Math.random() * goodStickers.length)], 'left', '');
          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx('photo');
            global.MongmongAudio.playSfx('crowdCheer');
          }
          if (pCanvas) {
            pCanvas.classList.remove('is-posing');
            void pCanvas.offsetWidth;
            pCanvas.classList.add('is-posing');
            setTimeout(() => pCanvas.classList.remove('is-posing'), 220);
          }
        } else {
          // FLAT 2D MISS TIMING
          st.poseAccuracySum += 16;
          st.illusionPopPulse = 0;
          st.dominance = Math.max(6, st.dominance - 4.2);
          this.spawnComicPop(['FLAT 2D...', 'NO DEPTH!'][Math.floor(Math.random() * 2)], 'left', 'is-miss');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('dialTick');
        }

        this.updateVisualStage();
      },

      tickLoop: function (now) {
        const st = this.state;
        if (!st || !st.running || st.winner) return;

        const dt = Math.min(0.08, Math.max(0.001, (now - st.lastTickMs) * 0.001));
        st.lastTickMs = now;

        // 셔터 타이밍 링 수축·팽창 주기 (~1.25초 사이클) & 135° 조명 게이지 연동
        st.ringPhase += dt * 4.85;
        st.ringScale = 0.72 + 0.36 * Math.cos(st.ringPhase);
        st.goldenAngleDeg = 135 + ((st.ringScale - 0.515) / 0.565) * 90;
        st.illusionPopPulse = Math.max(0, (st.illusionPopPulse || 0) * Math.pow(0.05, dt));

        // 라이벌 AI 주기적 스포트라이트 탈취 (조형 안정도가 높으면 라이벌 견제 방어력 증가)
        if (now >= st.nextRivalActMs) {
          st.nextRivalActMs = now + 980 + Math.random() * 520;
          const defense = 1.0 - (((st.sculptProfile && st.sculptProfile.stability) || 0.5) - 0.3) * 0.28;
          const pull = (4.8 + Math.random() * 4.2) * defense;
          st.dominance = Math.max(6, st.dominance - pull);
          st.rivalFlexUntil = now + 540;
          const rCanvas = document.getElementById('photoRivalCanvas');
          if (rCanvas) {
            rCanvas.classList.remove('is-rival-steal');
            void rCanvas.offsetWidth;
            rCanvas.classList.add('is-rival-steal');
            setTimeout(() => rCanvas.classList.remove('is-rival-steal'), 260);
          }
          this.spawnComicPop(['SHADOW 90%!', 'LIGHT STEAL!', '번쩍!'][Math.floor(Math.random() * 3)], 'right', '');
          this.triggerCameraFlash('right', false);
        }

        // 비공개 3대 지표 샘플 누적
        const isDeep3D = st.dominance >= 52 ? 100 : (st.dominance >= 40 ? 52 : 12);
        const lookBonus = st.activeLook ? st.activeLook.spotlightBonus : 1.0;
        st.illusionAccum += Math.min(100, (st.dominance * 0.55 + isDeep3D * 0.45));
        st.synergyAccum += Math.min(100, st.dominance * lookBonus);
        st.domSamples += 1;

        const elapsed = now - st.startMs;
        const leftMs = Math.max(0, st.durationMs - elapsed);
        const nextSec = Math.ceil(leftMs / 1000);
        if (nextSec !== st.remainingSec) {
          st.remainingSec = nextSec;
          const tEl = document.getElementById('photoTimerVal');
          const pillEl = document.getElementById('photoTimerPill');
          if (tEl) tEl.textContent = `${nextSec}s`;
          if (pillEl) pillEl.classList.toggle('is-urgent', nextSec <= 4 && nextSec > 0);
        }

        this.updateVisualStage();

        if (leftMs <= 0) {
          this.finishMatch();
        }
      },

      updateVisualStage: function () {
        const st = this.state;
        if (!st) return;

        const goldenHalf = (st.sculptProfile && st.sculptProfile.goldenWindowHalfWidth) || 0.125;
        const inGolden = Math.abs(st.ringScale - 0.515) <= goldenHalf;

        const ringEl = document.getElementById('photoMovingRing');
        if (ringEl) {
          ringEl.style.setProperty('--ring-scale', st.ringScale.toFixed(3));
          ringEl.classList.toggle('in-sweet', inGolden);
        }

        // 135° 황금 조명 각도 게이지 바늘 + 구간 폭 업데이트
        const needleEl = document.getElementById('photoGaugeNeedle');
        const lampEl = document.getElementById('photoGaugeLamp');
        if (needleEl) {
          const norm = Math.max(0, Math.min(100, 50 + ((st.goldenAngleDeg - 135) / 90) * 50));
          needleEl.style.setProperty('--needle-pct', norm.toFixed(1) + '%');
          needleEl.classList.toggle('is-hit', inGolden);
        }
        if (lampEl) {
          lampEl.classList.toggle('is-hit', inGolden);
          lampEl.textContent = inGolden ? '★ 135° GOLDEN!' : 'SWEEPING…';
        }

        // 우세도에 따라 천장 스포트라이트 빔 기울기 변경
        const coneEl = document.getElementById('photoSpotlightCone');
        if (coneEl) {
          const bias = (50 - st.dominance) / 50;
          const deg = Math.max(-26, Math.min(26, bias * 25));
          coneEl.style.setProperty('--spot-deg', deg.toFixed(1) + 'deg');
        }

        // 실시간 3D Pop-Out ↔ 평면 2D 위축 상태 클래스 & 다이모 상태 태그 (숫자 점수 없음)
        const pCanvas = document.getElementById('photoPlayerCanvas');
        const rCanvas = document.getElementById('photoRivalCanvas');
        const pTag = document.getElementById('photoPlayerStateTag');
        const rTag = document.getElementById('photoRivalStateTag');

        const pPop = st.dominance >= 54;
        const pFlat = st.dominance < 40;
        const rPop = (100 - st.dominance) >= 54;
        const rFlat = (100 - st.dominance) < 40;

        if (pCanvas) {
          pCanvas.classList.toggle('is-popout-3d', pPop);
          pCanvas.classList.toggle('is-flattened-2d', pFlat);
        }
        if (rCanvas) {
          rCanvas.classList.toggle('is-popout-3d', rPop);
          rCanvas.classList.toggle('is-flattened-2d', rFlat);
        }
        if (pTag) {
          pTag.className = 'photozone-state-tag ' + (pPop ? 'is-popout' : (pFlat ? 'is-flat' : ''));
          pTag.textContent = pPop
            ? '3D POP-OUT · SHADOW DEEP'
            : (pFlat ? 'FLAT 2D · LIGHT LOST' : '3D BALANCED');
        }
        if (rTag) {
          rTag.className = 'photozone-state-tag ' + (rPop ? 'is-popout' : (rFlat ? 'is-flat' : ''));
          rTag.textContent = rPop
            ? '3D POP-OUT · SHADOW DEEP'
            : (rFlat ? 'FLAT 2D · LIGHT LOST' : '3D BALANCED');
        }

        // 하단 두 색의 대비 우세 바 & 좌측 플래시 미터 동기화 (점수 숫자 미표기)
        const fillEl = document.getElementById('photoDomPlayerFill');
        if (fillEl) {
          fillEl.style.width = st.dominance.toFixed(1) + '%';
        }
        const meterEl = document.getElementById('photoFlashMeterFill');
        if (meterEl) {
          meterEl.style.width = st.dominance.toFixed(1) + '%';
        }
        const shotEl = document.getElementById('photoShotCount');
        if (shotEl) shotEl.textContent = String(st.flashesCount || 0);
        const cheerEl = document.getElementById('photoCheerCount');
        if (cheerEl) cheerEl.textContent = String(st.crowdCheerPulses || 0);
      },

      finishMatch: function () {
        const st = this.state;
        if (!st || st.winner) return;
        st.running = false;
        const samples = Math.max(1, st.domSamples);
        const avgIllusionPct = st.illusionAccum / samples;
        const avgSynergyPct = st.synergyAccum / samples;
        const avgAcc = st.poseAttempts > 0 ? (st.poseAccuracySum / st.poseAttempts) : 0;
        const won = st.dominance >= 50;
        st.winner = won ? 'player' : 'rival';

        const illusionRetentionPct = Math.max(0, Math.min(100, Math.round(avgIllusionPct * 0.6 + avgAcc * 0.4)));
        const spotlightSynergyPct = Math.max(0, Math.min(100, Math.round(avgSynergyPct)));
        const crowdReactionScore = Math.max(0, Math.min(100, Math.round(st.crowdCheerPulses * 9 + st.flashesCount * 7 + (won ? 20 : 6))));

        // 백그라운드(localStorage) 3대 은닉 지표 기록 -> 김조형·박스타일·이교감 교수 심사 자동 반영
        GrowthEngine.recordPhotozoneOutcome({
          artId: st.playerArt.id,
          won,
          accuracyScore: avgAcc,
          illusionRetentionPct,
          spotlightHoldPct: st.dominance,
          spotlightSynergyPct,
          flashesCount: st.flashesCount,
          crowdReactionScore
        });

        this.triggerCameraFlash('both', true);
        if (global.MongmongAudio) {
          global.MongmongAudio.playSfx(won ? 'victory' : 'reveal');
          if (won) global.MongmongAudio.playSfx('crowdCheer');
        }
        this.renderNewspaperModal();
      },

      renderNewspaperModal: function () {
        const st = this.state;
        const modal = document.getElementById('photoNewsModal');
        const paper = document.getElementById('photoNewsPaper');
        if (!modal || !paper || !st) return;

        const won = st.winner === 'player';
        const pName = (st.playerArt && st.playerArt.title) || '내 몽몽이';
        const rName = (st.rivalArt && st.rivalArt.title) || '라이벌';
        const sp = st.sculptProfile || getSculptSystemProfile(st.playerArt);
        const lookNote = st.activeLook
          ? ` [${st.activeLook.title}] 매거진 콜라주 룩과의 강렬한 시너지로 스포트라이트를 강하게 끌어당겼습니다.`
          : '';
        const headline = won
          ? `135° 입체 착시 완전 장악! '${pName}', 취재진을 압도하다!`
          : `'${rName}'과(와) 치열한 3D 착시 셔터 접전!`;
        const leadText = (won
          ? `${sp.shapeLabel}의 탄탄한 겹침 구조(${sp.stabilityTierLabel})로 플래시 세례 속에서도 135° 황금 조명 각도와 깊은 3D 그림자 입체감을 완벽히 지켜내며 라이벌을 평면으로 압도했습니다.`
          : `빛의 각도가 바뀌는 치열한 파파라치 대결 끝자락에서 아쉽게 조명을 내주며 입체 착시가 흔들렸습니다. 135° 황금 조명 구간에 맞춰 포즈를 잡으면 3D 볼륨이 즉시 폭발합니다!`) + lookNote;

        paper.innerHTML = `
          <div class="photo-news-masthead">
            <div class="photo-news-kicker">1970 ORIGINAL PRINT · RESTORED 3026 // NO. 03 · SCENE STEALER 호외</div>
            <div class="photo-news-logo">MONGMONG ART DAILY</div>
          </div>
          <div class="photo-news-headline">${headline}</div>
          <div class="photo-news-photo-row">
            <div class="photo-news-snap-box">
              <canvas id="photoNewsSnapCanvas" width="220" height="220" style="width:100%;height:100%;"></canvas>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-family:'Space Mono', monospace;font-size:11px;font-weight:700;color:${won ? '#A8382B' : '#2D4F73'};">
                ${won ? '★ 135° ILLUSION WINNER' : '◆ CLOSE DEPTH DUEL'} · ${pName} VS ${rName}
              </div>
              <p style="font-size:13.5px;font-weight:700;line-height:1.5;color:#3A332C;">${leadText}</p>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding-top:4px;">
            <button type="button" class="world-btn primary" onclick="MongmongWorld.setMode('exhibition')">교수님 시상식 가기</button>
            <button type="button" class="world-btn mint" onclick="MongmongWorld.Battle.initMatch(MongmongWorld.Battle.state.playerArt, MongmongWorld.Battle.state.rivalArt)">다시 시선강탈</button>
            <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">광장으로</button>
          </div>
        `;
        modal.classList.add('visible');

        const snapCanvas = document.getElementById('photoNewsSnapCanvas');
        if (snapCanvas) {
          renderMongmongOnCanvas(snapCanvas, st.playerArt, {
            zoom: 1.15,
            showGroundShadow: true,
            isEyeSmile: won,
            dateMood: won ? 'maxjoy' : 'happy',
            growthAuraTier: won ? 2 : 0,
            illusionState: won
              ? { lightAngleDeg: 135, shadowOpacity: 0.90, depthPopScale: 1.55, layerSpread: 1.10, shadowDistMult: 1.45 }
              : { lightAngleDeg: 52, shadowOpacity: 0.14, depthPopScale: 0.25, layerSpread: 0.96, shadowDistMult: 0.45 }
          });
        }
      },

      renderUI: function () {
        const root = document.getElementById('worldBattleRoot');
        const st = this.state;
        if (!root || !st) return;

        const rivals = getPartnerCandidates(st.playerArt.id);
        const paparazziSrc = (CROWD_PHOTO_SOURCES[1] && CROWD_PHOTO_SOURCES[1].src) || imageAssetPath('crowd2.png');
        const sp = st.sculptProfile || getSculptSystemProfile(st.playerArt);
        const sweetWidthPct = Math.round(18 + sp.stability * 22);

        root.innerHTML = `
          <div class="photozone-top-bar">
            <div class="photozone-opponent-scroll">
              <span class="sculpt-tag-pill" style="flex-shrink:0;"><span class="tag-dot" style="background:#A8382B;"></span>NO. 03 · SCENE STEALER · 시선강탈 라이벌</span>
              ${rivals.map(r => `
                <button type="button" class="world-char-chip ${r.id === st.rivalArt.id ? 'active' : ''}" onclick="MongmongWorld.Battle.pickOpponent('${r.id}')">${r.title || '몽몽'}</button>
              `).join('')}
            </div>
            <button type="button" class="world-btn" style="flex-shrink:0;" onclick="MongmongWorld.setMode('hub')">← 광장</button>
          </div>

          <div class="photozone-arena-3col">
            <!-- 좌측 Wing: 심사 · 카메라 플래시 미터기 & 조형 안정도 -->
            <aside class="photozone-side-wing left" aria-label="플래시 미터기 및 조형 스펙">
              <div class="photozone-wing-header">FLASH &amp; JURY METER</div>

              <div class="photozone-wing-block">
                <span class="photozone-wing-label">GOLDEN SHUTTER ZONE</span>
                <div class="photozone-stat-row" style="border-top:none;padding-top:0;">
                  <span>TARGET ANGLE</span>
                  <span style="color:#A8382B;">135° CENTER</span>
                </div>
                <div class="photozone-stat-row">
                  <span>SAFE WINDOW</span>
                  <span>${sweetWidthPct}% WIDTH</span>
                </div>
              </div>

              <div class="photozone-wing-block">
                <span class="photozone-wing-label">FLASH EXPOSURE BALANCE</span>
                <div class="photozone-flash-meter-track">
                  <div class="photozone-flash-meter-fill" id="photoFlashMeterFill" style="width:${st.dominance}%;"></div>
                </div>
                <div class="photozone-stat-row">
                  <span>SHUTTER SHOTS</span>
                  <span id="photoShotCount">${st.flashesCount || 0}</span>
                </div>
              </div>

              <div class="photozone-wing-block">
                <span class="photozone-wing-label">SCULPT STABILITY</span>
                <div class="photozone-sculpt-specs">
                  <span class="photozone-spec-chip">${sp.shapeLabel}</span>
                  <span class="photozone-spec-chip is-gold">${sp.stabilityTierLabel}</span>
                  ${st.activeLook ? `<span class="photozone-spec-chip is-gold">${st.activeLook.index} 시너지</span>` : ''}
                </div>
              </div>

              <div class="photozone-wing-block">
                <span class="photozone-wing-label">PLAYER 3D FORM</span>
                <span class="photozone-state-tag" id="photoPlayerStateTag">3D BALANCED</span>
              </div>
            </aside>

            <!-- 중앙 Wide Stage: 전시장 스포트라이트 대결 무대 -->
            <div class="photozone-stage-shell">
              <div class="photozone-ceiling-lamp" aria-hidden="true"></div>
              <div class="photozone-timer-pill ${st.remainingSec <= 4 && st.remainingSec > 0 ? 'is-urgent' : ''}" id="photoTimerPill" aria-live="polite">
                <span class="photozone-timer-kicker">REMAINING</span>
                <span id="photoTimerVal">${st.remainingSec}s</span>
              </div>
              <div class="photozone-spotlight-cone" id="photoSpotlightCone" aria-hidden="true"></div>
              <div class="photozone-press-wall" aria-hidden="true">MONGMONG-ISM // 2D-TO-3D MODULAR ILLUSION SPOTLIGHT STAGE</div>

              <div class="photozone-comic-layer" id="photoComicLayer" aria-hidden="true"></div>
              <div class="photozone-flash-overlay" id="photoFlashOverlay" aria-hidden="true"></div>

              <!-- 좌·우 하단 파파라치 실루엣 (실사 종이 콜라주 취재진) -->
              <div class="photozone-paparazzi left crowd-poly-2" id="photoPaparazziLeft" style="display:none;" aria-hidden="true">
                <div class="world-crowd-cutout-paper" style="width:100%;height:100%;">
                  <div class="world-crowd-cutout-clip">
                    <img class="world-crowd-cutout-img" src="${paparazziSrc}" alt="좌측 파파라치 취재진" draggable="false" onload="var p=this.closest('.photozone-paparazzi');if(p)p.style.display='';" onerror="var p=this.closest('.photozone-paparazzi');if(p)p.style.display='none';" />
                    <div class="world-crowd-cutout-halftone"></div>
                  </div>
                </div>
                <div class="photozone-paparazzi-flash"></div>
              </div>
              <div class="photozone-paparazzi right crowd-poly-2" id="photoPaparazziRight" style="display:none;" aria-hidden="true">
                <div class="world-crowd-cutout-paper" style="width:100%;height:100%;">
                  <div class="world-crowd-cutout-clip">
                    <img class="world-crowd-cutout-img" src="${paparazziSrc}" alt="우측 파파라치 취재진" draggable="false" onload="var p=this.closest('.photozone-paparazzi');if(p)p.style.display='';" onerror="var p=this.closest('.photozone-paparazzi');if(p)p.style.display='none';" />
                    <div class="world-crowd-cutout-halftone"></div>
                  </div>
                </div>
                <div class="photozone-paparazzi-flash"></div>
              </div>

              <div class="photozone-stage-grid">
                <div class="photozone-contestant">
                  <span class="photozone-name-tag player">[MY] ${st.playerArt.title || '내 몽몽이'}</span>
                  <canvas id="photoPlayerCanvas" class="photozone-char-canvas" width="460" height="460"></canvas>
                  <div class="photozone-podium player"></div>
                </div>

                <div class="photozone-shutter-center" style="min-width:140px;padding:0 4px;">
                  <div class="photozone-ring-box" aria-hidden="true">
                    <div class="photozone-ring-sweet"></div>
                    <div class="photozone-ring-moving" id="photoMovingRing"></div>
                  </div>
                  <button type="button" class="photozone-pose-btn" id="btnStrikePose" onclick="MongmongWorld.Battle.strikePose()">STRIKE A POSE! [SPACE]</button>
                </div>

                <div class="photozone-contestant">
                  <span class="photozone-name-tag rival">${st.rivalArt.title || '라이벌'}</span>
                  <canvas id="photoRivalCanvas" class="photozone-char-canvas" width="460" height="460"></canvas>
                  <div class="photozone-podium rival"></div>
                </div>
              </div>

              <div style="position:relative;z-index:8;margin:2px auto 6px;max-width:640px;background:#F6EFE0;border:2px solid #2E2924;padding:5px 14px;text-align:center;font-family:var(--font-editorial);font-size:13px;font-weight:900;color:#2E2924;box-shadow:2px 2px 0 #2E2924;">"자, 동네 사람들 다 구경 오슈! 1970년산 원조 종이 몽몽이 맵시 좀 보구 가슈!"</div>

              <!-- 하단 스포트라이트 우세 게이지 (점수 숫자 미표시, 색의 대비로만 연출) -->
              <div class="photozone-dominance-footer">
                <div class="photozone-dom-labels">
                  <span style="color: #D8B052;">MY 3D POP-OUT</span>
                  <span style="letter-spacing:0.08em;color:#EAE2D6;">SPOTLIGHT DEPTH DOMINANCE</span>
                  <span style="color:#A9DEF9;">RIVAL</span>
                </div>
                <div class="photozone-dom-track">
                  <div class="photozone-dom-player-fill" id="photoDomPlayerFill" style="width:${st.dominance}%;"></div>
                </div>
              </div>
            </div>

            <!-- 우측 Wing: 135° 황금 각도 셔터 타이밍 & 포즈 스킬 버튼 -->
            <aside class="photozone-side-wing right" aria-label="135도 셔터 및 대결 액션">
              <div class="photozone-wing-header">SHUTTER &amp; ROUND DECK</div>

              <div class="photozone-golden-gauge" style="max-width:100%;" aria-label="135도 황금 조명 각도 게이지">
                <div class="photozone-gauge-head">
                  <span>135° GOLDEN LIGHT</span>
                  <span class="photozone-gauge-lamp" id="photoGaugeLamp">SWEEPING…</span>
                </div>
                <div class="photozone-gauge-track">
                  <div class="photozone-gauge-sweet" style="--golden-width:${sweetWidthPct}%;"></div>
                  <div class="photozone-gauge-needle" id="photoGaugeNeedle" style="--needle-pct:50%;"></div>
                </div>
                <div class="photozone-gauge-ticks">
                  <span>45°</span>
                  <span style="color:#A8382B;">135°</span>
                  <span>225°</span>
                </div>
              </div>



              <div class="photozone-wing-block">
                <span class="photozone-wing-label">AUDIENCE &amp; RIVAL</span>
                <div class="photozone-stat-row" style="border-top:none;padding-top:0;">
                  <span>CROWD CHEER</span>
                  <span id="photoCheerCount">${st.crowdCheerPulses || 0}</span>
                </div>
                <span class="photozone-state-tag" id="photoRivalStateTag">3D BALANCED</span>
              </div>
            </aside>
          </div>

          <!-- MONGMONG ART DAILY 레트로 신문 호외 모달 -->
          <div class="photo-news-modal" id="photoNewsModal" role="dialog" aria-modal="true" aria-label="포토존 대결 신문 호외 결과">
            <div class="photo-news-paper" id="photoNewsPaper"></div>
          </div>
        `;

        const now = performance.now();
        renderMongmongOnCanvas(document.getElementById('photoPlayerCanvas'), st.playerArt, {
          zoom: 1.12, showGroundShadow: true, illusionState: this.getFighterIllusionState(true, now)
        });
        renderMongmongOnCanvas(document.getElementById('photoRivalCanvas'), st.rivalArt, {
          zoom: 1.06, showGroundShadow: true, illusionState: this.getFighterIllusionState(false, now)
        });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 3. MAGAZINE COLLAGE STYLING — 빈티지 잡지 스크랩 찢기 & 드래그 착용 스튜디오
    // ═════════════════════════════════════════════════════════════════════════
    MagazineStyling: {
      flashSmileUntil: 0,
      dragState: null,

      mount: function () {
        const art = getSelectedArtwork();
        const custom = getCustomization(art.id);
        if (!custom.fashionPose || !FASHION_POSES[custom.fashionPose]) {
          const equipped = custom.magazineLookId ? getMagazineLook(custom.magazineLookId) : null;
          custom.fashionPose = (equipped && equipped.poseId) ? equipped.poseId : 'runway_hip';
        }
        this.stopGhostTutorial();
        this.renderUI();
        this.playGhostTutorialOnce();
      },

      stopGhostTutorial: function () {
        if (this._ghostInitRaf1) {
          cancelAnimationFrame(this._ghostInitRaf1);
          this._ghostInitRaf1 = null;
        }
        if (this._ghostInitRaf2) {
          cancelAnimationFrame(this._ghostInitRaf2);
          this._ghostInitRaf2 = null;
        }
        if (this._ghostRaf) {
          cancelAnimationFrame(this._ghostRaf);
          this._ghostRaf = null;
        }
        if (this._ghostInterruptTarget && this._ghostInterruptHandler) {
          this._ghostInterruptTarget.removeEventListener('pointerdown', this._ghostInterruptHandler);
          this._ghostInterruptTarget = null;
          this._ghostInterruptHandler = null;
        }
        const dropZone = document.getElementById('magStudioDropzone');
        if (dropZone) dropZone.classList.remove('is-drop-ready');
        const layer = document.getElementById('magGhostTutorialLayer');
        if (layer) layer.remove();
      },

      playGhostTutorialOnce: function () {
        this.stopGhostTutorial();

        this._ghostInitRaf1 = requestAnimationFrame(() => {
          this._ghostInitRaf1 = null;
          this._ghostInitRaf2 = requestAnimationFrame(() => {
            this._ghostInitRaf2 = null;
            const worldEl = document.getElementById('viewMongmongWorld');
            if (!worldEl || !worldEl.classList.contains('active') || STATE_STORE.mode !== 'styling') {
              return;
            }
            const firstSlot = document.getElementById('magScrapSlot-disco_glam');
            const modelCanvas = document.getElementById('worldStylingCanvas');
            const stylingRoot = document.getElementById('worldStylingRoot');
            if (!firstSlot || !modelCanvas || !stylingRoot) return;

            const sRect = firstSlot.getBoundingClientRect();
            const dRect = modelCanvas.getBoundingClientRect();
            if (!sRect.width || !dRect.width) return;

            const startX = sRect.left + sRect.width * 0.5;
            const startY = sRect.top + sRect.height * 0.48;
            const endX = dRect.left + dRect.width * 0.5;
            const endY = dRect.top + dRect.height * 0.5;
            const ctrlX = (startX + endX) * 0.5;
            const ctrlY = Math.min(startY, endY) - 95;

            const layer = document.createElement('div');
            layer.id = 'magGhostTutorialLayer';
            layer.className = 'mag-ghost-tutorial-layer';

            const cursorSVG = '<svg viewBox="0 0 28 28" width="32" height="32"><polygon points="4,2 24,14 14,17 10,26" fill="#F6EFE0" stroke="#2E2924" stroke-width="2.4" stroke-linejoin="round"/></svg>';

            layer.innerHTML = `
              <svg class="mag-ghost-arc-svg" viewBox="0 0 ${window.innerWidth} ${window.innerHeight}" aria-hidden="true">
                <path id="magGhostArcPath" d="M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}" fill="none" stroke="#A8382B" stroke-width="3.5" stroke-dasharray="8 7" opacity="0.72"/>
              </svg>
              <div class="mag-ghost-cover-chip" id="magGhostCoverChip">POP FASHION<br>TEAR COVER!</div>
              <div class="mag-ghost-paste-ring" id="magGhostPasteRing"></div>
              <div class="mag-ghost-cursor" id="magGhostC3">${cursorSVG}</div>
              <div class="mag-ghost-cursor" id="magGhostC2">${cursorSVG}</div>
              <div class="mag-ghost-cursor" id="magGhostC1">${cursorSVG}</div>
              <div class="mag-ghost-cursor" id="magGhostC0">${cursorSVG}</div>
            `;
            document.body.appendChild(layer);

            const pathEl = document.getElementById('magGhostArcPath');
            if (pathEl) {
              pathEl.style.strokeDasharray = '8 7';
            }

            const cursors = [
              document.getElementById('magGhostC0'),
              document.getElementById('magGhostC1'),
              document.getElementById('magGhostC2'),
              document.getElementById('magGhostC3')
            ];
            const opacities = [0.62, 0.42, 0.25, 0.13];
            const coverChip = document.getElementById('magGhostCoverChip');
            const pasteRing = document.getElementById('magGhostPasteRing');

            const onInterrupt = () => {
              this.stopGhostTutorial();
            };
            this._ghostInterruptTarget = stylingRoot;
            this._ghostInterruptHandler = onInterrupt;
            stylingRoot.addEventListener('pointerdown', onInterrupt, { once: true });

            const evalQuad = (tNorm) => {
              const u = 1 - tNorm;
              const x = u * u * startX + 2 * u * tNorm * ctrlX + tNorm * tNorm * endX;
              const y = u * u * startY + 2 * u * tNorm * ctrlY + tNorm * tNorm * endY;
              return { x, y };
            };

            const durationMs = 2500;
            const startTs = performance.now();

            const step = (now) => {
              if (!document.getElementById('magGhostTutorialLayer') || STATE_STORE.mode !== 'styling') {
                this.stopGhostTutorial();
                return;
              }
              const elapsed = now - startTs;
              const p = Math.min(1, elapsed / durationMs);

              // Phase 1 (0~0.24): 표지 위에서 살짝 뜯기
              // Phase 2 (0.24~0.82): 포물선 궤적을 따라 좌측 모델 위로 이동 + 4단 잔상
              // Phase 3 (0.82~1.0): 모델 위에 찰칵 부착 + 서서히 소멸
              const fadeOut = p > 0.86 ? (1 - (p - 0.86) / 0.14) : 1;
              const moveT = p <= 0.24 ? 0 : (p >= 0.82 ? 1 : (p - 0.24) / 0.58);
              const easeT = moveT < 0.5 ? 2 * moveT * moveT : 1 - Math.pow(-2 * moveT + 2, 2) / 2;

              if (pathEl) {
                pathEl.style.opacity = String((0.72 * fadeOut).toFixed(2));
              }

              cursors.forEach((el, idx) => {
                if (!el) return;
                const trailT = Math.max(0, easeT - idx * 0.065);
                const pt = evalQuad(trailT);
                const liftScale = (p > 0.16 && p < 0.28 && idx === 0) ? 0.88 : 1;
                el.style.transform = `translate3d(${Math.round(pt.x)}px, ${Math.round(pt.y)}px, 0) scale(${liftScale})`;
                el.style.opacity = String((opacities[idx] * fadeOut * (p < 0.06 ? p / 0.06 : 1)).toFixed(2));
              });

              if (coverChip) {
                const leadPt = evalQuad(easeT);
                const rot = -6 + easeT * 10;
                coverChip.style.transform = `translate3d(${Math.round(leadPt.x - 36)}px, ${Math.round(leadPt.y - 26)}px, 0) rotate(${rot.toFixed(1)}deg)`;
                coverChip.style.opacity = String((p > 0.12 ? 0.62 * fadeOut : 0).toFixed(2));
              }

              if (pasteRing) {
                if (p >= 0.80) {
                  const rp = (p - 0.80) / 0.20;
                  pasteRing.style.left = Math.round(endX) + 'px';
                  pasteRing.style.top = Math.round(endY) + 'px';
                  pasteRing.style.transform = `scale(${(0.65 + rp * 0.75).toFixed(2)})`;
                  pasteRing.style.opacity = String((0.88 * (1 - rp)).toFixed(2));
                } else {
                  pasteRing.style.opacity = '0';
                }
              }

              if (p < 1) {
                this._ghostRaf = requestAnimationFrame(step);
              } else {
                this.stopGhostTutorial();
              }
            };
            this._ghostRaf = requestAnimationFrame(step);
          });
        });
      },

      triggerFlash: function () {
        const flashEl = document.getElementById('magStudioFlash');
        if (flashEl) {
          flashEl.classList.remove('is-flashing');
          void flashEl.offsetWidth;
          flashEl.classList.add('is-flashing');
        }
        const cv = document.getElementById('worldStylingCanvas');
        if (cv) {
          cv.classList.remove('is-snapped');
          void cv.offsetWidth;
          cv.classList.add('is-snapped');
        }
      },

      cyclePose: function () {
        const art = getSelectedArtwork();
        const custom = getCustomization(art.id);
        const poseKeys = Object.keys(FASHION_POSES);
        const curIdx = Math.max(0, poseKeys.indexOf(custom.fashionPose || 'runway_hip'));
        const nextPose = poseKeys[(curIdx + 1) % poseKeys.length];
        custom.fashionPose = nextPose;
        this.flashSmileUntil = performance.now() + 950;
        this.stageQuote = '풀 먹인 종이 옷이 내 울퉁불퉁한 몸매에 딱 들어맞는 게 아주 기가 막히구먼유!';
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'magazine', trigger: 'pose' });
        if (global.MongmongAudio) {
          global.MongmongAudio.playSfx('photo');
          if (global.MongmongAudio.playVoiceBurst) global.MongmongAudio.playVoiceBurst(this.stageQuote, art);
        }
        this.renderUI();
        this.triggerFlash();
        showToast(this.stageQuote);
      },

      equipLook: function (lookId) {
        const look = getMagazineLook(lookId);
        if (!look) return;
        const art = getSelectedArtwork();
        const custom = getCustomization(art.id);
        custom.magazineLookId = look.id;
        custom.fashionPose = look.poseId || 'runway_hip';
        this.flashSmileUntil = performance.now() + 1400;
        this.stageQuote = '어이구, 때깔 좀 보소! 이게 바로 1970년대 최고 멋쟁이들이 입던 신식 옷이구먼유!';
        persistState();
        const gRes = GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'magazine', lookId: look.id, trigger: 'equip' });
        if (global.MongmongAudio) {
          global.MongmongAudio.playSfx('photo');
          global.MongmongAudio.playSfx('popout');
          if (global.MongmongAudio.playVoiceBurst) global.MongmongAudio.playVoiceBurst(this.stageQuote, art);
        }
        this.renderUI();
        this.triggerFlash();
        showToast(`${this.stageQuote} (${look.index} · ${look.title})`);
      },

      clearLook: function () {
        const art = getSelectedArtwork();
        const custom = getCustomization(art.id);
        custom.magazineLookId = null;
        custom.fashionPose = 'runway_hip';
        this.stageQuote = '';
        persistState();
        this.renderUI();
        if (global.MongmongAudio) global.MongmongAudio.playSfx('click');
        showToast('종이 옷을 시원하게 벗어 던졌구먼유!');
      },

      openPhotozone: function () {
        const modal = document.getElementById('worldPhotozoneModal');
        const title = document.getElementById('photozoneTitle');
        const canvas = document.getElementById('worldPhotozoneCanvas');
        const art = getSelectedArtwork();
        const custom = getCustomization(art.id);
        const look = getMagazineLook(custom.magazineLookId);
        if (title) title.textContent = look ? `${art.title || '몽몽이'} — ${look.index} [${look.title}]` : `${art.title || '몽몽이'} — MONG VOGUE`;
        if (canvas) {
          renderMongmongOnCanvas(canvas, art, {
            zoom: 0.96,
            showGroundShadow: true,
            isEyeSmile: true,
            fashionPose: custom.fashionPose || 'runway_hip'
          });
        }
        if (global.MongmongAudio) global.MongmongAudio.playSfx('photo');
        if (modal) {
          modal.setAttribute('aria-hidden', 'false');
          modal.classList.add('visible');
        }
      },

      startScrapPointer: function (ev, lookId) {
        if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;
        const look = getMagazineLook(lookId);
        const slotEl = document.getElementById(`magScrapSlot-${lookId}`);
        if (!look || !slotEl) return;

        ev.preventDefault();
        if (global.MongmongAudio) global.MongmongAudio.unlock();

        const startX = ev.clientX;
        const startY = ev.clientY;
        let hasTorn = false;
        let floater = null;

        const spawnFloater = () => {
          hasTorn = true;
          slotEl.classList.add('is-tearing');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('paperScrapRip');
          floater = document.createElement('div');
          floater.className = 'mag-floating-tear-scrap';
          floater.innerHTML = `
            <div class="mag-floating-tear-inner" style="background:${look.coverBg || '#E88AB0'};width:100%;height:100%;justify-content:space-between;">
              <div style="font-family:var(--font-display);font-size:13px;color:#A8382B;paint-order:stroke fill;-webkit-text-stroke:1.2px #2E2924;text-shadow:2px 2px 0 #2E2924;letter-spacing:0.04em;word-spacing:0.12em;line-height:1.28;transform:none;">${look.masthead || look.index}</div>
              ${look.scrapSvg}
              <strong style="font-family:var(--font-display);font-size:12px;color:#2E2924;background:#F6EFE0;padding:2px 6px;border:1.5px solid #2E2924;line-height:1.15;">${look.title}</strong>
              <span style="font-family:var(--font-mono);font-size:8.5px;color:#2E2924;background:#D6AC4E;padding:1px 5px;border:1.5px solid #2E2924;font-weight:700;">DROP ON MODEL!</span>
            </div>
          `;
          document.body.appendChild(floater);
        };

        const isPointOverStage = (cx, cy) => {
          const stage = document.getElementById('magStudioDropzone');
          if (!stage) return false;
          const r = stage.getBoundingClientRect();
          return cx >= r.left - 18 && cx <= r.right + 18 && cy >= r.top - 18 && cy <= r.bottom + 18;
        };

        const onMove = (me) => {
          const dx = me.clientX - startX;
          const dy = me.clientY - startY;
          if (!hasTorn && Math.hypot(dx, dy) >= 8) {
            spawnFloater();
          }
          if (hasTorn && floater) {
            const tilt = Math.max(-12, Math.min(12, -5 + dx * 0.04));
            floater.style.left = me.clientX + 'px';
            floater.style.top = me.clientY + 'px';
            floater.style.transform = `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg) scale(1.06)`;
            const stage = document.getElementById('magStudioDropzone');
            if (stage) stage.classList.toggle('is-drop-ready', isPointOverStage(me.clientX, me.clientY));
          }
        };

        const cleanup = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          slotEl.classList.remove('is-tearing');
          const stage = document.getElementById('magStudioDropzone');
          if (stage) stage.classList.remove('is-drop-ready');
          if (floater) floater.remove();
        };

        const onUp = (ue) => {
          const droppedOnStage = isPointOverStage(ue.clientX, ue.clientY);
          const wasClick = !hasTorn;
          cleanup();
          if (droppedOnStage || wasClick) {
            if (wasClick && global.MongmongAudio) global.MongmongAudio.playSfx('paperScrapRip');
            this.equipLook(lookId);
          }
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      },

      renderUI: function () {
        const root = document.getElementById('worldStylingRoot');
        const art = getSelectedArtwork();
        if (!root) return;
        const custom = getCustomization(art.id);
        const activeLook = getMagazineLook(custom.magazineLookId);
        const activePose = FASHION_POSES[custom.fashionPose || 'runway_hip'] || FASHION_POSES.runway_hip;

        root.innerHTML = `
          <!-- 좌측 영역: 하이패션 런웨이 모델 무대 & 스튜디오 호리존 + 잡지 화보 프레임 -->
          <div class="mag-studio-stage" id="magStudioDropzone">
            <div class="mag-studio-crop tl" aria-hidden="true"></div>
            <div class="mag-studio-crop tr" aria-hidden="true"></div>
            <div class="mag-studio-crop bl" aria-hidden="true"></div>
            <div class="mag-studio-crop br" aria-hidden="true"></div>
            <div class="mag-studio-flash" id="magStudioFlash" aria-hidden="true"></div>

            <div>
              <div class="mag-studio-topbar">
                <button type="button" class="mag-stage-ticket-btn" onclick="MongmongWorld.setMode('hub')">← 광장</button>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="mag-stage-ticket-btn" onclick="MongmongWorld.MagazineStyling.cyclePose()">포즈 체인지</button>
                  <button type="button" class="mag-stage-ticket-btn" onclick="MongmongWorld.MagazineStyling.clearLook()">✕ 벗기기</button>
                  <button type="button" class="mag-stage-ticket-btn blue" onclick="MongmongWorld.MagazineStyling.openPhotozone()">화보 스냅</button>
                  <button type="button" class="mag-stage-ticket-btn primary" onclick="MongmongWorld.setMode('battle')">시선강탈↗</button>
                </div>
              </div>
              <div class="mag-editorial-frame-head">
                <span class="mag-editorial-masthead">MONGMONG VOGUE</span>
                <span class="mag-editorial-meta">MODEL STAGE // ${art.title || '몽몽이'}</span>
              </div>
            </div>

            <div class="mag-model-viewport">
              <canvas id="worldStylingCanvas" class="mag-model-canvas" width="780" height="780"></canvas>
              <div class="mag-drop-target-hint">${this.stageQuote || (activeLook ? '"어이구, 때깔 좀 보소! 이게 바로 1970년대 최고 멋쟁이들이 입던 신식 옷이구먼유!"' : '오른쪽 세로 매거진 표지를 뜯어 모델 위에 붙이세요!')}</div>
            </div>

            <div class="mag-studio-caption-bar">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mag-pose-pill">${activePose.label}</span>
                <span style="font-family:var(--font-display);font-size:16px;color:#F6EFE0;paint-order:stroke fill;-webkit-text-stroke:2px #2E2924;text-shadow:2px 2px 0 #2E2924;letter-spacing:0.02em;">
                  ${activeLook ? `${activeLook.masthead} · ${activeLook.title}` : 'ORIGINAL FORM · 스타일 미착용'}
                </span>
              </div>
              <span style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:#A8382B;">
                ${activeLook ? `${activeLook.issueNo} (${activeLook.cents})` : 'TEAR COVER &amp; PASTE →'}
              </span>
            </div>
          </div>

          <!-- 우측 영역: 1960~70년대 세로 비율(3:4) 펄프 매거진 표지 진열대 -->
          <div class="mag-spread-book">
            <header class="mag-spread-header">
              <div>
                <div class="mag-spread-sub">60s~70s PULP ISSUE ARCHIVE // TEAR &amp; PASTE</div>
                <h2 class="mag-spread-title">POP FASHION · 3:4 COVER RACK</h2>
              </div>
              <span class="mag-spread-badge">TEAR COVER</span>
            </header>

            <div class="mag-spread-grid">
              ${MAGAZINE_LOOKS.map(look => {
                const isEq = custom.magazineLookId === look.id;
                return `
                  <div class="mag-scrap-slot ${isEq ? 'is-equipped' : ''}" id="magScrapSlot-${look.id}">
                    <div class="mag-torn-underlay" aria-hidden="true">
                      <span class="torn-stamp">${isEq ? 'COVER TORN · 착용 중' : 'TEARING COVER...'}</span>
                      <span>${look.masthead || look.index}</span>
                    </div>
                    <article class="mag-cover-card" role="button" tabindex="0"
                      style="background-color:${look.coverBg || '#E88AB0'};"
                      onpointerdown="MongmongWorld.MagazineStyling.startScrapPointer(event, '${look.id}')"
                      onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();MongmongWorld.MagazineStyling.equipLook('${look.id}');}"
                      aria-label="${look.masthead} ${look.title} 표지 뜯어서 입히기">
                      <div class="mag-cover-top">
                        <div class="mag-cover-masthead">${look.masthead}</div>
                        <span class="mag-cover-price">${look.cents}</span>
                      </div>
                      <div class="mag-cover-center">
                        <span class="mag-cover-issue-chip">${look.issueNo}</span>
                        <canvas id="magCoverCanvas-${look.id}" class="mag-cover-model-canvas" width="260" height="270"></canvas>
                      </div>
                      <div class="mag-cover-bottom">
                        <h3 class="mag-scrap-title">${look.title}</h3>
                        <div class="mag-cover-tags">${look.shortTags}</div>
                      </div>
                    </article>
                  </div>
                `;
              }).join('')}
            </div>

            <footer class="mag-spread-footer">
              <span>60s HALFTONE EDITION · PORTRAIT 3:4</span>
              <span>${custom.magazineLookId ? '✓ 시선강탈 · 최종 심사 반영 활성' : '세로 표지를 뜯어 왼쪽 모델에 붙이세요'}</span>
            </footer>
          </div>
        `;

        renderMongmongOnCanvas(document.getElementById('worldStylingCanvas'), art, {
          zoom: 0.96,
          showGroundShadow: true,
          fashionPose: custom.fashionPose || 'runway_hip'
        });

        // 각 3:4 매거진 표지 중앙에 해당 의상을 입은 모델 몽몽이 전신 화보 렌더링
        MAGAZINE_LOOKS.forEach(look => {
          const cv = document.getElementById(`magCoverCanvas-${look.id}`);
          if (cv) {
            renderMongmongOnCanvas(cv, art, {
              zoom: 0.98,
              showGroundShadow: true,
              magazineLookId: look.id,
              fashionPose: look.poseId || 'runway_hip',
              isEyeSmile: true
            });
          }
        });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 4. MONGMONG TALK — 내 몽몽이와 마주 앉아 나누는 1:1 대화하는 곳 (호감도 MAX 축하)
    // ═════════════════════════════════════════════════════════════════════════
    Date: {
      state: null,
      typingTimer: null,
      choiceBurstTimer: null,
      popAudioTimers: [],

      clearChoiceTimers: function () {
        if (this.choiceBurstTimer) {
          clearTimeout(this.choiceBurstTimer);
          this.choiceBurstTimer = null;
        }
        if (this.popAudioTimers && this.popAudioTimers.length) {
          this.popAudioTimers.forEach(t => clearTimeout(t));
          this.popAudioTimers = [];
        }
      },

      schedulePopAudioSequence: function (count = 3) {
        this.clearChoiceTimers();
        const delays = [50, 240, 430];
        for (let i = 0; i < Math.min(count, delays.length); i++) {
          const timerId = setTimeout(() => {
            if (STATE_STORE.mode === 'date' && this.state && this.state.subPhase === 'choices' && global.MongmongAudio) {
              global.MongmongAudio.playSfx('bubblePop', i);
            }
          }, delays[i]);
          this.popAudioTimers.push(timerId);
        }
      },

      getChoiceTextTone: function (fillHex) {
        const hex = String(fillHex || '#8F1346');
        let lum = 0.3;
        if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
          const r = parseInt(hex.slice(1, 3), 16) / 255;
          const g = parseInt(hex.slice(3, 5), 16) / 255;
          const b = parseInt(hex.slice(5, 7), 16) / 255;
          lum = 0.299 * r + 0.587 * g + 0.114 * b;
        }
        return lum > 0.48 ? '#3A332C' : '#FFFFFF';
      },

      buildFloatingChoiceShapeSVG: function (shapeType, fillHex, idx, lightAngleDeg = 135) {
        const rad = (lightAngleDeg * Math.PI) / 180;
        const lx = Math.cos(rad), ly = Math.sin(rad);
        const sx = (-lx * 9).toFixed(1), sy = (ly * 9).toFixed(1);
        const hx = (lx * 20).toFixed(1), hy = (-ly * 20).toFixed(1);
        const hex = String(fillHex || PALETTE_5[idx % PALETTE_5.length]);

        if (shapeType === 'square') {
          return `
            <svg class="vn-choice-bg-svg" viewBox="0 0 260 232" aria-hidden="true">
              <rect x="${14 + Number(sx)}" y="${12 + Number(sy)}" width="228" height="202" rx="34" fill="#322942" fill-opacity="0.80"/>
              <rect x="12" y="10" width="228" height="202" rx="34" fill="${hex}" stroke="#322942" stroke-width="4"/>
              <rect x="${30 + Number(hx) * 0.45}" y="${24 + Number(hy) * 0.45}" width="18" height="18" rx="5" fill="#FFFFFF" fill-opacity="0.90"/>
            </svg>
          `;
        }
        if (shapeType === 'triangle') {
          // 둥글고 여유로운 삼각형 실루엣(Reuleaux 스타일)으로 내부 텍스트 가독성 확보
          const tx = Number(sx), ty = Number(sy);
          const shPath = `M${165 + tx},${10 + ty} Q${278 + tx},${96 + ty} ${314 + tx},${240 + ty} Q${165 + tx},${266 + ty} ${16 + tx},${240 + ty} Q${52 + tx},${96 + ty} ${165 + tx},${10 + ty} Z`;
          const mainPath = `M165,8 Q278,94 314,238 Q165,264 16,238 Q52,94 165,8 Z`;
          const hlx = 165 + Number(hx) * 0.18, hly = 28 + Number(hy) * 0.15;
          return `
            <svg class="vn-choice-bg-svg" viewBox="0 0 330 278" aria-hidden="true">
              <path d="${shPath}" fill="#322942" fill-opacity="0.80" stroke="#322942" stroke-width="4" stroke-linejoin="round"/>
              <path d="${mainPath}" fill="${hex}" stroke="#322942" stroke-width="4" stroke-linejoin="round"/>
              <polygon points="${hlx},${hly} ${hlx + 8},${hly + 14} ${hlx - 8},${hly + 14}" fill="#FFFFFF" fill-opacity="0.90"/>
            </svg>
          `;
        }
        return `
          <svg class="vn-choice-bg-svg" viewBox="0 0 272 272" aria-hidden="true">
            <circle cx="${134 + Number(sx)}" cy="${134 + Number(sy)}" r="122" fill="#322942" fill-opacity="0.80"/>
            <circle cx="132" cy="132" r="122" fill="${hex}" stroke="#322942" stroke-width="4"/>
            <circle cx="${82 + Number(hx) * 0.45}" cy="${64 + Number(hy) * 0.45}" r="11" fill="#FFFFFF" fill-opacity="0.92"/>
          </svg>
        `;
      },

      spawnChoiceBurstParticles: function (btnEl, shapeType, fillHex) {
        const layer = document.getElementById('dateFxLayer');
        const stage = document.querySelector('#worldDateRoot .vn-date-stage');
        if (!layer || !stage || !btnEl) return;
        const orb = btnEl.querySelector('.vn-choice-bg-svg') || btnEl;
        const sRect = stage.getBoundingClientRect();
        const oRect = orb.getBoundingClientRect();
        const cx = (oRect.left - sRect.left) + oRect.width * 0.5;
        const cy = (oRect.top - sRect.top) + oRect.height * 0.5;

        const ring = document.createElement('div');
        ring.className = `vn-pop-ring shape-${shapeType || 'circle'}`;
        ring.style.left = cx + 'px';
        ring.style.top = cy + 'px';
        ring.style.borderColor = fillHex || '#8F1346';
        layer.appendChild(ring);
        setTimeout(() => ring.remove(), 460);

        const count = 9;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const dist = 48 + Math.random() * 44;
          const dx = Math.round(Math.cos(ang) * dist) + 'px';
          const dy = Math.round(Math.sin(ang) * dist) + 'px';
          const p = document.createElement('div');
          p.className = 'vn-pop-particle';
          p.style.left = cx + 'px';
          p.style.top = cy + 'px';
          p.style.setProperty('--dx', dx);
          p.style.setProperty('--dy', dy);
          const pCol = i % 3 === 0 ? '#FFCA3A' : (i % 3 === 1 ? (fillHex || '#1FAB95') : '#8F1346');
          const sz = 12 + (i % 3) * 4;
          if (shapeType === 'square') {
            p.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20"><rect x="2" y="2" width="16" height="16" rx="4" fill="${pCol}" stroke="#322942" stroke-width="2.5"/></svg>`;
          } else if (shapeType === 'triangle') {
            p.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20"><polygon points="10,2 18,17 2,17" fill="${pCol}" stroke="#322942" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
          } else {
            p.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5" fill="${pCol}" stroke="#322942" stroke-width="2.5"/></svg>`;
          }
          layer.appendChild(p);
          setTimeout(() => p.remove(), 520);
        }
      },

      buildScenario: function (ch) {
        return [
          {
            topic: '1970년의 첫 인사',
            mood: 'shy',
            question: `아이고 주인님! 1970년 우편 봉투 찢고 나와서 3026년 주인님이랑 이렇게 마주 앉으니 세상 다 얻은 것 같구먼유! 오늘은 나랑 무슨 재밌는 얘기를 나눌랑가유?`,
            choices: [
              { label: `"천 년을 건너왔는데도 여전히 밝고 다정하네. 오늘 나랑 재밌게 수다 떨어 보자."`, delta: 12, mood: 'excited', fx: 'BEST', reply: `어허, 주인님 말씀은 언제 들어도 1970년 구들장처럼 마음이 뜨끈뜨끈해지구먼유.` },
              { label: `"오늘은 그냥 여유롭게 라디오 음악 들으면서 편하게 이야기 나누자."`, delta: 8, mood: 'happy', fx: '1970', reply: `아이고메, 지직거리는 라디오 가락에 맞춰 도란도란 앉아 있으면 그것만큼 호강이 없지유!` },
              { label: `"맞아, 3026년에는 공중을 날아다니는 차도 있고 신기한 게 많지. 하나씩 알려 줄게."`, delta: 10, mood: 'surprised', fx: 'WOW', reply: `나도 우편 봉투 뚫고 나와서 하늘에 둥둥 떠다니는 물건 보고 깜짝 놀랐잖유! 세상 참 요지경이구먼유.` }
            ]
          },
          {
            topic: '곱디고운 빛깔 이야기',
            mood: 'happy',
            question: `주인님이 골라 주신 '${ch.favColor}' 빛깔은 천 년을 묵어도 때깔이 참 곱구먼유! 주인님 눈에는 내 모양새가 어때 보이슈?`,
            choices: [
              { label: `"지금 네 '${ch.favColor}' 색감이 정말 매력적이야. 3026년 전시장에서도 제일 돋보일 걸."`, delta: 12, mood: 'shy', fx: 'GOOD', reply: `어허, 주인님 말씀은 언제 들어도 1970년 구들장처럼 마음이 뜨끈뜨끈해지구먼유.` },
              { label: `"잡지 화보처럼 가끔 새로운 옷을 입혀 주면 색다른 분위기도 잘 어울릴 것 같아."`, delta: 8, mood: 'happy', fx: 'STYLE', reply: `오냐, 주인님이 손수 찢어 붙여 주시는 옷이라면 무슨 색이든 찰떡같이 어울릴 거구먼유!` },
              { label: `"오래된 종이 색처럼 살짝 바랜 느낌이 있어서 오히려 더 정감 가고 멋지네."`, delta: 2, mood: 'flustered', fx: 'HMM', reply: `아이고, 좀 누렇게 바래긴 했어도 1970년산 진국 종이 냄새가 나는 법이지유…` }
            ]
          },
          {
            topic: '주전부리 나누기',
            mood: 'excited',
            question: `출출할 때 '${ch.food}' 한 점 입에 넣으면 온 세상 부러울 게 없잖유! 주인님도 옛날 주전부리 생각나실 때 있수?`,
            choices: [
              { label: `"물론이지! 네가 좋아하는 '${ch.food}' 미리 넉넉하게 준비해 둘게."`, delta: 12, mood: 'happy', fx: 'YUM', reply: `세상에나 마상에나, 내 입맛까지 꿰뚫고 계시니 주인님은 정말 복덩이구먼유!` },
              { label: `"따뜻한 보리차 한 잔이랑 같이 천천히 나눠 먹자."`, delta: 8, mood: 'surprised', fx: 'WARM', reply: `종이 몸뚱이 속까지 뜨끈하게 데워지는 것 같아 기분이 참 좋구먼유!` },
              { label: `"지금은 조금 배불러서 간식은 이따가 챙겨 먹자."`, delta: -6, mood: 'gloomy', fx: 'WAIT', reply: `아이고 아쉽구먼유… 그래도 주인님이 나중에 챙겨 주실 거라 믿고 기다릴라유.` }
            ]
          },
          {
            topic: '미래 세상 나들이',
            mood: 'happy',
            question: `언젠가 주인님 손 꼭 잡고 '${ch.travel}' 구경 가서 실컷 '${ch.weekend}' 해 보는 게 내 소원이라유! 주인님 마음은 어떠슈?`,
            choices: [
              { label: `"좋아! 시간 맞춰서 '${ch.travel}' 구경하러 같이 나들이 가자."`, delta: 12, mood: 'shy', fx: 'GO', reply: `종이 쪼가리 겹쳐 만든 몸뚱이지만, 주인님이랑 마주 보고 있으니 진짜 심장이 쿵쾅거리는 것 같구먼유!` },
              { label: `"전시장 관람도 좋고, 가끔 바깥 바람 쐬러 천천히 산책해 보자."`, delta: 8, mood: 'happy', fx: 'WALK', reply: `주인님이 함께 걸어 주시는 길이면 천 년 전 골목이든 미래 전시장 앞이든 다 극락이지유!` },
              { label: `"요즘 일정이 조금 바빠서 멀리 나가는 건 다음으로 미뤄야 할 것 같아."`, delta: -5, mood: 'flustered', fx: 'BUSY', reply: `아이고, 주인님 바쁘신 줄도 모르고 내가 철없이 졸랐구먼유… 나중에 짬 날 때 가유!` }
            ]
          },
          {
            topic: '천 년을 건넌 진심',
            mood: 'shy',
            question: `주인님, 1970년 종이 뭉치 속에서 나를 꺼내 이렇게 정겹게 말벗 되어 주셔서 참 고맙구먼유! 앞으로도 나랑 오래오래 함께하실 거지유?`,
            choices: [
              { label: `"당연하지. 넌 내가 직접 빚어 만든 세상에 하나뿐인 몽몽이인걸."`, delta: 15, mood: 'excited', fx: 'MAX', reply: `종이 쪼가리 겹쳐 만든 몸뚱이지만, 주인님이랑 마주 보고 있으니 진짜 심장이 쿵쾅거리는 것 같구먼유!` },
              { label: `"물론이야! 시상식 무대까지 같이 올라가서 멋지게 상도 받아 보자."`, delta: 9, mood: 'happy', fx: 'GOOD', reply: `아이고 신나구먼유! 주인님 믿고 교수님들 앞에서도 기죽지 않을라유!` },
              { label: `"글쎄… 아직은 서로 조금 더 시간을 두고 지켜봐야 할 것 같아."`, delta: -8, mood: 'gloomy', fx: 'SHY', reply: `으응… 그래도 주인님 마음에 쏙 들게 내가 더 구수하고 정겹게 굴어 볼게유…` }
            ]
          }
        ];
      },

      mount: function () {
        this.clearTyping();
        this.clearChoiceTimers();
        const myChar = getSelectedArtwork();
        this.startNewDate(myChar);
      },

      clearTyping: function () {
        if (this.typingTimer) {
          clearInterval(this.typingTimer);
          this.typingTimer = null;
        }
      },

      startNewDate: function (charArt) {
        this.clearTyping();
        this.clearChoiceTimers();
        const targetArt = charArt || getSelectedArtwork();
        if (targetArt && targetArt.id) STATE_STORE.selectedArtId = targetArt.id;
        const chProf = deriveDateProfile(targetArt);
        const scenario = this.buildScenario(chProf);
        this.state = {
          step: 1,
          subPhase: 'question', // 'question' | 'choices' | 'reaction' | 'result'
          char: chProf,
          scenario,
          score: 50,
          mood: scenario[0].mood,
          speaker: chProf.name,
          fullLine: scenario[0].question,
          typedCount: 0,
          lastDelta: null,
          chosenRecord: [],
          isChoosing: false
        };
        this.renderUI();
        this.startTyping();
      },

      switchUserCharacter: function () {
        const list = getAllAvailableMongmongs();
        if (list.length <= 1) {
          this.startNewDate(getSelectedArtwork());
          showToast('제작소에서 새 몽몽이를 만들어 오면 다른 친구와도 대화할 수 있어요.');
          return;
        }
        const curId = this.state ? this.state.char.art.id : STATE_STORE.selectedArtId;
        const idx = list.findIndex(item => item.id === curId);
        const nextArt = list[(idx + 1) % list.length];
        STATE_STORE.selectedArtId = nextArt.id;
        this.startNewDate(nextArt);
      },

      randomPartner: function () {
        this.switchUserCharacter();
      },

      startTyping: function () {
        this.clearTyping();
        const st = this.state;
        if (!st) return;
        st.typedCount = 0;
        const textEl = document.getElementById('vnDialogueText');
        const arrowEl = document.getElementById('vnNextArrow');
        if (textEl) textEl.textContent = '';
        if (arrowEl) arrowEl.style.visibility = 'hidden';

        this.typingTimer = setInterval(() => {
          if (!this.state || this.state !== st) {
            this.clearTyping();
            return;
          }
          if (st.typedCount >= st.fullLine.length) {
            this.clearTyping();
            if (textEl && global.formatPulpSpeechHTML) textEl.innerHTML = global.formatPulpSpeechHTML(st.fullLine);
            if (arrowEl) arrowEl.style.visibility = 'visible';
            return;
          }
          st.typedCount += 1;
          if (st.typedCount > st.fullLine.length) st.typedCount = st.fullLine.length;
          if (textEl) textEl.textContent = st.fullLine.slice(0, st.typedCount);
          const ch = st.fullLine.charAt(st.typedCount - 1);
          if (global.MongmongAudio) {
            global.MongmongAudio.playVoiceBlip({
              char: ch,
              art: st.char && st.char.art,
              personality: st.char && st.char.personality,
              mood: st.mood,
              minGapSec: 0.036
            });
          }
          if (st.typedCount >= st.fullLine.length) {
            this.clearTyping();
            if (textEl && global.formatPulpSpeechHTML) textEl.innerHTML = global.formatPulpSpeechHTML(st.fullLine);
            if (arrowEl) arrowEl.style.visibility = 'visible';
          }
        }, 32);
      },

      onDialogueClick: function () {
        const st = this.state;
        if (!st || st.subPhase === 'result') return;
        // 타이핑 중이면 먼저 전체 문장 즉시 출력
        if (st.typedCount < st.fullLine.length) {
          this.clearTyping();
          st.typedCount = st.fullLine.length;
          const textEl = document.getElementById('vnDialogueText');
          const arrowEl = document.getElementById('vnNextArrow');
          if (textEl) {
            if (global.formatPulpSpeechHTML) textEl.innerHTML = global.formatPulpSpeechHTML(st.fullLine);
            else textEl.textContent = st.fullLine;
          }
          if (arrowEl) arrowEl.style.visibility = 'visible';
          return;
        }
        if (st.subPhase === 'question') {
          st.subPhase = 'choices';
          st.isChoosing = false;
          this.renderUI();
          this.schedulePopAudioSequence(3);
        } else if (st.subPhase === 'reaction') {
          if (st.step < st.scenario.length) {
            st.step += 1;
            const sc = st.scenario[st.step - 1];
            st.subPhase = 'question';
            st.isChoosing = false;
            st.mood = st.score >= 100 ? 'maxjoy' : sc.mood;
            st.speaker = st.char.name;
            st.fullLine = sc.question;
            st.typedCount = 0;
            this.renderUI();
            this.startTyping();
          } else {
            st.subPhase = 'result';
            this.renderUI();
          }
        }
      },

      chooseOption: function (idx, btnEl) {
        const st = this.state;
        if (!st || st.subPhase !== 'choices' || st.isChoosing) return;
        const sc = st.scenario[st.step - 1];
        const opt = sc.choices[idx];
        if (!opt) return;

        st.isChoosing = true;
        this.clearChoiceTimers();

        const cd = (st.char && st.char.art && st.char.art.characterData) || (st.char && st.char.art) || {};
        const shapeType = cd.shapeType || 'circle';
        const palette = (Array.isArray(cd.customColors) && cd.customColors.length) ? cd.customColors : PALETTE_5;
        const fillHex = palette[idx % palette.length];

        if (global.MongmongAudio) global.MongmongAudio.playSfx('bubbleBurst');

        const wraps = document.querySelectorAll('#vnChoicesLayer .vn-float-choice-wrap');
        wraps.forEach((w, wIdx) => {
          if (wIdx === idx) w.classList.add('is-bursting');
          else w.classList.add('is-dismissing');
        });
        const targetBtn = btnEl || (wraps[idx] && wraps[idx].querySelector('.vn-float-choice'));
        this.spawnChoiceBurstParticles(targetBtn, shapeType, fillHex);

        this.choiceBurstTimer = setTimeout(() => {
          this.choiceBurstTimer = null;
          if (!this.state || this.state !== st) return;

          const prevScore = st.score;
          st.score = Math.max(0, Math.min(100, st.score + opt.delta));
          st.lastDelta = opt.delta;
          st.chosenRecord.push({ step: st.step, topic: sc.topic, choiceLabel: opt.label, reply: opt.reply, delta: opt.delta });
          st.lastBondHint = GrowthEngine.recordTalkStep({
            artId: st.char.art.id,
            delta: opt.delta,
            step: st.step,
            totalSteps: st.scenario.length,
            score: st.score
          });
          const hitMax = st.score >= 100;
          st.mood = hitMax ? 'maxjoy' : opt.mood;
          st.speaker = st.char.name;
          st.fullLine = (hitMax && st.step < st.scenario.length)
            ? `${opt.reply} 아이고메, 정이 100% 꽉꽉 찼구먼유! 주인님이 제일이라유!`
            : (hitMax ? `아이고메, 주인님이 세상에서 제일이라유! 마음이 100% 꽉 차서 덩실덩실 춤이라도 추고 싶구먼유!` : opt.reply);
          st.subPhase = 'reaction';
          st.isChoosing = false;
          st.typedCount = 0;

          this.renderUI();
          this.spawnDeltaPopup(opt.delta, hitMax ? '100%' : opt.fx, hitMax && prevScore < 100);
          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx(hitMax ? 'maxJoy' : (opt.delta > 0 ? 'choiceGood' : 'choiceBad'));
          }
          if (hitMax && prevScore < 100) {
            showToast(`호감도 100% 만점! '${st.char.name}' 녀석이 "주인님이 제일이라유!" 하며 덩실거리네유!`);
          }
          this.startTyping();
        }, 360);
      },

      spawnDeltaPopup: function (delta, emoji, isMaxBurst = false) {
        const layer = document.getElementById('dateFxLayer');
        if (!layer) return;
        const pop = document.createElement('div');
        const cls = delta >= 10 ? 'pos' : (delta > 0 ? 'mid' : 'neg');
        const sign = delta > 0 ? `+${delta}` : `${delta}`;
        const icon = delta > 0 ? 'UP' : 'DOWN';
        pop.className = `vn-delta-popup ${cls}`;
        pop.textContent = isMaxBurst ? `100% MAX · 주인님 최고!` : `${sign} ${icon}`;
        layer.appendChild(pop);
        setTimeout(() => pop.remove(), 1700);

        const burstTags = isMaxBurst ? ['100%', 'MAX', 'BEST', '1970', 'GOOD', 'TOP'] : [emoji || icon, emoji || icon, emoji || icon];
        burstTags.forEach((em, i) => {
          const el = document.createElement('span');
          el.className = 'date-emoji-pop';
          el.style.fontFamily = 'var(--font-mono)';
          el.style.fontWeight = '700';
          el.style.fontSize = '15px';
          el.style.color = '#2E2924';
          el.style.background = '#D6AC4E';
          el.style.border = '2px solid #2E2924';
          el.style.padding = '2px 7px';
          el.textContent = em;
          el.style.left = (22 + Math.random() * 56) + '%';
          el.style.top = (20 + Math.random() * 38) + '%';
          el.style.animationDelay = (i * 0.08) + 's';
          layer.appendChild(el);
          setTimeout(() => el.remove(), 1650);
        });
      },

      getVerdict: function (pct, charName) {
        if (pct >= 100) return { label: '[만점] 정이 100% 꽉 찼구먼유!', color: '#A8382B', desc: `"주인님이 세상에서 제일이라유!" '${charName}' 녀석의 정겨운 마음이 꼭대기까지 차올랐구먼유!` };
        if (pct >= 80) return { label: '[찰떡] 천생연분 말벗이구먼유', color: '#A8382B', desc: `'${charName}' 녀석이 주인님 말씀 한마디에 아주 푹 빠졌구먼유! 조금만 더 노닥거리면 백점이라유!` };
        if (pct >= 60) return { label: '[훈훈] 구들장처럼 뜨끈한 정', color: '#356B5F', desc: `'${charName}' 녀석이랑 오손도손 정겨운 이야기를 나눴구먼유! 한결 가까워졌지유.` };
        if (pct >= 40) return { label: '[인연] 서서히 터 가는 말문', color: '#2D4F73', desc: `이제 막 서로 눈빛을 익혀 가는 중이구먼유. 다정한 말 한마디 더 건네 보슈!` };
        return { label: '[머쓱] 조금 쑥스러운 모양이구먼유', color: '#3A332C', desc: `'${charName}' 녀석이 주인님 눈치를 슬쩍 보고 있구먼유. 다시 정겹게 말을 붙여 보슈!` };
      },

      renderUI: function () {
        const root = document.getElementById('worldDateRoot'), st = this.state;
        if (!root || !st) return;
        const pct = Math.max(0, Math.min(100, st.score));
        const verdict = this.getVerdict(pct, st.char.name);
        const totalSteps = st.scenario.length;
        const sc = st.scenario[st.step - 1];
        const typingDone = st.typedCount >= st.fullLine.length;
        const shownLine = st.fullLine.slice(0, st.typedCount);

        let footerHint = '대사를 클릭해 주세요';
        let arrowLabel = '다음 ▶';
        if (st.subPhase === 'question') {
          footerHint = '대사를 클릭하면 대답 선택지가 열립니다';
          arrowLabel = '대답하기 ▶';
        } else if (st.subPhase === 'choices') {
          footerHint = '캐릭터 주변에 떠다니는 도형(1·2·3) 중 하나를 눌러 선택하세요!';
          arrowLabel = '';
        } else if (st.subPhase === 'reaction') {
          footerHint = st.step < totalSteps ? '클릭하면 다음 이야기로 넘어갑니다' : '클릭하면 대화 결과를 확인합니다';
          arrowLabel = st.step < totalSteps ? '다음 단계 ▶' : '결과 보기 ▶';
        }

        const cd = (st.char && st.char.art && st.char.art.characterData) || (st.char && st.char.art) || {};
        const shapeType = cd.shapeType || 'circle';
        const shapePalette = (Array.isArray(cd.customColors) && cd.customColors.length) ? cd.customColors : PALETTE_5;
        const lightAngle = cd.lightAngleDeg !== undefined ? cd.lightAngleDeg : 135;

        const logHtml = (st.chosenRecord && st.chosenRecord.length > 0)
          ? st.chosenRecord.map(rec => `
              <div class="salon-log-entry">
                <div><b>STEP 0${rec.step || 1} · ${rec.topic}</b>${rec.choiceLabel || ''}</div>
                <div style="margin-top:2px;color:#5E5448;">↳ "${rec.reply || ''}"</div>
              </div>
            `).join('')
          : `<div class="salon-log-entry"><b>NOTE // 1970</b>첫 번째 살롱 대화 사연이 놓여 있습니다. 아래 원고지 대본을 눌러 대화를 이어 가세요.</div>`;

        root.innerHTML = `
          <div class="vn-date-stage">
            <!-- 상단 라디오 살롱 바 -->
            <div class="salon-topbar">
              <div class="vn-topbar-group">
                <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">← 메인 광장</button>
                <button type="button" class="world-btn mint" onclick="MongmongWorld.Date.switchUserCharacter()">내 몽몽 변경</button>
              </div>
              <span class="salon-radio-badge">LATE NIGHT SALON · CH. 1970</span>
            </div>

            <!-- 2컬럼 토크 레이아웃: 좌측 클로즈업 초상·감정 게이지 | 우측 편지지/대본 로그 & 선택지 -->
            <div class="salon-body-grid">
              <div class="salon-left-col">
                <div class="salon-portrait-frame">
                  <span class="salon-onair-plate">ON AIR · CLOSE-UP</span>
                  <div class="vn-char-slot mood-${st.mood || 'happy'}">
                    <canvas id="dateVnCanvas" class="vn-char-canvas" width="760" height="640"></canvas>
                  </div>
                </div>

                <div class="salon-mood-console">
                  <div class="vn-step-pill" style="justify-content:space-between;width:100%;">
                    <span class="vn-step-badge">${st.step} / ${totalSteps} 단계</span>
                    <span>${sc.topic}</span>
                  </div>
                  <div class="vn-affection-pill" style="width:100%;justify-content:space-between;" aria-label="호감도 ${pct}%">
                    <span class="vn-affection-heart" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:#A8382B;">${pct >= 100 ? '[MAX]' : (pct >= 70 ? '[HOT]' : (pct >= 40 ? '[WARM]' : '[1970]'))}</span>
                    <span style="font-size:13px;font-weight:900;color:#3A332C;">감정 게이지</span>
                    <div class="vn-affection-track" style="flex:1;">
                      <div class="vn-affection-fill" style="width:${pct}%;"></div>
                    </div>
                    <span class="vn-affection-pct" id="vnAffectionPct">${pct}%</span>
                  </div>
                  ${pct >= 100 ? `<div class="vn-max-joy-banner" id="vnMaxJoyBanner">호감도 100% 만점! "${st.char.name}: 아이고, 주인님이 세상에서 제일이라유!"</div>` : ''}
                </div>
              </div>

              <div class="salon-right-col">
                <div class="salon-script-sheet">
                  <div class="salon-script-head">
                    <span>SCRIPT LOG // MONGMONG SALON LETTER</span>
                    <span>TURN 0${st.step} / 0${totalSteps}</span>
                  </div>
                  <div class="salon-log-history">${logHtml}</div>

                  <div class="vn-dialogue-shell" id="vnDialogueShell" onclick="MongmongWorld.Date.onDialogueClick()">
                    <div class="vn-speaker-tab">${st.speaker} <span style="font-size:12px;opacity:0.88;">(${st.char.personality})</span></div>
                    <div class="vn-dialogue-box">
                      <div class="vn-dialogue-text" id="vnDialogueText">${shownLine}</div>
                      <div class="vn-dialogue-footer">
                        <span>${footerHint}</span>
                        <span class="vn-next-arrow" id="vnNextArrow" style="visibility:${(typingDone && arrowLabel) ? 'visible' : 'hidden'};">${arrowLabel}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="salon-choices-dock" id="vnChoicesLayer" data-shape="${shapeType}">
                  ${st.subPhase === 'choices' ? sc.choices.map((ch, idx) => `
                    <div class="vn-float-choice-wrap" style="position:relative;" id="vnChoiceWrap-${idx}" data-choice-idx="${idx}">
                      <button type="button" class="salon-cue-choice vn-float-choice" onclick="MongmongWorld.Date.chooseOption(${idx}, this)" aria-label="${idx + 1}번 선택지: ${ch.label.replace(/"/g, '&quot;')}">
                        <span class="vn-choice-num-badge">${idx + 1}</span>
                        <span style="flex:1;">${ch.label}</span>
                      </button>
                    </div>
                  `).join('') : `
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:#2E2924;">
                      <span>SALON CUE // ${st.subPhase === 'reaction' ? '반응 듣기 완료' : '대사를 끝까지 읽은 뒤 눌러 주세요'}</span>
                      <button type="button" class="world-btn primary" style="padding:6px 14px;font-size:12.5px;" onclick="MongmongWorld.Date.onDialogueClick()">${arrowLabel || '계속하기 ▶'}</button>
                    </div>
                  `}
                </div>
              </div>
            </div>

            <!-- 호감도 증감 팝업 FX -->
            <div id="dateFxLayer" class="vn-fx-layer"></div>

            <!-- 5단계 완료 최종 호감도 결과 카드 -->
            ${st.subPhase === 'result' ? `
              <div class="vn-result-overlay" id="vnResultOverlay">
                <div class="vn-result-card">
                  <span class="world-mode-kicker" style="background:${verdict.color};color: #F6EFE0;font-size:13px;padding:5px 14px;">5단계 대화 결과 리포트</span>
                  <h2 style="font-size:26px;font-weight:900;color:#2E2924;margin:2px 0;">${verdict.label}</h2>
                  <div style="font-size:44px;font-weight:900;color:${verdict.color};line-height:1;">${pct}%</div>
                  <div class="vn-affection-track" style="width:240px;height:16px;">
                    <div class="vn-affection-fill" style="width:${pct}%;"></div>
                  </div>
                  <p style="font-size:15px;font-weight:700;color:#5E5448;line-height:1.5;max-width:390px;">${verdict.desc}</p>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
                    <button type="button" class="world-btn primary" onclick="MongmongWorld.Date.startNewDate(MongmongWorld.Date.state.char.art)">다시 대화하기</button>
                    <button type="button" class="world-btn blue" onclick="MongmongWorld.setMode('exhibition')">전시회 심사받기</button>
                    <button type="button" class="world-btn mint" onclick="MongmongWorld.Date.switchUserCharacter()">다른 내 몽몽 불러오기</button>
                    <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">메인 광장으로 돌아가기</button>
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        `;

        const logEl = root.querySelector('.salon-log-history');
        if (logEl) logEl.scrollTop = logEl.scrollHeight;

        renderMongmongOnCanvas(document.getElementById('dateVnCanvas'), st.char.art, {
          zoom: 0.92,
          focusFace: true,
          faceTargetYFrac: 0.45,
          rotAmp: st.mood === 'maxjoy' ? 0.24 : 0.18,
          dateMood: st.mood || 'happy',
          mouthOpenRatio: (st.typedCount < st.fullLine.length) ? 0.42 : 0
        });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 4. MONGMONG EXHIBITION & PROFESSORS' AWARDS CEREMONY (65:35 + 심사 채점표)
    // ═════════════════════════════════════════════════════════════════════════
    Exhibition: {
      state: null,
      judgeTimers: [],
      // 추후 원하는 실사 인물 사진(/public/images/prof1.png 등)으로 바로 교체할 수 있는 경로 설정
      PHOTO_SOURCES: {
        prof_kim: imageAssetPath('prof1.png'),
        prof_park: imageAssetPath('prof2.png'),
        prof_lee: imageAssetPath('prof3.png')
      },

      clearJudgingTimers: function () {
        if (Array.isArray(this.judgeTimers)) {
          this.judgeTimers.forEach(id => clearTimeout(id));
        }
        this.judgeTimers = [];
      },

      scheduleBeat: function (ms, fn) {
        const id = setTimeout(() => {
          this.judgeTimers = this.judgeTimers.filter(t => t !== id);
          if (!this.state || STATE_STORE.mode !== 'exhibition') return;
          fn();
        }, ms);
        this.judgeTimers.push(id);
      },

      buildProfessorCutoutHTML: function (profId, idx, profName) {
        const src = (this.PHOTO_SOURCES && this.PHOTO_SOURCES[profId]) || imageAssetPath('prof1.png');
        const shapeIdx = Number(idx) % 3;
        return `
          <div class="exh-cutout-shadow cutout-shape-${shapeIdx}" style="display:none;">
            <div class="exh-cutout-paper">
              <div class="exh-cutout-photo-clip">
                <img class="exh-cutout-img" src="${src}" alt="${profName || '심사위원 교수'} 실사 종이 콜라주" draggable="false" onload="var c=this.closest('.exh-cutout-shadow');if(c)c.style.display='';" onerror="var c=this.closest('.exh-cutout-shadow');if(c)c.style.display='none';"/>
                <div class="exh-cutout-print-fx" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        `;
      },

      getProfessorSpeechLine: function (prof, pendingRes) {
        const val = (pendingRes && pendingRes.statsSnapshot && pendingRes.statsSnapshot[prof.axisKey]) || 0;
        const artId = pendingRes && pendingRes.art && pendingRes.art.id;
        const g = artId ? getHiddenGrowth(artId) : null;
        if (prof.id === 'prof_kim') {
          const bestIll = g ? (g.photoBestIllusionPct || g.photoBestAccuracy || 0) : 0;
          const lastIll = g ? (g.photoLastIllusionPct || bestIll) : 0;
          if (g && (g.photoCount || 0) > 0 && lastIll < 45) return '조명 각도가 틀어지자 입체 레이어가 평면 종이처럼 납작하게 주저앉는 순간이 포착되었군. 기본 비례는 있으니 135° 황금 조명에서 그림자 깊이를 더 단단히 유지해 보게.';
          if (bestIll >= 62) return '세찬 플래시 세례 속에서도 모듈 겹침 비율과 135° 그림자 착시가 전혀 무너지지 않았어! 평면 조각들이 공간 앞으로 솟아오르는 입체 밀도가 실로 압도적이군.';
          if (val >= 58) return '오호… 전신의 단위 도형 겹침과 3D 입체 밀도가 매우 탄탄하군! 앞뒤 레이어 간격이 살아 있어 135° 조명 아래서도 조형 균형이 흔들리지 않아.';
          if (val >= 28) return '기본적인 입체 균형과 모듈 비례는 제법 잘 잡혀 있군. 여기에 시선강탈 무대에서 135° 그림자 깊이를 지키는 지구력까지 더하면 한결 완성도가 올라갈 거야.';
          return '기본 골격의 출발은 괜찮지만 아직 평면과 입체 사이의 깊이 대비가 약하게 느껴지는군. 135° 조명 타이밍 훈련으로 3D 착시 밀도를 더 단련해 보는 게 좋겠어.';
        }
        if (prof.id === 'prof_park') {
          if (g && (g.photoBestSpotlightPct || 0) >= 56) return '135° 스포트라이트 점유율과 매거진 콜라주 코디의 시너지가 정말 눈부시게 빛났어요! 색감 대비와 실루엣 균형까지 완벽한 런웨이 화보 그 자체네요.';
          if (val >= 58) return '와~ 컬러 배색과 종이 콜라주 룩의 조합이 전시장 조명 아래서 단번에 시선을 사로잡네요! 기하 조형과 에디토리얼 패션의 균형이 아주 세련됐어요.';
          if (val >= 28) return '센스 있는 포인트 스타일링으로 캐릭터의 개성은 잘 살려냈네요. 매거진 스크랩 코디를 조금 더 과감하게 겹쳐 입히면 화보 완성도가 훨씬 살아날 거예요.';
          return '지금 상태로는 의상 포인트가 적어 실루엣이 다소 단조롭게 보입니다. 매거진 스타일링에서 화보 조각을 찢어 입혀 주면 패션 서사가 훨씬 풍성해질 거예요!';
        }
        if (g && ((g.photoTotalFlashes || 0) >= 6 || (g.photoBestCrowdScore || 0) >= 60)) return '파파라치 플래시와 관중들의 뜨거운 환호 속에서도 주인장과 교감하며 뿜어낸 카리스마가 압도적이었어요! 무대 위에서 살아 호흡하는 감정이 그대로 전해집니다.';
        if (val >= 58) return '눈빛과 미소에 주인장과 나눈 깊은 신뢰의 온기가 고스란히 배어 있네요! 천 년을 건너온 1970년 종이의 진심이 무대 위에서도 생생하게 숨 쉬고 있어요.';
        if (val >= 28) return '작품과 나눈 다정한 교감의 흔적이 표정에 자연스럽게 묻어납니다. 대화하기 살롱에서 조금 더 마음을 나누고 무대에 오르면 감정이 한층 풍부해질 거예요.';
        return '표정과 시선에서 아직 주인장과의 교감이 살짝 낯설고 긴장된 느낌이 남아 있어요. 대화하기에서 먼저 다정하게 이야기를 나누면 무대 위 스타성이 살아날 겁니다.';
      },

      finalizeAwardRecord: function (art, res) {
        if (!this.state || this.state.committed || !res) return;
        this.state.committed = true;
        const g = getHiddenGrowth(art.id);
        g.awardHistory.unshift({
          rank: res.rank,
          rankLabel: res.rankLabel,
          awardTitle: res.awardTitle,
          at: new Date().toISOString()
        });
        g.awardHistory = g.awardHistory.slice(0, 8);
        persistState();
        GrowthEngine.refreshDebugPanel();
      },

      mount: function () {
        this.clearJudgingTimers();
        const art = getSelectedArtwork();
        this.state = {
          stage: 'lobby', // 'lobby' | 'judging' | 'awarding' | 'ceremony'
          art,
          result: null,
          pendingResult: null,
          judgingStep: -1, // 0: kim, 1: park, 2: lee, 3: award handover
          revealedCount: 0,
          committed: false
        };
        this.renderUI();
      },

      skipJudgingAnimation: function () {
        if (!this.state || (this.state.stage !== 'judging' && this.state.stage !== 'awarding')) return;
        this.clearJudgingTimers();
        const art = this.state.art || getSelectedArtwork();
        const res = this.state.pendingResult || GrowthEngine.evaluateExhibitionAward(art.id);
        this.finalizeAwardRecord(art, res);
        this.state.result = res;
        this.state.judgingStep = 3;
        this.state.revealedCount = 3;
        this.state.stage = 'ceremony';
        this.renderUI();
        if (global.MongmongAudio) {
          global.MongmongAudio.playSfx(res.sfx || 'ceremonyMid');
        }
        if (res.rank === 'first' || res.rank === 'second') {
          this.spawnConfetti(res.rank === 'first' ? 36 : 18);
        }
      },

      startJudging: function () {
        if (!this.state || this.state.stage === 'judging' || this.state.stage === 'awarding') return;
        this.clearJudgingTimers();
        const art = getSelectedArtwork();
        const res = GrowthEngine.evaluateExhibitionAward(art.id);

        this.state.art = art;
        this.state.pendingResult = res;
        this.state.result = null;
        this.state.committed = false;
        this.state.stage = 'judging';
        this.state.judgingStep = 0;
        this.state.revealedCount = 0;
        this.renderUI();
        if (global.MongmongAudio) global.MongmongAudio.playSfx('popout');

        // Beat 0 stamp slam
        this.scheduleBeat(580, () => {
          this.state.revealedCount = 1;
          if (global.MongmongAudio) global.MongmongAudio.playSfx('select');
          this.renderUI();
        });

        // Beat 1: 박스타일 교수 스포트라이트
        this.scheduleBeat(1180, () => {
          this.state.judgingStep = 1;
          if (global.MongmongAudio) global.MongmongAudio.playSfx('popout');
          this.renderUI();
        });
        this.scheduleBeat(1760, () => {
          this.state.revealedCount = 2;
          if (global.MongmongAudio) global.MongmongAudio.playSfx('select');
          this.renderUI();
        });

        // Beat 2: 이교감 교수 스포트라이트
        this.scheduleBeat(2360, () => {
          this.state.judgingStep = 2;
          if (global.MongmongAudio) global.MongmongAudio.playSfx('popout');
          this.renderUI();
        });
        this.scheduleBeat(2940, () => {
          this.state.revealedCount = 3;
          if (global.MongmongAudio) global.MongmongAudio.playSfx('select');
          this.renderUI();
        });

        // Beat 3: 상 수여 연출 (트로피 비행 + 교수진 환호 + 꽃가루)
        this.scheduleBeat(3520, () => {
          this.finalizeAwardRecord(art, res);
          this.state.result = res;
          this.state.judgingStep = 3;
          this.state.revealedCount = 3;
          this.state.stage = 'awarding';
          this.renderUI();

          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx(res.sfx || 'ceremonyMid');
          }
          this.spawnConfetti(res.rank === 'first' ? 36 : (res.rank === 'second' ? 22 : 12));
        });

        // Beat 4: 수상 정착 및 몽몽이 수상 소감
        this.scheduleBeat(4620, () => {
          this.state.stage = 'ceremony';
          this.renderUI();
          if (global.MongmongAudio) {
            global.MongmongAudio.playVoiceBurst({
              art,
              text: res.charQuote,
              mood: res.mood,
              tag: 'exhibitionResult',
              contour: res.rank === 'last' ? 'pleading' : 'rising'
            });
          }
        });
      },

      spawnConfetti: function (count) {
        const layer = document.getElementById('exhConfettiLayer');
        if (!layer) return;
        layer.innerHTML = '';
        const cols = ['#FFCA3A', '#8F1346', '#1FAB95', '#117EAD', '#E7BEAC'];
        for (let i = 0; i < count; i++) {
          const piece = document.createElement('div');
          piece.className = 'exh-confetti-piece';
          piece.style.left = (4 + Math.random() * 92) + '%';
          piece.style.background = cols[i % cols.length];
          piece.style.borderRadius = i % 2 === 0 ? '50%' : '3px';
          piece.style.animationDelay = (Math.random() * 0.65).toFixed(2) + 's';
          layer.appendChild(piece);
          setTimeout(() => piece.remove(), 3200);
        }
      },

      renderUI: function () {
        const root = document.getElementById('worldExhibitionRoot');
        const st = this.state;
        if (!root || !st) return;

        const art = st.art || getSelectedArtwork();
        const gp = GrowthEngine.getGrowthProfile(art.id);
        const res = st.result;
        const pendingRes = st.pendingResult || res;
        const isJudging = st.stage === 'judging';
        const isAwarding = st.stage === 'awarding';
        const isCeremony = st.stage === 'ceremony' && !!res;
        const isPostAward = (isAwarding || isCeremony) && !!res;
        const stepIdx = st.judgingStep;
        const revealedCount = st.revealedCount || 0;

        const trophyIcon = res
          ? (res.rank === 'first' ? '1ST' : (res.rank === 'second' ? '2ND' : (res.rank === 'third' ? '3RD' : 'PASS')))
          : '1970';
        const shortRankText = res && res.rankLabel
          ? res.rankLabel.replace(/^(?:1등|2등|3등|꼴찌)\s*·\s*/, '')
          : '';
        const awardRankDisplay = res ? `${trophyIcon} · ${shortRankText || res.rankLabel}` : '1970';
        const cleanAwardTitle = res && res.awardTitle
          ? res.awardTitle.replace(/^\[[^\]]+\]\s*/, '')
          : '';

        let beamClass = 'is-idle';
        if (isJudging && stepIdx >= 0 && stepIdx <= 2) beamClass = `beam-pos-${stepIdx}`;
        else if (isPostAward) beamClass = 'beam-pos-award';

        const activeProf = (isJudging && stepIdx >= 0 && stepIdx <= 2) ? PROFESSORS_PANEL[stepIdx] : null;
        let charStageQuote = '아이고 주인님! 덩치도 멋도 마음씨도 아주 꽉꽉 채웠구먼유! 이제 저기 앉아 계신 교수님들 앞에 당당히 서서 상장 한 번 타 봅시다유!';
        if (isJudging && activeProf) {
          charStageQuote = `세상에나, ${activeProf.name} 양반이 나를 뚫어져라 살펴보고 계시구먼유… 가슴이 콩닥콩닥 뛰는구먼유!`;
        } else if (isAwarding && res) {
          charStageQuote = `어이구야, '${res.awardTitle}' 상장을 두 손으로 받게 생겼구먼유!`;
        } else if (isCeremony && res) {
          charStageQuote = res.charQuote;
        }

        root.innerHTML = `
          <div class="exh-hall-shell">
            <div class="exh-confetti-layer" id="exhConfettiLayer"></div>

            <div class="exh-topbar">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="sculpt-tag-pill"><span class="tag-dot" style="background:#A8382B;"></span>MONGMONG EXHIBITION</span>
                <span style="font-size:14px;font-weight:800;color:#5E5448;">${art.title || '몽몽이'} · 작가 ${art.artist || 'MY STUDIO'}</span>
              </div>
              <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">← 놀이터에서 더 키우기</button>
            </div>

            <div class="exh-stage-grid">
              <!-- 좌측: 미대 크리틱룸 · 팝아트 심사 무대 + 실사 종이 콜라주 교수진 + 원목 데스크 -->
              <div class="exh-spotlight-card">
                <div class="exh-stage-curtain left" aria-hidden="true"></div>
                <div class="exh-stage-curtain right" aria-hidden="true"></div>
                <div class="exh-stage-beam ${beamClass}"></div>

                <div style="position:relative;z-index:6;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;min-height:28px;">
                  <div class="exh-wall-banner">FINAL CRITIQUE · JURY PANEL</div>
                  ${(isJudging || isAwarding) ? `
                    <button type="button" class="world-btn" style="position:absolute;right:0;top:0;padding:5px 11px;font-size:12px;" onclick="MongmongWorld.Exhibition.skipJudgingAnimation()">건너뛰기</button>
                  ` : ''}
                </div>

                <!-- 3인 교수님 실사 인물 종이 콜라주(Paper Cutout) + 심사위원 데스크 & 탁상 소품 -->
                <div class="exh-jury-stage">
                  <div class="exh-jury-stage-row">
                    ${PROFESSORS_PANEL.map((p, idx) => {
                      const isInspectingThis = isJudging && stepIdx === idx;
                      const isCheeringThis = isPostAward;
                      const isDimmedThis = isJudging && stepIdx !== idx;
                      const slotCls = isCheeringThis
                        ? 'is-cheering'
                        : (isInspectingThis ? 'is-inspecting' : (isDimmedThis ? 'is-dimmed' : ''));
                      const bubbleAlign = idx === 0 ? 'align-left' : (idx === 2 ? 'align-right' : '');
                      let speechHtml = '';
                      const fmtPulp = (str) => (global.formatPulpSpeechHTML ? global.formatPulpSpeechHTML(str) : str);
                      if (isInspectingThis) {
                        speechHtml = `<div class="exh-prof-speech ${bubbleAlign}">${fmtPulp(this.getProfessorSpeechLine(p, pendingRes))}</div>`;
                      } else if (isAwarding && idx === 0 && res) {
                        speechHtml = `<div class="exh-prof-speech align-left">${fmtPulp(res.awardTitle + ' 수상을 진심으로 축하합니다! 모듈 겹침과 135° 입체 비례까지 완벽히 증명해 보였군.')}</div>`;
                      } else if (isAwarding && idx === 1) {
                        speechHtml = `<div class="exh-prof-speech">${fmtPulp('1970년대 종이 질감과 3026년 스타일링이 완벽하게 어우러졌어요! 전시장에서 가장 빛나는 룩이었습니다.')}</div>`;
                      } else if (isAwarding && idx === 2) {
                        speechHtml = `<div class="exh-prof-speech align-right">${fmtPulp('작품과 주인장이 함께 쌓아 온 진심 어린 교감이 정말 감동적이었어요! 오래 기억에 남을 무대였습니다.')}</div>`;
                      }
                      return `
                        <div class="exh-sticker-slot ${slotCls}">
                          ${speechHtml}
                          ${this.buildProfessorCutoutHTML(p.id, idx, p.name)}
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <!-- 입체 원목/포마이카 심사위원 테이블 + 구즈넥 마이크 + 채점표 + 이름 명패 -->
                  <div class="exh-jury-desk-assembly">
                    <div class="exh-desk-props-row" aria-hidden="true">
                      ${PROFESSORS_PANEL.map((p, idx) => {
                        const isLiveMic = (isJudging && stepIdx === idx) || isPostAward;
                        return `
                          <div class="exh-desk-seat-props">
                            <div class="exh-prop-mic ${isLiveMic ? 'is-live' : ''}">
                              <div class="exh-prop-mic-stem"></div>
                              <div class="exh-prop-mic-head"></div>
                              <div class="exh-prop-mic-base"></div>
                            </div>
                            <div class="exh-prop-clipboard"></div>
                            <div class="exh-prop-pencil"></div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                    <div class="exh-desk-top-ledge"></div>
                    <div class="exh-desk-front-panel">
                      ${PROFESSORS_PANEL.map((p, idx) => {
                        const isActiveName = (isJudging && stepIdx === idx) || isPostAward;
                        return `<span class="exh-desk-nameplate ${isActiveName ? 'is-active' : ''}">${p.name}</span>`;
                      }).join('')}
                    </div>
                  </div>
                </div>

                <!-- 하단 원근감 전시장 바닥 그리드 + 마스킹 테이프 + 몽몽이 출품 포디움 -->
                <div class="exh-podium-stage">
                  <div class="exh-critique-floor" aria-hidden="true">
                    <div class="exh-floor-grid-plane"></div>
                    <div class="exh-floor-hazard-tape"></div>
                  </div>
                  <canvas id="exhibitionCharCanvas" class="exh-char-canvas" width="760" height="760"></canvas>
                </div>

                <!-- 하단 대사창: 직각의 코믹스/인쇄 캡션 박스 -->
                <div class="exh-char-quote">
                  <span class="exh-char-quote-kicker">CAPTION // ${art.title || 'MONGMONG'}</span>
                  <div>${global.formatPulpSpeechHTML ? global.formatPulpSpeechHTML(charStageQuote) : charStageQuote}</div>
                </div>
              </div>

              <!-- 우측 35%: 미술관 공식 심사 채점표 (Jury Critique Sheet · 웜톤 아트지 통합 서식) -->
              <div class="exh-critique-sheet">
                <div class="exh-sheet-clip" aria-hidden="true"></div>
                <div class="exh-sheet-punches" aria-hidden="true">
                  <span class="exh-sheet-punch"></span>
                  <span class="exh-sheet-punch"></span>
                  <span class="exh-sheet-punch"></span>
                </div>

                ${isPostAward ? `
                  <div class="exh-award-cert-header is-awarded rank-${res.rank}">
                    <div class="exh-award-cert-toprow">
                      <span class="exh-award-cert-kicker">OFFICIAL EXHIBITION AWARD · 1970-3026</span>
                      <span class="exh-award-cert-seal">TROPHY CERT.</span>
                    </div>
                    <div class="exh-award-rank-pill rank-${res.rank}">${awardRankDisplay}</div>
                    <h2 class="exh-award-cert-title is-awarded">${cleanAwardTitle}</h2>
                  </div>
                  <p class="exh-award-cert-summary">${res.summary}</p>
                ` : `
                  <div>
                    <div class="exh-award-cert-header">
                      <div style="min-width:0;">
                        <span class="exh-award-cert-kicker">OFFICIAL JURY CRITIQUE SHEET // 1970-3026 ARCHIVE</span>
                        <h2 class="exh-award-cert-title">
                          ${isJudging
                            ? `${activeProf ? activeProf.name + '님이 ' : '교수진이 '}작품을 심사 중입니다…`
                            : `'${art.title || '몽몽이'}' 1970-3026 복원 출품 채점표`}
                        </h2>
                      </div>
                      <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;padding:3px 6px;border:2px solid #2E2924;background:#E2B43B;color:#2E2924;flex-shrink:0;">SHEET</div>
                    </div>
                    <p class="exh-award-cert-summary" style="margin-top:7px;">
                      ${isJudging
                        ? '김조형·박스타일·이교감 교수님이 무대에서 조형·스타일·교감 항목을 차례로 채점하고 있습니다.'
                        : '심사를 시작하면 세 분의 교수님이 작품을 직접 살피고 직인 도장과 심사평을 기재합니다.'}
                    </p>
                  </div>
                `}

                <!-- 1장의 인쇄 서식 안에 3단 점선 구분표 -->
                <div class="exh-critique-table">
                  ${PROFESSORS_PANEL.map((p, idx) => {
                    const isActiveSheet = isJudging && stepIdx === idx;
                    const isRevealed = isPostAward || (isJudging && idx < revealedCount);
                    const isPending = isJudging && idx > stepIdx;
                    let stampText = isActiveSheet ? '심사중' : '대기';
                    let stampTone = 'tone-wait';
                    if (isRevealed && pendingRes && pendingRes.statsSnapshot) {
                      const val = pendingRes.statsSnapshot[p.axisKey] || 0;
                      if (val >= 58) { stampText = '[5] 탁월'; stampTone = 'tone-s'; }
                      else if (val >= 28) { stampText = '[3] 우수'; stampTone = 'tone-a'; }
                      else { stampText = '[1] 보완'; stampTone = 'tone-b'; }
                    }
                    const rowCls = isActiveSheet ? 'is-active-judge' : (isPending ? 'is-pending' : '');
                    const commentBody = isRevealed && pendingRes
                      ? pendingRes.critiques[p.id]
                      : (isActiveSheet
                        ? `"${this.getProfessorSpeechLine(p, pendingRes)}"`
                        : (isJudging ? '앞선 교수님의 심사 순서를 기다리는 중입니다…' : '심사 시작 시 교수님의 평가 소견이 이곳에 인쇄됩니다.'));

                    return `
                      <div class="exh-sheet-row ${rowCls}">
                        <div class="exh-sheet-row-top">
                          <div class="exh-sheet-prof-id">
                            <span class="exh-sheet-mini-avatar">
                              ${this.buildProfessorCutoutHTML(p.id, idx, p.name)}
                            </span>
                            <div style="min-width:0;">
                              <div class="exh-sheet-prof-name">${p.name}</div>
                              <div class="exh-sheet-prof-role">${p.sheetNo} · ${p.role}</div>
                            </div>
                          </div>
                          <span class="exh-rubber-stamp ${stampTone}">${stampText}</span>
                        </div>
                        <div class="exh-sheet-comment">${commentBody}</div>
                      </div>
                    `;
                  }).join('')}
                </div>

                <!-- 우측 최하단 직각 티켓/스탬프 액션 버튼 3개 -->
                ${isCeremony ? `
                  <div class="exh-sheet-actions">
                    <button type="button" class="exh-ticket-btn primary" onclick="MongmongWorld.Exhibition.startJudging()">다시 심사받기</button>
                    <button type="button" class="exh-ticket-btn mint" onclick="MongmongWorld.setMode('hub')">놀이터에서 더 키우기</button>
                    <button type="button" class="exh-ticket-btn blue" onclick="MongmongWorld.returnToMuseum()">3D 미술관</button>
                  </div>
                ` : `
                  <div class="exh-sheet-actions two-cols">
                    <button type="button" class="exh-ticket-btn primary" ${(isJudging || isAwarding) ? 'disabled' : ''} onclick="MongmongWorld.Exhibition.startJudging()">
                      ${isAwarding ? '상 수여 중...' : (isJudging ? '심사 진행 중...' : '심사 시작 & 수여')}
                    </button>
                    <button type="button" class="exh-ticket-btn" ${(isJudging || isAwarding) ? 'disabled' : ''} onclick="MongmongWorld.setMode('hub')">← 놀이터로</button>
                  </div>
                `}
              </div>
            </div>
          </div>
        `;

        const c = document.getElementById('exhibitionCharCanvas');
        if (c) {
          const canvasMood = isPostAward ? res.mood : (isJudging ? 'happy' : 'happy');
          renderMongmongOnCanvas(c, art, {
            zoom: 1.04,
            showGroundShadow: true,
            growthAuraTier: isPostAward && res.rank === 'first' ? 3 : (isPostAward && res.rank === 'second' ? 2 : 0),
            dateMood: canvasMood,
            isEyeSmile: isPostAward ? res.isEyeSmile : false
          });
        }
      }
    },

    closePhotozone: function () {
      const m = document.getElementById('worldPhotozoneModal');
      if (m) {
        m.setAttribute('aria-hidden', 'true');
        m.classList.remove('visible');
      }
    },

    downloadPhotozonePNG: function () {
      const c = document.getElementById('worldPhotozoneCanvas');
      if (!c) return;
      if (global.MongmongAudio) global.MongmongAudio.playSfx('save');
      const url = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      const art = getSelectedArtwork();
      const custom = art ? getCustomization(art.id) : null;
      const look = custom ? getMagazineLook(custom.magazineLookId) : null;
      a.download = `${(look ? look.title : 'mongmong_look').replace(/\s+/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('화보 스냅 이미지를 저장했구먼유!');
    }
  };

  MongmongWorld.init();
  global.MongmongWorld = MongmongWorld;
})(window);