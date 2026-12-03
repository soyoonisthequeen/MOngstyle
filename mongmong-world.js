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

  const DRESS_THEME_PRESETS = {
    casual: {
      label: '캐주얼',
      outfit: { top: { id: 'knit', color: '#1FAB95' }, bottom: { id: 'pants', color: '#322942' }, onepiece: null, outer: { id: 'cardigan', color: '#E7BEAC' }, accessory: { id: 'bag', color: '#8F1346' }, etc: null }
    },
    street: {
      label: '스트리트',
      outfit: { top: { id: 'jacket_top', color: '#322942' }, bottom: { id: 'shorts', color: '#117EAD' }, onepiece: null, outer: { id: 'jumper', color: '#8F1346' }, accessory: { id: 'shades', color: '#1FAB95' }, etc: null }
    },
    classic: {
      label: '클래식',
      outfit: { top: { id: 'shirt', color: '#FAF7F2' }, bottom: { id: 'pants', color: '#322942' }, onepiece: null, outer: { id: 'coat', color: '#E7BEAC' }, accessory: { id: 'hat', color: '#8F1346' }, etc: null }
    },
    fantasy: {
      label: '판타지',
      outfit: { top: null, bottom: null, onepiece: { id: 'frill_dress', color: '#FF99C8' }, outer: null, accessory: { id: 'necklace', color: '#FAF7F2' }, etc: { id: 'wings', color: '#E7BEAC' } }
    }
  };

  const BATTLE_ITEMS = [
    { id: 'candy', name: '피치 에너지 캔디', desc: 'HP +55 회복', effect: 'heal', value: 55, icon: '🍬', color: '#8F1346' },
    { id: 'battery', name: '민트 에너지 스파크', desc: 'EN +60 충전', effect: 'en', value: 60, icon: '🔋', color: '#1FAB95' },
    { id: 'prism', name: '프리즘 공격 부스터', desc: '이번 배틀 ATK +8', effect: 'atk', value: 8, icon: '💎', color: '#117EAD' }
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
      lastFashionDressSig: '',
      lastFashionMakeupSig: '',
      seenDressSigs: [],
      seenMakeupSigs: [],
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
        hiddenGrowth: defaultHiddenGrowthState()
      };
    }
    const c = STATE_STORE.customizations[artId];
    if (!c.makeup) c.makeup = defaultMakeupState();
    if (!c.dress) c.dress = defaultDressState();
    if (!c.hiddenGrowth) c.hiddenGrowth = defaultHiddenGrowthState();
    if (!Array.isArray(c.hiddenGrowth.seenDressSigs)) c.hiddenGrowth.seenDressSigs = [];
    if (!Array.isArray(c.hiddenGrowth.seenMakeupSigs)) c.hiddenGrowth.seenMakeupSigs = [];
    if (!Array.isArray(c.hiddenGrowth.awardHistory)) c.hiddenGrowth.awardHistory = [];
    return c;
  }

  function getHiddenGrowth(artId) {
    return getCustomization(artId).hiddenGrowth;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // HIDDEN GROWTH ENGINE & EXHIBITION AWARD JUDGMENT (비공개 육성 · 균형 심사)
  // ═══════════════════════════════════════════════════════════════════════════
  const PROFESSORS_PANEL = [
    { id: 'prof_kim', sheetNo: '01', axisKey: 'combat', name: '김조형 교수', role: '입체 조형 · 실전 퍼포먼스 심사', icon: '🏛️', badgeBg: '#8F1346' },
    { id: 'prof_park', sheetNo: '02', axisKey: 'fashion', name: '박스타일 교수', role: '뷰티 · 룩 조합 & 미학 심사', icon: '🎨', badgeBg: '#147B8C' },
    { id: 'prof_lee', sheetNo: '03', axisKey: 'bond', name: '이교감 교수', role: '캐릭터 서사 · 교감 깊이 심사', icon: '💫', badgeBg: '#2C2339' }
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

    recordBattleOutcome: function ({ artId, won, actionsUsed, usedUlt, usedGuard, usedAffinityAdv }) {
      const g = getHiddenGrowth(artId);
      const actionCount = Array.isArray(actionsUsed) ? new Set(actionsUsed).size : 1;
      const base = won ? 14 : 5;
      const diversityBonus = actionCount >= 4 ? 12 : (actionCount === 3 ? 8 : (actionCount === 2 ? 4 : 0));
      const tacticBonus = ((usedAffinityAdv ? 3 : 0) + (usedGuard ? 2 : 0) + (usedUlt ? 3 : 0));
      const gain = Math.min(34, base + diversityBonus + Math.min(6, tacticBonus));

      g.combat = Math.min(100, Math.round(g.combat + gain));
      g.battleCount = (g.battleCount || 0) + 1;
      if (won) g.battleWins = (g.battleWins || 0) + 1;
      persistState();
      this.refreshDebugPanel();

      let hint = '조형 타격 감각이 조금씩 깨어나고 있어요!';
      if (won && actionCount >= 3) {
        hint = '방어·기술·상성 전략이 어우러져 전투 기세가 눈부시게 자랐어요!';
      } else if (won) {
        hint = '멋진 승리! 다음엔 방어나 필살기, 상성 전략도 섞어 싸워보면 한층 성장해요!';
      } else if (actionCount >= 3) {
        hint = '아쉽게 패배했지만 다채로운 전술 시도가 소중한 실전 경험이 되었어요!';
      }
      return { won, actionCount, hint };
    },

    recordFashionActivity: function ({ artId, kind, trigger }) {
      const custom = getCustomization(artId);
      const g = custom.hiddenGrowth;
      const isMakeup = kind === 'makeup';
      const q = isMakeup ? this.evaluateMakeupQuality(custom.makeup) : this.evaluateDressQuality(custom.dress);

      if (q.coverage === 0) {
        this.refreshDebugPanel();
        return { balanced: false, novel: false, hint: '아이템을 조합해 스타일을 꾸며보세요!' };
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

      if (delta >= 11) return '진심 어린 한마디에 마음의 거리가 활짝 가까워졌어요!';
      if (delta >= 6) return '따뜻한 대화 덕분에 서로를 더 잘 이해하게 되었어요!';
      if (delta <= 0) return '조금 어색한 대답이었지만 서로의 속마음을 조심스레 확인했어요.';
      return '차분히 마음을 나누며 유대감이 이어졌어요.';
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

      const critiques = {
        prof_kim: cLv === 'high'
          ? `움직임과 기백이 단단합니다! ${strongest.key === 'combat' ? '특히 실전 감각에서 단연 압도적인 존재감을 보였어요.' : '전시 무대를 지탱하는 조형 에너지가 아주 탄탄해요.'}`
          : (cLv === 'mid'
            ? '기본적인 조형 에너지가 느껴지지만, 배틀 스테이지에서 다채로운 전술을 조금 더 연마하면 훨씬 빛날 겁니다.'
            : '실전 무대 경험이 거의 보이지 않아 조형미에 긴장감과 활력이 다소 아쉽습니다. 배틀을 통해 단련해보길 추천해요.'),
        prof_park: fLv === 'high'
          ? '메이크업과 의상의 레이어드 균형이 미술관 작품처럼 정교합니다! 색감 조합과 독창적인 디테일이 심사위원단의 시선을 단숨에 사로잡았어요.'
          : (fLv === 'mid'
            ? '개성 있는 포인트는 좋았으나 여러 부위의 아이템을 조화롭게 맞추거나 새로운 시도를 더해보면 완성도가 배가될 겁니다.'
            : '스타일링 흔적이 거의 보이지 않아 조금 허전한 인상이에요. 뷰티 살롱과 드레스룸에서 매력을 꾸며주고 와주세요!'),
        prof_lee: bLv === 'high'
          ? `눈빛과 표정에 주인님과의 깊은 신뢰가 고스란히 배어 있네요. '${name}'이(가) 무대 위에서도 생생하게 호흡하는 느낌이 감동적입니다!`
          : (bLv === 'mid'
            ? '따뜻한 온기는 전해지지만, 대화하기 공간에서 마음을 조금 더 깊이 나누면 한층 풍부한 표정이 살아날 거예요.'
            : '표정에서 주인님과의 교감이 아직 낯설어 보입니다. 대화하기로 먼저 친해지면 작품의 영혼이 살아날 거예요!')
      };

      const rankConfig = {
        first: {
          rank: 'first',
          rankLabel: '1등 · 대상 (우승)',
          awardTitle: '🏆 MONGMONG-ISM 그랑프리 대상',
          badgeBg: '#FFCA3A',
          badgeColor: '#322942',
          accentHex: '#8F1346',
          sfx: 'ceremonyWin',
          mood: 'maxjoy',
          isEyeSmile: true,
          summary: `세 교수님 만장일치! 전투 퍼포먼스·패션 스타일·깊은 유대감이 완벽한 삼위일체를 이룬 최고 완성작입니다.`,
          charQuote: `주인님!! 우리 둘이 힘을 모아서 드디어 1등 대상을 받았어요!! 세상에서 제일 멋진 주인님 최고!! 🏆💖`
        },
        second: {
          rank: 'second',
          rankLabel: '2등 · 최우수상',
          awardTitle: '🥈 MONGMONG-ISM 최우수 예술상',
          badgeBg: '#117EAD',
          badgeColor: '#FFFFFF',
          accentHex: '#117EAD',
          sfx: 'ceremonyMid',
          mood: 'excited',
          isEyeSmile: true,
          summary: `전반적인 역량과 존재감이 아주 뛰어나지만, '${strongest.label}'에 비해 '${weakest.label}' 분야를 조금만 더 보완하면 대상이 눈앞입니다!`,
          charQuote: `우와 2등 최우수상이에요 주인님! 칭찬 많이 받았어요~ 부족했던 '${weakest.label}'도 더 채워서 다음엔 꼭 1등 해요!! ✨`
        },
        third: {
          rank: 'third',
          rankLabel: '3등 · 장려상',
          awardTitle: '🥉 MONGMONG-ISM 기대주 장려상',
          badgeBg: '#1FAB95',
          badgeColor: '#FFFFFF',
          accentHex: '#1FAB95',
          sfx: 'ceremonyMid',
          mood: 'happy',
          isEyeSmile: false,
          summary: `기본적인 성장의 싹이 예쁘게 자리 잡았어요. 세 영역 중 아직 빈틈이 있는 '${weakest.label}'을(를) 고르게 채워보면 훨씬 눈부신 도약이 가능합니다!`,
          charQuote: `3등 장려상 받았어요! 놀이터에서 주인님이랑 조금만 더 같이 놀면서 성장하면 더 큰 상도 탈 수 있을 거예요! 🌸`
        },
        last: {
          rank: 'last',
          rankLabel: '꼴찌 · 분발 특별상',
          awardTitle: '🌱 MONGMONG-ISM 내일의 새싹상 (꼴찌)',
          badgeBg: '#322942',
          badgeColor: '#FFFDF9',
          accentHex: '#322942',
          sfx: 'ceremonyLow',
          mood: 'gloomy',
          isEyeSmile: false,
          summary: `아직 본격적인 육성 없이 무대에 올라와 잠재력이 잠들어 있어요! 놀이터의 배틀·스타일링·대화하기를 두루 경험하고 다시 도전해 주세요.`,
          charQuote: `으앙… 주인님, 아직 준비 운동도 못 하고 시상식에 서서 꼴찌를 해버렸어요 ㅠㅠ 광장에서 저 좀 더 쑥쑥 키워주세요…!`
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
      let hubGreet = '안녕! 난 아직 낯선 게 많아서 배틀도 꾸미기도 대화도 다 해보고 싶어!';
      let exhibitionSub = '놀이터의 배틀·스타일링·대화로 성장한 몽몽이를 교수님들께 선보이세요!';
      let isReady = false;

      if ((s.combat >= 52 && s.fashion >= 52 && s.bond >= 52 && s.avg >= 60 && s.spread <= 36) || s.min >= 66) {
        badgeLabel = 'MY MONGMONG · 🏆 전시회 대상 유망주 ✨';
        auraTier = 3;
        isReady = true;
        hubGreet = '주인님!! 몸도 스타일도 마음도 반짝반짝 차올랐어요! 이제 전시회에서 교수님들께 상 받으러 가요!! 🏆✨';
        exhibitionSub = '모든 준비가 무르익었어요! 지금 바로 전시회에서 대상에 도전해 보세요!';
      } else if (s.total >= 115) {
        badgeLabel = 'MY MONGMONG · 눈부신 상승세 🌟';
        auraTier = 2;
        hubGreet = s.min < 35
          ? `많이 자랐지만 왠지 ${s.combat === s.min ? '배틀 승부 감각' : (s.fashion === s.min ? '거울 앞 스타일 변신' : '마주 앉은 깊은 수다')}이(가) 조금 더 그리워요!`
          : '전반적으로 근사하게 성장 중이에요! 세 가지를 고루 조금씩 더 다듬으면 완벽해질 거예요!';
        exhibitionSub = '꽤 멋지게 자랐어요! 부족한 부분을 더 채우거나 전시회 심사를 받아볼까요?';
      } else if (s.total >= 42) {
        badgeLabel = 'MY MONGMONG · 성장의 싹 🌱';
        auraTier = 1;
        hubGreet = s.combat === s.max
          ? '전투 열기가 오르고 있어요! 예쁘게 옷 입히고 화장하거나 대화도 나눠볼까요?'
          : (s.fashion === s.max
            ? '스타일 감각이 살아나고 있어요! 배틀이나 대화로도 더 폭넓게 키워주세요!'
            : '주인님이랑 대화해서 마음이 따뜻해요! 배틀과 코디도 함께 도전해 봐요!');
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
          <strong style="color:#FFCA3A;">🧪 HIDDEN GROWTH (DEV ONLY)</strong>
          <button type="button" onclick="MongmongWorld.Growth.toggleDebugPanel(false)" style="background:none;border:none;color:#FFF;cursor:pointer;font-weight:900;">✕</button>
        </div>
        <div>대상: <b>${r.title}</b></div>
        <div>⚔️ 전투(combat): <b>${r.combat}</b> / 100</div>
        <div>👗 패션(fashion): <b>${r.fashion}</b> / 100</div>
        <div>💬 유대감(bond): <b>${r.bond}</b> / 100</div>
        <div style="margin-top:4px;border-top:1px solid rgba(255,255,255,0.2);padding-top:4px;">
          합계 ${r.total} · 편차 ${r.spread} → <b style="color:#1FAB95;">${r.predictedRank}</b>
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
        const z3d = ((seg.depth || 1.0) - 0.7) * 0.42 + 0.08;
        const zPop = z3d * 2.45;
        const s3d = Math.max(0.08, (seg.size || 40) * layout.worldScale);
        const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;
        const thickness = 0.052 + (sIdx % 4) * 0.011;
        const hex = seg.hex || '#8F1346';

        const unit = threeEngine.createGeometricUnit(seg.shape || 'circle', s3d, hex, thickness, hlRatio, lightDir, shadowDir, false, false);
        unit.position.set(x3d, y3d, zPop);

        // 뒤통수/백뷰에서도 고유 컬러 + 측면 음영이 선명히 보이도록 백 캡 명도 보정 & 그림자 레이어 태깅
        const backMat = new THREE.MeshBasicMaterial({ color: threeEngine.shadeHexColor(hex, 0.84) });
        unit.children.forEach((ch, ci) => {
          if (ci === 0 && ch.material && ch.material.opacity === 0.8) {
            ch.userData.baseShadowZ = ch.position.z;
            castShadows.push(ch);
          } else if (ch.userData && ch.userData.isExtrudedBody && Array.isArray(ch.material)) {
            if (ch.material.length === 3) ch.material[2] = backMat;
            else if (ch.material.length === 6) ch.material[5] = backMat;
          }
        });

        const partName = seg.part || 'torso';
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

      // 규칙 7: 12% 어두운 명암 강조 도형 10개
      threeEngine.appendDarkShadingUnits(segments, layout, lightDir, shadowDir, partsMap.torso, [], false);
      partsMap.torso.children.forEach(ch => {
        if (ch.userData && ch.userData.originalZ !== undefined && ch.position.z === ch.userData.originalZ) {
          ch.position.z = ch.userData.originalZ * 2.45;
        }
      });

      // 얼굴 + 메이크업 통합 512x512 3D 텍스처 플레인 (넓은 영역 1.38x 커버로 크기 1.8x 확대 시에도 잘림 없음)
      const faceCanvas = document.createElement('canvas');
      faceCanvas.width = 512;
      faceCanvas.height = 512;
      const faceCtx = faceCanvas.getContext('2d');
      const faceTex = new THREE.CanvasTexture(faceCanvas);
      faceTex.minFilter = THREE.LinearFilter;
      faceTex.magFilter = THREE.LinearFilter;

      const fx3d = ((layout.headCenterPos.x + (layout.ft ? layout.ft.offsetX : 0)) - layout.boxMidX) * layout.worldScale;
      const fy3d = -((layout.headCenterPos.y + (layout.ft ? layout.ft.offsetY : 0)) - layout.boxMidY) * layout.worldScale;
      let maxHeadZPop = 0.35;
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
        polygonOffsetFactor: -1
      });
      const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(basePlane * texExpand, basePlane * texExpand), faceMat);
      faceMesh.position.set(fx3d, fy3d, maxHeadZPop + 0.085);
      faceMesh.renderOrder = 20;
      partsMap.head.add(faceMesh);

      return {
        sig: this.makeSegSignature(artData, segments, charData),
        root,
        partsMap,
        castShadows,
        layout,
        lightDir,
        shadowDir,
        partBoxes3D,
        fx3d,
        fy3d,
        faceZ: maxHeadZPop + 0.085,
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
      const faceKey = `${isSmile}_${mouthQ}_${mood}_${charData.faceMode || ''}_${JSON.stringify(makeup || {})}_${JSON.stringify(charData.face || {})}`;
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
      if (makeup) drawMakeupPreFace(fctx, anchorsLocal, makeup);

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

      if (makeup) drawMakeupPostFace(fctx, anchorsLocal, makeup);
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

      // 백뷰/프론트뷰 3D 회전 & 관절 모션 (3D 미술관과 동일한 생동감 있는 입체 움직임)
      rig.partsMap.head.position.set(0, 0, 0);
      rig.partsMap.arm_l1.rotation.z = 0;
      rig.partsMap.arm_r1.rotation.z = 0;
      rig.partsMap.arm_l2.rotation.z = 0;
      rig.partsMap.arm_r2.rotation.z = 0;
      rig.partsMap.tail.rotation.z = 0;

      if (opts.disableMotion) {
        rig.root.rotation.set(isBackView ? 0.08 : 0.04, isBackView ? Math.PI - 0.36 : 0.22, 0);
      } else {
        const amp = 0.95;
        if (act === 'flying') {
          const flap = Math.sin(t * 3.2) * 0.16 * amp;
          rig.partsMap.arm_l1.rotation.z = flap;
          rig.partsMap.arm_r1.rotation.z = -flap;
          rig.partsMap.arm_l2.rotation.z = flap * 0.65;
          rig.partsMap.arm_r2.rotation.z = -flap * 0.65;
          rig.partsMap.tail.rotation.z = Math.cos(t * 2.3) * 0.08 * amp;
        } else if (act === 'eating') {
          rig.partsMap.head.position.y = Math.sin(t * 5.0) * 0.024 * amp;
          const bArm = Math.sin(t * 4.2) * 0.12 * amp;
          rig.partsMap.arm_l1.rotation.z = bArm;
          rig.partsMap.arm_r1.rotation.z = -bArm;
        } else {
          rig.partsMap.arm_l1.rotation.z = Math.cos(t * 2.2) * 0.20 * amp;
          rig.partsMap.arm_r1.rotation.z = Math.sin(t * 2.2) * 0.20 * amp;
          rig.partsMap.tail.rotation.z = Math.sin(t * 1.8) * 0.14 * amp;
        }
        if (isBackView) {
          rig.root.rotation.y = Math.PI - 0.36 + Math.sin(t * 1.25) * 0.14;
          rig.root.rotation.x = 0.08 + Math.cos(t * 0.95) * 0.04;
        } else {
          const rotAmp = opts.rotAmp !== undefined ? opts.rotAmp : 0.28;
          rig.root.rotation.y = Math.sin(t * 0.92) * rotAmp;
          rig.root.rotation.x = Math.cos(t * 0.70) * (rotAmp * 0.25);
        }
      }
      rig.root.position.set(shiftX, bobY, 0);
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
      const headCenterPt = proj(rig.fx3d, rig.fy3d, rig.faceZ, rig.partsMap.head);
      const headTopPt = proj((hb.minX + hb.maxX) * 0.5, hb.maxY, 0.2, rig.partsMap.head);
      const torsoLPt = proj(tb.minX, (tb.minY + tb.maxY) * 0.5, 0.2, rig.partsMap.torso);
      const torsoRPt = proj(tb.maxX, (tb.minY + tb.maxY) * 0.5, 0.2, rig.partsMap.torso);
      const torsoTPt = proj((tb.minX + tb.maxX) * 0.5, tb.maxY, 0.2, rig.partsMap.torso);
      const torsoBPt = proj((tb.minX + tb.maxX) * 0.5, tb.minY, 0.2, rig.partsMap.torso);
      const allBPt = proj((ab.minX + ab.maxX) * 0.5, ab.minY, 0.2, rig.root);
      const ab2 = rig.partBoxes3D.arm_r2;
      const armR2Pt = isFinite(ab2.minX)
        ? proj((ab2.minX + ab2.maxX) * 0.5, (ab2.minY + ab2.maxY) * 0.5, 0.2, rig.partsMap.arm_r2)
        : proj(tb.maxX, (tb.minY + tb.maxY) * 0.5, 0.2, rig.partsMap.torso);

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

      // 3. 의상 + 액세서리 + (백뷰 시 등 위) 날개 + 소개팅 감정 이펙트
      if (dress) {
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

    if (!opts.force2D) {
      const res3D = World3DRenderer.render(canvas, artData, opts, charData, segments, dress, makeup);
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

    const rad = ((charData.lightAngleDeg || 135) * Math.PI) / 180;
    const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
    const shadowDir = { x: -lightDir.x, y: -lightDir.y };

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

    // 백뷰(뒷모습)에서는 깊이 순서를 반전하여 등·뒤통수 조형 레이어가 앞쪽으로 오도록 구성
    const sortedSegs = [...segments].sort((a, b) =>
      isBackView ? ((b.depth || 1) - (a.depth || 1)) : ((a.depth || 1) - (b.depth || 1))
    );
    sortedSegs.forEach(seg => {
      const px = toPxX(seg.x);
      const py = toPxY(seg.y);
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
      ctx.fillStyle = 'rgba(50, 41, 66, 0.18)';
      ctx.beginPath();
      ctx.ellipse(cx, Math.min(h - 18, partBounds.all.maxY + 14), torsoW * 0.72, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 0. ETC 날개류 (천사/악마/요정 날개: 정면에서는 등 뒤, 뒷모습에서는 등 위로)
    if (!isBackView && dress && dress.etc && ['wings', 'devil_wings', 'fairy_wings'].includes(dress.etc.id)) {
      drawDimensionalWings(ctx, torsoCX, torsoCY - torsoH * 0.08, torsoW, dress.etc.color || '#E7BEAC', shadowDir, dress.etc.id);
    }

    // 1. 7단계 기하학 원본 캐릭터 레이어 (형태/색상/겹침/80% 그림자/3-15% 하이라이트 100% 보존)
    sortedSegs.forEach((seg, sIdx) => {
      const px = toPxX(seg.x);
      const py = toPxY(seg.y);
      const ps = toPxS(seg.size);
      const shape = seg.shape || 'circle';
      const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;
      // 뒷모습에서는 뒤통수·등 쪽 입체감을 위해 원색 명암 대비를 미세 보정
      const segColor = isBackView ? shadeHex(seg.hex || '#8F1346', 0.90) : (seg.hex || '#8F1346');

      ctx.save();
      ctx.fillStyle = 'rgba(26, 21, 38, 0.80)';
      drawShape2D(ctx, shape, px + shadowDir.x * ps * 0.12, py - shadowDir.y * ps * 0.12, ps);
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

      if (makeup) drawMakeupPreFace(ctx, anchors, makeup);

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

      if (makeup) drawMakeupPostFace(ctx, anchors, makeup);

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

    if (dress) drawDimensionalAccOverlay(ctx, anchors, dress);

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
    '안녕! 내 3D 조형 모습을 그대로 데려왔어!',
    '16:9 배틀 스테이지에서 한판 승부 어때?',
    '화장하는 곳과 옷 입히는 곳도 깔끔하게 새로 단장했대!'
  ];

  const MongmongWorld = {
    isTransitioning: false,
    lastClickOrigin: { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 },
    hubTalkUntil: 0,
    rafId: null,

    init: function () {
      loadPersistedState();
      this.bindCursorLight();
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

      if (ringEl) {
        ringEl.style.left = ox + 'px';
        ringEl.style.top = oy + 'px';
        ringEl.animate([
          { transform: 'scale(0.1)', opacity: 0.95 },
          { transform: `scale(${Math.max(20, maxR / 10)})`, opacity: 0 }
        ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
      }

      const anim = worldEl.animate([
        { clipPath: `circle(0px at ${ox}px ${oy}px)` },
        { clipPath: `circle(${maxR}px at ${ox}px ${oy}px)` }
      ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });

      const finish = () => {
        try { anim.cancel(); } catch (e) {}
        worldEl.style.clipPath = 'none';
        worldEl.style.pointerEvents = 'auto';
        this.isTransitioning = false;
      };
      anim.onfinish = finish;
      setTimeout(() => { if (this.isTransitioning) finish(); }, 760);
    },

    returnToMuseum: function () {
      if (this.isTransitioning) return;
      this.isTransitioning = true;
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
      const anim = worldEl.animate([
        { clipPath: `circle(${maxR}px at ${ox}px ${oy}px)` },
        { clipPath: `circle(0px at ${ox}px ${oy}px)` }
      ], { duration: 460, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' });

      const finish = () => {
        try { anim.cancel(); } catch (e) {}
        worldEl.classList.remove('active');
        worldEl.style.clipPath = '';
        worldEl.style.pointerEvents = '';
        this.stopLoop();
        this.isTransitioning = false;
        if (typeof threeEngine !== 'undefined') threeEngine.onResize();
      };
      anim.onfinish = finish;
      setTimeout(() => { if (this.isTransitioning) finish(); }, 540);
    },

    setMode: function (modeName) {
      if (this.Battle && typeof this.Battle.clearPromptTyping === 'function' && modeName !== 'battle') {
        this.Battle.clearPromptTyping();
      }
      if (this.Date && typeof this.Date.clearTyping === 'function' && modeName !== 'date') {
        this.Date.clearTyping();
        if (typeof this.Date.clearChoiceTimers === 'function') this.Date.clearChoiceTimers();
      }
      STATE_STORE.mode = modeName;
      if (global.MongmongAudio) {
        const trackMap = { hub: 'hub', battle: 'battle', makeup: 'styling', date: 'styling', dressup: 'styling', exhibition: 'exhibition' };
        global.MongmongAudio.setTrack(trackMap[modeName] || 'hub');
        global.MongmongAudio.syncUI();
      }
      document.querySelectorAll('.world-nav-pill[data-world-nav]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.worldNav === modeName);
      });
      document.querySelectorAll('.world-screen').forEach(scr => scr.classList.remove('active'));
      const target = document.getElementById(`worldScreen-${modeName}`);
      if (target) target.classList.add('active');

      const art = getSelectedArtwork();
      const titleEl = document.getElementById('worldActiveTitle');
      if (titleEl) {
        const modeMap = {
          hub: '나만의 몽몽이 놀이터',
          battle: '⚔️ MONGMONG BATTLE',
          makeup: '💄 MONGMONG MAKEUP',
          date: '💬 MONGMONG TALK · 대화하기',
          dressup: '👗 MONGMONG DRESS UP',
          exhibition: '🏆 MONGMONG EXHIBITION · 교수님 시상식'
        };
        titleEl.textContent = `${art.title || '몽몽이'} · ${modeMap[modeName] || ''}`;
      }

      if (modeName === 'hub') this.renderHub();
      else if (modeName === 'battle') this.Battle.mount();
      else if (modeName === 'makeup') this.Makeup.mount();
      else if (modeName === 'date') this.Date.mount();
      else if (modeName === 'dressup') this.DressUp.mount();
      else if (modeName === 'exhibition') this.Exhibition.mount();
      this.syncGrowthAtmosphere(art.id);
      GrowthEngine.refreshDebugPanel();
    },

    selectCharacter: function (artId) {
      STATE_STORE.selectedArtId = artId;
      this.setMode(STATE_STORE.mode);
      if (STATE_STORE.mode === 'hub') {
        this.pokeHubCharacter();
      }
    },

    lastHubGreetingIdx: -1,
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
      if (b) b.textContent = phrase;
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
      const list = getAllAvailableMongmongs();
      const meta = document.getElementById('worldHubCharMeta');
      const custom = getCustomization(art.id);
      const gp = GrowthEngine.getGrowthProfile(art.id);

      const mkCount = (custom.makeup.eyeshadow ? 1 : 0) + (custom.makeup.blush ? 1 : 0) + (custom.makeup.lip ? 1 : 0) +
        (custom.makeup.lashes ? 1 : 0) + custom.makeup.stickers.length + custom.makeup.accessories.length;
      const drCount = Object.values(custom.dress).filter(Boolean).length;
      if (meta) meta.textContent = `${art.title || '몽몽이'} · 메이크업 ${mkCount}개 · 코디 ${drCount}개`;

      const pill = document.getElementById('worldHubStagePill');
      if (pill) {
        pill.innerHTML = `<span class="tag-dot" style="background:${gp.isReady ? '#FFCA3A' : '#8F1346'};"></span>${gp.badgeLabel}`;
      }
      const b = document.getElementById('worldHubBubble');
      if (b) b.textContent = gp.hubGreet;

      const exhBtn = document.getElementById('worldHubExhibitionBtn');
      const exhSub = document.getElementById('worldHubExhibitionSub');
      if (exhBtn) exhBtn.classList.toggle('is-ready', !!gp.isReady);
      if (exhSub) exhSub.textContent = gp.exhibitionSub;

      const sw = document.getElementById('worldCharSwitcher');
      if (sw) {
        sw.innerHTML = '';
        list.forEach(item => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `world-char-chip ${item.id === art.id ? 'active' : ''}`;
          btn.textContent = item.title || '몽몽이';
          btn.onclick = () => this.selectCharacter(item.id);
          sw.appendChild(btn);
        });
      }

      const c = document.getElementById('worldHubCanvas');
      if (c) renderMongmongOnCanvas(c, art, { zoom: 1.18, growthAuraTier: gp.auraTier, isEyeSmile: gp.isReady });
      this.syncGrowthAtmosphere(art.id);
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
          if (c) renderMongmongOnCanvas(c, art, { zoom: 1.18, animTime: t, growthAuraTier: gp.auraTier, isEyeSmile: isTalking || gp.isReady, mouthOpenRatio: mouthOpen });
        } else if (STATE_STORE.mode === 'battle') {
          this.Battle.tickFx();
          const st = this.Battle.state;
          if (st) {
            const pc = document.getElementById('battlePlayerCanvas');
            const rc = document.getElementById('battleRivalCanvas');
            if (pc && st.player) {
              renderMongmongOnCanvas(pc, st.player.art, {
                zoom: 1.62, offsetY: 64, backView: true, animTime: t, isEyeSmile: st.winner === 'player'
              });
            }
            if (rc && st.rival) {
              renderMongmongOnCanvas(rc, st.rival.art, {
                zoom: 1.12, animTime: t + 1.1, isEyeSmile: st.winner === 'rival'
              });
            }
          }
        } else if (STATE_STORE.mode === 'makeup') {
          const c = document.getElementById('worldMakeupCanvas');
          const art = getSelectedArtwork();
          const isSmiling = this.Makeup.mirrorSmileUntil && now < this.Makeup.mirrorSmileUntil;
          if (c) {
            renderMongmongOnCanvas(c, art, {
              zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52, rotAmp: 0.16, bobAmp: 0.015, animTime: t, isEyeSmile: !!isSmiling
            });
          }
        } else if (STATE_STORE.mode === 'dressup') {
          const c = document.getElementById('worldDressupCanvas');
          const art = getSelectedArtwork();
          if (c) {
            renderMongmongOnCanvas(c, art, { zoom: 0.94, showGroundShadow: true, animTime: t });
          }
        } else if (STATE_STORE.mode === 'date' && this.Date.state && this.Date.state.subPhase !== 'result') {
          const c = document.getElementById('dateVnCanvas');
          const st = this.Date.state;
          const targetArt = (st && st.char && st.char.art) || (st && st.partner && st.partner.art);
          if (c && targetArt) {
            const isTyping = st.typedCount < (st.fullLine ? st.fullLine.length : 0);
            const mouthOpen = isTyping ? ((Math.sin(t * 20) + 1) * 0.44) : 0;
            renderMongmongOnCanvas(c, targetArt, {
              zoom: 1.02,
              focusFace: true,
              faceTargetYFrac: 0.42,
              rotAmp: st.mood === 'maxjoy' ? 0.28 : 0.20,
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
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 2. MONGMONG BATTLE — 16:9 70/30 대각선 구도 + 7규칙 입체 조형 UI 박스
    // ═════════════════════════════════════════════════════════════════════════
    Battle: {
      state: null,
      fxParticles: [],
      promptTimer: null,

      clearPromptTyping: function () {
        if (this.promptTimer) {
          clearInterval(this.promptTimer);
          this.promptTimer = null;
        }
      },

      typePrompt: function (text, speakerArt, mood) {
        this.clearPromptTyping();
        const prEl = document.getElementById('battlePromptText');
        const full = String(text || '');
        if (!prEl || !full) return;
        let idx = 0;
        prEl.textContent = '';
        this.promptTimer = setInterval(() => {
          if (STATE_STORE.mode !== 'battle') {
            this.clearPromptTyping();
            return;
          }
          const el = document.getElementById('battlePromptText');
          if (!el) {
            this.clearPromptTyping();
            return;
          }
          idx += 1;
          el.textContent = full.slice(0, idx);
          const ch = full.charAt(idx - 1);
          if (global.MongmongAudio) {
            global.MongmongAudio.playVoiceBlip({
              char: ch,
              art: speakerArt || (this.state && this.state.player && this.state.player.art),
              mood: mood || '',
              minGapSec: 0.038
            });
          }
          if (idx >= full.length) {
            this.clearPromptTyping();
          }
        }, 20);
      },

      mount: function () {
        this.clearPromptTyping();
        const playerArt = getSelectedArtwork();
        const rivals = getPartnerCandidates(playerArt.id);
        const rivalArt = (this.state && rivals.find(r => r.id === this.state.rival.art.id)) || rivals[0];
        this.initMatch(playerArt, rivalArt);
      },

      initMatch: function (playerArt, rivalArt) {
        this.clearPromptTyping();
        const pProf = deriveBattleProfile(playerArt);
        const rProf = deriveBattleProfile(rivalArt);
        const pMaxHp = Math.round(pProf.maxHp * 1.25);
        const pAtk = Math.round(pProf.atk * 1.15);
        const rMaxHp = Math.max(70, Math.round(rProf.maxHp * 0.85));
        const rAtk = Math.max(15, Math.round(rProf.atk * 0.78));
        this.fxParticles = [];
        this.state = {
          player: { ...pProf, maxHp: pMaxHp, hp: pMaxHp, atk: pAtk, en: 60, guarding: false },
          rival: { ...rProf, maxHp: rMaxHp, hp: rMaxHp, atk: rAtk, en: 25, guarding: false },
          subMenu: null, // null | 'ATTACK' | 'SKILL' | 'ITEM' | 'SWITCH'
          selectedMainCmd: 'ATTACK',
          busy: false,
          winner: null,
          promptText: `What will ${pProf.name} do?`,
          itemsUsed: { candy: 2, battery: 2, prism: 1 },
          matchStats: { actionsUsed: [], usedUlt: false, usedGuard: false, usedAffinityAdv: false },
          growthFeedback: null
        };
        this.renderUI();
        this.typePrompt(this.state.promptText, this.state.player.art);
      },

      pickOpponent: function (rivalId) {
        const pArt = getSelectedArtwork();
        const rivalArt = getPartnerCandidates(pArt.id).find(r => r.id === rivalId);
        if (rivalArt) this.initMatch(pArt, rivalArt);
      },

      openCmdMenu: function (cmd) {
        const st = this.state;
        if (!st || st.busy || st.winner) return;
        st.selectedMainCmd = cmd;
        st.subMenu = cmd;
        if (cmd === 'ATTACK') st.promptText = `${st.player.name}의 공격 방식을 선택하세요!`;
        else if (cmd === 'SKILL') st.promptText = `${st.player.name}의 특수/방어/필살 기술을 선택하세요!`;
        else if (cmd === 'ITEM') st.promptText = `사용할 배틀 아이템을 선택하세요!`;
        else if (cmd === 'SWITCH') st.promptText = `교체 출전할 내 몽몽이를 선택하세요!`;
        this.renderUI();
        this.typePrompt(st.promptText, st.player.art);
      },

      closeSubMenu: function () {
        const st = this.state;
        if (!st || st.busy || st.winner) return;
        st.subMenu = null;
        st.promptText = `What will ${st.player.name} do?`;
        this.renderUI();
        this.typePrompt(st.promptText, st.player.art);
      },

      switchPlayerFighter: function (artId) {
        const st = this.state;
        if (!st || st.busy || st.winner) return;
        const nextArt = getAllAvailableMongmongs().find(a => a.id === artId);
        if (!nextArt || nextArt.id === st.player.art.id) return;
        const prof = deriveBattleProfile(nextArt);
        const pMaxHp = Math.round(prof.maxHp * 1.25);
        const pAtk = Math.round(prof.atk * 1.15);
        STATE_STORE.selectedArtId = nextArt.id;
        st.player = { ...prof, maxHp: pMaxHp, hp: pMaxHp, atk: pAtk, en: 60, guarding: false };
        if (st.matchStats && !st.matchStats.actionsUsed.includes('switch')) st.matchStats.actionsUsed.push('switch');
        st.subMenu = null;
        st.busy = true;
        st.promptText = `🔄 ${prof.name}(으)로 교체 출전했습니다!`;
        this.renderUI();
        this.typePrompt(st.promptText, st.player.art, 'excited');
        setTimeout(() => this.runRivalTurn(), 560);
      },

      useBattleItem: function (itemId) {
        const st = this.state;
        if (!st || st.busy || st.winner) return;
        if ((st.itemsUsed[itemId] || 0) <= 0) return;
        const it = BATTLE_ITEMS.find(x => x.id === itemId);
        if (!it) return;

        st.itemsUsed[itemId] -= 1;
        st.busy = true;
        st.subMenu = null;
        if (st.matchStats && !st.matchStats.actionsUsed.includes('item')) st.matchStats.actionsUsed.push('item');

        if (it.effect === 'heal') {
          st.player.hp = Math.min(st.player.maxHp, st.player.hp + it.value);
          this.spawnBattleFx('shield', 'left', '#1FAB95');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('heal');
          st.promptText = `🍬 [${it.name}] 사용! HP +${it.value} 회복!`;
        } else if (it.effect === 'en') {
          st.player.en = Math.min(100, st.player.en + it.value);
          this.spawnBattleFx('burst', 'left', '#1FAB95');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('heal');
          st.promptText = `🔋 [${it.name}] 사용! EN +${it.value} 충전!`;
        } else if (it.effect === 'atk') {
          st.player.atk += it.value;
          this.spawnBattleFx('mega', 'left', '#117EAD');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('popout');
          st.promptText = `💎 [${it.name}] 사용! ATK +${it.value} 상승!`;
        }
        this.updateBarsAndPrompt(st.player.art, 'excited');
        setTimeout(() => this.runRivalTurn(), 620);
      },

      useSkill: function (skillId) {
        const st = this.state;
        if (!st || st.busy || st.winner) return;
        const skill = st.player.skills.find(s => s.id === skillId);
        if (!skill || st.player.en < skill.cost) return;

        st.busy = true;
        st.subMenu = null;
        st.player.guarding = false;
        st.player.en = Math.min(100, Math.max(0, st.player.en - skill.cost + (skill.gain || 0)));
        const ms = st.matchStats || (st.matchStats = { actionsUsed: [], usedUlt: false, usedGuard: false, usedAffinityAdv: false });
        if (!ms.actionsUsed.includes(skill.id)) ms.actionsUsed.push(skill.id);

        const pCanvas = document.getElementById('battlePlayerCanvas');
        const rCanvas = document.getElementById('battleRivalCanvas');
        const arena = document.getElementById('battleArena');

        if (skill.kind === 'guard') {
          st.player.guarding = true;
          ms.usedGuard = true;
          const heal = 18;
          st.player.hp = Math.min(st.player.maxHp, st.player.hp + heal);
          st.player.en = Math.min(100, st.player.en + 10);
          this.spawnBattleFx('shield', 'left', '#1FAB95');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('guard');
          st.promptText = `🛡️ ${st.player.name}의 [${skill.name}]! 피해 75% 방어 & HP +${heal}`;
          this.updateBarsAndPrompt(st.player.art);
        } else {
          if (pCanvas) pCanvas.classList.add('lunge-right');
          if (skill.id === 'ult') ms.usedUlt = true;
          const pShape = ((st.player.art && st.player.art.characterData) || st.player.art || {}).shapeType || 'circle';
          const rShape = ((st.rival.art && st.rival.art.characterData) || st.rival.art || {}).shapeType || 'circle';
          const aff = GrowthEngine.getShapeAffinity(pShape, rShape);
          if (aff.relation === 'adv') ms.usedAffinityAdv = true;

          const raw = (st.player.atk * skill.power * 1.14 * aff.mult) - st.rival.def * 0.28;
          const crit = Math.random() < (skill.id === 'ult' ? 0.42 : 0.22);
          let dmg = Math.max(12, Math.round(raw * (crit ? 1.35 : 1.0)));
          if (st.rival.guarding) {
            dmg = Math.max(6, Math.round(dmg * 0.45));
            st.rival.guarding = false;
          }
          st.rival.hp = Math.max(0, st.rival.hp - dmg);
          this.spawnBattleFx(skill.fx, 'right', st.player.attrColor);
          if (global.MongmongAudio) global.MongmongAudio.playSfx(skill.id === 'ult' ? 'ult' : 'attack');
          if (rCanvas) rCanvas.classList.add('is-hit');
          if (arena) {
            arena.classList.remove('shake-hit', 'shake-heavy');
            void arena.offsetWidth;
            arena.classList.add(skill.id === 'ult' ? 'shake-heavy' : 'shake-hit');
          }
          const affPrefix = aff.label ? `${aff.label} ` : '';
          st.promptText = `💥 ${st.player.name}의 [${skill.name}]! ${affPrefix}${crit ? '크리티컬! ' : ''}-${dmg} HP!`;
          this.updateBarsAndPrompt(st.player.art, crit || skill.id === 'ult' ? 'excited' : '');
        }

        setTimeout(() => {
          if (pCanvas) pCanvas.classList.remove('lunge-right');
          if (rCanvas) rCanvas.classList.remove('is-hit');
          if (st.rival.hp <= 0) {
            st.winner = 'player';
            st.busy = false;
            st.growthFeedback = GrowthEngine.recordBattleOutcome({
              artId: st.player.art.id,
              won: true,
              actionsUsed: ms.actionsUsed,
              usedUlt: ms.usedUlt,
              usedGuard: ms.usedGuard,
              usedAffinityAdv: ms.usedAffinityAdv
            });
            st.promptText = `🏆 ${st.player.name}이(가) 배틀에서 승리했습니다!`;
            if (global.MongmongAudio) global.MongmongAudio.playSfx('victory');
            this.renderUI();
            this.typePrompt(st.promptText, st.player.art, 'maxjoy');
            return;
          }
          this.runRivalTurn();
        }, 620);
      },

      runRivalTurn: function () {
        const st = this.state;
        const pCanvas = document.getElementById('battlePlayerCanvas');
        const rCanvas = document.getElementById('battleRivalCanvas');
        const arena = document.getElementById('battleArena');

        const usable = st.rival.skills.filter(s => st.rival.en >= s.cost);
        const basicS = usable.find(s => s.id === 'basic') || st.rival.skills[0];
        const specS = usable.find(s => s.id === 'special');
        const guardS = usable.find(s => s.kind === 'guard');
        const ultS = usable.find(s => s.id === 'ult');
        let chosen = basicS;
        const roll = Math.random();
        if (ultS && st.rival.hp < st.rival.maxHp * 0.55 && roll < 0.22) {
          chosen = ultS;
        } else if (guardS && st.rival.hp < st.rival.maxHp * 0.4 && roll < 0.42) {
          chosen = guardS;
        } else if (specS && roll < 0.38) {
          chosen = specS;
        }

        st.rival.guarding = false;
        st.rival.en = Math.min(100, Math.max(0, st.rival.en - chosen.cost + (chosen.gain || 0)));

        if (chosen.kind === 'guard') {
          st.rival.guarding = true;
          st.rival.hp = Math.min(st.rival.maxHp, st.rival.hp + 8);
          this.spawnBattleFx('shield', 'right', '#1FAB95');
          if (global.MongmongAudio) global.MongmongAudio.playSfx('guard');
          st.promptText = `🛡️ 상대 ${st.rival.name}의 [${chosen.name}]! 방어 태세!`;
          this.updateBarsAndPrompt(st.rival.art);
        } else {
          if (rCanvas) rCanvas.classList.add('lunge-left');
          let dmg = Math.max(5, Math.round(st.rival.atk * chosen.power * 0.78 - st.player.def * 0.42));
          if (st.player.guarding) {
            dmg = Math.max(2, Math.round(dmg * 0.25));
            st.player.guarding = false;
          }
          st.player.hp = Math.max(0, st.player.hp - dmg);
          this.spawnBattleFx(chosen.fx, 'left', st.rival.attrColor);
          if (global.MongmongAudio) global.MongmongAudio.playSfx(chosen.id === 'ult' ? 'ult' : 'attack');
          if (pCanvas) pCanvas.classList.add('is-hit');
          if (arena) {
            arena.classList.remove('shake-hit', 'shake-heavy');
            void arena.offsetWidth;
            arena.classList.add(chosen.id === 'ult' ? 'shake-heavy' : 'shake-hit');
          }
          st.promptText = `⚡ 상대 ${st.rival.name}의 [${chosen.name}]! -${dmg} HP!`;
          this.updateBarsAndPrompt(st.rival.art, chosen.id === 'ult' ? 'excited' : '');
        }

        setTimeout(() => {
          if (rCanvas) rCanvas.classList.remove('lunge-left');
          if (pCanvas) pCanvas.classList.remove('is-hit');
          let nextVoiceMood = '';
          if (st.player.hp <= 0) {
            st.winner = 'rival';
            const ms = st.matchStats || { actionsUsed: [], usedUlt: false, usedGuard: false, usedAffinityAdv: false };
            st.growthFeedback = GrowthEngine.recordBattleOutcome({
              artId: st.player.art.id,
              won: false,
              actionsUsed: ms.actionsUsed,
              usedUlt: ms.usedUlt,
              usedGuard: ms.usedGuard,
              usedAffinityAdv: ms.usedAffinityAdv
            });
            st.promptText = `💦 ${st.player.name}이(가) 쓰러졌습니다...`;
            nextVoiceMood = 'gloomy';
            if (global.MongmongAudio) global.MongmongAudio.playSfx('defeat');
          } else {
            st.promptText = `What will ${st.player.name} do?`;
          }
          st.busy = false;
          this.renderUI();
          this.typePrompt(st.promptText, st.player.art, nextVoiceMood);
        }, 620);
      },

      spawnBattleFx: function (kind, side, color) {
        const cx = side === 'right' ? 810 : 250;
        const cy = side === 'right' ? 120 : 250;
        const count = kind === 'mega' ? 28 : (kind === 'burst' ? 16 : 10);
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
          const spd = (kind === 'mega' ? 7 : 4.5) + Math.random() * 4;
          this.fxParticles.push({
            kind, x: cx, y: cy,
            vx: kind === 'shield' ? Math.cos(ang) * 1.4 : Math.cos(ang) * spd,
            vy: kind === 'shield' ? Math.sin(ang) * 1.4 : Math.sin(ang) * spd,
            r: (kind === 'mega' ? 18 : 12) + Math.random() * 10,
            shape: ['circle', 'square', 'triangle'][i % 3],
            color: i % 2 === 0 ? color : '#FFCA3A',
            life: 1.0
          });
        }
      },

      tickFx: function () {
        const fxCanvas = document.getElementById('battleFxCanvas');
        if (!fxCanvas) return;
        const ctx = fxCanvas.getContext('2d');
        ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
        if (this.fxParticles.length === 0) return;

        for (let i = this.fxParticles.length - 1; i >= 0; i--) {
          const p = this.fxParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.038;
          if (p.life <= 0) { this.fxParticles.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          if (p.kind === 'shield') {
            ctx.strokeStyle = '#1FAB95';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 44 * (1.2 - p.life * 0.4), 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = p.color;
            ctx.strokeStyle = '#322942';
            ctx.lineWidth = 2;
            drawShape2D(ctx, p.shape, p.x, p.y, p.r);
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        }
      },

      updateBarsAndPrompt: function (speakerArt, mood) {
        const st = this.state;
        const pHpPct = Math.round((st.player.hp / st.player.maxHp) * 100);
        const rHpPct = Math.round((st.rival.hp / st.rival.maxHp) * 100);
        const pBar = document.getElementById('battlePlayerHpBar');
        const rBar = document.getElementById('battleRivalHpBar');
        if (pBar) pBar.style.width = pHpPct + '%';
        if (rBar) rBar.style.width = rHpPct + '%';
        const pTxt = document.getElementById('battlePlayerHpText');
        if (pTxt) pTxt.textContent = `${st.player.hp} / ${st.player.maxHp}`;
        this.typePrompt(st.promptText, speakerArt || (st.player && st.player.art), mood);
      },

      renderCmdRightPanel: function () {
        const st = this.state;
        const disAll = st.busy || !!st.winner;

        if (st.subMenu === 'ATTACK') {
          const basic = st.player.skills[0];
          const spec = st.player.skills[1];
          return `
            <div class="battle-cmd-grid">
              <button type="button" class="battle-cmd-btn cmd-crimson" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('${basic.id}')">
                <span class="battle-cmd-title">${basic.name}</span>
                <span class="battle-cmd-sub">기본 타격 (+25 EN)</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-blue" ${disAll || st.player.en < spec.cost ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('${spec.id}')">
                <span class="battle-cmd-title">${spec.name}</span>
                <span class="battle-cmd-sub">강화 공격 (${spec.cost} EN)</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-mint" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('guard')">
                <span class="battle-cmd-title">${st.player.skills[2].name}</span>
                <span class="battle-cmd-sub">방어 + HP 10 회복</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-back" onclick="MongmongWorld.Battle.closeSubMenu()">
                <span class="battle-cmd-title">← BACK</span>
                <span class="battle-cmd-sub">메인 메뉴로</span>
              </button>
            </div>
          `;
        }

        if (st.subMenu === 'SKILL') {
          const s1 = st.player.skills[1], s2 = st.player.skills[2], ult = st.player.skills[3];
          return `
            <div class="battle-cmd-grid">
              <button type="button" class="battle-cmd-btn cmd-blue" ${disAll || st.player.en < s1.cost ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('${s1.id}')">
                <span class="battle-cmd-title">${s1.name}</span>
                <span class="battle-cmd-sub">${s1.cost} EN 소모</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-mint" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('${s2.id}')">
                <span class="battle-cmd-title">${s2.name}</span>
                <span class="battle-cmd-sub">방어 + EN 30 회복</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-crimson" ${disAll || st.player.en < ult.cost ? 'disabled' : ''} onclick="MongmongWorld.Battle.useSkill('${ult.id}')">
                <span class="battle-cmd-title">✨ ${ult.name}</span>
                <span class="battle-cmd-sub">필살기 (${ult.cost} EN)</span>
              </button>
              <button type="button" class="battle-cmd-btn cmd-back" onclick="MongmongWorld.Battle.closeSubMenu()">
                <span class="battle-cmd-title">← BACK</span>
                <span class="battle-cmd-sub">메인 메뉴로</span>
              </button>
            </div>
          `;
        }

        if (st.subMenu === 'ITEM') {
          return `
            <div class="battle-cmd-grid">
              ${BATTLE_ITEMS.map(it => {
                const cnt = st.itemsUsed[it.id] || 0;
                return `
                  <button type="button" class="battle-cmd-btn cmd-mint" ${disAll || cnt <= 0 ? 'disabled' : ''} onclick="MongmongWorld.Battle.useBattleItem('${it.id}')">
                    <span class="battle-cmd-title">${it.icon} ${it.name} (${cnt})</span>
                    <span class="battle-cmd-sub">${it.desc}</span>
                  </button>
                `;
              }).join('')}
              <button type="button" class="battle-cmd-btn cmd-back" onclick="MongmongWorld.Battle.closeSubMenu()">
                <span class="battle-cmd-title">← BACK</span>
                <span class="battle-cmd-sub">메인 메뉴로</span>
              </button>
            </div>
          `;
        }

        if (st.subMenu === 'SWITCH') {
          const allMine = getAllAvailableMongmongs().slice(0, 3);
          return `
            <div class="battle-cmd-grid">
              ${allMine.map(m => {
                const isCur = m.id === st.player.art.id;
                return `
                  <button type="button" class="battle-cmd-btn ${isCur ? 'is-selected cmd-dark' : 'cmd-blue'}" ${disAll || isCur ? 'disabled' : ''} onclick="MongmongWorld.Battle.switchPlayerFighter('${m.id}')">
                    <span class="battle-cmd-title">${m.title || '몽몽이'}</span>
                    <span class="battle-cmd-sub">${isCur ? '현재 출전 중' : '교체 출전 ↗'}</span>
                  </button>
                `;
              }).join('')}
              <button type="button" class="battle-cmd-btn cmd-back" onclick="MongmongWorld.Battle.closeSubMenu()">
                <span class="battle-cmd-title">← BACK</span>
                <span class="battle-cmd-sub">메인 메뉴로</span>
              </button>
            </div>
          `;
        }

        // 기본 4대 행동 메뉴: ATTACK / SKILL / ITEM / SWITCH
        return `
          <div class="battle-cmd-grid">
            <button type="button" class="battle-cmd-btn cmd-crimson ${st.selectedMainCmd === 'ATTACK' ? 'is-selected' : ''}" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.openCmdMenu('ATTACK')">
              <span class="battle-cmd-title">ATTACK</span>
              <span class="battle-cmd-sub">직접 공격 선택</span>
            </button>
            <button type="button" class="battle-cmd-btn cmd-blue ${st.selectedMainCmd === 'SKILL' ? 'is-selected' : ''}" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.openCmdMenu('SKILL')">
              <span class="battle-cmd-title">SKILL</span>
              <span class="battle-cmd-sub">고유 기술 · 방어 · 필살기</span>
            </button>
            <button type="button" class="battle-cmd-btn cmd-mint ${st.selectedMainCmd === 'ITEM' ? 'is-selected' : ''}" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.openCmdMenu('ITEM')">
              <span class="battle-cmd-title">ITEM</span>
              <span class="battle-cmd-sub">회복 · 버프 아이템</span>
            </button>
            <button type="button" class="battle-cmd-btn cmd-peach ${st.selectedMainCmd === 'SWITCH' ? 'is-selected' : ''}" ${disAll ? 'disabled' : ''} onclick="MongmongWorld.Battle.openCmdMenu('SWITCH')">
              <span class="battle-cmd-title">SWITCH</span>
              <span class="battle-cmd-sub">다른 몽몽이 교체</span>
            </button>
          </div>
        `;
      },

      renderUI: function () {
        const root = document.getElementById('worldBattleRoot');
        const st = this.state;
        if (!root || !st) return;

        const rivals = getPartnerCandidates(st.player.art.id);
        const pHpPct = Math.round((st.player.hp / st.player.maxHp) * 100);
        const rHpPct = Math.round((st.rival.hp / st.rival.maxHp) * 100);

        root.innerHTML = `
          <div class="battle-opponent-bar">
            <div class="battle-opponent-scroll">
              <span class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span> 16:9 BATTLE · 상대 선택</span>
              ${rivals.map(r => `
                <button type="button" class="world-char-chip ${r.id === st.rival.art.id ? 'active' : ''}" onclick="MongmongWorld.Battle.pickOpponent('${r.id}')">${r.title || '몽몽'}</button>
              `).join('')}
            </div>
            <button type="button" class="world-btn" style="flex-shrink:0;" onclick="MongmongWorld.setMode('hub')">← 메인 광장</button>
          </div>

          <div class="world-battle-stage-shell">
            <!-- 상단 ~70%: 대각선 배틀 무대 (포켓몬 스타일 원경 상대 + 근경 내 몽몽 백뷰) -->
            <div class="battle-arena" id="battleArena">
              <canvas id="battleFxCanvas" class="battle-fx-overlay" width="1200" height="500"></canvas>

              <!-- 좌상단: 상대 몽몽 상태 표시창 (확대 · 7규칙 입체 조형 프레임 + 선명한 대비) -->
              <div class="battle-status-rival sculpt-ui-box">
                ${buildSculpturalBoxSVG('rival', 390, 112)}
                <div class="sculpt-ui-content">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:18px;font-weight:900;color:#322942;">${st.rival.name}</strong>
                    <span style="display:inline-flex;align-items:center;gap:7px;">
                      <span style="padding:3px 10px;border-radius:999px;background:${st.rival.attrColor};color:#FFF;font-size:12px;font-weight:900;">${st.rival.attr}</span>
                      <strong style="font-size:15px;font-weight:900;color:#8F1346;">Lv.${st.rival.level}</strong>
                    </span>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;margin-top:8px;">
                    <span style="font-size:13px;font-weight:900;color:#8F1346;">HP</span>
                    <div class="battle-bar-track" style="margin-top:0;flex:1;">
                      <div id="battleRivalHpBar" class="battle-hp-fill" style="width:${rHpPct}%;background:${rHpPct < 30 ? '#8F1346' : (rHpPct < 55 ? '#FFCA3A' : '#1FAB95')};"></div>
                    </div>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:#4A3E5C;margin-top:6px;">
                    <span>${st.rival.guarding ? '🛡️ 방어 태세' : '⚡ 배틀 중'}</span>
                    <span>ATK ${st.rival.atk} · DEF ${st.rival.def} · SPD ${st.rival.spd}</span>
                  </div>
                </div>
              </div>

              <!-- 우상단(뒤쪽 높은 위치): 상대 몽몽 + 원근 플랫폼 -->
              <div class="battle-slot-rival">
                <div class="battle-platform battle-platform-rival"></div>
                <canvas id="battleRivalCanvas" class="battle-canvas battle-canvas-rival" width="440" height="440"></canvas>
              </div>

              <!-- 좌하단(카메라 근접 · 대폭 확대된 백뷰 뒷모습 · 하반신은 하단 명령창 뒤로 가려짐) -->
              <div class="battle-slot-player">
                <div class="battle-platform battle-platform-player"></div>
                <canvas id="battlePlayerCanvas" class="battle-canvas battle-canvas-player" width="680" height="680"></canvas>
              </div>

              <!-- 우하단: 나의 몽몽 상태 표시창 (확대 · 7규칙 입체 조형 프레임 + 선명한 대비) -->
              <div class="battle-status-player sculpt-ui-box">
                ${buildSculpturalBoxSVG('player', 410, 128)}
                <div class="sculpt-ui-content">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:18.5px;font-weight:900;color:#322942;">${st.player.name}</strong>
                    <span style="display:inline-flex;align-items:center;gap:7px;">
                      <span style="padding:3px 10px;border-radius:999px;background:${st.player.attrColor};color:#FFF;font-size:12px;font-weight:900;">${st.player.attr}</span>
                      <strong style="font-size:15px;font-weight:900;color:#117EAD;">Lv.${st.player.level}</strong>
                    </span>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;margin-top:8px;">
                    <span style="font-size:13px;font-weight:900;color:#1FAB95;">HP</span>
                    <div class="battle-bar-track" style="margin-top:0;flex:1;">
                      <div id="battlePlayerHpBar" class="battle-hp-fill" style="width:${pHpPct}%;background:${pHpPct < 30 ? '#8F1346' : (pHpPct < 55 ? '#FFCA3A' : '#1FAB95')};"></div>
                    </div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:900;color:#322942;margin-top:6px;">
                    <span id="battlePlayerHpText">${st.player.hp} / ${st.player.maxHp}</span>
                    <span style="font-size:12.5px;color:#117EAD;">EN ${st.player.en} / 100</span>
                  </div>
                  <div class="battle-bar-track" style="height:8px;margin-top:5px;">
                    <div class="battle-en-fill" style="width:${st.player.en}%;"></div>
                  </div>
                </div>
              </div>

              <!-- 승패 결과 모달 -->
              <div class="battle-result-modal ${st.winner ? 'visible' : ''}">
                <div class="world-panel" style="max-width:440px;width:90%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;">
                  <span class="world-mode-kicker" style="background:${st.winner === 'player' ? '#1FAB95' : '#8F1346'};color:#FFF;">${st.winner === 'player' ? '🏆 VICTORY!' : '💦 DEFEAT'}</span>
                  <h2 style="font-size:26px;font-weight:900;">${st.winner === 'player' ? `${st.player.name} 승리!` : `${st.rival.name}에게 아쉽게 패배!`}</h2>
                  <p style="font-size:14.5px;font-weight:700;color:#4A3E5C;">${(st.growthFeedback && st.growthFeedback.hint) || (st.winner === 'player' ? '기하학적 입체 콤보로 배틀 스테이지를 제패했습니다!' : '방어와 아이템 타이밍을 맞춰 다시 도전해 보세요!')}</p>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
                    <button type="button" class="world-btn primary" onclick="MongmongWorld.Battle.initMatch(MongmongWorld.Battle.state.player.art, MongmongWorld.Battle.state.rival.art)">🔄 다시 대결하기</button>
                    <button type="button" class="world-btn mint" onclick="MongmongWorld.setMode('exhibition')">🏆 전시회 가기</button>
                    <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">🏠 놀이터 홈</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 하단 ~30%: 넓은 7규칙 입체 명령창 (캐릭터 하반신이 이 박스 뒤로 자연스럽게 가려짐) -->
            <div class="battle-cmd-shell sculpt-ui-box">
              ${buildSculpturalBoxSVG('cmd', 1180, 184)}
              <div class="sculpt-ui-content battle-cmd-inner">
                <div class="battle-dialogue-box">
                  <div style="font-size:12px;font-weight:900;letter-spacing:0.08em;color:#8F1346;">BATTLE COMMAND</div>
                  <div id="battlePromptText" style="font-size:20px;font-weight:900;line-height:1.35;color:#322942;">${st.promptText}</div>
                  <div style="font-size:13px;font-weight:800;color:#4A3E5C;">
                    ATK ${st.player.atk} · DEF ${st.player.def} · SPD ${st.player.spd} · EN ${st.player.en}/100
                  </div>
                </div>
                ${this.renderCmdRightPanel()}
              </div>
            </div>
          </div>
        `;

        renderMongmongOnCanvas(document.getElementById('battlePlayerCanvas'), st.player.art, {
          zoom: 1.62, offsetY: 64, backView: true, isEyeSmile: st.winner === 'player'
        });
        renderMongmongOnCanvas(document.getElementById('battleRivalCanvas'), st.rival.art, {
          zoom: 1.12, isEyeSmile: st.winner === 'rival'
        });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 3. MONGMONG MAKEUP — 2단 분할 클로즈업(바스트업) 뷰티 살롱
    // ═════════════════════════════════════════════════════════════════════════
    Makeup: {
      activeCat: 'eyeshadow',

      mount: function () { this.renderUI(); },
      setCategory: function (cat) { this.activeCat = cat; this.renderUI(); },

      toggleItem: function (cat, itemId) {
        const art = getSelectedArtwork();
        const mk = getCustomization(art.id).makeup;
        const cfg = MAKEUP_CATALOG[cat];
        if (cfg.multi) {
          const arr = mk[cat], idx = arr.indexOf(itemId);
          if (idx >= 0) arr.splice(idx, 1); else arr.push(itemId);
        } else {
          mk[cat] = (mk[cat] === itemId) ? null : itemId;
        }
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'makeup', trigger: 'apply' });
        this.renderUI();
      },

      setColor: function (cat, hex) {
        const art = getSelectedArtwork();
        const mk = getCustomization(art.id).makeup;
        const keyMap = { eyeshadow: 'eyeshadowColor', blush: 'blushColor', lip: 'lipColor' };
        if (keyMap[cat]) mk[keyMap[cat]] = hex;
        if (!mk[cat]) mk[cat] = MAKEUP_CATALOG[cat].items[0].id;
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'makeup', trigger: 'apply' });
        this.renderUI();
      },

      setBlushIntensity: function (val) {
        const art = getSelectedArtwork();
        const mk = getCustomization(art.id).makeup;
        mk.blushIntensity = parseFloat(val);
        if (!mk.blush) mk.blush = MAKEUP_CATALOG.blush.items[0].id;
        persistState();
        renderMongmongOnCanvas(document.getElementById('worldMakeupCanvas'), art, { zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52, animTime: performance.now() * 0.001 });
      },

      setTransform: function (prop, val) {
        const art = getSelectedArtwork();
        const mk = getCustomization(art.id).makeup;
        if (!mk.transforms) mk.transforms = {};
        if (!mk.transforms[this.activeCat]) mk.transforms[this.activeCat] = { scale: 1.0, rotDeg: 0 };
        mk.transforms[this.activeCat][prop] = parseFloat(val);
        const cfg = MAKEUP_CATALOG[this.activeCat];
        if (cfg.multi) {
          if (mk[this.activeCat].length === 0) mk[this.activeCat].push(cfg.items[0].id);
        } else if (!mk[this.activeCat]) {
          mk[this.activeCat] = cfg.items[0].id;
        }
        persistState();
        const sLbl = document.getElementById('mkScaleVal');
        const rLbl = document.getElementById('mkRotVal');
        const curTf = getMakeupTransform(mk, this.activeCat);
        if (sLbl) sLbl.textContent = `${Math.round(curTf.scale * 100)}%`;
        if (rLbl) rLbl.textContent = `${curTf.rotDeg > 0 ? '+' : ''}${Math.round(curTf.rotDeg)}°`;
        renderMongmongOnCanvas(document.getElementById('worldMakeupCanvas'), art, { zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52, animTime: performance.now() * 0.001 });
      },

      resetTransform: function () {
        const art = getSelectedArtwork();
        const mk = getCustomization(art.id).makeup;
        if (mk.transforms) mk.transforms[this.activeCat] = { scale: 1.0, rotDeg: 0 };
        persistState();
        this.renderUI();
      },

      peekMirrorSmile: function () {
        this.mirrorSmileUntil = performance.now() + 950;
        const art = getSelectedArtwork();
        const c = document.getElementById('worldMakeupCanvas');
        if (c) renderMongmongOnCanvas(c, art, { zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52, isEyeSmile: true, animTime: performance.now() * 0.001 });
      },

      resetAll: function () {
        const art = getSelectedArtwork();
        getCustomization(art.id).makeup = defaultMakeupState();
        persistState();
        this.renderUI();
        showToast('🫧 메이크업을 깔끔하게 지웠습니다!');
      },

      finishMakeup: function () {
        const art = getSelectedArtwork();
        persistState();
        const gRes = GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'makeup', trigger: 'save' });
        this.mirrorSmileUntil = performance.now() + 1800;
        if (global.MongmongAudio) global.MongmongAudio.playSfx('save');
        const c = document.getElementById('worldMakeupCanvas');
        if (c) renderMongmongOnCanvas(c, art, { zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52, rotAmp: 0.16, bobAmp: 0.015, isEyeSmile: true });
        showToast(`✨ '${art.title || '몽몽이'}' 메이크업 저장! ${gRes.hint || ''}`);
      },

      renderUI: function () {
        const root = document.getElementById('worldMakeupRoot');
        const art = getSelectedArtwork();
        if (!root) return;
        const mk = getCustomization(art.id).makeup;
        const catCfg = MAKEUP_CATALOG[this.activeCat];
        const colKey = { eyeshadow: 'eyeshadowColor', blush: 'blushColor', lip: 'lipColor' }[this.activeCat];
        const activeCol = colKey ? mk[colKey] : null;
        const previewPalette = catCfg.hasColor ? catCfg.colors : ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'];

        root.innerHTML = `
          <!-- 좌측 46%: 화장대 거울을 바라보는 듯한 얼굴 초근접 클로즈업 스테이지 -->
          <div class="styling-stage-col is-makeup-mirror">
            <div class="styling-corner-actions">
              <div class="styling-corner-group">
                <button type="button" class="styling-round-btn" onclick="MongmongWorld.setMode('hub')">← 뒤로가기</button>
              </div>
              <div class="styling-corner-group">
                <button type="button" class="styling-round-btn" onclick="MongmongWorld.Makeup.resetAll()">↺ 초기화</button>
                <button type="button" class="styling-round-btn primary" onclick="MongmongWorld.Makeup.finishMakeup()">✨ 완성</button>
              </div>
            </div>
            <div class="makeup-mirror-wrap">
              <div class="makeup-mirror-frame" onclick="MongmongWorld.Makeup.peekMirrorSmile()" title="거울을 터치하면 눈웃음 지어요!">
                <div class="makeup-mirror-sheen"></div>
                <canvas id="worldMakeupCanvas" class="styling-stage-canvas" width="760" height="760"></canvas>
                <span class="makeup-mirror-badge">🪞 MIRROR VIEW · 얼굴 클로즈업</span>
              </div>
              <div class="makeup-mirror-stand" aria-hidden="true"></div>
            </div>
          </div>

          <!-- 우측 53%: 정돈된 뉴트럴 카드 + 카테고리 탭 + 확대된 3열 썸네일 그리드 + 하단 원형 컬러 팔레트 -->
          <div class="styling-panel-col">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <strong style="font-size:19px;font-weight:900;color:#322942;">💄 몽몽 메이크업 살롱</strong>
              <span style="font-size:13px;font-weight:800;color:#4A3E5C;background:#F3ECE2;padding:5px 12px;border-radius:999px;border:1.5px solid #322942;">재클릭 시 해제</span>
            </div>

            <div class="styling-cat-tabs">
              ${Object.entries(MAKEUP_CATALOG).map(([k, v]) => `
                <button type="button" class="styling-cat-tab ${k === this.activeCat ? 'active' : ''}" onclick="MongmongWorld.Makeup.setCategory('${k}')">${v.label}</button>
              `).join('')}
            </div>

            <div class="styling-thumb-grid">
              ${catCfg.items.map(it => {
                const isSel = catCfg.multi ? mk[this.activeCat].includes(it.id) : (mk[this.activeCat] === it.id);
                const previewTint = (isSel && activeCol) ? activeCol : '#F3ECE2';
                return `
                  <button type="button" class="styling-thumb-card ${isSel ? 'selected' : ''}" onclick="MongmongWorld.Makeup.toggleItem('${this.activeCat}', '${it.id}')">
                    ${isSel ? '<span class="styling-thumb-check">✓</span>' : ''}
                    <div class="styling-thumb-icon-ring" style="background:${previewTint};">${it.icon}</div>
                    <strong class="styling-thumb-name">${it.name}</strong>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="styling-palette-bar">
              <div class="makeup-transform-box">
                <div class="makeup-slider-item">
                  <div class="makeup-slider-head"><span>📐 크기</span><b id="mkScaleVal">${Math.round(getMakeupTransform(mk, this.activeCat).scale * 100)}%</b></div>
                  <input type="range" id="mkScaleSlider" min="0.5" max="1.8" step="0.05" value="${getMakeupTransform(mk, this.activeCat).scale}" style="width:100%;accent-color:#117EAD;" oninput="MongmongWorld.Makeup.setTransform('scale', this.value)">
                </div>
                <div class="makeup-slider-item">
                  <div class="makeup-slider-head"><span>🔄 회전</span><b id="mkRotVal">${getMakeupTransform(mk, this.activeCat).rotDeg > 0 ? '+' : ''}${Math.round(getMakeupTransform(mk, this.activeCat).rotDeg)}°</b></div>
                  <input type="range" id="mkRotSlider" min="-45" max="45" step="1" value="${getMakeupTransform(mk, this.activeCat).rotDeg}" style="width:100%;accent-color:#1FAB95;" oninput="MongmongWorld.Makeup.setTransform('rotDeg', this.value)">
                </div>
                <button type="button" class="makeup-mini-reset" onclick="MongmongWorld.Makeup.resetTransform()">↺ 비율 초기화</button>
              </div>
              ${catCfg.hasIntensity ? `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:900;color:#322942;margin-bottom:4px;">
                    <span>볼터치 농도</span>
                    <span>${Math.round((mk.blushIntensity || 0.72) * 100)}%</span>
                  </div>
                  <input type="range" min="0.2" max="1.0" step="0.05" value="${mk.blushIntensity || 0.72}" style="width:100%;accent-color:#8F1346;" oninput="MongmongWorld.Makeup.setBlushIntensity(this.value)">
                </div>
              ` : ''}
              ${catCfg.hasColor ? `
                <div style="font-size:13.5px;font-weight:900;color:#322942;">
                  컬러 팔레트 (부위 색상 즉시 변경)
                </div>
                <div class="world-swatch-row">
                  ${previewPalette.map(hex => `
                    <button type="button" class="world-swatch-dot ${activeCol === hex ? 'selected' : ''}" style="background:${hex};" onclick="MongmongWorld.Makeup.setColor('${this.activeCat}', '${hex}')" aria-label="${hex}">${activeCol === hex ? '<span class="swatch-check">✓</span>' : ''}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;

        renderMongmongOnCanvas(document.getElementById('worldMakeupCanvas'), art, { zoom: 2.35, focusFace: true, faceTargetYFrac: 0.52 });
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

      buildFloatingChoiceShapeSVG: function (shapeType, fillHex, idx, lightAngleDeg = 135) {
        const rad = (lightAngleDeg * Math.PI) / 180;
        const lx = Math.cos(rad), ly = Math.sin(rad);
        const sx = (-lx * 4.5).toFixed(1), sy = (ly * 4.5).toFixed(1);
        const hx = (lx * 13).toFixed(1), hy = (-ly * 13).toFixed(1);
        const hex = String(fillHex || PALETTE_5[idx % PALETTE_5.length]);

        // 밝은 색상(#FAF7F2, #E7BEAC, #FFCA3A 등) 위에서는 진한 남색 글자, 진한 색상 위에서는 흰색 글자 사용
        let lum = 0.3;
        if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
          const r = parseInt(hex.slice(1, 3), 16) / 255;
          const g = parseInt(hex.slice(3, 5), 16) / 255;
          const b = parseInt(hex.slice(5, 7), 16) / 255;
          lum = 0.299 * r + 0.587 * g + 0.114 * b;
        }
        const textCol = lum > 0.62 ? '#322942' : '#FFFFFF';
        const num = idx + 1;

        if (shapeType === 'square') {
          return `
            <svg viewBox="0 0 88 88" width="78" height="78" aria-hidden="true">
              <rect x="${15 + Number(sx)}" y="${15 + Number(sy)}" width="56" height="56" rx="15" fill="#322942" fill-opacity="0.80"/>
              <rect x="14" y="14" width="56" height="56" rx="15" fill="${hex}" stroke="#322942" stroke-width="3.2"/>
              <rect x="${22 + Number(hx) * 0.35}" y="${22 + Number(hy) * 0.35}" width="9" height="9" rx="2.5" fill="#FFFFFF" fill-opacity="0.92"/>
              <text x="42" y="51" text-anchor="middle" font-size="27" font-weight="900" fill="${textCol}">${num}</text>
            </svg>
          `;
        }
        if (shapeType === 'triangle') {
          const tx = Number(sx), ty = Number(sy);
          const hlx = 38 + Number(hx) * 0.35, hly = 30 + Number(hy) * 0.25;
          return `
            <svg viewBox="0 0 88 88" width="78" height="78" aria-hidden="true">
              <polygon points="${44 + tx},${11 + ty} ${77 + tx},${71 + ty} ${11 + tx},${71 + ty}" fill="#322942" fill-opacity="0.80" stroke="#322942" stroke-width="4" stroke-linejoin="round"/>
              <polygon points="43,10 75,69 11,69" fill="${hex}" stroke="#322942" stroke-width="3.4" stroke-linejoin="round"/>
              <polygon points="${hlx},${hly} ${hlx + 5},${hly + 9} ${hlx - 5},${hly + 9}" fill="#FFFFFF" fill-opacity="0.92"/>
              <text x="43" y="59" text-anchor="middle" font-size="25" font-weight="900" fill="${textCol}">${num}</text>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 88 88" width="78" height="78" aria-hidden="true">
            <circle cx="${44 + Number(sx)}" cy="${44 + Number(sy)}" r="29" fill="#322942" fill-opacity="0.80"/>
            <circle cx="43" cy="43" r="29" fill="${hex}" stroke="#322942" stroke-width="3.2"/>
            <circle cx="${32 + Number(hx) * 0.28}" cy="${30 + Number(hy) * 0.28}" r="5.2" fill="#FFFFFF" fill-opacity="0.94"/>
            <text x="43" y="52" text-anchor="middle" font-size="27" font-weight="900" fill="${textCol}">${num}</text>
          </svg>
        `;
      },

      spawnChoiceBurstParticles: function (btnEl, shapeType, fillHex) {
        const layer = document.getElementById('dateFxLayer');
        const stage = document.querySelector('#worldDateRoot .vn-date-stage');
        if (!layer || !stage || !btnEl) return;
        const orb = btnEl.querySelector('.vn-float-shape-orb') || btnEl;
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
            topic: '반가운 인사',
            mood: 'shy',
            question: `주인님!! 액자 밖으로 나와서 이렇게 주인님과 정면으로 마주 앉으니까 너무 행복해요! 오늘 저랑 어떤 이야기를 나누고 싶으세요?`,
            choices: [
              { label: `"${ch.personality} 우리 몽몽이! 주인님은 네가 제일 소중해 💖"`, delta: 12, mood: 'excited', fx: '💖', reply: `히히, 그 말 들으니까 온몸에 입체 에너지가 솟아나요! 저도 주인님이 세상에서 제일 좋아요!` },
              { label: `"오늘 표정도 색감도 아뜰리에에서 최고로 잘 나왔네!"`, delta: 7, mood: 'happy', fx: '✨', reply: `에헤헤, 주인님이 직접 정성껏 만들어 주신 덕분이잖아요! 칭찬 최고예요~` },
              { label: `"음… 오늘은 조용히 앉아만 있어 줄래?"`, delta: -10, mood: 'flustered', fx: '💦', reply: `앗… 주인님 지금 조금 피곤하신가요? 얌전히 곁에서 기다리고 있을게요…` }
            ]
          },
          {
            topic: '나의 시그니처 컬러',
            mood: 'happy',
            question: `주인님이 저한테 입혀 주신 '${ch.favColor}' 컬러는 볼 때마다 힘이 나요! 주인님은 제가 어떤 색일 때 제일 예뻐 보이나요?`,
            choices: [
              { label: `"지금 너의 '${ch.favColor}' 컬러 그대로가 세상에서 제일 빛나!"`, delta: 12, mood: 'shy', fx: '🌸', reply: `우와아! 지금 제 모습을 제일 아껴 주신다니 정말 감동이에요 주인님…!!` },
              { label: `"가끔은 다른 팔레트로 메이크업이나 코디 바꿔봐도 재밌겠다!"`, delta: 7, mood: 'happy', fx: '✨', reply: `좋아요! 주인님이 골라 주시는 컬러라면 뭐든지 찰떡처럼 소화할 자신 있어요!` },
              { label: `"솔직히 색은 대충 골랐어, 큰 의미 없어."`, delta: -9, mood: 'gloomy', fx: '☁️', reply: `헉… 저는 이 색깔이 제 자부심인데 조금 시무룩해졌어요…` }
            ]
          },
          {
            topic: '간식 타임 · 최애 메뉴',
            mood: 'excited',
            question: `주인님! 저 사실 '${ch.food}' 엄청 좋아하는데, 오늘 우리 대화 기념으로 같이 티타임 가질까요?`,
            choices: [
              { label: `"당연하지! 네가 제일 좋아하는 '${ch.food}' 두 배로 준비해 줄게!"`, delta: 12, mood: 'happy', fx: '🍰', reply: `와아!! 진짜요?! 역시 제 취향까지 완벽히 기억해 주는 주인님 센스 만점이에요!!` },
              { label: `"같이 차 마시면서 조금씩 나눠 먹자, 배탈 나면 안 되니까!"`, delta: 8, mood: 'surprised', fx: '✨', reply: `저 건강까지 챙겨 주시는 주인님… 따뜻해서 심장이 몽글몽글해져요~` },
              { label: `"간식은 나중에, 지금은 배불러서 안 줄 거야."`, delta: -10, mood: 'gloomy', fx: '💔', reply: `꾸르륵… 아쉽지만 주인님 말씀대로 다음 간식 타임을 기다릴게요…` }
            ]
          },
          {
            topic: '함께 가고 싶은 곳',
            mood: 'happy',
            question: `언젠가 주인님 손잡고 '${ch.travel}'에 놀러 가서 실컷 '${ch.weekend}' 해보는 게 제 소원이에요! 주인님 생각은 어때요?`,
            choices: [
              { label: `"좋아! 당장 우리 몽몽이랑 '${ch.travel}' 데이트 코스 짜볼까?"`, delta: 12, mood: 'shy', fx: '💖', reply: `흐아앙… 진짜 약속하신 거예요?! 벌써 두근거려서 날개가 파닥파닥 움직여요!` },
              { label: `"미술관 3D 책장 여행도 좋고, 가끔 바람 쐬러 나가자!"`, delta: 7, mood: 'happy', fx: '✨', reply: `주인님이 함께 계신 곳이라면 3D 미술관이든 놀이터든 어디든 천국이에요!` },
              { label: `"바쁘고 귀찮아서 나들이는 힘들 것 같아."`, delta: -8, mood: 'flustered', fx: '💦', reply: `아… 주인님 많이 바쁘시구나. 그래도 언젠가 잠깐이라도 같이 놀아요!` }
            ]
          },
          {
            topic: '주인님께 전하는 진심',
            mood: 'shy',
            question: `주인님, 오늘 이렇게 저랑 눈 맞추고 이야기 나눠 주셔서 정말 고마워요! 앞으로도 우리 계속 친하게 지낼 거죠?`,
            choices: [
              { label: `"무조건이지! 넌 내 아뜰리에에서 태어난 최고의 몽몽이인걸 💖"`, delta: 15, mood: 'excited', fx: '👑', reply: `와아!! 주인님 최고!! 💖 세상에서 제일 멋진 주인님이랑 평생 단짝 할래요!! 🎉🌸` },
              { label: `"당연하지! 배틀도 코디도 앞으로 자주 같이 놀자."`, delta: 8, mood: 'happy', fx: '✨', reply: `히히, 약속했어요! 놀이터에서 언제든 저를 불러 주세요~` },
              { label: `"잘 모르겠어… 다른 캐릭터가 더 마음에 들지도?"`, delta: -12, mood: 'gloomy', fx: '💔', reply: `으응… 그래도 주인님이 더 애정해 주실 수 있게 더 귀여워질게요…` }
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
          showToast('💬 아틀리에에서 새 몽몽이를 만들면 대화 상대를 바꿀 수 있어요!');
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
          if (textEl) textEl.textContent = st.fullLine;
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
          st.chosenRecord.push({ topic: sc.topic, delta: opt.delta });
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
            ? `${opt.reply} 💖 호감도 100% 가득 찼어요! 주인님 최고!! 🎉`
            : (hitMax ? `주인님 최고!! 💖 호감도 100% 가득 채워주셔서 세상에서 제일 행복해요!! 🎉👑` : opt.reply);
          st.subPhase = 'reaction';
          st.isChoosing = false;
          st.typedCount = 0;

          this.renderUI();
          this.spawnDeltaPopup(opt.delta, hitMax ? '👑' : opt.fx, hitMax && prevScore < 100);
          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx(hitMax ? 'maxJoy' : (opt.delta > 0 ? 'choiceGood' : 'choiceBad'));
          }
          if (hitMax && prevScore < 100) {
            showToast(`💖 호감도 100% 달성! '${st.char.name}'이(가) "주인님 최고!!" 하며 기뻐해요!`);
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
        const icon = delta > 0 ? '♥' : '💔';
        pop.className = `vn-delta-popup ${cls}`;
        pop.textContent = isMaxBurst ? `100% MAX ♥ 주인님 최고!` : `${sign} ${icon}`;
        layer.appendChild(pop);
        setTimeout(() => pop.remove(), 1700);

        const burstEmojis = isMaxBurst ? ['💖', '👑', '🎉', '🌸', '✨', '💖', '🎉', '👑'] : [emoji || icon, emoji || icon, emoji || icon, emoji || icon];
        burstEmojis.forEach((em, i) => {
          const el = document.createElement('span');
          el.className = 'date-emoji-pop';
          el.textContent = em;
          el.style.left = (22 + Math.random() * 56) + '%';
          el.style.top = (20 + Math.random() * 38) + '%';
          el.style.animationDelay = (i * 0.08) + 's';
          layer.appendChild(el);
          setTimeout(() => el.remove(), 1650);
        });
      },

      getVerdict: function (pct, charName) {
        if (pct >= 100) return { label: '👑 호감도 100% MAX · 주인님 최고!!', color: '#8F1346', desc: `"주인님 최고!! 💖 세상에서 제일 멋진 주인님이랑 평생 함께할래요!" '${charName}'의 행복 지수가 최고치를 돌파했습니다!` };
        if (pct >= 80) return { label: '💖 찰떡궁합! 주인님 바라기', color: '#8F1346', desc: `'${charName}'이(가) 주인님의 진심에 푹 빠졌어요! 조금만 더 아껴주면 100% 달성!` };
        if (pct >= 60) return { label: '🌸 기분 좋은 유대감', color: '#1FAB95', desc: `'${charName}'와(과) 즐겁고 따뜻한 대화를 나눴습니다! 앞으로 더 가까워질 거예요.` };
        if (pct >= 40) return { label: '✨ 천천히 친해지는 중', color: '#117EAD', desc: `서로의 취향을 조금씩 알아가는 중이에요. 따뜻한 한마디를 건네 보세요!` };
        return { label: '💦 조금 시무룩해졌어요', color: '#322942', desc: `'${charName}'이(가) 주인님의 응원을 기다리고 있어요. 다시 다정하게 말을 걸어 볼까요?` };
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

        root.innerHTML = `
          <div class="vn-date-stage">
            <!-- 아늑한 라운지 배경 -->
            <div class="vn-bg-decor" aria-hidden="true">
              <div class="vn-lounge-arch left"></div>
              <div class="vn-lounge-arch right"></div>
              <div class="vn-lounge-lamp" style="left:16%;"></div>
              <div class="vn-lounge-lamp" style="right:16%;"></div>
            </div>

            <!-- 상단 상태바: 좌측 메인광장 · 우측 단계(N/5) & 호감도 게이지 -->
            <div class="vn-topbar">
              <div class="vn-topbar-group">
                <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">← 메인 광장</button>
                <button type="button" class="world-btn mint" onclick="MongmongWorld.Date.switchUserCharacter()">🎭 내 몽몽 변경</button>
              </div>
              <div class="vn-topbar-group">
                <div class="vn-step-pill">
                  <span class="vn-step-badge">${st.step} / ${totalSteps} 단계</span>
                  <span>${sc.topic}</span>
                </div>
                <div class="vn-affection-pill" aria-label="호감도 ${pct}%">
                  <span class="vn-affection-heart">${pct >= 100 ? '👑' : (pct >= 70 ? '💖' : (pct >= 40 ? '💗' : '💙'))}</span>
                  <span style="font-size:13px;font-weight:900;color:#322942;">호감도</span>
                  <div class="vn-affection-track">
                    <div class="vn-affection-fill" style="width:${pct}%;"></div>
                  </div>
                  <span class="vn-affection-pct" id="vnAffectionPct">${pct}%</span>
                </div>
              </div>
            </div>

            ${pct >= 100 ? `<div class="vn-max-joy-banner" id="vnMaxJoyBanner">💖 호감도 100% MAX! "${st.char.name}: 주인님 최고!!" 🎉</div>` : ''}

            <!-- 중앙 대형 스탠딩 캐릭터 (팔·머리·몸통 전체가 잘리지 않는 와이드 3D 캔버스) -->
            <div class="vn-char-slot mood-${st.mood || 'happy'}">
              <canvas id="dateVnCanvas" class="vn-char-canvas" width="1160" height="740"></canvas>
            </div>

            <!-- 호감도 증감 팝업 FX -->
            <div id="dateFxLayer" class="vn-fx-layer"></div>

            <!-- 떠다니는 대사 선택지 3개 (몽몽이 기본요소 형태 반영 · 1→2→3 순차 '퐁' 등장 · 클릭 시 버스트) -->
            ${st.subPhase === 'choices' ? `
              <div class="vn-choices-layer" id="vnChoicesLayer" data-shape="${shapeType}">
                ${sc.choices.map((ch, idx) => `
                  <div class="vn-float-choice-wrap pos-${idx}" id="vnChoiceWrap-${idx}" data-choice-idx="${idx}">
                    <div class="vn-float-pop">
                      <div class="vn-float-bob">
                        <button type="button" class="vn-float-choice shape-${shapeType}" onclick="MongmongWorld.Date.chooseOption(${idx}, this)" aria-label="${idx + 1}번 선택지: ${ch.label.replace(/"/g, '&quot;')}">
                          <div class="vn-float-shape-orb">
                            ${this.buildFloatingChoiceShapeSVG(shapeType, shapePalette[idx % shapePalette.length], idx, lightAngle)}
                          </div>
                          <div class="vn-float-label-pill">${ch.label}</div>
                        </button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- 하단 비주얼 노벨 대화창 (가로 84% · 좌상단 이름표 · 우하단 ▶ 인디케이터) -->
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

            <!-- 5단계 완료 최종 호감도 결과 카드 -->
            ${st.subPhase === 'result' ? `
              <div class="vn-result-overlay" id="vnResultOverlay">
                <div class="vn-result-card">
                  <span class="world-mode-kicker" style="background:${verdict.color};color:#FFFFFF;font-size:13px;padding:5px 14px;">5단계 대화 결과 리포트</span>
                  <h2 style="font-size:26px;font-weight:900;color:#322942;margin:2px 0;">${verdict.label}</h2>
                  <div style="font-size:44px;font-weight:900;color:${verdict.color};line-height:1;">${pct >= 100 ? '👑 ' : '♥ '}${pct}%</div>
                  <div class="vn-affection-track" style="width:240px;height:16px;">
                    <div class="vn-affection-fill" style="width:${pct}%;"></div>
                  </div>
                  <p style="font-size:15px;font-weight:700;color:#4A3E5C;line-height:1.5;max-width:390px;">${verdict.desc}</p>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
                    <button type="button" class="world-btn primary" onclick="MongmongWorld.Date.startNewDate(MongmongWorld.Date.state.char.art)">🔄 다시 대화하기</button>
                    <button type="button" class="world-btn blue" onclick="MongmongWorld.setMode('exhibition')">🏆 전시회 심사받기</button>
                    <button type="button" class="world-btn mint" onclick="MongmongWorld.Date.switchUserCharacter()">🎭 다른 내 몽몽 불러오기</button>
                    <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">🏠 메인 광장으로 돌아가기</button>
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        `;

        renderMongmongOnCanvas(document.getElementById('dateVnCanvas'), st.char.art, {
          zoom: 1.02,
          focusFace: true,
          faceTargetYFrac: 0.42,
          rotAmp: st.mood === 'maxjoy' ? 0.28 : 0.20,
          dateMood: st.mood || 'happy',
          mouthOpenRatio: (st.typedCount < st.fullLine.length) ? 0.42 : 0
        });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 5. MONGMONG DRESS UP — 통일된 2단 분할 전신 스타일링 (신발 제외 · 옷 아래 입체 그림자)
    // ═════════════════════════════════════════════════════════════════════════
    DressUp: {
      activeCat: 'top',
      outfitNameInput: '나만의 몽몽 룩',

      mount: function () { this.renderUI(); },
      setCategory: function (cat) { this.activeCat = cat; this.renderUI(); },

      toggleOutfitItem: function (cat, itemId) {
        const art = getSelectedArtwork();
        const dr = getCustomization(art.id).dress;
        if (dr[cat] && dr[cat].id === itemId) {
          dr[cat] = null;
        } else {
          const defaultCol = (dr[cat] && dr[cat].color) || DRESS_CATALOG[cat].colors[0];
          dr[cat] = { id: itemId, color: defaultCol };
          if (cat === 'onepiece') { dr.top = null; dr.bottom = null; }
          else if (cat === 'top' || cat === 'bottom') { dr.onepiece = null; }
        }
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'apply' });
        this.renderUI();
      },

      setOutfitColor: function (cat, hex) {
        const art = getSelectedArtwork();
        const dr = getCustomization(art.id).dress;
        if (!dr[cat]) dr[cat] = { id: DRESS_CATALOG[cat].items[0].id, color: hex };
        else dr[cat].color = hex;
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'apply' });
        this.renderUI();
      },

      applyThemePreset: function (themeKey) {
        const preset = DRESS_THEME_PRESETS[themeKey];
        if (!preset) return;
        const art = getSelectedArtwork();
        getCustomization(art.id).dress = JSON.parse(JSON.stringify(preset.outfit));
        this.outfitNameInput = `${preset.label} 무드 룩`;
        persistState();
        const gRes = GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'preset' });
        this.renderUI();
        showToast(`✨ '${preset.label}' 코디 적용! ${gRes.hint || ''}`);
      },

      randomizeOutfit: function () {
        const art = getSelectedArtwork();
        const dr = defaultDressState();
        const useOnepiece = Math.random() < 0.35;
        Object.entries(DRESS_CATALOG).forEach(([cat, cfg]) => {
          if (useOnepiece && (cat === 'top' || cat === 'bottom')) return;
          if (!useOnepiece && cat === 'onepiece') return;
          if (cat === 'outer' && Math.random() < 0.4) return;
          const it = cfg.items[Math.floor(Math.random() * cfg.items.length)];
          const col = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];
          dr[cat] = { id: it.id, color: col };
        });
        getCustomization(art.id).dress = dr;
        persistState();
        const gRes = GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'preset' });
        this.renderUI();
        showToast(`🎲 랜덤 코디 완성! ${gRes.hint || ''}`);
      },

      resetOutfit: function () {
        const art = getSelectedArtwork();
        getCustomization(art.id).dress = defaultDressState();
        persistState();
        this.renderUI();
        showToast('🫧 의상을 모두 초기화했습니다!');
      },

      saveNamedOutfit: function () {
        const art = getSelectedArtwork();
        const dr = getCustomization(art.id).dress;
        const inp = document.getElementById('dressNameInput');
        const name = (inp && inp.value.trim()) || this.outfitNameInput || '나만의 코디';
        this.outfitNameInput = name;
        STATE_STORE.savedOutfits.unshift({ id: 'look_' + Date.now(), artId: art.id, name, dress: JSON.parse(JSON.stringify(dr)) });
        STATE_STORE.savedOutfits = STATE_STORE.savedOutfits.slice(0, 6);
        persistState();
        const gRes = GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'save' });
        if (global.MongmongAudio) global.MongmongAudio.playSfx('save');
        this.renderUI();
        showToast(`💾 '${name}' 저장! ${gRes.hint || ''}`);
      },

      wearSavedOutfit: function (lookId) {
        const look = STATE_STORE.savedOutfits.find(l => l.id === lookId);
        if (!look) return;
        const art = getSelectedArtwork();
        getCustomization(art.id).dress = JSON.parse(JSON.stringify(look.dress));
        this.outfitNameInput = look.name;
        persistState();
        GrowthEngine.recordFashionActivity({ artId: art.id, kind: 'dress', trigger: 'preset' });
        this.renderUI();
      },

      openPhotozone: function () {
        const modal = document.getElementById('worldPhotozoneModal');
        const title = document.getElementById('photozoneTitle');
        const canvas = document.getElementById('worldPhotozoneCanvas');
        const art = getSelectedArtwork();
        const inp = document.getElementById('dressNameInput');
        const lookName = (inp && inp.value.trim()) || this.outfitNameInput || '나만의 몽몽 룩';
        if (title) title.textContent = `${art.title || '몽몽이'} — ${lookName}`;
        if (canvas) renderMongmongOnCanvas(canvas, art, { zoom: 0.96, showGroundShadow: true, isEyeSmile: true });
        if (global.MongmongAudio) global.MongmongAudio.playSfx('photo');
        if (modal) {
          modal.setAttribute('aria-hidden', 'false');
          modal.classList.add('visible');
        }
      },

      renderUI: function () {
        const root = document.getElementById('worldDressupRoot');
        const art = getSelectedArtwork();
        if (!root) return;
        const dr = getCustomization(art.id).dress;
        const catCfg = DRESS_CATALOG[this.activeCat];
        const equipped = dr[this.activeCat];

        root.innerHTML = `
          <!-- 좌측 47%: 정돈된 뉴트럴 전신 스테이지 + 발밑 그림자 & 깔끔한 스타일 태그 -->
          <div class="styling-stage-col">
            <div class="styling-corner-actions">
              <div class="styling-corner-group">
                <button type="button" class="styling-round-btn" onclick="MongmongWorld.setMode('hub')">← 뒤로가기</button>
              </div>
              <div class="styling-corner-group">
                <button type="button" class="styling-round-btn" onclick="MongmongWorld.DressUp.resetOutfit()">↺ 초기화</button>
                <button type="button" class="styling-round-btn blue" onclick="MongmongWorld.DressUp.openPhotozone()">📸 포토존</button>
                <button type="button" class="styling-round-btn mint" onclick="MongmongWorld.DressUp.saveNamedOutfit()">💾 저장</button>
              </div>
            </div>
            <canvas id="worldDressupCanvas" class="styling-stage-canvas" width="760" height="760"></canvas>
            <div class="styling-preset-row">
              ${Object.entries(DRESS_THEME_PRESETS).map(([tk, tv]) => `<button type="button" class="styling-preset-pill" onclick="MongmongWorld.DressUp.applyThemePreset('${tk}')">#${tv.label}</button>`).join('')}
              <button type="button" class="styling-preset-pill is-random" onclick="MongmongWorld.DressUp.randomizeOutfit()">🎲 랜덤</button>
            </div>
          </div>

          <!-- 우측 53%: 정돈된 뉴트럴 패널 + 확대된 3열 의상 카드 + 선명한 컬러 스와치 -->
          <div class="styling-panel-col">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <strong style="font-size:19px;font-weight:900;color:#322942;">👗 몽몽 드레스룸 (신발 제외)</strong>
              <input type="text" id="dressNameInput" class="input-field" style="width:195px;padding:8px 14px;font-size:13.5px;" value="${this.outfitNameInput}" oninput="MongmongWorld.DressUp.outfitNameInput = this.value;" placeholder="코디 이름 입력">
            </div>

            <div class="styling-cat-tabs">
              ${Object.entries(DRESS_CATALOG).map(([k, v]) => `
                <button type="button" class="styling-cat-tab ${k === this.activeCat ? 'active' : ''}" onclick="MongmongWorld.DressUp.setCategory('${k}')">${v.label}${dr[k] ? ' ✓' : ''}</button>
              `).join('')}
            </div>

            <div class="styling-thumb-grid">
              ${catCfg.items.map(it => {
                const isOn = equipped && equipped.id === it.id;
                const badgeCol = (isOn && equipped.color) ? equipped.color : '#F3ECE2';
                return `
                  <button type="button" class="styling-thumb-card ${isOn ? 'selected' : ''}" onclick="MongmongWorld.DressUp.toggleOutfitItem('${this.activeCat}', '${it.id}')">
                    ${isOn ? '<span class="styling-thumb-check">✓</span>' : ''}
                    <div class="styling-thumb-icon-ring" style="background:${badgeCol};">${it.icon}</div>
                    <strong class="styling-thumb-name">${it.name}</strong>
                    <span class="styling-thumb-tag">#${it.theme}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="styling-palette-bar">
              <div style="font-size:13.5px;font-weight:900;color:#322942;">의상 컬러 팔레트</div>
              <div class="world-swatch-row">
                ${catCfg.colors.map(hex => {
                  const isSel = !!(equipped && equipped.color === hex);
                  return `<button type="button" class="world-swatch-dot ${isSel ? 'selected' : ''}" style="background:${hex};" onclick="MongmongWorld.DressUp.setOutfitColor('${this.activeCat}', '${hex}')" aria-label="${hex}">${isSel ? '<span class="swatch-check">✓</span>' : ''}</button>`;
                }).join('')}
              </div>
              ${STATE_STORE.savedOutfits.length > 0 ? `
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                  ${STATE_STORE.savedOutfits.map(lk => `<button type="button" class="styling-preset-pill" onclick="MongmongWorld.DressUp.wearSavedOutfit('${lk.id}')">👕 ${lk.name}</button>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;

        renderMongmongOnCanvas(document.getElementById('worldDressupCanvas'), art, { zoom: 0.94, showGroundShadow: true });
      }
    },

    // ═════════════════════════════════════════════════════════════════════════
    // 6. MONGMONG EXHIBITION & PROFESSORS' AWARDS CEREMONY (전시회 & 시상식)
    // ═════════════════════════════════════════════════════════════════════════
    Exhibition: {
      state: null,
      judgeTimer: null,

      mount: function () {
        if (this.judgeTimer) {
          clearTimeout(this.judgeTimer);
          this.judgeTimer = null;
        }
        const art = getSelectedArtwork();
        this.state = {
          stage: 'lobby', // 'lobby' | 'judging' | 'ceremony'
          art,
          result: null
        };
        this.renderUI();
      },

      startJudging: function () {
        if (!this.state || this.state.stage === 'judging') return;
        const art = getSelectedArtwork();
        this.state.art = art;
        this.state.stage = 'judging';
        this.renderUI();
        if (global.MongmongAudio) global.MongmongAudio.playSfx('popout');

        this.judgeTimer = setTimeout(() => {
          this.judgeTimer = null;
          if (!this.state || STATE_STORE.mode !== 'exhibition') return;
          const res = GrowthEngine.evaluateExhibitionAward(art.id);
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

          this.state.result = res;
          this.state.stage = 'ceremony';
          this.renderUI();

          if (global.MongmongAudio) {
            global.MongmongAudio.playSfx(res.sfx || 'ceremonyMid');
            setTimeout(() => {
              if (STATE_STORE.mode === 'exhibition') {
                global.MongmongAudio.playVoiceBurst({
                  art,
                  text: res.charQuote,
                  mood: res.mood,
                  tag: 'exhibitionResult',
                  contour: res.rank === 'last' ? 'pleading' : 'rising'
                });
              }
            }, 260);
          }

          if (res.rank === 'first' || res.rank === 'second') {
            this.spawnConfetti(res.rank === 'first' ? 36 : 18);
          }
        }, 900);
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
        const isCeremony = st.stage === 'ceremony' && res;
        const isJudging = st.stage === 'judging';
        const rankTone = isCeremony
          ? { bg: res.badgeBg, col: res.badgeColor, label: res.rankLabel }
          : { bg: '#FFFDF9', col: '#322942', label: isJudging ? '🔍 교수진 심사 중...' : '🏛️ 전시회 출품 대기' };

        root.innerHTML = `
          <div class="exh-hall-shell">
            <div class="exh-confetti-layer" id="exhConfettiLayer"></div>

            <div class="exh-topbar">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span>MONGMONG EXHIBITION · 교수님 시상식</span>
                <span style="font-size:14px;font-weight:800;color:#4A3E5C;">${art.title || '몽몽이'} · 작가 ${art.artist || 'MY STUDIO'}</span>
              </div>
              <button type="button" class="world-btn" onclick="MongmongWorld.setMode('hub')">← 놀이터에서 더 키우기</button>
            </div>

            <div class="exh-stage-grid">
              <!-- 좌측: 3D 몽몽이 스포트라이트 단상 + 반응 대사 -->
              <div class="exh-spotlight-card">
                <span class="exh-rank-crown" style="background:${rankTone.bg};color:${rankTone.col};">${rankTone.label}</span>
                <canvas id="exhibitionCharCanvas" class="exh-char-canvas" width="760" height="760"></canvas>
                <div class="exh-char-quote">
                  ${isCeremony
                    ? res.charQuote
                    : (isJudging
                      ? '교수님 세 분이 저를 유심히 살펴보고 계세요… 두근두근!!'
                      : `${gp.hubGreet}`)}
                </div>
              </div>

              <!-- 우측: 교수님 3인 심사평 & 상장 패널 -->
              <div class="exh-certificate-card">
                ${isCeremony ? `
                  <div class="exh-award-banner" style="background:${res.badgeBg};color:${res.badgeColor};">
                    <div>
                      <div style="font-size:12px;font-weight:900;letter-spacing:0.08em;opacity:0.86;">OFFICIAL EXHIBITION AWARD</div>
                      <h2 style="font-size:24px;font-weight:900;margin-top:2px;">${res.awardTitle}</h2>
                    </div>
                    <div style="font-size:38px;">${res.rank === 'first' ? '🏆' : (res.rank === 'second' ? '🥈' : (res.rank === 'third' ? '🥉' : '🌱'))}</div>
                  </div>
                  <p style="font-size:15px;font-weight:800;color:#322942;line-height:1.55;word-break:keep-all;">
                    ${res.summary}
                  </p>
                ` : `
                  <div>
                    <span class="world-mode-kicker" style="background:#8F1346;">PROFESSORS JURY PANEL</span>
                    <h2 style="font-size:26px;font-weight:900;color:#322942;margin-top:8px;">
                      ${isJudging ? '교수님들이 작품의 완성도를 심사하고 있습니다…' : `'${art.title || '몽몽이'}'을(를) 전시회에 출품할까요?`}
                    </h2>
                    <p style="font-size:14.5px;font-weight:700;color:#4A3E5C;margin-top:6px;line-height:1.5;word-break:keep-all;">
                      ${isJudging
                        ? '전투에서의 패기, 메이크업·의상의 조화, 대화로 다져진 교감의 깊이를 종합 심사 중입니다.'
                        : '교수님들은 전투 경험·패션 조합·교감의 깊이 세 가지가 얼마나 풍부하고 균형 있게 성장했는지를 종합 평가해 상을 수여합니다.'}
                    </p>
                  </div>
                `}

                <div class="exh-jury-list">
                  ${PROFESSORS_PANEL.map((p, idx) => {
                    let stampText = '';
                    let stampTone = 'tone-b';
                    if (isCeremony && res && res.statsSnapshot) {
                      const val = res.statsSnapshot[p.axisKey] || 0;
                      if (val >= 58) { stampText = '[S] 탁월'; stampTone = 'tone-s'; }
                      else if (val >= 28) { stampText = '[A] 우수'; stampTone = 'tone-a'; }
                      else { stampText = '[!] 보완'; stampTone = 'tone-b'; }
                    }
                    return `
                      <div class="exh-prof-card">
                        <div class="exh-sheet-meta">
                          <span>EVAL SHEET · ${p.sheetNo}</span>
                          <span>${isCeremony ? 'VERIFIED' : (isJudging ? 'REVIEWING' : 'STANDBY')}</span>
                        </div>
                        <div class="exh-prof-row">
                          <div class="exh-prof-head">
                            <span class="exh-prof-avatar" style="background:${p.badgeBg};color:#FFFFFF;">${p.icon}</span>
                            <div>
                              <div style="font-size:15px;font-weight:900;color:#2C2339;">${p.name} <span style="font-size:12px;font-weight:800;color:#4F4461;margin-left:4px;">· ${p.role}</span></div>
                            </div>
                          </div>
                          ${stampText ? `<span class="exh-stamp ${stampTone} delay-${idx}">${stampText}</span>` : ''}
                        </div>
                        <div class="exh-prof-comment-box">
                          <div class="exh-prof-comment">
                            ${isCeremony
                              ? res.critiques[p.id]
                              : (isJudging ? '꼼꼼하게 작품을 관찰하며 심사평을 작성하는 중…' : '심사를 시작하면 이 분야에서 몽몽이가 얼마나 성장했는지 들려드릴게요!')}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>

                <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:4px;">
                  ${isCeremony ? `
                    <button type="button" class="world-btn primary" onclick="MongmongWorld.Exhibition.startJudging()">🔄 다시 심사받기</button>
                    <button type="button" class="world-btn mint" onclick="MongmongWorld.setMode('hub')">🏠 놀이터에서 더 키우기</button>
                    <button type="button" class="world-btn blue" onclick="MongmongWorld.returnToMuseum()">🖼️ 3D 미술관</button>
                  ` : `
                    <button type="button" class="world-btn primary" ${isJudging ? 'disabled' : ''} onclick="MongmongWorld.Exhibition.startJudging()">
                      ${isJudging ? '⏳ 심사 중...' : '🎓 심사 시작 & 상 수여받기!'}
                    </button>
                    <button type="button" class="world-btn" ${isJudging ? 'disabled' : ''} onclick="MongmongWorld.setMode('hub')">← 돌아가서 더 키우기</button>
                  `}
                </div>
              </div>
            </div>
          </div>
        `;

        const c = document.getElementById('exhibitionCharCanvas');
        if (c) {
          renderMongmongOnCanvas(c, art, {
            zoom: 1.05,
            showGroundShadow: true,
            growthAuraTier: isCeremony && res.rank === 'first' ? 3 : (isCeremony && res.rank === 'second' ? 2 : 0),
            dateMood: isCeremony ? res.mood : 'happy',
            isEyeSmile: isCeremony ? res.isEyeSmile : false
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
      a.download = `${(this.DressUp.outfitNameInput || 'mongmong_look').replace(/\s+/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('📸 전신 포토존 이미지를 저장했습니다!');
    }
  };

  MongmongWorld.init();
  global.MongmongWorld = MongmongWorld;
})(window);
