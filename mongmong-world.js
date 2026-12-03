<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MONGMONG-ISM · Mongstyle</title>
  <meta name="application-name" content="MONGMONG-ISM">
  <meta property="og:title" content="MONGMONG-ISM · Mongstyle">
  <meta property="og:site_name" content="MONGMONG-ISM">
  <meta name="domain" content="Mongstyle">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='27' cy='38' r='18' fill='%23322942' fill-opacity='0.8'/%3E%3Ccircle cx='24' cy='35' r='18' fill='%238F1346'/%3E%3Ccircle cx='16' cy='27' r='2.6' fill='%23FFFFFF'/%3E%3Ccircle cx='44' cy='26' r='11' fill='%23322942' fill-opacity='0.8'/%3E%3Ccircle cx='42' cy='24' r='11' fill='%23117EAD'/%3E%3Ccircle cx='37' cy='19' r='1.7' fill='%23FFFFFF'/%3E%3Ccircle cx='51' cy='43' r='7.5' fill='%23322942' fill-opacity='0.8'/%3E%3Ccircle cx='49' cy='41' r='7.5' fill='%231FAB95'/%3E%3Ccircle cx='46' cy='38' r='1.2' fill='%23FFFFFF'/%3E%3C/svg%3E">
  <!-- Three.js, OrbitControls & GSAP CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js"></script>

  <style>
    :root {
      --bg-white: #FAF7F2;
      --gallery-wall: #F3EEE6;
      --border-color: #DED7CC;
      --text-primary: #322942;
      --text-secondary: #5B506D;
      --text-muted: #8E839F;
      --accent-gold: #E7BEAC;
      --accent-dark: #322942;
      --accent-blue: #117EAD;
      /* 사이트 전역 5색 팔레트 & 겹침 입체화 시스템 토큰 */
      --mong-primary: #8F1346;
      --mong-peach: #E7BEAC;
      --mong-green: #1FAB95;
      --mong-ink: #322942;
      --mong-blue: #117EAD;
      --mong-red: #8F1346;
      --mong-coral: #E7BEAC;
      --mong-shadow: rgba(50, 41, 66, 0.8);
      --ink-shadow: rgba(50, 41, 66, 0.8);
      --rim-white: rgba(255, 255, 255, 0.86);
      --font-stack: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      user-select: none;
    }

    body {
      background-color: var(--gallery-wall);
      color: var(--text-primary);
      font-family: var(--font-stack);
      height: 100vh;
      width: 100vw;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      letter-spacing: -0.015em;
    }

    .app-main-shell {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
      background-color: var(--gallery-wall);
    }

    /* =========================================================================
       0. 오프닝 시퀀스 — 18초 3D + GSAP 인터랙티브 애니메이션 (8 Scenes)
       ========================================================================= */
    .splash-overlay {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      background: #F5EBE3;
      z-index: 99999;
      overflow: hidden;
      isolation: isolate;
      cursor: default;
    }
    .splash-three-wrap {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }

    .splash-topline {
      position: absolute;
      top: 22px;
      left: 26px;
      z-index: 8;
      color: #322942;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.16em;
      pointer-events: none;
      padding: 10px 16px;
      border-radius: 18px;
      background: rgba(250, 247, 242, 0.90);
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
    }
    .splash-topline .sl-sub {
      display: block;
      margin-top: 4px;
      color: #5B506D;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.12em;
    }
    .splash-topline .sl-count {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      margin-top: 9px;
      padding: 4px 12px;
      border-radius: 999px;
      background: #322942;
      color: #FAF7F2;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.1em;
    }
    .opening-progress-track {
      margin-top: 8px;
      width: 180px;
      height: 5px;
      border-radius: 999px;
      background: rgba(50, 41, 66, 0.16);
      overflow: hidden;
    }
    .opening-progress-fill {
      width: 0%;
      height: 100%;
      background: #8F1346;
      border-radius: 999px;
    }

    /* 말풍선 ("Let me go ㅠㅠ" / "감사^^") */
    .opening-bubble {
      position: fixed;
      z-index: 9;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) scale(0);
      opacity: 0;
      pointer-events: none;
      background: #FFFFFF;
      color: #322942;
      padding: 14px 24px;
      border: 3px solid #322942;
      border-radius: 999px;
      font-size: 18px;
      font-weight: 900;
      box-shadow: -6px 8px 0 rgba(50, 41, 66, 0.85);
      display: inline-flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;
    }
    .opening-bubble::before {
      content: '';
      position: absolute;
      bottom: -16px;
      left: 26px;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 15px 12px 0 4px;
      border-color: #322942 transparent transparent transparent;
    }
    .opening-bubble::after {
      content: '';
      position: absolute;
      bottom: -11px;
      left: 29px;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 12px 9px 0 3px;
      border-color: #FFFFFF transparent transparent transparent;
    }
    .opening-bubble-badge {
      padding: 4px 11px;
      border-radius: 999px;
      background: #8F1346;
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 900;
      letter-spacing: 0.06em;
    }
    .opening-bubble.is-thanks .opening-bubble-badge { background: #1FAB95; }

    /* Scene 2 마우스 커서 & Click 이펙트 */
    .opening-cursor {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 12;
      width: 44px;
      height: 44px;
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, -50%);
      filter: drop-shadow(-4px 5px 0 rgba(50, 41, 66, 0.8));
    }
    .opening-click-ring {
      position: fixed;
      left: 50%;
      top: 50%;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 4px solid #8F1346;
      transform: translate(-50%, -50%) scale(0);
      opacity: 0;
      pointer-events: none;
      z-index: 11;
    }
    .opening-click-text {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) scale(0.6);
      opacity: 0;
      pointer-events: none;
      z-index: 13;
      padding: 4px 12px;
      border-radius: 999px;
      background: #1FAB95;
      color: #FFFFFF;
      font-family: ui-monospace, monospace;
      font-size: 14px;
      font-weight: 900;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
    }

    /* Scene 3 유리 금(Crack) SVG 오버레이 */
    .opening-crack-svg {
      position: fixed;
      left: 50%;
      top: 50%;
      width: 340px;
      height: 340px;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 10;
      opacity: 0;
    }

    /* Scene 8 엔딩 타이틀 ("MAKE YOUR MONGMONG") + 입장 원형 버튼 */
    .opening-ending-stage {
      position: fixed;
      inset: 0;
      z-index: 14;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 24px;
      pointer-events: none;
      opacity: 0;
    }
    .opening-ending-stage.is-interactive { pointer-events: auto; }
    .opening-end-title-box {
      position: relative;
      padding: 18px 34px;
      border-radius: 999px;
      background: rgba(250, 247, 242, 0.94);
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.82);
      text-align: center;
    }
    .opening-end-title {
      font-size: clamp(28px, 4.5vw, 52px);
      font-weight: 950;
      letter-spacing: 0.04em;
      color: #322942;
      font-family: "Pretendard", ui-sans-serif, system-ui, sans-serif;
      min-height: 1.2em;
      display: inline-flex;
      align-items: center;
    }
    .opening-type-caret {
      display: inline-block;
      width: 4px;
      height: 0.9em;
      margin-left: 6px;
      background: #8F1346;
      border-radius: 2px;
      animation: caretBlink 0.7s infinite;
    }
    @keyframes caretBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    .opening-end-sub {
      margin-top: 6px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.14em;
      color: #117EAD;
    }

    .opening-enter-orbs {
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: translateY(18px) scale(0.92);
      transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
    }
    .opening-ending-stage.is-interactive .opening-enter-orbs {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    .orb {
      position: relative;
      width: 210px;
      height: 210px;
      padding: 0;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      font-family: inherit;
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.82);
      transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.25, 1.2), background-color 0.25s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #FFFFFF;
    }
    .orb:hover { transform: scale(1.07) translateY(-4px); z-index: 6; }
    .orb-a { background: #8F1346; z-index: 4; width: 224px; height: 224px; }
    .orb-b { background: #117EAD; z-index: 2; width: 196px; height: 196px; margin-left: -34px; padding-left: 20px; }
    .orb::after {
      content: '';
      position: absolute;
      top: 15%;
      left: 17%;
      width: 11%;
      height: 11%;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .splash-menu-kicker {
      display: inline-block;
      margin-bottom: 5px;
      padding: 2px 9px;
      border-radius: 999px;
      background: rgba(50, 41, 66, 0.42);
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.14em;
    }
    .splash-menu-title { display: block; font-size: 20px; font-weight: 900; letter-spacing: -0.03em; }
    .splash-menu-desc { display: block; margin-top: 4px; font-size: 11px; font-weight: 600; opacity: 0.92; }
    .orb-go {
      display: inline-block;
      margin-top: 10px;
      padding: 4px 12px;
      border-radius: 999px;
      background: #FAF7F2;
      color: #8F1346;
      font-size: 10px;
      font-weight: 900;
      letter-spacing: 0.14em;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
    }
    .orb-b .orb-go { color: #117EAD; }

    /* 우측 상단 오프닝 사운드 토글 + 우측 하단 MP4 / Skip / Replay 버튼 */
    .opening-top-controls {
      position: fixed;
      top: 22px;
      right: 26px;
      z-index: 25;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .opening-corner-controls {
      position: fixed;
      right: 28px;
      bottom: 24px;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .btn-opening-ctrl {
      border: none;
      border-radius: 999px;
      padding: 11px 22px;
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.06em;
      cursor: pointer;
      font-family: inherit;
      box-shadow: -5px 6px 0 rgba(50, 41, 66, 0.82);
      transition: transform 0.2s ease, opacity 0.25s ease, background 0.2s ease;
    }
    .btn-opening-ctrl:hover { transform: translateY(-2px) scale(1.04); }
    .btn-opening-ctrl.btn-audio-toggle {
      background: #FAF7F2;
      color: #322942;
      border: 2px solid #322942;
      padding: 9px 18px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .splash-skip { background: #322942; color: #FAF7F2; }
    .splash-replay { background: #1FAB95; color: #FFFFFF; display: none; }
    .splash-mp4 { background: #8F1346; color: #FAF7F2; display: inline-flex; align-items: center; gap: 6px; }
    .splash-mp4:disabled { opacity: 0.72; cursor: wait; }
    .splash-overlay.is-ended .splash-skip { display: none; }
    .splash-overlay.is-ended .splash-replay { display: inline-flex; align-items: center; gap: 6px; }

    .splash-overlay.fade-out {
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      transition: opacity 0.55s ease, visibility 0.55s ease;
    }

    /* =========================================================================
       상단 글로벌 내비게이션 바 — 겹침 원형 양식 반영
       ========================================================================= */
    .museum-navbar {
      height: 60px;
      background: #FAF7F2;
      border-bottom: 2px solid #322942;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      z-index: 100;
      box-shadow: 0 4px 0 rgba(50, 41, 66, 0.14);
    }
    .brand-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex-shrink: 1;
    }
    /* 로고를 몽몽이 몸에서 떼어낸 큰 원 + 작은 원 2개 (총 3개 원형 겹침 + 하이라이트 + 80% 그림자)로 구성 */
    .brand-logo {
      position: relative;
      width: 40px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-shrink: 0;
    }
    .brand-logo-disc-main {
      position: relative;
      z-index: 1;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #8F1346;
      box-shadow: 2.5px 3px 0 rgba(50, 41, 66, 0.8);
    }
    .brand-logo-disc-mid {
      position: absolute;
      left: 15px;
      top: 1px;
      z-index: 2;
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: #117EAD;
      box-shadow: 2px 2.5px 0 rgba(50, 41, 66, 0.8);
    }
    .brand-logo-disc-small {
      position: absolute;
      left: 23px;
      top: 15px;
      z-index: 3;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #1FAB95;
      box-shadow: 1.5px 2px 0 rgba(50, 41, 66, 0.8);
    }
    .brand-logo-disc-main::after,
    .brand-logo-disc-mid::after,
    .brand-logo-disc-small::after {
      content: '';
      position: absolute;
      top: 2.5px;
      left: 3px;
      border-radius: 50%;
      background: #FFFFFF;
    }
    .brand-logo-disc-main::after { width: 3.5px; height: 3.5px; top: 3.5px; left: 4px; }
    .brand-logo-disc-mid::after { width: 2.5px; height: 2.5px; }
    .brand-logo-disc-small::after { width: 2px; height: 2px; top: 2px; left: 2.2px; }
    .brand-name {
      font-size: 15.5px;
      font-weight: 900;
      letter-spacing: 0.03em;
      color: #322942;
      white-space: nowrap;
    }
    .brand-sub {
      display: inline-flex;
      align-items: center;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-secondary);
      margin-left: 4px;
      border-left: 2px solid var(--border-color);
      padding-left: 10px;
      white-space: nowrap;
    }
    .brand-tagline {
      white-space: nowrap;
    }
    @media (max-width: 1180px) {
      .brand-tagline { display: none; }
    }

    .nav-right-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    .btn-replay-intro {
      border: 2px solid #322942;
      background: #FFFDF9;
      color: #322942;
      font-size: 12.5px;
      font-weight: 900;
      padding: 7px 13px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.15s ease, background 0.15s ease;
    }
    .btn-replay-intro:hover {
      transform: translate(-1px, -1px);
      background: #F5ECE2;
    }
    .btn-audio-toggle.is-muted {
      background: #EAE3D9 !important;
      color: #6B617A !important;
      opacity: 0.9;
    }

    .nav-tabs {
      display: flex;
      align-items: center;
      background: transparent;
      padding: 2px;
      gap: 4px;
    }
    .nav-tab-btn {
      position: relative;
      border: 2px solid #322942;
      background: #FFFDF9;
      padding: 7px 14px;
      font-size: 13px;
      font-weight: 900;
      color: #322942;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      display: flex;
      align-items: center;
      gap: 7px;
      margin-left: 0;
      z-index: 1;
      white-space: nowrap;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.72);
      transition: all 0.2s cubic-bezier(0.2, 0.9, 0.25, 1.2);
    }
    .nav-tab-btn.active {
      background: #8F1346;
      color: #FFFFFF;
      border: 2px solid #322942;
      z-index: 3;
      transform: translateY(-1px) scale(1.03);
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.85);
    }
    .nav-tab-btn#tab3DMuseum.active {
      background: #117EAD;
    }
    .nav-tab-btn.active::before {
      content: '';
      position: absolute;
      top: 5px;
      left: 10px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.95);
    }
    .badge-3d {
      background: #322942;
      color: #FFF;
      font-size: 11px;
      padding: 3px 9px;
      border-radius: 999px;
      font-weight: 900;
      letter-spacing: 0.04em;
    }
    .nav-tab-btn.active .badge-3d {
      background: #1FAB95;
      color: #FFFFFF;
    }

    /* ─── 메인 뷰포트 컨테이너 ─── */
    .viewport-container {
      flex: 1;
      height: calc(100vh - 60px);
      position: relative;
      overflow: hidden;
    }
    .view-view {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: none;
    }
    .view-view.active {
      display: flex;
    }

    /* =========================================================================
       1. 몽몽 아틀리에 — 연속 기하학 조형 변형 3D 캐릭터 제작 인터페이스
       ========================================================================= */
    .studio-view {
      position: relative;
      height: 100%;
      width: 100%;
      background: radial-gradient(circle at 46% 42%, #FAF7F2 0%, #ECE6DC 64%, #DFD8CC 100%);
      overflow: hidden;
      --lx: -5px;
      --ly: 6px;
      --hlx: 16%;
      --hly: 16%;
    }

    /* 중앙 전체 — 인터랙티브 3D 캐릭터 미리보기 WebGL 캔버스 */
    #studioThreeContainer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      cursor: default;
    }
    #studioThreeContainer.paint-mode { cursor: crosshair; }

    /* 주변부 연속 기하학 변형 UI 레이어 */
    .sculpt-perimeter-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 6;
      overflow: hidden;
    }

    /* 기본 기하 단위 클러스터 (원/사각/삼각 겹침 — 화이트 테두리 없음) */
    .geo-cluster {
      position: absolute;
      pointer-events: auto;
      transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.55s ease;
      will-change: transform, opacity;
    }
    .geo-cluster.is-receded {
      pointer-events: none;
      filter: saturate(0.72);
    }
    .geo-cluster.is-backstage {
      pointer-events: none;
      filter: saturate(0.55);
    }

    /* 동적 빛 방향 기반 그림자 & 3–15% 화이트 하이라이트 (화이트 테두리 제거) */
    .geo-disc {
      position: relative;
      border-radius: 50%;
      border: none;
      box-shadow: var(--lx, -5px) var(--ly, 6px) 0 rgba(50, 41, 66, 0.8);
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-family: inherit;
      color: #FFFFFF;
      transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.25s ease, box-shadow 0.28s ease;
    }
    .geo-disc::after {
      content: '';
      position: absolute;
      top: var(--hly, 14%);
      left: var(--hlx, 16%);
      width: 10%;
      height: 10%;
      min-width: 4px;
      min-height: 4px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
      pointer-events: none;
    }
    .geo-square {
      position: relative;
      border-radius: 4px;
      border: none;
      box-shadow: var(--lx, -5px) var(--ly, 6px) 0 rgba(50, 41, 66, 0.8);
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-family: inherit;
      color: #FFFFFF;
      transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.25s ease, box-shadow 0.28s ease;
    }
    .geo-square::after {
      content: '';
      position: absolute;
      top: 12%;
      left: 14%;
      width: 10%;
      height: 10%;
      min-width: 4px;
      min-height: 4px;
      border-radius: 1px;
      background: rgba(255, 255, 255, 0.94);
      pointer-events: none;
    }
    .geo-tri-btn {
      position: relative;
      background: transparent;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      font-family: inherit;
      color: #FFFFFF;
      filter: drop-shadow(var(--lx, -5px) var(--ly, 6px) 0 rgba(50, 41, 66, 0.8));
      transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.25, 1.25), filter 0.28s ease;
    }
    .geo-tri-btn:hover, .geo-disc:hover, .geo-square:hover {
      transform: scale(1.07) translateY(-2px);
    }
    .geo-disc.active-node, .geo-square.active-node {
      outline: 3px solid #1FAB95;
      outline-offset: 2px;
      transform: scale(1.08);
    }

    /* 좌상단 몽몽 아틀리에 타이틀 & 규칙 조형 클러스터 */
    .atelier-brand-sculpt {
      top: 18px;
      left: 22px;
      display: flex;
      align-items: center;
      pointer-events: none;
      z-index: 12;
    }
    .sculpt-disc-main {
      width: 68px; height: 68px;
      background: #8F1346;
      z-index: 3;
      cursor: default;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: -0.02em;
      text-align: center;
      line-height: 1.15;
    }
    .sculpt-disc-sub1 {
      width: 50px; height: 50px;
      background: #117EAD;
      margin-left: -20px;
      margin-top: 14px;
      z-index: 2;
      cursor: default;
      font-size: 9px;
      font-weight: 800;
    }
    .sculpt-disc-sub2 {
      width: 38px; height: 38px;
      background: #E7BEAC;
      color: #322942;
      margin-left: -14px;
      margin-top: -16px;
      z-index: 4;
      cursor: default;
      font-size: 8px;
      font-weight: 900;
    }
    .sculpt-rule-capsule {
      margin-left: -10px;
      background: #FAF7F2;
      color: #322942;
      border: 1.5px solid #322942;
      border-radius: 999px;
      padding: 6px 14px 6px 16px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.04em;
      box-shadow: var(--lx, -4px) var(--ly, 5px) 0 rgba(50, 41, 66, 0.8);
      z-index: 1;
      pointer-events: none;
    }

    /* 좌측 상·하 연속 변형 조작 클러스터 (이전/다음 단계 + 재구성 + 보관함) */
    .perimeter-orbital-cluster {
      position: absolute;
      pointer-events: none;
    }
    .orbital-bg-node {
      position: absolute;
      pointer-events: none;
      transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease, background-color 0.5s ease;
    }

    /* 좌측 유틸리티 겹침 버튼群 */
    .left-sculpt-actions {
      position: absolute;
      left: 22px;
      top: 112px;
      display: flex;
      flex-direction: column;
      gap: 0;
      z-index: 15;
      pointer-events: auto;
    }
    .left-sculpt-row {
      display: flex;
      align-items: center;
    }
    .left-sculpt-row + .left-sculpt-row { margin-top: -10px; }

    /* 좌측 소장 작품 원형 드로어 (버튼 클릭 시 펼쳐짐) */
    .collection-orb-drawer {
      position: absolute;
      left: 22px;
      bottom: 112px;
      z-index: 18;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      pointer-events: auto;
    }
    .collection-chips-float {
      display: none;
      flex-wrap: wrap;
      gap: 6px;
      max-width: 310px;
      max-height: 150px;
      overflow-y: auto;
      padding: 4px;
    }
    .collection-chips-float.open { display: flex; }

    /* 제작 화면 말풍선 (캐릭터 정체성/취미/흥미 랜덤 대사) */
    .studio-char-bubble {
      position: absolute;
      left: 44%;
      top: 11%;
      transform: translate(-50%, 6px) scale(0.86);
      z-index: 19;
      max-width: 340px;
      padding: 15px 21px;
      border-radius: 24px;
      background: #FFFFFF;
      color: #322942;
      border: 3px solid #322942;
      box-shadow: -6px 8px 0 rgba(50, 41, 66, 0.84);
      opacity: 0;
      pointer-events: none;
      cursor: pointer;
      transition: opacity 0.32s ease, transform 0.36s cubic-bezier(0.22, 1.35, 0.36, 1);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .studio-char-bubble.is-visible {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0) scale(1);
    }
    .studio-char-bubble::after {
      content: '';
      position: absolute;
      bottom: -13px;
      left: 42%;
      width: 18px;
      height: 18px;
      background: #FFFFFF;
      border-right: 3px solid #322942;
      border-bottom: 3px solid #322942;
      transform: rotate(45deg);
    }
    .studio-bubble-badge {
      display: inline-flex;
      align-self: flex-start;
      padding: 4px 11px;
      border-radius: 999px;
      background: #8F1346;
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 900;
      letter-spacing: 0.04em;
    }
    .studio-bubble-text {
      font-size: 15.5px;
      font-weight: 800;
      line-height: 1.48;
      color: #322942;
      word-break: keep-all;
    }

    /* 3단계 팔레트 프리셋 기하학 디스크 */
    .palette-preset-btn {
      position: relative;
      width: 68px;
      height: 68px;
      border-radius: 50%;
      border: 2.5px solid #322942;
      box-shadow: var(--lx, -5px) var(--ly, 6px) 0 rgba(50, 41, 66, 0.8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      font-family: inherit;
      transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.25, 1.25), outline-color 0.2s ease;
    }
    .palette-preset-btn:hover { transform: scale(1.08) translateY(-2px); }
    .palette-preset-btn.active-node {
      outline: 3.5px solid #1FAB95;
      outline-offset: 2px;
      transform: scale(1.08);
    }
    .palette-preset-label {
      padding: 3px 8px;
      border-radius: 999px;
      background: #322942;
      color: #FFFFFF;
      font-size: 11px;
      font-weight: 900;
      line-height: 1.15;
      text-align: center;
      pointer-events: none;
      white-space: nowrap;
    }

    /* 오른쪽: 단계별 세부 설정 — 50% 확대된 기하학적 입체 컨트롤 */
    .sculpt-right-dock {
      position: absolute;
      right: 22px;
      top: 16px;
      bottom: 112px;
      width: 410px;
      z-index: 16;
      pointer-events: none;
    }
    .stage-panel-sculpt {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      gap: 14px;
      transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
      will-change: transform, opacity;
      pointer-events: none;
    }
    .stage-panel-sculpt.is-active-stage {
      transform: translate3d(0, 0, 0) scale(1);
      opacity: 1;
      z-index: 20;
      pointer-events: auto;
    }
    .stage-panel-sculpt.is-past-stage {
      transform: translate3d(-130px, -32px, 0) scale(0.52);
      opacity: 0.08;
      z-index: 3;
      pointer-events: none;
    }
    .stage-panel-sculpt.is-future-stage {
      transform: translate3d(110px, 28px, 0) scale(0.58);
      opacity: 0.08;
      z-index: 2;
      pointer-events: none;
    }

    /* 단계 세부 조형 클러스터 그룹 */
    .sculpt-control-cluster {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      width: 100%;
      pointer-events: auto;
    }
    .sculpt-tag-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      background: #FFFDF9;
      color: #322942;
      padding: 9px 18px 9px 14px;
      border-radius: 999px;
      border: 2px solid #322942;
      box-shadow: var(--lx, -4px) var(--ly, 5px) 0 rgba(50, 41, 66, 0.78);
      font-size: 13.5px;
      font-weight: 900;
      letter-spacing: 0.02em;
    }
    .sculpt-tag-pill .tag-dot {
      width: 14px; height: 14px;
      border-radius: 50%;
      background: #E7BEAC;
      border: 1.5px solid #322942;
      flex-shrink: 0;
    }

    /* 겹쳐진 원형/사각/삼각 버튼 행 */
    .sculpt-btn-cluster {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 6px;
    }
    .sculpt-btn-cluster.overlap-row > * {
      margin-left: -8px;
    }
    .sculpt-btn-cluster.overlap-row > *:first-child { margin-left: 0; }

    /* 기하학적 조형 슬라이더 (50% 확대) */
    .geo-slider-wrap {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      width: 320px;
    }
    .geo-slider-head {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 13.5px;
      font-weight: 900;
      color: #322942;
      background: #FFFDF9;
      padding: 6px 15px;
      border-radius: 999px;
      border: 2px solid #322942;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.78);
    }
    .geo-slider-head b {
      font-family: ui-monospace, monospace;
      color: #8F1346;
    }
    .geo-slider-track {
      position: relative;
      width: 310px;
      height: 44px;
      display: flex;
      align-items: center;
      cursor: pointer;
      touch-action: none;
    }
    .geo-slider-discs {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      pointer-events: none;
    }
    .geo-slider-discs i {
      display: block;
      border-radius: 50%;
      background: #E7BEAC;
      border: none;
      box-shadow: 2px 3px 0 rgba(50, 41, 66, 0.75);
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .geo-slider-discs i.filled { background: #117EAD; }
    .geo-slider-knob {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 36px;
      height: 36px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: #8F1346;
      border: none;
      box-shadow: var(--lx, -4px) var(--ly, 5px) 0 rgba(50, 41, 66, 0.85);
      pointer-events: none;
      transition: transform 0.12s ease;
    }
    .geo-slider-knob::after {
      content: '';
      position: absolute;
      top: 5px; left: 6px;
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #FFFFFF;
    }

    /* 3단계: 방사형 빛 방향 조형 다이얼 (확대) */
    .light-dial-sculpt {
      position: relative;
      width: 168px;
      height: 168px;
      border-radius: 50%;
      background: #E7BEAC;
      border: none;
      box-shadow: var(--lx, -6px) var(--ly, 7px) 0 rgba(50, 41, 66, 0.8);
      cursor: crosshair;
      touch-action: none;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .light-dial-inner {
      width: 82px; height: 82px;
      border-radius: 50%;
      background: #322942;
      color: #FAF7F2;
      border: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 900;
      font-family: ui-monospace, monospace;
      pointer-events: none;
    }
    .light-dial-sun {
      position: absolute;
      width: 36px; height: 36px;
      border-radius: 50%;
      background: #1FAB95;
      border: none;
      box-shadow: 2px 3px 0 rgba(50, 41, 66, 0.8);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .light-dial-sun::after {
      content: '';
      position: absolute;
      top: 5px; left: 6px;
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #FFFFFF;
    }

    /* 5단계 메타데이터 입력 알약 (사각 패널 없는 조형 캡슐) */
    .sculpt-meta-inputs {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      width: 310px;
    }
    .input-field {
      width: 100%;
      padding: 11px 18px;
      font-size: 14.5px;
      font-weight: 800;
      border: 2px solid #322942;
      border-radius: 999px;
      background: #FFFDF9;
      color: #322942;
      font-family: inherit;
      outline: none;
      box-shadow: var(--lx, -3px) var(--ly, 4px) 0 rgba(50, 41, 66, 0.8);
    }
    .input-field:focus {
      border-color: #8F1346;
      background: #FFFFFF;
    }

    /* 하단 중앙 — 반원 아치형 레트로 로터리 다이얼 내비게이션 (01~05 단계) */
    .sculpt-stage-bar {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 440px;
      height: 222px;
      z-index: 22;
      pointer-events: none;
      user-select: none;
    }
    .rotary-dial-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      pointer-events: none;
    }
    /* 상단 12시 활성 포인터 노치 */
    .rotary-top-notch {
      position: absolute;
      left: 50%;
      bottom: 204px;
      transform: translateX(-50%);
      width: 24px;
      height: 16px;
      z-index: 18;
      pointer-events: none;
      filter: drop-shadow(0 2px 0 rgba(50, 41, 66, 0.8));
    }
    /* 반원형 다이얼 베이스 원판 (하단 중앙에서 솟아오름) */
    .rotary-wheel-disc {
      position: absolute;
      left: 50%;
      bottom: -188px;
      width: 400px;
      height: 400px;
      margin-left: -200px;
      border-radius: 50%;
      background: radial-gradient(circle at 50% 35%, #FFFDF9 0%, #F5EDE2 62%, #EADFD0 100%);
      border: 3.5px solid #322942;
      box-shadow:
        0 -8px 24px rgba(50, 41, 66, 0.16),
        inset 0 6px 0 rgba(255, 255, 255, 0.85),
        inset 0 0 0 8px rgba(231, 190, 172, 0.35);
      pointer-events: auto;
      cursor: grab;
      touch-action: none;
    }
    .rotary-wheel-disc:active { cursor: grabbing; }
    .rotary-wheel-track-ring {
      position: absolute;
      inset: 42px;
      border-radius: 50%;
      border: 2px dashed rgba(50, 41, 66, 0.25);
      pointer-events: none;
    }
    .rotary-wheel-rotor {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      transform: rotate(var(--dial-rot, 38deg));
      transition: transform 0.54s cubic-bezier(0.34, 1.48, 0.64, 1);
      pointer-events: none;
    }
    .rotary-wheel-disc.is-dragging .rotary-wheel-rotor {
      transition: none;
    }
    .stage-step-btn.rotary-hole-btn {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 50px;
      height: 50px;
      margin: 0;
      padding: 0;
      border-radius: 50%;
      border: 3px solid #322942;
      background: #FFFDF9;
      color: #322942;
      cursor: pointer;
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      transform-origin: center center;
      transform: translate(-50%, -50%) rotate(var(--slot-angle, 0deg)) translateY(-154px) scale(1);
      box-shadow:
        inset 0 3px 0 rgba(255, 255, 255, 0.9),
        inset 0 -3px 6px rgba(50, 41, 66, 0.14),
        0 4px 0 rgba(50, 41, 66, 0.78);
      transition:
        transform 0.26s cubic-bezier(0.34, 1.56, 0.64, 1),
        background-color 0.24s ease,
        box-shadow 0.22s ease,
        color 0.22s ease;
      z-index: 4;
    }
    .stage-step-btn.rotary-hole-btn:hover {
      transform: translate(-50%, -50%) rotate(var(--slot-angle, 0deg)) translateY(-161px) scale(1.16);
      box-shadow:
        inset 0 3px 0 rgba(255, 255, 255, 0.9),
        0 7px 0 rgba(50, 41, 66, 0.85),
        0 0 0 3.5px rgba(31, 171, 149, 0.45);
      z-index: 10;
    }
    .stage-step-btn.rotary-hole-btn:active {
      transform: translate(-50%, -50%) rotate(var(--slot-angle, 0deg)) translateY(-153px) scale(0.92);
      box-shadow: inset 0 4px 8px rgba(50, 41, 66, 0.28), 0 1px 0 rgba(50, 41, 66, 0.75);
    }
    .stage-step-btn.rotary-hole-btn.completed {
      background: #F0E6D8;
    }
    .stage-step-btn.rotary-hole-btn.completed::after {
      content: '';
      position: absolute;
      top: -3px;
      right: -2px;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #1FAB95;
      border: 2px solid #322942;
    }
    .stage-step-btn.rotary-hole-btn.active {
      transform: translate(-50%, -50%) rotate(var(--slot-angle, 0deg)) translateY(-160px) scale(1.18);
      z-index: 12 !important;
      color: #FFFFFF;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.45),
        0 6px 0 rgba(50, 41, 66, 0.88),
        0 0 0 4px #FAF7F2,
        0 0 0 7px #1FAB95;
    }
    .stage-step-btn.rotary-hole-btn.active[data-step="1"] { background: #322942; }
    .stage-step-btn.rotary-hole-btn.active[data-step="2"] { background: #E7BEAC; color: #322942; }
    .stage-step-btn.rotary-hole-btn.active[data-step="3"] { background: #117EAD; }
    .stage-step-btn.rotary-hole-btn.active[data-step="4"] { background: #1FAB95; }
    .stage-step-btn.rotary-hole-btn.active[data-step="5"] { background: #8F1346; }

    .rotary-hole-face {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 16px;
      font-weight: 900;
      letter-spacing: -0.02em;
      transform: rotate(calc(-1 * (var(--slot-angle, 0deg) + var(--dial-rot, 38deg))));
      transition: transform 0.54s cubic-bezier(0.34, 1.48, 0.64, 1);
      pointer-events: none;
    }
    .rotary-wheel-disc.is-dragging .rotary-hole-face {
      transition: none;
    }

    /* 다이얼 중앙 정보 허브 (선택 또는 호버 단계의 한글/영문 타이틀 표시) */
    .rotary-center-hub {
      position: absolute;
      left: 50%;
      bottom: 8px;
      transform: translateX(-50%);
      width: 214px;
      padding: 10px 14px 9px;
      border-radius: 999px 999px 26px 26px;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.82);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 2px;
      z-index: 14;
      pointer-events: none;
      transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
    }
    .rotary-center-hub.is-preview {
      background: #F4FBF9;
      border-color: #1FAB95;
      transform: translateX(-50%) translateY(-2px);
    }
    .rotary-hub-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 2px 10px;
      border-radius: 999px;
      background: #322942;
      color: #FFFFFF;
      font-family: ui-monospace, monospace;
      font-size: 10.5px;
      font-weight: 900;
      letter-spacing: 0.06em;
    }
    .rotary-hub-k {
      font-size: 14.5px;
      font-weight: 900;
      color: #322942;
      line-height: 1.2;
      margin-top: 2px;
      white-space: nowrap;
    }
    .rotary-hub-e {
      font-size: 10px;
      font-weight: 800;
      color: #6B617A;
      letter-spacing: 0.07em;
      white-space: nowrap;
    }

    .art-chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #FFFDF9;
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 6px 13px 6px 19px;
      font-size: 13px;
      font-weight: 800;
      color: #322942;
      cursor: pointer;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.78);
      white-space: nowrap;
    }
    .art-chip::before {
      content: '';
      position: absolute;
      left: 5px; top: 50%;
      transform: translateY(-50%);
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #8F1346;
    }
    .art-chip-del { color: #8E839F; margin-left: 3px; padding: 0 3px; border-radius: 50%; }
    .art-chip-del:hover { color: #FFF; background: #8F1346; }

    /* =========================================================================
       2. Three.js 기반 거대한 공간 책 3D 가상 미술관 뷰
       ========================================================================= */
    .museum-3d-view {
      width: 100%;
      height: 100%;
      position: relative;
      background: #DDD7CE;
    }
    #threeCanvasContainer {
      width: 100%;
      height: 100%;
      display: block;
      touch-action: none;
      cursor: pointer;
    }

    /* ── 3D 미술관 조형 UI (아틀리에와 동일한 7규칙 겹침 · 80% 그림자 · 하이라이트 · 화이트 테두리 없음) ── */
    .museum-sculpt-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 2;
    }
    .museum-orbit-node {
      position: absolute;
      display: flex;
      align-items: center;
      pointer-events: none;
      opacity: 0.44;
    }

    .hud-3d-controls {
      position: absolute;
      top: 16px;
      left: 20px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      z-index: 20;
      pointer-events: none;
    }
    .hud-button-row {
      display: flex;
      align-items: center;
      pointer-events: auto;
    }
    .hud-sculpt-btn {
      margin-left: -10px;
      text-align: center;
      line-height: 1.22;
      font-weight: 900;
      padding: 6px;
      border: 2.5px solid #322942;
      --lx: -5px;
      --ly: 6px;
    }
    .hud-sculpt-btn:first-child { margin-left: 0; }
    .btn-popout.active-popped {
      background: #1FAB95 !important;
      color: #FFFFFF !important;
      outline: 3.5px solid #322942;
      animation: popGlow 1.8s infinite ease-in-out;
    }
    @keyframes popGlow {
      0%, 100% { box-shadow: -5px 6px 0 rgba(50, 41, 66, 0.85); }
      50% { box-shadow: -7px 9px 0 rgba(31, 171, 149, 0.85); }
    }

    .action-hud-group {
      display: flex;
      align-items: center;
      gap: 0;
      pointer-events: auto;
      padding-left: 2px;
    }
    .action-hud-group .btn-chip {
      position: relative;
      border: 2.5px solid #322942;
      background: #FFFDF9;
      color: #322942;
      width: 76px;
      height: 76px;
      border-radius: 50%;
      margin-left: -8px;
      font-size: 13px;
      font-weight: 900;
      line-height: 1.2;
      cursor: pointer;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.22s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.2s ease;
    }
    .action-hud-group .btn-chip::after {
      content: '';
      position: absolute;
      top: 14%;
      left: 16%;
      width: 10%;
      height: 10%;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .action-hud-group .btn-chip:first-of-type { margin-left: 8px; }
    .action-hud-group .btn-chip:hover { transform: scale(1.07) translateY(-2px); background: #F5ECE2; }
    .action-hud-group .btn-chip.active {
      background: #8F1346;
      color: #FFFFFF;
      z-index: 6;
      transform: scale(1.08);
      outline: 3px solid #1FAB95;
      outline-offset: 2px;
    }

    .hud-stack-hint {
      position: absolute;
      bottom: 122px;
      top: auto;
      left: 50%;
      transform: translateX(-50%);
      background: #FFFFFF;
      color: #322942;
      border: 2.5px solid #322942;
      padding: 9px 20px 9px 30px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 900;
      white-space: nowrap;
      width: max-content;
      pointer-events: none;
      z-index: 90;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.82);
      opacity: 0.98;
      transition: opacity 0.5s ease;
    }
    .hud-stack-hint::before {
      content: '';
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #8F1346;
    }
    .hud-stack-hint.fade-out { opacity: 0; }

    .museum-gallery-dock {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 0;
      z-index: 100;
      max-width: 94vw;
      padding: 4px;
    }
    .dock-art-cards {
      display: flex;
      align-items: center;
      gap: 0;
      overflow-x: auto;
      max-width: 600px;
      padding: 6px 10px;
      scrollbar-width: none;
    }
    .dock-art-cards::-webkit-scrollbar { display: none; }
    .dock-card {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 11px 20px 11px 28px;
      margin-left: -6px;
      background: #FFFDF9;
      border: 2px solid #322942;
      border-radius: 999px;
      color: #322942;
      cursor: pointer;
      white-space: nowrap;
      font-size: 13.5px;
      font-weight: 900;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.2s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.2s ease;
    }
    .dock-card:first-child { margin-left: 0; }
    .dock-card::after {
      content: '';
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: 11px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #117EAD;
    }
    .dock-card.active {
      background: #8F1346;
      color: #FFFFFF;
      z-index: 6;
      transform: translateY(-4px) scale(1.06);
      outline: 3px solid #1FAB95;
      outline-offset: 2px;
    }
    .dock-card.active::after { background: #FFFFFF; }
    .dock-card-badge {
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(50, 41, 66, 0.14);
      font-weight: 900;
    }
    .dock-card.active .dock-card-badge { background: rgba(255, 255, 255, 0.24); }
    .dock-btn-nav {
      position: relative;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      color: #322942;
      width: 54px;
      height: 54px;
      border-radius: 50%;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      font-weight: 900;
      flex-shrink: 0;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.2s ease, background-color 0.2s ease;
    }
    .dock-btn-nav::after {
      content: '';
      position: absolute;
      top: 15%;
      left: 17%;
      width: 11%;
      height: 11%;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .dock-btn-nav:hover { transform: scale(1.08); background: #117EAD; color: #FFFFFF; }

    .hud-instruction {
      position: absolute;
      bottom: 84px;
      left: 50%;
      transform: translateX(-50%);
      background: #FFFDF9;
      color: #322942;
      border: 2px solid #322942;
      padding: 7px 18px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      pointer-events: none;
      display: flex;
      align-items: center;
      gap: 9px;
      white-space: nowrap;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.78);
    }
    .hud-instruction .key-pill {
      background: #322942;
      color: #FFFDF9;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 900;
      font-family: ui-monospace, monospace;
    }

    /* 알림 토스트 (하단 독 가림 방지: 상단 우측 + 클릭 통과) */
    .toast-popup {
      position: fixed;
      top: 74px;
      right: 22px;
      bottom: auto;
      background: #322942;
      color: #FAF7F2;
      border: 1.5px solid #E7BEAC;
      padding: 10px 18px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      box-shadow: 4px 5px 0 rgba(50, 41, 66, 0.8);
      z-index: 3000;
      pointer-events: none;
      transform: translateY(-20px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .empty-museum-overlay {
      position: absolute;
      inset: 0;
      z-index: 40;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    .empty-museum-overlay.visible { display: flex; }
    .empty-museum-sculpt {
      pointer-events: auto;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .toast-popup.show {
      transform: translateY(0);
      opacity: 1;
    }

    /* =========================================================================
       3. MONGMONG WORLD — 입체화 시스템 기반 조형 UI & 독립 놀이공간
       ========================================================================= */
    .world-reveal-ring {
      position: fixed;
      left: 0;
      top: 0;
      width: 24px;
      height: 24px;
      margin-left: -12px;
      margin-top: -12px;
      border-radius: 50%;
      border: 6px solid #8F1346;
      box-shadow: 0 0 0 4px #1FAB95;
      pointer-events: none;
      z-index: 100020;
      opacity: 0;
      transform: scale(0.1);
    }

    .world-shell {
      position: fixed;
      inset: 0;
      z-index: 240;
      display: none;
      flex-direction: column;
      background:
        radial-gradient(circle at 14% 18%, rgba(231, 190, 172, 0.52) 0%, transparent 38%),
        radial-gradient(circle at 86% 22%, rgba(31, 171, 149, 0.16) 0%, transparent 36%),
        radial-gradient(circle at 74% 84%, rgba(17, 126, 173, 0.16) 0%, transparent 42%),
        linear-gradient(155deg, #F5EFE7 0%, #EFE6DC 56%, #E5DDE9 100%);
      color: #322942;
      overflow: hidden;
      font-family: var(--font-stack);
      --lx: -5px;
      --ly: 6px;
    }
    .world-shell.active {
      display: flex;
    }

    .world-sculpt-orbits {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 1;
    }
    .world-orbit-cluster {
      position: absolute;
      display: flex;
      align-items: center;
      opacity: 0.16;
    }

    .world-topbar {
      position: relative;
      height: 102px;
      flex-shrink: 0;
      padding: 8px 28px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      z-index: 20;
    }
    .world-brand {
      display: flex;
      align-items: center;
      gap: 16px;
      min-width: 0;
    }
    .world-brand-cluster {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }
    .world-sub-title {
      background: #FFFDF9;
      border: 2.5px solid #322942;
      padding: 11px 24px 11px 36px;
      border-radius: 999px;
      position: relative;
      font-size: 16.5px;
      font-weight: 900;
      color: #322942;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .world-sub-title::before {
      content: '';
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #1FAB95;
    }
    .world-nav-pills {
      display: flex;
      align-items: center;
      gap: 0;
    }
    .world-nav-pill {
      position: relative;
      border: 2.5px solid #322942;
      margin-left: -6px;
      cursor: pointer;
      font-family: inherit;
      font-weight: 900;
      background: #FFFDF9 !important;
      color: #322942 !important;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.22s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.2s ease, outline-color 0.2s ease;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      line-height: 1.2;
      padding: 4px;
    }
    .world-nav-pill:first-child { margin-left: 0; }
    .world-nav-pill::after {
      content: '';
      position: absolute;
      top: 12%;
      left: 15%;
      width: 9%;
      height: 9%;
      min-width: 4px;
      min-height: 4px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .world-nav-pill:hover { transform: scale(1.07) translateY(-2px); z-index: 8; background: #F5ECE2 !important; }
    .world-nav-pill.active {
      outline: 3.5px solid #1FAB95;
      outline-offset: 2px;
      transform: scale(1.08);
      z-index: 7;
      background: #8F1346 !important;
      color: #FFFFFF !important;
    }
    .world-nav-pill.active[data-world-nav="hub"] { background: #322942 !important; }
    .world-nav-pill.active[data-world-nav="battle"] { background: #8F1346 !important; }
    .world-nav-pill.active[data-world-nav="makeup"] { background: #117EAD !important; }
    .world-nav-pill.active[data-world-nav="date"] { background: #1FAB95 !important; }
    .world-nav-pill.active[data-world-nav="dressup"] { background: #8F1346 !important; }
    .world-nav-pill.btn-return-museum {
      background: #F5ECE2 !important;
      color: #322942 !important;
    }

    .world-stage-body {
      flex: 1;
      position: relative;
      z-index: 5;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 10px 20px 18px;
    }
    .world-screen {
      display: none;
      width: 100%;
      height: 100%;
      min-height: 520px;
      animation: worldFadeUp 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .world-screen.active {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    @keyframes worldFadeUp {
      from { opacity: 0; transform: translateY(10px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* ── 1. Hub (놀이공간 메인 — 전체 스케일 업 + 여백 축소) ── */
    .world-hub-layout {
      width: 97%;
      max-width: 1620px;
      min-height: calc(100vh - 140px);
      margin: 0 auto;
      display: grid;
      grid-template-columns: minmax(460px, 1.02fr) minmax(540px, 1.08fr);
      gap: 36px;
      align-items: center;
    }
    .world-room-card {
      position: relative;
      background: radial-gradient(circle at 50% 48%, #FFFFFF 0%, #FAF5EE 70%, #F0E3D6 135%);
      border: 3.5px solid #322942;
      border-radius: 50%;
      width: clamp(500px, 72vh, 670px);
      height: clamp(500px, 72vh, 670px);
      max-width: 94vw;
      margin: 0 auto;
      box-shadow: -11px 14px 0 rgba(50, 41, 66, 0.84);
      padding: 34px 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }
    .world-room-card .sculpt-tag-pill {
      font-size: 14.5px;
      padding: 7px 18px;
    }
    .world-room-card .sculpt-tag-pill .tag-dot {
      width: 10px;
      height: 10px;
    }
    .world-room-card::after {
      content: '';
      position: absolute;
      top: 10%;
      left: 14%;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.88);
      pointer-events: none;
    }
    .world-room-disc-accent1 {
      position: absolute;
      left: -28px;
      bottom: 50px;
      width: 132px;
      height: 132px;
      border-radius: 50%;
      background: #1FAB95;
      opacity: 0.72;
      box-shadow: -7px 8px 0 rgba(50, 41, 66, 0.72);
      z-index: -1;
      pointer-events: none;
    }
    .world-room-disc-accent2 {
      position: absolute;
      right: -20px;
      top: 38px;
      width: 112px;
      height: 112px;
      border-radius: 14px;
      background: #8F1346;
      opacity: 0.72;
      box-shadow: -7px 8px 0 rgba(50, 41, 66, 0.72);
      z-index: -1;
      pointer-events: none;
    }
    .world-room-bubble {
      position: relative;
      z-index: 4;
      background: #FFFFFF;
      border: 2.5px solid #322942;
      border-radius: 24px;
      padding: 15px 26px;
      font-size: 18.5px;
      font-weight: 900;
      color: #322942;
      box-shadow: -5px 6px 0 rgba(50, 41, 66, 0.82);
      max-width: 84%;
      text-align: center;
      margin-bottom: 4px;
      word-break: keep-all;
    }
    .world-room-bubble::before {
      content: '';
      position: absolute;
      bottom: -14px;
      left: 48%;
      transform: translateX(-50%);
      border-style: solid;
      border-width: 13px 10px 0 10px;
      border-color: #322942 transparent transparent transparent;
    }
    .world-room-bubble::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 48%;
      transform: translateX(-50%);
      border-style: solid;
      border-width: 10px 8px 0 8px;
      border-color: #FFFFFF transparent transparent transparent;
    }
    .world-hub-canvas {
      position: relative;
      z-index: 2;
      width: clamp(290px, 38vh, 380px);
      height: clamp(290px, 38vh, 380px);
      max-width: 100%;
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.22, 1.4, 0.36, 1);
    }
    .world-hub-canvas:hover { transform: scale(1.04) translateY(-4px); }
    .world-char-switcher {
      position: relative;
      z-index: 3;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .world-char-chip {
      position: relative;
      border: 2.5px solid #322942;
      background: #FFFDF9;
      color: #322942;
      border-radius: 999px;
      padding: 10px 20px 10px 28px;
      margin-left: 0;
      font-size: 15px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.78);
      font-family: inherit;
      transition: transform 0.16s ease, background-color 0.16s ease;
    }
    .world-char-chip:hover { transform: translateY(-2px); background: #F5ECE2; }
    .world-char-chip::before {
      content: '';
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #117EAD;
    }
    .world-char-chip.active {
      background: #1FAB95;
      color: #FFFFFF;
      z-index: 4;
    }
    .world-char-chip.active::before { background: #FFFFFF; }

    /* 허브 3개 조형 메뉴 클러스터 — 뉴트럴 바탕 + 선명한 역할별 포인트 컬러 분리 */
    .world-menu-grid {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0;
    }
    .world-sculpt-menu-row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
    }
    .world-mode-card {
      position: relative;
      text-align: center;
      border: 3.5px solid #322942;
      padding: 26px 26px;
      cursor: pointer;
      background: #FFFDF9;
      color: #322942;
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.84);
      transition: transform 0.24s cubic-bezier(0.22, 1.35, 0.36, 1), box-shadow 0.24s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-family: inherit;
    }
    .world-mode-card::after {
      content: '';
      position: absolute;
      top: 12%;
      left: 14%;
      width: 10%;
      height: 10%;
      min-width: 14px;
      min-height: 14px;
      border-radius: 50%;
      background: rgba(231, 190, 172, 0.55);
      pointer-events: none;
    }
    .world-mode-card:hover {
      transform: translate(-3px, -6px) scale(1.06);
      box-shadow: -11px 14px 0 rgba(50, 41, 66, 0.88);
      background: #FFFFFF;
      z-index: 8 !important;
    }
    .world-mode-kicker {
      display: inline-flex;
      padding: 5px 15px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 0.05em;
      background: #322942;
      color: #FFFFFF;
    }
    .world-mode-title { font-size: 27px; font-weight: 900; letter-spacing: -0.02em; color: #322942; white-space: nowrap; }
    .world-mode-desc { font-size: 15px; font-weight: 700; color: #4A3E5C; line-height: 1.45; max-width: 245px; word-break: keep-all; }
    .world-mode-cta {
      margin-top: 6px;
      padding: 8px 20px;
      border-radius: 999px;
      border: 2px solid #322942;
      background: #FAF7F2;
      color: #322942;
      font-size: 14.5px;
      font-weight: 900;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.8);
    }
    .world-mode-card[data-mode="battle"] {
      width: clamp(270px, 36vh, 330px); height: clamp(270px, 36vh, 330px); border-radius: 50%;
      background: #FFFDF9; z-index: 4;
    }
    .world-mode-card[data-mode="battle"] .world-mode-kicker,
    .world-mode-card[data-mode="battle"] .world-mode-cta { background: #8F1346; color: #FFFFFF; }
    .world-mode-card[data-mode="makeup"] {
      width: clamp(260px, 34.5vh, 318px); height: clamp(260px, 34.5vh, 318px); border-radius: 26px;
      background: #FFFDF9; margin-left: -18px; margin-top: 26px; z-index: 3;
    }
    .world-mode-card[data-mode="makeup"]::after { border-radius: 4px; }
    .world-mode-card[data-mode="makeup"] .world-mode-kicker,
    .world-mode-card[data-mode="makeup"] .world-mode-cta { background: #117EAD; color: #FFFFFF; }
    .world-mode-card[data-mode="date"] {
      width: clamp(268px, 35.5vh, 326px); height: clamp(268px, 35.5vh, 326px); border-radius: 50%;
      background: #FFFDF9; margin-top: -16px; z-index: 5;
    }
    .world-mode-card[data-mode="date"] .world-mode-kicker,
    .world-mode-card[data-mode="date"] .world-mode-cta { background: #1FAB95; color: #FFFFFF; }
    .world-mode-card[data-mode="dressup"] {
      width: clamp(260px, 34.5vh, 318px); height: clamp(260px, 34.5vh, 318px); border-radius: 26px;
      background: #FFFDF9; margin-left: -18px; margin-top: -8px; z-index: 4;
    }
    .world-mode-card[data-mode="dressup"]::after { border-radius: 4px; }
    .world-mode-card[data-mode="dressup"] .world-mode-kicker,
    .world-mode-card[data-mode="dressup"] .world-mode-cta { background: #322942; color: #FFFFFF; }

    .world-photozone-modal {
      position: fixed;
      inset: 0;
      z-index: 280;
      background: rgba(50, 41, 66, 0.68);
      backdrop-filter: blur(6px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .world-photozone-modal.visible { display: flex; }

    /* ── 공용 조형 패널 / 버튼 (뉴트럴 바탕 + 선명한 테두리 & 대비) ── */
    .world-panel {
      position: relative;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      border-radius: 26px;
      box-shadow: -6px 8px 0 rgba(50, 41, 66, 0.82);
      padding: 20px;
    }
    .world-btn {
      position: relative;
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 11px 20px 11px 26px;
      font-size: 13.5px;
      font-weight: 900;
      cursor: pointer;
      background: #FFFDF9;
      color: #322942;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.16s ease, background-color 0.18s ease;
      font-family: inherit;
    }
    .world-btn::after {
      content: '';
      position: absolute;
      left: 9px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .world-btn:hover:not(:disabled) { transform: translateY(-2px); }
    .world-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .world-btn.primary { background: #8F1346; color: #FFFFFF; }
    .world-btn.mint { background: #1FAB95; color: #FFFFFF; }
    .world-btn.blue { background: #117EAD; color: #FFFFFF; }
    .world-btn.dark { background: #322942; color: #FFFFFF; }
    .world-btn.active { outline: 3px solid #1FAB95; outline-offset: 2px; background: #322942; color: #FFFFFF; }

    /* ── 2. MONGMONG BATTLE (포켓몬 스타일 16:9 대각선 · 확대 근경 백뷰 + 하단 명령창 가림) ── */
    .world-battle-layout {
      width: 100%;
      max-width: 1220px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .battle-opponent-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
    }
    .battle-opponent-scroll {
      display: flex;
      align-items: center;
      gap: 8px;
      overflow-x: auto;
      flex: 1;
      min-width: 0;
      padding: 4px 2px 6px;
      scrollbar-width: none;
    }
    .battle-opponent-scroll::-webkit-scrollbar { display: none; }
    .battle-opponent-scroll > * { flex-shrink: 0; }
    .world-battle-stage-shell {
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: calc(100vh - 155px);
      min-height: 540px;
      display: flex;
      flex-direction: column;
      gap: 0;
      margin: 0 auto;
    }
    .battle-arena {
      position: relative;
      flex: 7;
      min-height: 330px;
      border: 3px solid #322942;
      border-radius: 30px;
      background: linear-gradient(174deg, #FFFFFF 0%, #F7EFE6 62%, #EAE0EC 100%);
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.82);
      overflow: hidden;
      z-index: 3;
    }
    .battle-arena.shake-hit { animation: battleShake 0.34s ease; }
    .battle-arena.shake-heavy { animation: battleShakeHeavy 0.48s ease; }
    @keyframes battleShake {
      0%,100%{transform:translate(0,0)} 20%{transform:translate(-7px,4px)} 45%{transform:translate(7px,-4px)} 70%{transform:translate(-5px,3px)}
    }
    @keyframes battleShakeHeavy {
      0%,100%{transform:translate(0,0)} 15%{transform:translate(-13px,6px)} 35%{transform:translate(12px,-7px)} 55%{transform:translate(-9px,6px)} 75%{transform:translate(7px,-4px)}
    }

    /* 대각선 캐릭터 슬롯 & 원근 배틀 플랫폼 */
    .battle-slot-rival {
      position: absolute;
      right: 5.5%;
      top: 3.5%;
      width: 295px;
      height: 260px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      z-index: 3;
    }
    /* 포켓몬 스타일 근접 3/4 백뷰: 뒤통수가 상대 상태창 아래에 선명히 보이고, 하반신만 BATTLE COMMAND 뒤로 가려짐 */
    .battle-slot-player {
      position: absolute;
      left: 2.8%;
      bottom: -178px;
      width: 430px;
      height: 430px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      z-index: 4;
    }
    .battle-platform {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
    }
    .battle-platform-rival {
      width: 245px;
      height: 62px;
      background: radial-gradient(circle, #E7BEAC 0%, #D2A895 72%);
      border: 2px solid #322942;
      box-shadow: -5px 6px 0 rgba(50, 41, 66, 0.78);
    }
    .battle-platform-player {
      bottom: 176px;
      width: 350px;
      height: 78px;
      background: radial-gradient(circle, #1FAB95 0%, #117EAD 85%);
      border: 2.5px solid #322942;
      box-shadow: -7px 9px 0 rgba(50, 41, 66, 0.82);
    }
    .battle-canvas {
      position: relative;
      z-index: 2;
      transition: transform 0.24s cubic-bezier(0.22, 1.4, 0.36, 1), filter 0.2s ease;
    }
    .battle-canvas-rival { width: 256px; height: 256px; margin-bottom: 14px; }
    .battle-canvas-player { width: 420px; height: 420px; margin-bottom: 0; }
    .battle-canvas.lunge-right { transform: translate(56px, -24px) scale(1.09); }
    .battle-canvas.lunge-left { transform: translate(-56px, 24px) scale(1.09); }
    .battle-canvas.is-hit { filter: brightness(1.45) saturate(1.4); transform: scale(0.92) rotate(-5deg); }
    .battle-fx-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 8;
    }

    /* 7규칙 기하학 입체 UI 박스 (상대 좌상단 · 나 우하단 · 하단 명령창) */
    .sculpt-ui-box {
      position: relative;
      isolation: isolate;
    }
    .sculpt-geom-svg {
      position: absolute;
      inset: -14px;
      width: calc(100% + 28px);
      height: calc(100% + 28px);
      pointer-events: none;
      z-index: 1;
      overflow: visible;
    }
    .sculpt-ui-content {
      position: relative;
      z-index: 5;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      border-radius: 20px;
      padding: 13px 18px;
      box-shadow: -5px 6px 0 rgba(50, 41, 66, 0.82);
    }
    .battle-status-rival {
      position: absolute;
      left: 2.6%;
      top: 2.8%;
      width: 380px;
      z-index: 6;
    }
    .battle-status-player {
      position: absolute;
      right: 2.8%;
      bottom: 6%;
      width: 400px;
      z-index: 6;
    }
    .battle-bar-track {
      position: relative;
      width: 100%;
      height: 16px;
      background: #E2DBD0;
      border: 2px solid #322942;
      border-radius: 999px;
      overflow: hidden;
      margin-top: 6px;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.78);
    }
    .battle-hp-fill {
      height: 100%;
      border-radius: 999px;
      background: #1FAB95;
      transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
    }
    .battle-en-fill {
      height: 100%;
      border-radius: 999px;
      background: #117EAD;
      transition: width 0.35s ease;
    }

    /* 하단 ~30% 명령창 & 4대 행동 (레이어 z-index:12로 내 캐릭터 하반신을 자연스럽게 가림) */
    .battle-cmd-shell {
      flex: 3;
      min-height: 174px;
      margin-top: -10px;
      position: relative;
      z-index: 12;
    }
    .battle-cmd-inner {
      height: 100%;
      display: grid;
      grid-template-columns: 1.1fr 1.05fr;
      gap: 14px;
      align-items: stretch;
      background: #FFFDF9 !important;
      border: 3px solid #322942;
      color: #322942;
      padding: 14px 18px;
      border-radius: 24px;
    }
    .battle-dialogue-box {
      background: #F5EFE6;
      color: #322942;
      border: 2px solid #322942;
      border-radius: 18px;
      padding: 14px 18px;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.78);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 6px;
    }
    .battle-cmd-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .battle-cmd-btn {
      position: relative;
      border: 2.5px solid #322942;
      border-left-width: 12px;
      border-radius: 16px;
      padding: 11px 16px;
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      font-weight: 900;
      background: #FFFFFF;
      color: #322942;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.82);
      transition: transform 0.16s cubic-bezier(0.2, 0.9, 0.25, 1.25), background-color 0.15s ease, outline-color 0.15s ease;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3px;
    }
    .battle-cmd-btn.cmd-crimson { border-left-color: #8F1346; }
    .battle-cmd-btn.cmd-blue { border-left-color: #117EAD; }
    .battle-cmd-btn.cmd-mint { border-left-color: #1FAB95; }
    .battle-cmd-btn.cmd-peach { border-left-color: #E7BEAC; }
    .battle-cmd-btn.cmd-back { border-left-color: #322942; background: #F5EFE6; }
    .battle-cmd-btn.cmd-dark { border-left-color: #322942; background: #322942; color: #FFFFFF; }
    .battle-cmd-title { font-size: 17.5px; font-weight: 900; line-height: 1.15; }
    .battle-cmd-sub { font-size: 12.5px; font-weight: 800; opacity: 0.82; line-height: 1.25; }
    .battle-cmd-btn:hover:not(:disabled) { transform: translate(-1px, -3px) scale(1.02); background: #FAF3EB; }
    .battle-cmd-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .battle-cmd-btn.is-selected { outline: 3.5px solid #1FAB95; outline-offset: 2px; transform: scale(1.02); background: #F0FAF6; }
    .battle-result-modal {
      position: absolute;
      inset: 0;
      background: rgba(50, 41, 66, 0.62);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 20;
    }
    .battle-result-modal.visible { display: flex; }

    /* ── 3 & 5. 통일된 좌우 2단 분할 스타일링 게임 (메이크업 & 옷 입히기 — 뉴트럴 대비 개선) ── */
    .world-styling-split {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      gap: 22px;
      align-items: stretch;
      min-height: 550px;
      height: calc(100vh - 130px);
    }
    .styling-stage-col {
      position: relative;
      flex: 0 0 46%;
      border: 2.5px solid #322942;
      border-radius: 30px;
      background: radial-gradient(circle at 50% 42%, #FFFFFF 0%, #FAF7F2 72%, #F1EAE0 100%);
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.82);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 18px;
      overflow: hidden;
    }
    .styling-corner-actions {
      position: relative;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      z-index: 5;
    }
    .styling-corner-group {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .styling-round-btn {
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 10px 17px;
      font-size: 13.5px;
      font-weight: 900;
      cursor: pointer;
      color: #322942;
      background: #FFFDF9;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
      font-family: inherit;
      transition: transform 0.16s ease, background-color 0.15s ease;
    }
    .styling-round-btn:hover { transform: translateY(-2px); background: #F5ECE2; }
    .styling-round-btn.primary { background: #8F1346; color: #FFFFFF; }
    .styling-round-btn.mint { background: #1FAB95; color: #FFFFFF; }
    .styling-round-btn.blue { background: #117EAD; color: #FFFFFF; }
    .styling-stage-canvas {
      position: relative;
      z-index: 2;
      width: 430px;
      height: 430px;
      max-width: 96%;
      max-height: 76%;
      object-fit: contain;
    }
    /* 메이크업 거울 연출 (.is-makeup-mirror) */
    .styling-stage-col.is-makeup-mirror {
      background: radial-gradient(circle at 50% 44%, #FAF3EC 0%, #EFE2D3 72%, #E2D1BF 100%);
      justify-content: flex-start;
      gap: 10px;
    }
    .makeup-mirror-wrap {
      position: relative;
      flex: 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 0;
    }
    .makeup-mirror-frame {
      position: relative;
      width: min(410px, 86%);
      aspect-ratio: 1 / 1.08;
      max-height: 94%;
      border-radius: 50% 50% 46% 46% / 48% 48% 42% 42%;
      background: linear-gradient(155deg, #FFFDF9 0%, #F7EEE4 55%, #EAD8C8 100%);
      border: 4px solid #322942;
      box-shadow:
        inset 0 0 0 10px #F3E5D6,
        inset 0 0 0 12px #322942,
        -8px 10px 0 rgba(50, 41, 66, 0.84);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: pointer;
    }
    .makeup-mirror-frame .styling-stage-canvas {
      width: 100%;
      height: 100%;
      max-width: 100%;
      max-height: 100%;
      border-radius: inherit;
    }
    .makeup-mirror-sheen {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background:
        linear-gradient(126deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.16) 18%, transparent 32%),
        linear-gradient(126deg, transparent 62%, rgba(255,255,255,0.22) 72%, rgba(255,255,255,0.06) 80%, transparent 88%);
      pointer-events: none;
      z-index: 4;
    }
    .makeup-mirror-badge {
      position: absolute;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      background: rgba(255, 253, 249, 0.92);
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 4px 13px;
      font-size: 11.5px;
      font-weight: 900;
      color: #322942;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.72);
    }
    .makeup-mirror-stand {
      width: 120px;
      height: 14px;
      flex-shrink: 0;
      margin-top: -4px;
      border-radius: 999px;
      background: #E7BEAC;
      border: 2.5px solid #322942;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.8);
      z-index: 1;
      pointer-events: none;
    }
    .styling-preset-row {
      position: relative;
      z-index: 4;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      width: 100%;
    }
    .styling-preset-pill {
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 9px 17px;
      font-size: 13.5px;
      font-weight: 900;
      cursor: pointer;
      background: #FFFDF9;
      color: #322942;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
      font-family: inherit;
      transition: transform 0.15s ease, background-color 0.15s ease;
    }
    .styling-preset-pill:hover { transform: translateY(-2px); background: #F5ECE2; }
    .styling-preset-pill.is-random { background: #8F1346; color: #FFFFFF; }

    .styling-panel-col {
      flex: 1;
      min-width: 0;
      border: 2.5px solid #322942;
      border-radius: 30px;
      background: #FFFFFF;
      box-shadow: -7px 9px 0 rgba(50, 41, 66, 0.82);
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow: hidden;
    }
    .styling-cat-tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .styling-cat-tab {
      border: 2px solid #322942;
      border-radius: 999px;
      padding: 9px 17px;
      font-size: 13.5px;
      font-weight: 900;
      cursor: pointer;
      background: #FAF6F0;
      color: #322942;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.78);
      font-family: inherit;
      transition: transform 0.15s ease, background-color 0.15s ease;
    }
    .styling-cat-tab:hover { transform: translateY(-1px); background: #F0E6DA; }
    .styling-cat-tab.active {
      background: #322942;
      color: #FFFFFF;
      outline: 3px solid #1FAB95;
      outline-offset: 1px;
    }
    .styling-thumb-grid {
      flex: 1;
      overflow-y: auto;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 13px;
      align-content: start;
      padding: 6px 6px 10px 4px;
    }
    .styling-thumb-card {
      position: relative;
      border: 2px solid #322942;
      border-radius: 22px;
      padding: 15px 10px;
      min-height: 136px;
      background: #FFFDF9;
      color: #322942;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.78);
      font-family: inherit;
      transition: transform 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
    }
    .styling-thumb-card:hover { transform: translateY(-2px); background: #FAF6F0; }
    .styling-thumb-card.selected {
      background: #F0FBF8;
      color: #322942;
      border: 3px solid #1FAB95;
      outline: 3px solid #8F1346;
      outline-offset: 1px;
    }
    .styling-thumb-icon-ring {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      border: 2px solid #322942;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 34px;
    }
    .styling-thumb-name { font-size: 14.5px; font-weight: 900; color: #322942; line-height: 1.25; }
    .styling-thumb-tag { font-size: 12px; font-weight: 800; color: #5B506D; }
    .styling-thumb-check {
      position: absolute;
      top: 9px;
      right: 10px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #8F1346;
      border: 2px solid #322942;
      color: #FFFFFF;
      font-size: 13px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .styling-palette-bar {
      padding-top: 12px;
      border-top: 2px dashed #D8CEC0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .world-swatch-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
    }
    .world-swatch-dot {
      position: relative;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 2.5px solid #322942;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
      transition: transform 0.15s ease;
    }
    .world-swatch-dot::after {
      content: '';
      position: absolute;
      top: 14%;
      left: 16%;
      width: 14%;
      height: 14%;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.94);
    }
    .world-swatch-dot.selected {
      outline: 3.5px solid #8F1346;
      outline-offset: 2px;
      transform: scale(1.14);
      z-index: 4;
    }
    .swatch-check {
      color: #FFFFFF;
      font-size: 18px;
      font-weight: 900;
      text-shadow: 0 1px 3px rgba(50, 41, 66, 0.9);
      z-index: 2;
    }
    .makeup-transform-box {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 10px;
      align-items: center;
      background: #FAF6F0;
      border: 2px solid #322942;
      border-radius: 16px;
      padding: 8px 12px;
    }
    .makeup-slider-item {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }
    .makeup-slider-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 900;
      color: #322942;
    }
    .makeup-slider-head b {
      color: #8F1346;
      font-family: ui-monospace, monospace;
    }
    .makeup-mini-reset {
      border: 2px solid #322942;
      border-radius: 999px;
      background: #FFFDF9;
      color: #322942;
      font-size: 11.5px;
      font-weight: 900;
      padding: 7px 11px;
      cursor: pointer;
      white-space: nowrap;
      font-family: inherit;
      box-shadow: -2px 3px 0 rgba(50, 41, 66, 0.72);
    }
    .makeup-mini-reset:hover { background: #E7BEAC; }

    /* ── 4. MONGMONG BLIND DATE (정통 비주얼 노벨 16:9 1:1 대화형 구도) ── */
    .world-date-layout {
      width: 100%;
      max-width: 1320px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .vn-date-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: calc(100vh - 110px);
      min-height: 540px;
      border: 3px solid #322942;
      border-radius: 30px;
      background:
        radial-gradient(circle at 22% 24%, rgba(255, 255, 255, 0.85) 0%, transparent 32%),
        radial-gradient(circle at 78% 20%, rgba(231, 190, 172, 0.55) 0%, transparent 36%),
        radial-gradient(circle at 50% 62%, rgba(31, 171, 149, 0.10) 0%, transparent 48%),
        linear-gradient(180deg, #FFFDF9 0%, #F8EFE5 56%, #EEDFD1 100%);
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.84);
      overflow: hidden;
    }
    /* 아늑한 카페 라운지 창문·조명 배경 데코 (인물 뒤로 은은하게) */
    .vn-bg-decor {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
      overflow: hidden;
    }
    .vn-lounge-arch {
      position: absolute;
      top: 52px;
      width: 240px;
      height: 310px;
      border-radius: 120px 120px 16px 16px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(231, 190, 172, 0.24) 100%);
      border: 2px solid rgba(50, 41, 66, 0.14);
    }
    .vn-lounge-arch.left { left: 6%; }
    .vn-lounge-arch.right { right: 6%; }
    .vn-lounge-lamp {
      position: absolute;
      top: 0;
      width: 64px;
      height: 76px;
      display: flex;
      flex-direction: column;
      align-items: center;
      opacity: 0.72;
    }
    .vn-lounge-lamp::before {
      content: '';
      width: 3px;
      height: 34px;
      background: rgba(50, 41, 66, 0.28);
    }
    .vn-lounge-lamp::after {
      content: '';
      width: 44px;
      height: 26px;
      border-radius: 24px 24px 8px 8px;
      background: #E7BEAC;
      border: 2px solid rgba(50, 41, 66, 0.35);
      box-shadow: 0 12px 26px rgba(231, 190, 172, 0.65);
    }

    /* 상단 상태바 (좌측 메인 광장 / 중앙-우측 단계 & 호감도 게이지) */
    .vn-topbar {
      position: absolute;
      top: 16px;
      left: 20px;
      right: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      z-index: 15;
      pointer-events: none;
    }
    .vn-topbar-group {
      display: flex;
      align-items: center;
      gap: 10px;
      pointer-events: auto;
      flex-wrap: wrap;
    }
    .vn-step-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      border-radius: 999px;
      padding: 8px 18px;
      font-size: 14px;
      font-weight: 900;
      color: #322942;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
    }
    .vn-step-badge {
      background: #117EAD;
      color: #FFFFFF;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 900;
    }
    .vn-affection-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: #FFFDF9;
      border: 2.5px solid #322942;
      border-radius: 999px;
      padding: 8px 18px;
      box-shadow: -3px 4px 0 rgba(50, 41, 66, 0.8);
    }
    .vn-affection-heart {
      font-size: 18px;
      line-height: 1;
    }
    .vn-affection-track {
      width: 130px;
      height: 14px;
      background: #E8DFD4;
      border: 2px solid #322942;
      border-radius: 999px;
      overflow: hidden;
    }
    .vn-affection-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #1FAB95 0%, #8F1346 100%);
      transition: width 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .vn-affection-pct {
      font-size: 15px;
      font-weight: 900;
      color: #8F1346;
      min-width: 42px;
      text-align: right;
    }

    /* 중앙 대형 캐릭터 스탠딩 (팔·머리·몸통 전체가 잘리지 않는 와이드 캔버스 + 하반신만 대화창 뒤) */
    .vn-char-slot {
      position: absolute;
      left: 50%;
      top: 10px;
      bottom: 18px;
      transform: translateX(-50%);
      width: 96%;
      height: auto;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      pointer-events: none;
      overflow: visible;
      z-index: 4;
    }
    .vn-char-canvas {
      width: 100%;
      max-width: 1120px;
      height: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.32s cubic-bezier(0.22, 1.35, 0.36, 1), filter 0.25s ease;
    }
    .vn-char-slot.mood-happy .vn-char-canvas,
    .vn-char-slot.mood-excited .vn-char-canvas {
      animation: vnHappyBounce 0.55s ease;
    }
    .vn-char-slot.mood-maxjoy .vn-char-canvas {
      animation: vnMaxJoyDance 0.85s infinite ease-in-out;
    }
    @keyframes vnMaxJoyDance {
      0%, 100% { transform: translateY(0) rotate(0deg) scale(1.02); }
      25% { transform: translateY(-16px) rotate(-3deg) scale(1.05); }
      50% { transform: translateY(-4px) rotate(0deg) scale(1.02); }
      75% { transform: translateY(-14px) rotate(3deg) scale(1.05); }
    }
    .vn-max-joy-banner {
      position: absolute;
      top: 74px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 16;
      background: #8F1346;
      color: #FFFFFF;
      border: 3px solid #322942;
      border-radius: 999px;
      padding: 8px 22px;
      font-size: 16px;
      font-weight: 900;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.86);
      white-space: nowrap;
      animation: vnSurprisePop 0.45s ease;
    }
    .vn-char-slot.mood-surprised .vn-char-canvas {
      animation: vnSurprisePop 0.42s ease;
    }
    .vn-char-slot.mood-flustered .vn-char-canvas {
      animation: vnFlusterShake 0.45s ease;
    }
    .vn-char-slot.mood-gloomy .vn-char-canvas {
      filter: saturate(0.84) brightness(0.95);
      transform: translateY(10px) scale(0.97);
    }
    .vn-char-slot.mood-shy .vn-char-canvas {
      transform: rotate(-2.5deg) scale(1.02);
    }
    @keyframes vnHappyBounce {
      0%, 100% { transform: translateY(0) scale(1); }
      40% { transform: translateY(-16px) scale(1.03); }
      75% { transform: translateY(-5px) scale(1.01); }
    }
    @keyframes vnSurprisePop {
      0% { transform: scale(1); }
      35% { transform: translateY(-12px) scale(1.05); }
      100% { transform: scale(1); }
    }
    @keyframes vnFlusterShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-10px) rotate(-2deg); }
      45% { transform: translateX(9px) rotate(2deg); }
      70% { transform: translateX(-6px); }
    }

    /* 호감도 증감 플로팅 팝업 (+15 ♥ / -10 💔) */
    .vn-fx-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 16;
      overflow: hidden;
    }
    .vn-delta-popup {
      position: absolute;
      left: 58%;
      top: 26%;
      padding: 10px 20px;
      border-radius: 999px;
      border: 3px solid #322942;
      font-size: 22px;
      font-weight: 900;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.85);
      animation: vnDeltaRise 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .vn-delta-popup.pos { background: #1FAB95; color: #FFFFFF; }
    .vn-delta-popup.mid { background: #E7BEAC; color: #322942; }
    .vn-delta-popup.neg { background: #8F1346; color: #FFFFFF; }
    @keyframes vnDeltaRise {
      0% { opacity: 0; transform: translate(-20%, 18px) scale(0.7); }
      22% { opacity: 1; transform: translate(-20%, -8px) scale(1.1); }
      78% { opacity: 1; transform: translate(-20%, -34px) scale(1); }
      100% { opacity: 0; transform: translate(-20%, -58px) scale(0.95); }
    }
    .date-emoji-pop {
      position: absolute;
      font-size: 28px;
      animation: dateFloatUp 1.35s ease-out forwards;
    }
    @keyframes dateFloatUp {
      0% { opacity: 0; transform: translateY(10px) scale(0.5); }
      25% { opacity: 1; transform: translateY(-10px) scale(1.15); }
      100% { opacity: 0; transform: translateY(-68px) scale(0.9); }
    }

    /* ── 떠다니는 인터랙티브 대화 선택지 오브젝트 (콘티 스케치 구도 · 몽몽이 기본요소 기반) ── */
    .vn-choices-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 15;
    }
    .vn-float-choice-wrap {
      position: absolute;
      pointer-events: auto;
      width: 248px;
      z-index: 15;
      transform-origin: center center;
    }
    /* 콘티 스케치 배치: 1번 좌상단, 2번 우상단, 3번 우중하단 (캐릭터 얼굴 주변 공간) */
    .vn-float-choice-wrap.pos-0 { left: 2.6%; top: 72px; }
    .vn-float-choice-wrap.pos-1 { right: 2.8%; top: 68px; }
    .vn-float-choice-wrap.pos-2 { right: 2.4%; bottom: 196px; }

    .vn-float-pop {
      opacity: 0;
      transform: scale(0);
      animation: vnChoicePongIn 0.50s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .vn-float-choice-wrap.pos-0 .vn-float-pop { animation-delay: 0.05s; }
    .vn-float-choice-wrap.pos-1 .vn-float-pop { animation-delay: 0.24s; }
    .vn-float-choice-wrap.pos-2 .vn-float-pop { animation-delay: 0.43s; }

    @keyframes vnChoicePongIn {
      0%   { opacity: 0; transform: scale(0) translateY(16px); }
      56%  { opacity: 1; transform: scale(1.18) translateY(-6px); }
      78%  { opacity: 1; transform: scale(0.94) translateY(2px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }

    .vn-float-bob {
      animation: vnChoiceBob 3.1s ease-in-out infinite;
    }
    .vn-float-choice-wrap.pos-0 .vn-float-bob { animation-duration: 3.1s; animation-delay: 0.55s; }
    .vn-float-choice-wrap.pos-1 .vn-float-bob { animation-duration: 2.75s; animation-delay: 0.72s; }
    .vn-float-choice-wrap.pos-2 .vn-float-bob { animation-duration: 3.35s; animation-delay: 0.90s; }

    @keyframes vnChoiceBob {
      0%, 100% { transform: translate(0, 0) rotate(-0.8deg); }
      35%      { transform: translate(3px, -8px) rotate(1.1deg); }
      70%      { transform: translate(-3px, 4px) rotate(-1.1deg); }
    }

    .vn-float-choice {
      position: relative;
      width: 100%;
      border: none;
      background: transparent;
      padding: 0;
      margin: 0;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      font-family: inherit;
      transition: transform 0.18s cubic-bezier(0.22, 1.4, 0.36, 1), filter 0.18s ease;
    }
    .vn-float-choice:hover {
      transform: scale(1.07) translateY(-3px);
      filter: drop-shadow(0 8px 14px rgba(50, 41, 66, 0.22));
    }
    .vn-float-choice:active {
      transform: scale(0.95);
    }

    .vn-float-shape-orb {
      width: 78px;
      height: 78px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .vn-float-choice:hover .vn-float-shape-orb {
      transform: scale(1.10) rotate(-3deg);
    }

    .vn-float-label-pill {
      position: relative;
      width: 100%;
      background: rgba(255, 253, 249, 0.96);
      color: #322942;
      border: 2.5px solid #322942;
      border-radius: 16px;
      padding: 8px 12px;
      font-size: 13px;
      font-weight: 900;
      line-height: 1.32;
      text-align: center;
      word-break: keep-all;
      box-shadow: -4px 5px 0 rgba(50, 41, 66, 0.84);
      transition: background-color 0.16s ease, border-color 0.16s ease;
    }
    .vn-float-choice:hover .vn-float-label-pill {
      background: #F0FAF7;
      border-color: #1FAB95;
    }

    /* 클릭 시 풍선처럼 '퐁!' 하고 터지는 연출 + 나머지 선택지 부드럽게 소멸 */
    .vn-float-choice-wrap.is-bursting {
      pointer-events: none;
      z-index: 25;
    }
    .vn-float-choice-wrap.is-bursting .vn-float-pop {
      animation: vnChoiceBurst 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;
    }
    .vn-float-choice-wrap.is-dismissing {
      pointer-events: none;
    }
    .vn-float-choice-wrap.is-dismissing .vn-float-pop {
      animation: vnChoiceDismiss 0.22s ease forwards !important;
    }
    @keyframes vnChoiceBurst {
      0%   { opacity: 1; transform: scale(1); }
      38%  { opacity: 1; transform: scale(1.42) rotate(4deg); filter: brightness(1.16); }
      100% { opacity: 0; transform: scale(0.05) rotate(-8deg); filter: brightness(1.3); }
    }
    @keyframes vnChoiceDismiss {
      0%   { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(0.35); }
    }

    .vn-pop-particle {
      position: absolute;
      pointer-events: none;
      animation: vnPopParticleFly 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes vnPopParticleFly {
      0%   { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.2) rotate(140deg); }
    }
    .vn-pop-ring {
      position: absolute;
      width: 74px;
      height: 74px;
      border-radius: 50%;
      border: 4px solid #8F1346;
      pointer-events: none;
      animation: vnPopRingExpand 0.40s ease-out forwards;
    }
    .vn-pop-ring.shape-square { border-radius: 16px; }
    @keyframes vnPopRingExpand {
      0%   { opacity: 0.95; transform: translate(-50%, -50%) scale(0.65); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(2.05); }
    }

    /* 하단 대화창 (가로 84% · 밝은 크림/오프화이트 · 좌측 상단 이름표 · 우측 하단 ▶ 인디케이터) */
    .vn-dialogue-shell {
      position: absolute;
      left: 50%;
      bottom: 18px;
      transform: translateX(-50%);
      width: 84%;
      min-height: 162px;
      z-index: 12;
      cursor: pointer;
    }
    .vn-speaker-tab {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-left: 24px;
      margin-bottom: -14px;
      padding: 8px 22px;
      border-radius: 16px 16px 8px 8px;
      border: 3px solid #322942;
      background: #8F1346;
      color: #FFFFFF;
      font-size: 15.5px;
      font-weight: 900;
      box-shadow: -4px 4px 0 rgba(50, 41, 66, 0.84);
      z-index: 14;
    }
    .vn-speaker-tab.is-system { background: #117EAD; }
    .vn-dialogue-box {
      position: relative;
      background: rgba(255, 253, 249, 0.98);
      border: 3px solid #322942;
      border-radius: 24px;
      padding: 24px 30px 20px;
      min-height: 138px;
      box-shadow: -7px 9px 0 rgba(50, 41, 66, 0.86);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      z-index: 13;
    }
    .vn-dialogue-text {
      font-size: 18.5px;
      font-weight: 800;
      line-height: 1.56;
      color: #322942;
      word-break: keep-all;
      min-height: 56px;
    }
    .vn-dialogue-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      font-weight: 800;
      color: #5B506D;
    }
    .vn-next-arrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #8F1346;
      font-size: 14px;
      font-weight: 900;
      animation: vnArrowBob 0.9s infinite ease-in-out;
    }
    @keyframes vnArrowBob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(3px); }
    }

    /* 최종 5단계 호감도 결과 카드 */
    .vn-result-overlay {
      position: absolute;
      inset: 0;
      background: rgba(50, 41, 66, 0.56);
      backdrop-filter: blur(5px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 25;
      animation: worldFadeUp 0.28s ease;
    }
    .vn-result-card {
      width: min(490px, 94%);
      background: #FFFDF9;
      border: 3px solid #322942;
      border-radius: 28px;
      padding: 28px 26px;
      box-shadow: -8px 10px 0 rgba(50, 41, 66, 0.88);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    @media (max-width: 960px) {
      .world-hub-layout,
      .world-studio-layout,
      .battle-controls-row {
        grid-template-columns: 1fr;
      }
      .world-styling-split {
        flex-direction: column;
        height: auto;
      }
      .styling-stage-col {
        flex: none;
        min-height: 360px;
      }
      .styling-thumb-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .world-battle-stage-shell {
        aspect-ratio: auto;
        max-height: none;
      }
      .battle-arena { min-height: 360px; }
      .battle-slot-player { width: 320px; height: 320px; bottom: -105px; }
      .battle-canvas-player { width: 310px; height: 310px; }
      .battle-platform-player { bottom: 108px; width: 250px; height: 64px; }
      .battle-status-rival, .battle-status-player { width: 265px; }
      .battle-cmd-inner { grid-template-columns: 1fr; }
      .vn-date-stage {
        aspect-ratio: auto;
        min-height: 580px;
      }
      .vn-char-slot {
        width: 100%;
        top: 56px;
        bottom: 12px;
        height: auto;
      }
      .vn-char-canvas { width: 100%; height: 100%; max-width: 640px; }
      .vn-float-choice-wrap { width: 175px; }
      .vn-float-choice-wrap.pos-0 { left: 10px; top: 68px; }
      .vn-float-choice-wrap.pos-1 { right: 10px; top: 64px; }
      .vn-float-choice-wrap.pos-2 { right: 10px; bottom: 205px; }
      .vn-float-shape-orb { width: 62px; height: 62px; }
      .vn-float-label-pill { font-size: 11.5px; padding: 6px 8px; }
      .vn-dialogue-shell {
        position: relative;
        left: auto;
        bottom: auto;
        transform: none;
        width: 92%;
        margin: 0 auto 14px;
      }
      .world-mode-card[data-mode="makeup"] { margin-left: 0; margin-top: -16px; }
      .world-mode-card[data-mode="date"] { margin-top: -16px; }
    }
  </style>
</head>
<body>

  <!-- =========================================================================
       0. 오프닝 시퀀스: 18초 Three.js + GSAP 스토리보드 애니메이션 (Scenes 1–8)
       ========================================================================= -->
  <div id="splashScreen" class="splash-overlay">
    <div id="splashThreeWrap" class="splash-three-wrap" aria-label="18초 3D 오프닝 시퀀스"></div>

    <div class="splash-topline">
      MONGMONG-ISM
      <span class="sl-sub">DOMAIN · Mongstyle · 2D FRAME → 3D WORLD</span>
      <span class="sl-count" id="splashCounter">SCENE 01/08 · 00:00</span>
      <div class="opening-progress-track"><div class="opening-progress-fill" id="openingProgressFill"></div></div>
    </div>

    <!-- Scene 1 & Scene 4 말풍선 -->
    <div id="openingBubble" class="opening-bubble">
      <span class="opening-bubble-badge" id="openingBubbleTag">2D</span>
      <span id="openingBubbleText">Let me go ㅠㅠ</span>
    </div>

    <!-- Scene 2 마우스 커서 & Click FX -->
    <div id="openingCursor" class="opening-cursor" aria-hidden="true">
      <svg viewBox="0 0 36 36" width="44" height="44">
        <polygon points="4,3 30,17 18,20 13,32" fill="#FAF7F2" stroke="#322942" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    </div>
    <div id="openingClickRing" class="opening-click-ring" aria-hidden="true"></div>
    <div id="openingClickText" class="opening-click-text" aria-hidden="true">Click!</div>

    <!-- Scene 3 유리 금(Crack) SVG -->
    <svg id="openingCrackSvg" class="opening-crack-svg" viewBox="0 0 340 340" aria-hidden="true">
      <polyline points="170,170 136,118 96,72 62,38" fill="none" stroke="#322942" stroke-width="4" stroke-linecap="round"/>
      <polyline points="170,170 214,128 260,96 302,64" fill="none" stroke="#322942" stroke-width="3.5" stroke-linecap="round"/>
      <polyline points="170,170 116,192 64,228 24,256" fill="none" stroke="#322942" stroke-width="3.5" stroke-linecap="round"/>
      <polyline points="170,170 202,226 248,274 282,312" fill="none" stroke="#322942" stroke-width="4" stroke-linecap="round"/>
      <polyline points="170,170 162,92 178,24" fill="none" stroke="#FAF7F2" stroke-width="2" stroke-linecap="round"/>
      <polyline points="170,170 245,176 312,188" fill="none" stroke="#FAF7F2" stroke-width="2" stroke-linecap="round"/>
    </svg>

    <!-- Scene 8 하이 앵글 엔딩 타이틀 & 입장 버튼 -->
    <div id="openingEndingStage" class="opening-ending-stage">
      <div class="opening-end-title-box">
        <div class="opening-end-title">
          <span id="openingTypedTitle"></span><span class="opening-type-caret"></span>
        </div>
        <div class="opening-end-sub">Mong-style</div>
      </div>

      <nav id="splashStack" class="opening-enter-orbs" aria-label="메인 메뉴">
        <button id="btnEnterAtelier" class="orb orb-a" type="button" data-dest="studio" onclick="dismissSplashScreen('studio', event)" aria-label="몽몽 아틀리에 입장">
          <span class="splash-menu-kicker">01 / CREATE</span>
          <span class="splash-menu-title">몽몽 아틀리에</span>
          <span class="splash-menu-desc">나만의 입체 캐릭터 만들기</span>
          <span class="orb-go">ENTER ↗</span>
        </button>

        <button id="btnEnter3DMuseum" class="orb orb-b" type="button" data-dest="3d" onclick="dismissSplashScreen('3d', event)" aria-label="3D 미술관 입장">
          <span class="splash-menu-kicker">02 / EXPLORE</span>
          <span class="splash-menu-title">3D 미술관</span>
          <span class="splash-menu-desc">전시된 내 작품 보기</span>
          <span class="orb-go">ENTER ↗</span>
        </button>
      </nav>
    </div>

    <!-- 우측 상단: 오프닝 8BIT 배경음악(BGM) ON/OFF 토글 -->
    <div class="opening-top-controls">
      <button id="btnAudioSplash" class="btn-opening-ctrl btn-audio-toggle" type="button" onclick="MongmongAudio.toggleMute()" title="배경음악(BGM) 켜기/끄기 (효과음은 유지)">🎵 BGM ON</button>
    </div>

    <!-- 우측 하단: MP4 저장 · 재생 중 Skip / 종료 후 Replay -->
    <div class="opening-corner-controls">
      <button id="btnDownloadMp4" class="btn-opening-ctrl splash-mp4" type="button" onclick="exportOpeningMP4()">🎬 MP4 저장</button>
      <button id="btnSkipSplash" class="btn-opening-ctrl splash-skip" type="button" onclick="dismissSplashScreen('studio', event)">Skip ↗</button>
      <button id="btnReplayEnd" class="btn-opening-ctrl splash-replay" type="button" onclick="replayIntroSequence()">↺ Replay</button>
    </div>
  </div>

  <!-- 메인 앱 셸 (인트로 -> 아틀리에/미술관 원형 확장 전환 대상) -->
  <div id="appMainShell" class="app-main-shell">

  <!-- 미술관 글로벌 내비게이션 바 -->
  <header class="museum-navbar">
    <div class="brand-wrap">
      <div class="brand-logo" aria-hidden="true">
        <span class="brand-logo-disc-main"></span>
        <span class="brand-logo-disc-mid"></span>
        <span class="brand-logo-disc-small"></span>
      </div>
      <div class="brand-name">MONGMONG-ISM</div>
      <div class="brand-sub"><span style="display:inline-flex;align-items:center;padding:2px 10px;border-radius:999px;background:#322942;color:#FAF7F2;font-size:11px;font-weight:900;letter-spacing:0.04em;margin-right:7px;">Mongstyle</span><span class="brand-tagline">3D 캐릭터 미술관</span></div>
    </div>
    <div class="nav-right-wrap">
      <button class="btn-replay-intro" type="button" onclick="replayIntroSequence()" title="오프닝 다시보기">
        ↺ 오프닝 다시보기
      </button>
      <nav class="nav-tabs">
        <button class="nav-tab-btn active" id="tabStudio" onclick="switchView('studio')">
          몽몽 아틀리에
        </button>
        <button class="nav-tab-btn" id="tab3DMuseum" onclick="switchView('3d');">
          살아있는 3D 미술관
          <span class="badge-3d" id="navArtCountBadge">0점 전시 중</span>
        </button>
      </nav>
      <button class="btn-replay-intro btn-audio-toggle" id="btnAudioNavbar" type="button" onclick="MongmongAudio.toggleMute()" title="배경음악(BGM) 켜기/끄기 (효과음은 유지)">
        🎵 BGM ON
      </button>
    </div>
  </header>

  <!-- 뷰포트 컨테이너 -->
  <div class="viewport-container">

    <!-- ─── 뷰 1: 몽몽 아틀리에 (연속 기하학 변형 3D 조형 크리에이터) ─── -->
    <section class="view-view studio-view active" id="viewStudio">

      <!-- 1. 중앙: 인터랙티브 3D 캐릭터 미리보기 (모든 단계에서 항상 중앙 유지 + 드래그 360° 회전) -->
      <div id="studioThreeContainer" title="드래그하여 360° 회전 · 스크롤하여 확대/축소"></div>
      <div class="studio-char-bubble" id="studioCharBubble" onclick="creatorEngine.triggerRandomSpeech()" title="클릭하면 다른 이야기를 들려줘요!">
        <span class="studio-bubble-badge" id="studioBubbleBadge">몽몽의 혼잣말</span>
        <span class="studio-bubble-text" id="studioBubbleText"></span>
      </div>

      <!-- 2. 주변부: 연속적으로 이동·변형하는 기하학 조형 클러스터 레이어 -->
      <div class="sculpt-perimeter-layer" id="sculptPerimeterLayer" aria-hidden="true">
        <!-- 좌상단 몽몽 아틀리에 조형 배지 (원형 겹침 + 80% 그림자 + 하이라이트) -->
        <div class="geo-cluster atelier-brand-sculpt">
          <div class="geo-disc sculpt-disc-main">몽몽<br>아틀리에</div>
          <div class="geo-disc sculpt-disc-sub1">3D</div>
          <div class="geo-disc sculpt-disc-sub2">×10+</div>
          <div class="sculpt-rule-capsule" id="stageRuleStatus">UNIT CIRCLE · OVERLAP 40–85% · LIGHT 135° · SHADOW 80%</div>
        </div>

        <!-- 단계 전환 시 부드럽게 재배치·후퇴·등장하는 주변 기하학 궤도 조형 (6개 영구 노드) -->
        <div class="geo-cluster orbital-bg-node" id="orbitNode0"></div>
        <div class="geo-cluster orbital-bg-node" id="orbitNode1"></div>
        <div class="geo-cluster orbital-bg-node" id="orbitNode2"></div>
        <div class="geo-cluster orbital-bg-node" id="orbitNode3"></div>
        <div class="geo-cluster orbital-bg-node" id="orbitNode4"></div>
        <div class="geo-cluster orbital-bg-node" id="orbitNode5"></div>
      </div>

      <!-- 좌측 주변부: 단계 이동 · 형태 재구성 · 새 캐릭터 입체 조형 버튼 (확대 & 고대비) -->
      <div class="left-sculpt-actions">
        <div class="left-sculpt-row">
          <button type="button" class="geo-disc" id="btnPrevStage" onclick="studioUI.prevStage()" style="width:88px;height:88px;background:#FFFDF9;color:#322942;border:2.5px solid #322942;font-size:15px;font-weight:900;z-index:3;">‹ 이전</button>
          <button type="button" class="geo-disc" id="btnNextStage" onclick="studioUI.nextStage()" style="width:100px;height:100px;background:#8F1346;border:2.5px solid #322942;margin-left:-10px;font-size:16.5px;font-weight:900;z-index:4;">다음 ›</button>
          <button type="button" class="geo-square" id="btnReconstruct" onclick="studioUI.reconstruct()" style="width:82px;height:82px;background:#117EAD;border:2.5px solid #322942;margin-left:6px;margin-top:20px;font-size:13.5px;font-weight:900;z-index:2;">↻ 재구성</button>
        </div>
        <div class="left-sculpt-row" style="padding-left:20px;">
          <button type="button" class="geo-disc" id="btnResetCameraStudio" onclick="if(typeof creatorEngine !== 'undefined') creatorEngine.resetCamera()" style="width:78px;height:78px;background:#FFFDF9;color:#322942;border:2.5px solid #322942;font-size:13.5px;font-weight:900;z-index:2;">정면뷰</button>
          <button type="button" class="geo-disc" id="btnNewCharTop" onclick="resetForNewCharacter()" style="width:84px;height:84px;background:#1FAB95;color:#FFFFFF;border:2.5px solid #322942;margin-left:-8px;font-size:14px;font-weight:900;z-index:3;">＋ 신규</button>
        </div>
      </div>

      <!-- 좌하단: 저장된 사용자 캐릭터 소장품 겹침 원형 드로어 -->
      <div class="collection-orb-drawer">
        <div class="collection-chips-float" id="studioCollectionChips"></div>
        <div style="display:flex;align-items:center;">
          <button type="button" class="geo-disc" id="btnToggleCollectionDrawer" onclick="studioUI.toggleCollectionDrawer()" style="width:94px;height:94px;background:#FFFDF9;color:#322942;border:2.5px solid #322942;font-size:14.5px;font-weight:900;z-index:3;">
            소장품<span id="studioArtCountBadge" style="font-size:12.5px;color:#8F1346;font-weight:900;">0점</span>
          </button>
          <button type="button" class="geo-disc" id="btnGoTo3D" onclick="switchView('3d')" style="width:88px;height:88px;background:#117EAD;border:2.5px solid #322942;margin-left:-12px;font-size:14px;font-weight:900;z-index:4;">
            3D관 ↗
          </button>
        </div>
      </div>

      <!-- 3. 오른쪽: 5단계 세부 조형 조작 영역 (전환 시 기존 요소 뒤로 후퇴 · 새 요소 전진) -->
      <div class="sculpt-right-dock" id="sculptRightDock">

        <!-- ── STAGE 1: 단위 요소 크기 (UNIT ELEMENT SIZE) ── -->
        <div class="stage-panel-sculpt is-active-stage" data-stage="1">
          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span> 1단계 · 단위 요소 크기 &amp; 기본 조형</div>
            <div class="sculpt-btn-cluster overlap-row" id="shapeSelector">
              <button type="button" class="geo-disc active-node" data-shape="circle" style="width:94px;height:94px;background:#8F1346;font-size:16px;font-weight:900;z-index:3;">○ 원</button>
              <button type="button" class="geo-square" data-shape="square" style="width:90px;height:90px;background:#117EAD;font-size:15px;font-weight:900;z-index:2;">□ 사각</button>
              <button type="button" class="geo-tri-btn" data-shape="triangle" style="width:100px;height:94px;z-index:1;">
                <svg viewBox="0 0 64 58" width="100" height="94"><polygon points="32,3 61,55 3,55" fill="#1FAB95"/><circle cx="32" cy="18" r="3.4" fill="#FFFFFF"/><text x="32" y="45" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="900">△ 삼각</text></svg>
              </button>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="geo-slider-wrap" data-slider="unitScale" data-min="0.45" data-max="1.75" data-step="0.05" data-val="1.0">
              <div class="geo-slider-head"><span>기본 요소 크기</span><b id="valUnitScale">1.00x (100%)</b></div>
              <div class="geo-slider-track"><div class="geo-slider-discs"></div><div class="geo-slider-knob"></div></div>
            </div>
            <div class="geo-slider-wrap" data-slider="sizeVariance" data-min="0.30" data-max="1.15" data-step="0.05" data-val="0.85">
              <div class="geo-slider-head"><span>반복 크기 편차 (30–115%)</span><b id="valSizeVariance">85%</b></div>
              <div class="geo-slider-track"><div class="geo-slider-discs"></div><div class="geo-slider-knob" style="border-radius:4px;background:#117EAD;"></div></div>
            </div>
          </div>
        </div>

        <!-- ── STAGE 2: 빛의 방향 및 캐릭터 밀도 (LIGHT DIRECTION & DENSITY) ── -->
        <div class="stage-panel-sculpt is-future-stage" data-stage="2">
          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#E7BEAC;"></span> 2단계 · 빛 방향 다이얼 &amp; 그림자</div>
            <div style="display:flex;align-items:center;gap:14px;">
              <div class="sculpt-btn-cluster" style="flex-direction:column;gap:8px;">
                <button type="button" class="geo-disc btn-light active-node" data-angle="135" style="width:60px;height:60px;background:#322942;font-size:16px;font-weight:900;">↖</button>
                <button type="button" class="geo-disc btn-light" data-angle="45" style="width:60px;height:60px;background:#322942;font-size:16px;font-weight:900;">↗</button>
              </div>
              <div class="light-dial-sculpt" id="lightDialSculpt" title="드래그하여 빛 방향 회전">
                <div class="light-dial-inner"><span id="angleDisplay">135°</span><span style="font-size:9px;opacity:0.75;">LIGHT</span></div>
                <div class="light-dial-sun" id="lightDialSun"></div>
              </div>
              <div class="sculpt-btn-cluster" style="flex-direction:column;gap:8px;">
                <button type="button" class="geo-disc btn-light" data-angle="225" style="width:60px;height:60px;background:#322942;font-size:16px;font-weight:900;">↙</button>
                <button type="button" class="geo-disc btn-light" data-angle="315" style="width:60px;height:60px;background:#322942;font-size:16px;font-weight:900;">↘</button>
              </div>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="geo-slider-wrap" data-slider="density" data-min="0.6" data-max="1.6" data-step="0.1" data-val="1.0">
              <div class="geo-slider-head"><span>요소 밀도 &amp; 반복수</span><b id="valDensity">100%</b></div>
              <div class="geo-slider-track"><div class="geo-slider-discs"></div><div class="geo-slider-knob" style="background:#1FAB95;"></div></div>
            </div>
            <div class="sculpt-btn-cluster overlap-row" id="distributionSelector">
              <button type="button" class="geo-disc active-node" data-dist="top" style="width:92px;height:92px;background:#8F1346;font-size:13px;font-weight:900;z-index:4;line-height:1.25;">자신감<br>+120%상부</button>
              <button type="button" class="geo-disc" data-dist="bottom" style="width:92px;height:92px;background:#322942;font-size:13px;font-weight:900;z-index:3;line-height:1.25;">무기력<br>+120%하부</button>
              <button type="button" class="geo-square" data-dist="balanced" style="width:82px;height:82px;background:#117EAD;font-size:13.5px;font-weight:900;z-index:2;">균형배치</button>
              <button type="button" class="geo-disc" data-dist="wings" style="width:82px;height:82px;background:#1FAB95;font-size:13.5px;font-weight:900;z-index:1;">날개확산</button>
            </div>
          </div>
        </div>

        <!-- ── STAGE 3: 캐릭터 색상 (CHARACTER COLOR) ── -->
        <div class="stage-panel-sculpt is-future-stage" data-stage="3">
          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span> 3단계 · 컬러 팔레트 프리셋 (6종)</div>
            <div class="sculpt-btn-cluster overlap-row" id="palettePresetRow" style="flex-wrap:wrap;justify-content:flex-end;">
              <button type="button" class="palette-preset-btn active-node" data-theme="spatialbook" style="background:conic-gradient(#8F1346 0 72deg,#E7BEAC 72deg 144deg,#1FAB95 144deg 216deg,#322942 216deg 288deg,#117EAD 288deg 360deg);z-index:6;" title="몽몽 기본 5색"><span class="palette-preset-label">몽몽기본</span></button>
              <button type="button" class="palette-preset-btn" data-theme="sunset_pop" style="background:conic-gradient(#FF595E 0 72deg,#FFCA3A 72deg 144deg,#8AC926 144deg 216deg,#1982C4 216deg 288deg,#6A4C93 288deg 360deg);z-index:5;" title="선셋 팝 5색"><span class="palette-preset-label">선셋팝</span></button>
              <button type="button" class="palette-preset-btn" data-theme="pastel_candy" style="background:conic-gradient(#FF99C8 0 72deg,#FCF6BD 72deg 144deg,#D0F4DE 144deg 216deg,#A9DEF9 216deg 288deg,#E4C1F9 288deg 360deg);z-index:4;" title="파스텔 캔디 5색"><span class="palette-preset-label">파스텔</span></button>
              <button type="button" class="palette-preset-btn" data-theme="cyber_mint" style="background:conic-gradient(#00F5D4 0 72deg,#00BBF9 72deg 144deg,#FEE440 144deg 216deg,#F15BB5 216deg 288deg,#9B5DE5 288deg 360deg);z-index:3;" title="네온 아케이드 5색"><span class="palette-preset-label">네온팝</span></button>
              <button type="button" class="palette-preset-btn" data-theme="terracotta" style="background:conic-gradient(#E07A5F 0 72deg,#F2CC8F 72deg 144deg,#81B29A 144deg 216deg,#3D405B 216deg 288deg,#F4F1DE 288deg 360deg);z-index:2;" title="어스 테라코타 5색"><span class="palette-preset-label">테라코타</span></button>
              <button type="button" class="palette-preset-btn" data-theme="midnight_berry" style="background:conic-gradient(#F72585 0 72deg,#7209B7 72deg 144deg,#3A0CA3 144deg 216deg,#4361EE 216deg 288deg,#4CC9F0 288deg 360deg);z-index:1;" title="미드나잇 베리 5색"><span class="palette-preset-label">베리나잇</span></button>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#117EAD;"></span> 5색 개별 페인트 스와치 (클릭 선택)</div>
            <div class="sculpt-btn-cluster overlap-row" id="stage2SwatchRow">
              <button type="button" class="geo-disc active-node" data-paint="#8F1346" style="width:80px;height:80px;background:#8F1346;border:2px solid #322942;font-size:11.5px;font-weight:900;z-index:5;">#8F1346</button>
              <button type="button" class="geo-disc" data-paint="#E7BEAC" style="width:76px;height:76px;background:#E7BEAC;color:#322942;border:2px solid #322942;font-size:11.5px;font-weight:900;z-index:4;">#E7BEAC</button>
              <button type="button" class="geo-disc" data-paint="#1FAB95" style="width:76px;height:76px;background:#1FAB95;border:2px solid #322942;font-size:11.5px;font-weight:900;z-index:3;">#1FAB95</button>
              <button type="button" class="geo-disc" data-paint="#322942" style="width:76px;height:76px;background:#322942;border:2px solid #322942;font-size:11.5px;font-weight:900;z-index:2;">#322942</button>
              <button type="button" class="geo-disc" data-paint="#117EAD" style="width:76px;height:76px;background:#117EAD;border:2px solid #322942;font-size:11.5px;font-weight:900;z-index:1;">#117EAD</button>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#1FAB95;"></span> 적용 대상 (개별 단위 직접 클릭 가능)</div>
            <div class="sculpt-btn-cluster overlap-row" id="paintTargetRow">
              <button type="button" class="geo-square active-node" data-target="unit" style="width:94px;height:72px;background:#8F1346;font-size:13px;font-weight:900;z-index:6;">🎯 개별클릭</button>
              <button type="button" class="geo-disc" data-target="head" style="width:72px;height:72px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:5;">머리</button>
              <button type="button" class="geo-disc" data-target="torso" style="width:72px;height:72px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:4;">몸통</button>
              <button type="button" class="geo-disc" data-target="arms" style="width:72px;height:72px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:3;">양팔</button>
              <button type="button" class="geo-disc" data-target="tail" style="width:72px;height:72px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:2;">꼬리</button>
              <button type="button" class="geo-disc" data-target="all" style="width:78px;height:78px;background:#117EAD;font-size:13px;font-weight:900;z-index:1;">전체mix</button>
            </div>
          </div>
        </div>

        <!-- ── STAGE 4: 이목구비 및 표정 (FACIAL FEATURES & EXPRESSIONS) ── -->
        <div class="stage-panel-sculpt is-future-stage" data-stage="4">
          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#1FAB95;"></span> 4단계 · 표정 프리셋</div>
            <div class="sculpt-btn-cluster overlap-row" id="moodPresetSelector">
              <button type="button" class="geo-disc active-node" data-mood="happy" style="width:84px;height:84px;background:#8F1346;font-size:13.5px;font-weight:900;z-index:5;">행복함</button>
              <button type="button" class="geo-disc" data-mood="surprised" style="width:80px;height:80px;background:#117EAD;font-size:13.5px;font-weight:900;z-index:4;">놀람</button>
              <button type="button" class="geo-disc" data-mood="sleepy" style="width:80px;height:80px;background:#322942;font-size:13.5px;font-weight:900;z-index:3;">졸림</button>
              <button type="button" class="geo-disc" data-mood="confident" style="width:84px;height:84px;background:#1FAB95;font-size:13.5px;font-weight:900;z-index:2;">자신감</button>
              <button type="button" class="geo-square" data-mood="neutral" style="width:78px;height:78px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13.5px;font-weight:900;z-index:1;">무표정</button>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="sculpt-btn-cluster overlap-row" id="eyeSelector">
              <button type="button" class="geo-disc active-node" data-eye="cartoon" style="width:78px;height:78px;background:#322942;font-size:12.5px;font-weight:900;z-index:4;">비대칭눈</button>
              <button type="button" class="geo-disc" data-eye="dreamy" style="width:74px;height:74px;background:#322942;font-size:12.5px;font-weight:900;z-index:3;">반감김</button>
              <button type="button" class="geo-square" data-eye="cubist" style="width:74px;height:74px;background:#322942;font-size:12.5px;font-weight:900;z-index:2;">오드아이</button>
              <button type="button" class="geo-disc" data-eye="sparkle" style="width:74px;height:74px;background:#322942;font-size:12.5px;font-weight:900;z-index:1;">별빛</button>
            </div>
            <div class="sculpt-btn-cluster overlap-row" id="mouthSelector">
              <button type="button" class="geo-disc active-node" data-mouth="smile" style="width:74px;height:74px;background:#117EAD;font-size:12.5px;font-weight:900;z-index:4;">미소</button>
              <button type="button" class="geo-disc" data-mouth="surprised" style="width:74px;height:74px;background:#117EAD;font-size:12.5px;font-weight:900;z-index:3;">감탄</button>
              <button type="button" class="geo-square" data-mouth="zigzag" style="width:74px;height:74px;background:#117EAD;font-size:12.5px;font-weight:900;z-index:2;">지그재그</button>
              <button type="button" class="geo-disc" data-mouth="blush" style="width:74px;height:74px;background:#117EAD;font-size:12.5px;font-weight:900;z-index:1;">볼터치</button>
            </div>
            <div class="geo-slider-wrap" data-slider="eyeSpacing" data-min="0.6" data-max="1.7" data-step="0.05" data-val="1.0">
              <div class="geo-slider-head"><span>눈 간격</span><b id="valEyeSpacing">100%</b></div>
              <div class="geo-slider-track"><div class="geo-slider-discs"></div><div class="geo-slider-knob"></div></div>
            </div>
            <div class="geo-slider-wrap" data-slider="faceScale" data-min="0.65" data-max="1.65" data-step="0.05" data-val="1.0">
              <div class="geo-slider-head"><span>표정 크기</span><b id="valFaceScale">100%</b></div>
              <div class="geo-slider-track"><div class="geo-slider-discs"></div><div class="geo-slider-knob" style="background:#1FAB95;"></div></div>
            </div>
          </div>
        </div>

        <!-- ── STAGE 5: 액자 및 전시 출력 (FRAME & EXHIBITION OUTPUT) ── -->
        <div class="stage-panel-sculpt is-future-stage" data-stage="5">
          <div class="sculpt-control-cluster">
            <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span> 5단계 · 가상 액자 &amp; 전시 출력</div>
            <div class="sculpt-btn-cluster overlap-row" id="frameSelector">
              <button type="button" class="geo-square active-node" data-frame="gold" style="width:80px;height:80px;background:#E7BEAC;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:5;">골드액자</button>
              <button type="button" class="geo-square" data-frame="crimson" style="width:80px;height:80px;background:#8F1346;border:2px solid #322942;font-size:13px;font-weight:900;z-index:4;">크림슨</button>
              <button type="button" class="geo-square" data-frame="blue" style="width:80px;height:80px;background:#117EAD;border:2px solid #322942;font-size:13px;font-weight:900;z-index:3;">세룰리안</button>
              <button type="button" class="geo-square" data-frame="dark" style="width:80px;height:80px;background:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:2;">플럼블랙</button>
              <button type="button" class="geo-disc" data-frame="none" style="width:74px;height:74px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:1;">무테</button>
            </div>
            <div class="sculpt-btn-cluster overlap-row" id="initialActionSelector">
              <button type="button" class="geo-disc active-node" data-action="flying" style="width:78px;height:78px;background:#117EAD;border:2px solid #322942;font-size:13px;font-weight:900;z-index:3;">🕊️ 비행</button>
              <button type="button" class="geo-disc" data-action="eating" style="width:78px;height:78px;background:#FFFDF9;color:#322942;border:2px solid #322942;font-size:13px;font-weight:900;z-index:2;">🍰 간식</button>
              <button type="button" class="geo-disc" data-action="dancing" style="width:78px;height:78px;background:#1FAB95;border:2px solid #322942;font-size:13px;font-weight:900;z-index:1;">✨ 댄스</button>
            </div>
          </div>

          <div class="sculpt-control-cluster">
            <div class="sculpt-meta-inputs">
              <input type="text" class="input-field" id="inputTitle" placeholder="캐릭터 작품명" value="새벽의 몽상가 No. 01">
              <input type="text" class="input-field" id="inputArtist" placeholder="작가명" value="Jeong-Soyoon">
              <input type="text" class="input-field" id="inputNotes" placeholder="작품 설명 (예: 5색 기하 조형)" value="5색 기하 조형 인스톨레이션">
            </div>
            <div class="sculpt-btn-cluster overlap-row">
              <button type="button" class="geo-disc" id="btnSaveArtwork" onclick="handleSaveArtworkFromStudio()" style="width:104px;height:104px;background:#8F1346;font-size:13px;font-weight:900;z-index:4;text-align:center;line-height:1.25;">💾<br>미술관저장</button>
              <button type="button" class="geo-disc" id="btnSaveAndEnter3D" onclick="handlePopoutFromStudio()" style="width:96px;height:96px;background:#1FAB95;font-size:13px;font-weight:900;z-index:3;text-align:center;line-height:1.25;">🏛️<br>전시입장</button>
              <button type="button" class="geo-square" id="btnExportPNG" onclick="studioUI.exportPNG()" style="width:82px;height:82px;background:#117EAD;font-size:12px;font-weight:900;z-index:2;text-align:center;">🖼️<br>PNG</button>
              <button type="button" class="geo-disc" id="btnExportJSON" onclick="studioUI.exportJSON()" style="width:74px;height:74px;background:#322942;font-size:12px;font-weight:900;z-index:1;">JSON</button>
            </div>
          </div>
        </div>

      </div>

      <!-- 4. 하단 중앙: 반원 아치형 레트로 로터리 다이얼 내비게이션 (01~05 단계) -->
      <nav class="sculpt-stage-bar" id="sculptStageBar" aria-label="캐릭터 제작 5단계 로터리 다이얼">
        <div class="rotary-dial-stage">
          <svg class="rotary-top-notch" viewBox="0 0 24 16" aria-hidden="true">
            <polygon points="12,15 2,2 22,2" fill="#8F1346" stroke="#322942" stroke-width="2.5" stroke-linejoin="round"/>
          </svg>
          <div class="rotary-wheel-disc" id="rotaryWheelDisc" title="클릭 · 휠 · 드래그로 단계 다이얼을 돌려보세요">
            <div class="rotary-wheel-track-ring" aria-hidden="true"></div>
            <div class="rotary-wheel-rotor" id="rotaryWheelRotor" style="--dial-rot:38deg;">
              <button type="button" class="stage-step-btn rotary-hole-btn active" data-step="1" style="--slot-angle:-38deg;" onclick="studioUI.setStage(1)" aria-label="01 단위 요소 크기">
                <span class="rotary-hole-face">01</span>
              </button>
              <button type="button" class="stage-step-btn rotary-hole-btn" data-step="2" style="--slot-angle:-19deg;" onclick="studioUI.setStage(2)" aria-label="02 빛 방향 &amp; 밀도">
                <span class="rotary-hole-face">02</span>
              </button>
              <button type="button" class="stage-step-btn rotary-hole-btn" data-step="3" style="--slot-angle:0deg;" onclick="studioUI.setStage(3)" aria-label="03 캐릭터 색상">
                <span class="rotary-hole-face">03</span>
              </button>
              <button type="button" class="stage-step-btn rotary-hole-btn" data-step="4" style="--slot-angle:19deg;" onclick="studioUI.setStage(4)" aria-label="04 이목구비 &amp; 표정">
                <span class="rotary-hole-face">04</span>
              </button>
              <button type="button" class="stage-step-btn rotary-hole-btn" data-step="5" style="--slot-angle:38deg;" onclick="studioUI.setStage(5)" aria-label="05 액자 &amp; 전시 출력">
                <span class="rotary-hole-face">05</span>
              </button>
            </div>
          </div>
          <div class="rotary-center-hub" id="rotaryCenterHub">
            <span class="rotary-hub-badge" id="rotaryHubBadge">01 / 05 STEP</span>
            <span class="rotary-hub-k" id="rotaryHubK">단위 요소 크기</span>
            <span class="rotary-hub-e" id="rotaryHubE">UNIT SIZE</span>
          </div>
        </div>
      </nav>
    </section>

    <!-- ─── 뷰 2: 거대한 입체 책(Giant Spatial Book) 3D 가상 미술관 (7규칙 조형 UI) ─── -->
    <section class="view-view museum-3d-view" id="view3DMuseum">
      <!-- 배경 기하학 궤도 조형 레이어 -->
      <div class="museum-sculpt-bg" aria-hidden="true">
        <div class="museum-orbit-node" style="right:42px;top:24px;">
          <div class="geo-disc" style="width:74px;height:74px;background:#E7BEAC;cursor:default;"></div>
          <div class="geo-disc" style="width:44px;height:44px;background:#1FAB95;margin-left:-18px;margin-top:26px;cursor:default;"></div>
        </div>
        <div class="museum-orbit-node" style="left:28px;bottom:84px;">
          <div class="geo-square" style="width:58px;height:58px;background:#117EAD;cursor:default;"></div>
          <div class="geo-disc" style="width:36px;height:36px;background:#8F1346;margin-left:-14px;margin-top:22px;cursor:default;"></div>
        </div>
        <div class="museum-orbit-node" style="right:36px;bottom:92px;">
          <div class="geo-disc" style="width:62px;height:62px;background:#8F1346;cursor:default;"></div>
          <div class="geo-disc" style="width:34px;height:34px;background:#322942;margin-left:-14px;cursor:default;"></div>
        </div>
      </div>

      <div class="hud-3d-controls">
        <div class="hud-button-row">
          <button class="geo-disc hud-sculpt-btn" id="btnBackToStudioFrom3D" onclick="switchView('studio')" style="width:84px;height:84px;background:#FFFDF9;color:#322942;font-size:13px;z-index:6;">
            ←<br>아틀리에
          </button>
          <button class="geo-disc hud-sculpt-btn btn-popout" id="btnPopout3D" onclick="if(typeof threeEngine !== 'undefined') threeEngine.togglePopout()" style="width:94px;height:94px;background:#8F1346;color:#FFFFFF;font-size:14px;z-index:7;">
            ✨<br>깨우기
          </button>
          <button class="geo-square hud-sculpt-btn" id="btnToggleStack" onclick="if(typeof threeEngine !== 'undefined') threeEngine.toggleStackMode()" style="width:82px;height:82px;background:#FFFDF9;color:#322942;font-size:13px;z-index:5;">
            📖<br>서가펼침
          </button>
          <button class="geo-disc hud-sculpt-btn" id="btnWideView3D" onclick="if(typeof threeEngine !== 'undefined') threeEngine.viewWideHall()" style="width:82px;height:82px;background:#FFFDF9;color:#322942;font-size:13px;z-index:4;">
            🏛️<br>깊은책
          </button>
          <button class="geo-disc hud-sculpt-btn" id="btnResetCamera3D" onclick="if(typeof threeEngine !== 'undefined') threeEngine.resetCamera()" style="width:78px;height:78px;background:#FFFDF9;color:#322942;font-size:13px;z-index:3;">
            ▶<br>정면뷰
          </button>
          <button class="geo-square hud-sculpt-btn" id="btnDeleteFrame3D" onclick="if(typeof threeEngine !== 'undefined') threeEngine.deleteCurrentArtwork()" style="width:74px;height:74px;background:#FFFDF9;color:#8F1346;font-size:13px;z-index:2;">
            🗑️<br>삭제
          </button>
        </div>

        <div class="action-hud-group">
          <span class="sculpt-tag-pill"><span class="tag-dot" style="background:#8F1346;"></span>조형 동작</span>
          <button class="btn-chip active" id="btnActionFly" data-action="flying" onclick="if(typeof threeEngine !== 'undefined') threeEngine.setAction('flying')">🕊️<br>날기</button>
          <button class="btn-chip" id="btnActionEat" data-action="eating" onclick="if(typeof threeEngine !== 'undefined') threeEngine.setAction('eating')">🍰<br>냠냠</button>
          <button class="btn-chip" id="btnActionDance" data-action="dancing" onclick="if(typeof threeEngine !== 'undefined') threeEngine.setAction('dancing')">✨<br>댄스</button>
        </div>
      </div>

      <div id="hudStackHint" class="hud-stack-hint">
        <span>📖 캐릭터를 1번 클릭하면 입체로 튀어나오고, 한 번 더 클릭하면 MONGMONG WORLD로 입장합니다!</span>
      </div>

      <div id="threeCanvasContainer"></div>

      <!-- 사용자 작품이 0개일 때 안내 조형 오버레이 -->
      <div class="empty-museum-overlay" id="emptyMuseumOverlay">
        <div class="empty-museum-sculpt">
          <div style="display:flex;align-items:center;">
            <div class="geo-disc" style="width:102px;height:102px;background:#8F1346;cursor:default;font-size:13px;font-weight:900;text-align:center;line-height:1.3;">빈 전시<br>페이지</div>
            <div class="geo-disc" style="width:84px;height:84px;background:#FFFDF9;color:#322942;border:2.5px solid #322942;margin-left:-16px;cursor:default;font-size:12px;font-weight:900;text-align:center;line-height:1.25;">사용자<br>캐릭터만</div>
          </div>
          <div class="sculpt-tag-pill">몽몽 아틀리에에서 만든 내 캐릭터만 3D 미술관에 전시됩니다</div>
          <button type="button" class="geo-disc" onclick="switchView('studio')" style="width:98px;height:98px;background:#117EAD;border:2.5px solid #322942;font-size:13px;font-weight:900;text-align:center;line-height:1.28;">몽몽 아틀리에<br>이동 ↗</button>
        </div>
      </div>

      <div class="museum-gallery-dock" id="museumGalleryDock">
        <button class="dock-btn-nav" id="btnPrevArtwork" onclick="if(typeof threeEngine !== 'undefined') threeEngine.prevArtwork()">‹</button>
        <div class="dock-art-cards" id="dockArtCards"></div>
        <button class="dock-btn-nav" id="btnNextArtwork" onclick="if(typeof threeEngine !== 'undefined') threeEngine.nextArtwork()">›</button>
        <button class="geo-disc" id="btnDockAddArtwork" onclick="switchView('studio'); resetForNewCharacter();" style="width:68px;height:68px;background:#8F1346;border:2.5px solid #322942;color:#FFF;font-size:12.5px;font-weight:900;margin-left:6px;line-height:1.15;text-align:center;">
          ＋<br>추가
        </button>
        <button class="geo-disc" id="btnDockDelete" onclick="if(typeof threeEngine !== 'undefined') threeEngine.deleteCurrentArtwork()" style="width:62px;height:62px;background:#FFFDF9;border:2.5px solid #322942;color:#8F1346;font-size:12.5px;font-weight:900;margin-left:-6px;line-height:1.15;text-align:center;">
          🗑️<br>삭제
        </button>
      </div>

      <div class="hud-instruction">
        <span class="key-pill">좌우 드래그</span> 책장 넘기기 ·
        <span class="key-pill">휠 스크롤</span> 깊은 페이지 ·
        <span class="key-pill">1차 클릭</span> 입체화 ·
        <span class="key-pill">2차 클릭</span> 놀이터
      </div>
    </section>

  </div>
  </div><!-- /#appMainShell -->

  <!-- =========================================================================
       3. MONGMONG WORLD — 입체화 시스템 기반 조형 UI & 독립 놀이공간
       ========================================================================= -->
  <div id="worldRevealRing" class="world-reveal-ring" aria-hidden="true"></div>

  <section id="viewMongmongWorld" class="world-shell" aria-label="MONGMONG WORLD 놀이공간">
    <div class="world-sculpt-orbits" aria-hidden="true">
      <div class="world-orbit-cluster" style="left:28px;top:92px;">
        <div class="geo-disc" style="width:82px;height:82px;background:#E7BEAC;cursor:default;"></div>
        <div class="geo-disc" style="width:46px;height:46px;background:#8F1346;margin-left:-18px;margin-top:34px;cursor:default;"></div>
      </div>
      <div class="world-orbit-cluster" style="right:42px;bottom:34px;">
        <div class="geo-square" style="width:70px;height:70px;background:#117EAD;cursor:default;"></div>
        <div class="geo-disc" style="width:44px;height:44px;background:#1FAB95;margin-left:-16px;margin-top:-28px;cursor:default;"></div>
      </div>
    </div>

    <header class="world-topbar">
      <div class="world-brand">
        <div class="world-brand-cluster" aria-hidden="true">
          <div class="geo-disc" style="width:72px;height:72px;background:#8F1346;font-size:15px;font-weight:900;cursor:default;">몽몽</div>
          <div class="geo-disc" style="width:60px;height:60px;background:#117EAD;margin-left:-12px;font-size:14px;font-weight:900;cursor:default;">월드</div>
          <div class="geo-disc" style="width:34px;height:34px;background:#1FAB95;margin-left:-9px;margin-top:24px;cursor:default;"></div>
        </div>
        <span class="world-sub-title" id="worldActiveTitle">나만의 몽몽이 놀이터</span>
      </div>
      <div class="world-nav-pills">
        <button type="button" class="world-nav-pill active" data-world-nav="hub" onclick="MongmongWorld.setMode('hub')" style="width:88px;height:88px;border-radius:50%;font-size:15px;z-index:6;">🏠<br>광장</button>
        <button type="button" class="world-nav-pill" data-world-nav="battle" onclick="MongmongWorld.setMode('battle')" style="width:88px;height:88px;border-radius:50%;font-size:15px;z-index:5;">⚔️<br>배틀</button>
        <button type="button" class="world-nav-pill" data-world-nav="makeup" onclick="MongmongWorld.setMode('makeup')" style="width:90px;height:84px;border-radius:18px;font-size:14.5px;z-index:4;">💄<br>메이크업</button>
        <button type="button" class="world-nav-pill" data-world-nav="date" onclick="MongmongWorld.setMode('date')" style="width:88px;height:88px;border-radius:50%;font-size:15px;z-index:3;">💬<br>대화하기</button>
        <button type="button" class="world-nav-pill" data-world-nav="dressup" onclick="MongmongWorld.setMode('dressup')" style="width:90px;height:84px;border-radius:18px;font-size:14.5px;z-index:2;">👗<br>옷입히기</button>
        <button type="button" class="world-nav-pill btn-return-museum" id="btnReturnMuseumFromWorld" onclick="MongmongWorld.returnToMuseum()" style="width:92px;height:92px;border-radius:50%;font-size:14.5px;margin-left:10px;z-index:6;">← 3D<br>미술관</button>
        <button type="button" class="world-nav-pill btn-audio-toggle" id="btnAudioWorld" onclick="MongmongAudio.toggleMute()" style="width:86px;height:86px;border-radius:50%;font-size:14px;margin-left:6px;z-index:6;" title="배경음악(BGM) 켜기/끄기 (효과음은 유지)">🎵<br>BGM</button>
      </div>
    </header>

    <div class="world-stage-body">
      <!-- ── SCREEN 1: MONGMONG WORLD 메인 허브 ── -->
      <div id="worldScreen-hub" class="world-screen active">
        <div class="world-hub-layout">
          <div class="world-room-card">
            <div class="world-room-disc-accent1" aria-hidden="true"></div>
            <div class="world-room-disc-accent2" aria-hidden="true"></div>
            <div class="sculpt-tag-pill" style="position:relative;z-index:3;"><span class="tag-dot" style="background:#8F1346;"></span>MY MONGMONG · 원본 조형</div>
            <div class="world-room-bubble" id="worldHubBubble" onclick="MongmongWorld.pokeHubCharacter()" style="cursor:pointer;" title="클릭하면 다른 인사를 들려줘요!">반가워! 오늘은 어디로 놀러 갈까?</div>
            <canvas id="worldHubCanvas" class="world-hub-canvas" width="760" height="760" onclick="MongmongWorld.pokeHubCharacter()"></canvas>
            <div id="worldHubCharMeta" style="position:relative;z-index:3;font-size:14.5px;font-weight:800;color:#5B506D;"></div>
            <div class="world-char-switcher" id="worldCharSwitcher"></div>
          </div>

          <div class="world-menu-grid">
            <div class="world-sculpt-menu-row">
              <button type="button" class="world-mode-card" data-mode="battle" onclick="MongmongWorld.setMode('battle')">
                <span class="world-mode-kicker">01 · BATTLE</span>
                <span class="world-mode-title">⚔️ 몽몽 배틀</span>
                <span class="world-mode-desc">속성·방어·필살기로 승부하는 턴제 대결</span>
                <span class="world-mode-cta">입장 ↗</span>
              </button>

              <button type="button" class="world-mode-card" data-mode="makeup" onclick="MongmongWorld.setMode('makeup')">
                <span class="world-mode-kicker">02 · MAKEUP</span>
                <span class="world-mode-title">💄 메이크업</span>
                <span class="world-mode-desc">아이섀도·블러셔·립·스티커 톡톡 뷰티</span>
                <span class="world-mode-cta">입장 ↗</span>
              </button>
            </div>

            <div class="world-sculpt-menu-row">
              <button type="button" class="world-mode-card" data-mode="date" onclick="MongmongWorld.setMode('date')">
                <span class="world-mode-kicker">03 · MONGMONG TALK</span>
                <span class="world-mode-title">💬 대화하기</span>
                <span class="world-mode-desc">내 몽몽이와 마주 앉아 5단계 토크로 유대감 쌓기</span>
                <span class="world-mode-cta">입장 ↗</span>
              </button>

              <button type="button" class="world-mode-card" data-mode="dressup" onclick="MongmongWorld.setMode('dressup')">
                <span class="world-mode-kicker">04 · DRESS UP</span>
                <span class="world-mode-title">👗 옷 입히기</span>
                <span class="world-mode-desc">상의·하의·원피스·소품 코디 &amp; 전신 포토존</span>
                <span class="world-mode-cta">입장 ↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ── SCREEN 2: MONGMONG BATTLE ── -->
      <div id="worldScreen-battle" class="world-screen">
        <div class="world-battle-layout" id="worldBattleRoot"></div>
      </div>

      <!-- ── SCREEN 3: MONGMONG MAKEUP (좌우 2단 분할 클로즈업) ── -->
      <div id="worldScreen-makeup" class="world-screen">
        <div class="world-styling-split" id="worldMakeupRoot"></div>
      </div>

      <!-- ── SCREEN 4: MONGMONG BLIND DATE ── -->
      <div id="worldScreen-date" class="world-screen">
        <div class="world-date-layout" id="worldDateRoot"></div>
      </div>

      <!-- ── SCREEN 5: MONGMONG DRESS UP (좌우 2단 분할 전신 · 신발 제외) ── -->
      <div id="worldScreen-dressup" class="world-screen">
        <div class="world-styling-split" id="worldDressupRoot"></div>
      </div>
    </div>
  </section>

  <!-- 드레스업 전신 포토존 모달 -->
  <div id="worldPhotozoneModal" class="world-photozone-modal" aria-hidden="true">
    <div class="world-panel" style="max-width:520px;width:100%;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;">
      <div class="sculpt-tag-pill"><span class="tag-dot" style="background:#117EAD;"></span>FULL-BODY PHOTO ZONE</div>
      <h3 id="photozoneTitle" style="font-size:20px;font-weight:900;">나만의 몽몽이 룩</h3>
      <canvas id="worldPhotozoneCanvas" width="760" height="760" style="width:360px;height:360px;max-width:100%;border-radius:50%;box-shadow:-6px 8px 0 rgba(50,41,66,0.82);background:radial-gradient(circle,#FFFDF9 0%,#F2E4D6 100%);"></canvas>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button type="button" class="world-btn blue" onclick="MongmongWorld.downloadPhotozonePNG()">📸 포토카드 PNG 저장</button>
        <button type="button" class="world-btn dark" onclick="MongmongWorld.closePhotozone()">닫기</button>
      </div>
    </div>
  </div>

  <!-- 알림 토스트 -->
  <div class="toast-popup" id="toast">
    <span>🖼️ 내 캐릭터가 3D 미술관 액자 속에서 살아 움직이기 시작했습니다!</span>
  </div>

  <script>
    /* =========================================================================
       00. 사이트 전역 8-BIT 칩튠 BGM & 효과음 엔진 (Web Audio API · 외부 파일 없음)
       ========================================================================= */
    window.MongmongAudio = (function() {
      const BGM_TARGET_VOL = 0.09;
      let ctx = null;
      let masterGain = null;
      let bgmGain = null;
      let sfxGain = null;
      let brightSfxGain = null;
      // 사이트 진입 시 항상 소리가 켜진 상태(SOUND ON)로 시작
      let isMuted = false;

      let currentTrack = 'opening';
      let schedulerTimer = null;
      let trackFadeTimer = null;
      let stepIdx = 0;
      let nextNoteTime = 0;
      let lastTypeBlipTime = 0;
      let justUnlockedAt = 0;
      const lastBurstTimes = Object.create(null);

      const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

      // 6개 화면별 8비트 칩튠 루프 [리드MIDI(0=쉼표), 길이(스텝), 베이스MIDI(0=쉼표)]
      // 오프닝 전용 BGM은 F Lydian 오르골·신비로운 미술관 조형 테마 (본 화면들과 완전히 구분되는 음색/리듬/조성)
      const TRACKS = {
        opening: {
          stepSec: 0.172,
          hat: false,
          leadWave: 'triangle',
          leadGain: 0.34,
          sparkle: true,
          notes: [
            [77,1,53],[81,1,0],[84,1,60],[88,1,0],[83,2,59],[79,1,55],[81,1,57],
            [77,1,53],[84,1,60],[83,1,59],[81,1,57],[79,2,55],[76,2,52],
            [74,1,50],[77,1,53],[81,1,57],[86,1,62],[84,2,60],[81,1,57],[79,1,55],
            [83,1,59],[84,1,60],[88,1,64],[84,1,60],[79,2,55],[0,2,53]
          ]
        },
        atelier: {
          stepSec: 0.165,
          hat: false,
          notes: [
            [69,1,45],[72,1,48],[76,1,52],[0,1,45],[79,1,55],[76,1,52],[74,2,50],
            [65,1,41],[69,1,45],[72,1,48],[0,1,41],[74,1,50],[72,1,48],[69,2,45],
            [67,1,43],[71,1,47],[74,1,50],[76,1,52],[79,2,48],[76,1,52],[74,1,50],
            [72,1,48],[74,1,50],[76,1,52],[72,1,48],[69,2,45],[0,2,45]
          ]
        },
        museum3d: {
          stepSec: 0.175,
          hat: false,
          notes: [
            [71,1,47],[74,1,50],[78,1,54],[83,1,59],[81,2,57],[78,1,54],[74,1,50],
            [72,1,48],[76,1,52],[79,1,55],[84,1,60],[83,2,59],[79,1,55],[76,1,52],
            [74,1,50],[78,1,54],[81,1,57],[86,1,62],[83,2,59],[81,1,57],[78,1,54],
            [76,1,52],[74,1,50],[72,1,48],[74,1,50],[71,2,47],[0,2,47]
          ]
        },
        hub: {
          stepSec: 0.145, // 140 steps = 20.30s (A - A' - B - C - D 다채로운 광장 5파트 순환)
          perc: 'bounce',
          leadWave: 'square',
          leadGain: 0.25,
          harmWave: 'triangle',
          harmGain: 0.16,
          notes: [
            // [Part A · C - G/B - Am - Em 활기찬 놀이터 메인 테마]
            [72,1,48,64],[74,1,48,0],[76,1,52,67],[79,2,55,72],[0,1,48,0],[84,1,55,76],[79,1,52,72],
            [76,1,47,67],[79,1,55,71],[77,1,53,69],[76,1,52,67],[74,2,50,65],[0,1,47,0],[74,1,50,67],
            [76,1,45,69],[72,1,48,64],[74,1,50,67],[76,1,52,69],[79,2,45,72],[76,1,52,69],[74,1,50,67],
            [72,1,40,64],[74,1,43,67],[76,1,47,71],[79,1,52,74],[76,2,47,71],[0,2,43,0],
            // [Part A' · F - G - C - G 리드 옥타브 변주 & 대선율 응답]
            [77,1,41,69],[81,1,45,72],[84,2,48,76],[0,1,41,0],[83,1,48,74],[81,1,45,72],[79,1,48,72],
            [77,1,43,71],[76,1,47,69],[74,1,50,67],[77,1,53,71],[76,2,55,72],[74,1,50,67],[72,1,48,64],
            [76,1,48,67],[79,1,52,72],[84,2,55,76],[83,1,55,74],[81,1,52,72],[79,1,48,71],[76,1,52,67],
            [74,2,43,67],[79,1,47,71],[74,1,50,67],[72,2,48,64],[0,2,48,0],
            // [Part B · Dm - G - Em - A7 따뜻한 브릿지 & 반짝이는 3도 하모니]
            [74,1,38,65],[77,1,41,69],[81,2,45,72],[79,1,41,71],[77,1,45,69],[76,1,41,67],[74,1,38,65],
            [79,1,43,71],[83,1,47,74],[86,2,50,79],[84,1,47,76],[83,1,50,74],[81,1,47,72],[79,1,43,71],
            [76,1,40,67],[79,1,43,71],[83,2,47,76],[81,1,45,72],[79,1,49,73],[76,1,45,69],[73,1,49,67],
            [74,2,38,65],[77,1,41,69],[81,1,45,72],[83,2,43,74],[79,2,47,71],
            // [Part C · Am - F - C - G7 경쾌한 스타카토 아르페지오 브레이크]
            [81,1,45,72],[84,1,48,76],[88,1,52,81],[84,1,48,76],[81,1,45,72],[79,1,48,72],[76,2,45,69],
            [77,1,41,69],[81,1,45,72],[84,1,48,77],[86,1,53,79],[84,1,48,76],[81,1,45,72],[77,2,41,69],
            [76,1,48,67],[79,1,52,72],[84,1,55,76],[83,1,43,74],[81,1,47,72],[79,1,50,71],[76,2,43,67],
            [74,1,50,67],[76,1,52,69],[77,1,53,71],[79,1,55,74],[83,2,43,74],[79,2,47,71],
            // [Part D · F - Fm/Ab - C/G - G7 - C 놀이터 피날레 클라이맥스 & 순환]
            [84,1,41,72],[81,1,45,76],[77,1,48,69],[81,1,53,72],[84,2,41,77],[81,1,48,72],[84,1,53,76],
            [86,1,44,77],[84,1,48,75],[80,1,51,72],[77,1,48,68],[80,2,44,72],[79,2,43,72],
            [76,1,48,72],[79,1,52,76],[84,1,55,79],[88,2,48,76],[86,1,43,74],[83,1,47,71],[79,1,50,74],
            [81,1,45,72],[83,1,47,74],[84,1,48,76],[86,1,50,77],[88,1,52,79],[86,1,50,77],[84,1,48,76],[79,1,43,71],[81,1,45,72],
            [84,2,48,76],[0,1,55,0],[79,1,52,72],[72,2,48,64],[0,2,48,0]
          ]
        },
        battle: {
          stepSec: 0.115, // 175 steps = 20.13s (A - A' - B - C - D 박진감 있는 5파트 배틀 루프)
          perc: 'battle',
          leadWave: 'square',
          leadGain: 0.25,
          harmWave: 'sawtooth',
          harmGain: 0.08,
          notes: [
            // [Part A · Em - D - C - B7 질주하는 메인 배틀 리프]
            [76,1,40,64],[76,1,0,0],[79,1,40,67],[83,1,47,71],[86,1,43,74],[83,1,47,71],[79,1,43,67],[76,1,40,64],
            [74,1,38,62],[74,1,0,0],[78,1,38,66],[81,1,45,69],[84,1,41,72],[81,1,45,69],[78,1,41,66],[74,1,38,62],
            [72,1,36,60],[76,1,40,64],[79,1,43,67],[84,1,48,72],[83,1,47,71],[79,1,43,67],[78,1,42,66],[76,1,40,64],
            [75,1,35,63],[78,1,42,66],[83,1,47,71],[87,1,51,75],[83,2,47,71],[0,2,35,0],
            // [Part A' · Em 아르페지오 응수 & 싱코페이션 추격]
            [88,1,40,76],[86,1,40,74],[83,1,47,71],[86,1,43,74],[88,2,40,76],[0,1,40,0],[83,1,47,71],
            [86,1,38,74],[84,1,38,72],[81,1,45,69],[84,1,41,72],[86,2,38,74],[0,1,38,0],[81,1,45,69],
            [84,1,36,72],[83,1,40,71],[79,1,43,67],[84,1,48,72],[83,1,47,71],[81,1,45,69],[79,1,43,67],[78,1,42,66],
            [79,1,35,71],[83,1,42,74],[87,1,47,75],[91,1,51,79],[87,2,47,75],[0,2,35,0],
            // [Part B · C - G - Am - D 영웅적인 전조 브릿지]
            [84,2,36,72],[79,1,43,67],[84,1,48,72],[88,2,36,76],[86,1,43,74],[84,1,48,72],
            [83,2,43,71],[79,1,47,67],[83,1,50,71],[86,2,43,74],[84,1,47,72],[83,1,50,71],
            [81,1,45,69],[84,1,48,72],[88,1,52,76],[93,1,45,81],[91,1,48,79],[88,1,52,76],[84,1,48,72],[81,1,45,69],
            [86,1,38,74],[81,1,45,69],[78,1,50,66],[81,1,45,69],[86,2,38,74],[88,2,42,76],
            // [Part C · Em - C - D - Bm7 칩튠 속주 배틀 솔로]
            [79,1,40,67],[83,1,47,71],[88,1,52,76],[91,1,40,79],[88,1,47,76],[83,1,43,71],[88,1,52,76],[91,1,40,79],
            [84,1,36,72],[88,1,43,76],[91,1,48,79],[96,1,36,84],[91,1,48,79],[88,1,43,76],[84,1,40,72],[81,1,36,69],
            [86,1,38,74],[81,1,45,69],[78,1,50,66],[81,1,45,69],[86,1,38,74],[90,1,45,78],[93,1,50,81],[90,1,45,78],
            [83,1,35,71],[86,1,42,74],[90,1,47,78],[95,1,50,83],[90,2,47,78],[86,2,42,74],
            // [Part D · Am - B7 - Em - Em7 긴장감 고조 & 복귀]
            [84,1,45,72],[81,1,48,69],[84,1,52,72],[88,1,45,76],[86,1,48,74],[84,1,52,72],[83,1,45,71],[81,1,48,69],
            [83,1,35,71],[79,1,42,67],[78,1,47,66],[83,1,51,71],[87,1,35,75],[83,1,42,71],[87,1,47,75],[91,1,51,79],
            [88,1,40,76],[83,1,47,71],[79,1,43,67],[76,1,40,64],[79,1,43,67],[83,1,47,71],[86,1,50,74],[88,1,40,76],
            [84,1,36,72],[88,1,43,76],[91,1,48,79],[88,1,43,76],[86,1,38,74],[83,1,45,71],[81,1,50,69],[78,1,45,66],
            [79,1,40,67],[83,1,47,71],[86,1,50,74],[88,1,40,76],[91,1,47,79],[95,1,52,83],[91,1,47,79],[88,1,40,76],
            [86,1,38,74],[83,1,45,71],[79,1,43,67],[78,1,42,66],[76,1,40,64],[74,1,38,62],[76,1,40,64],[79,1,43,67],
            [83,1,35,71],[87,1,42,75],[91,1,47,79],[95,1,51,83],[91,1,47,75],[87,1,42,71],[83,1,35,67],[79,1,42,67],
            [91,2,40,79],[88,1,47,76],[83,1,43,71],[76,2,40,64],[0,2,40,0]
          ]
        },
        styling: {
          stepSec: 0.158, // 131 steps = 20.70s (A - A' - B - C - D 카페·살롱 감성 5파트 루프)
          perc: 'lounge',
          leadWave: 'triangle',
          leadGain: 0.30,
          harmWave: 'square',
          harmGain: 0.08,
          notes: [
            // [Part A · Am7 - Dm7 - G7 - Cmaj7 산뜻한 스타일링 테마]
            [69,1,45,60],[0,1,45,0],[72,1,48,64],[76,1,52,67],[79,2,45,72],[76,1,52,67],[72,1,48,64],
            [74,1,38,65],[77,1,41,69],[81,1,45,72],[79,1,41,71],[77,2,38,69],[76,1,45,67],[74,1,41,65],
            [72,1,43,64],[76,1,47,67],[79,1,50,71],[83,1,47,74],[81,2,48,72],[79,1,52,71],[76,1,48,67],
            [74,1,50,65],[76,1,43,67],[72,1,48,64],[71,1,47,62],[69,2,45,60],[0,2,45,0],
            // [Part A' · Fmaj7 - Bm7b5 - E7 - Am9 감성 멜로디 변주]
            [77,1,41,69],[81,1,45,72],[84,2,48,76],[81,1,45,72],[79,1,41,71],[77,1,48,69],[76,1,45,67],
            [74,1,47,65],[77,1,50,69],[81,1,53,72],[79,1,50,71],[77,1,47,68],[76,1,52,68],[74,1,47,65],[71,1,40,64],
            [72,1,45,64],[76,1,48,67],[79,1,52,71],[84,1,45,76],[83,2,48,74],[81,1,52,72],[79,1,45,71],
            [76,2,40,68],[79,1,44,71],[83,1,47,76],[81,2,45,72],[0,2,45,0],
            // [Part B · Dm9 - G13 - Cmaj9 - A7 포근한 대화 브릿지]
            [77,1,38,69],[76,1,41,67],[74,1,45,65],[72,1,48,64],[76,2,38,69],[0,1,45,0],[79,1,48,72],
            [79,1,43,71],[77,1,47,69],[76,1,50,67],[74,1,53,65],[79,2,43,71],[0,1,50,0],[83,1,47,74],
            [84,1,48,76],[83,1,52,74],[81,1,55,72],[79,1,48,71],[83,2,52,74],[79,1,55,71],[76,1,48,67],
            [73,1,45,67],[76,1,49,69],[81,1,52,73],[85,1,49,76],[81,2,45,73],[79,2,49,71],
            // [Part C · Dm7 - G7 - Em7 - Am7 살롱 오르골 아르페지오 인터루드]
            [74,1,38,65],[77,1,41,69],[81,1,45,72],[84,1,48,76],[83,2,43,74],[79,1,47,71],[76,1,50,67],
            [79,1,40,71],[83,1,43,74],[86,1,47,79],[88,1,52,81],[84,2,45,76],[81,1,48,72],[79,1,52,71],
            [77,1,38,69],[81,1,41,72],[84,1,45,76],[83,1,43,74],[79,2,47,71],[77,1,50,69],[76,1,53,67],
            // [Part D · Fmaj7 - E7alt - Dm7 - G7 - Am7 피날레 & 스파클]
            [81,1,41,72],[84,1,45,76],[86,1,48,77],[84,1,45,76],[81,2,41,72],[77,1,48,69],[81,1,45,72],
            [83,1,40,71],[80,1,44,68],[76,1,47,64],[80,1,52,68],[83,2,40,71],[80,2,44,68],
            [77,1,38,69],[81,1,41,72],[79,1,43,71],[83,1,47,74],[84,2,48,76],[83,1,47,74],[79,1,43,71],
            [76,1,45,67],[74,1,48,65],[72,1,52,64],[71,1,47,62],[69,2,45,60],[0,2,45,0]
          ]
        }
      };

      const ensureCtx = () => {
        if (ctx) return ctx;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          ctx = new AC();
          const comp = ctx.createDynamicsCompressor();
          const lpf = ctx.createBiquadFilter();
          lpf.type = 'lowpass';
          lpf.frequency.value = 5400;
          masterGain = ctx.createGain();
          masterGain.gain.value = isMuted ? 0 : 0.86;

          bgmGain = ctx.createGain();
          bgmGain.gain.value = isMuted ? 0 : BGM_TARGET_VOL;
          sfxGain = ctx.createGain();
          sfxGain.gain.value = 0.17;
          brightSfxGain = ctx.createGain();
          brightSfxGain.gain.value = 0.19;

          bgmGain.connect(lpf);
          sfxGain.connect(lpf);
          lpf.connect(comp);
          brightSfxGain.connect(comp);
          comp.connect(masterGain);
          masterGain.connect(ctx.destination);
          ctx.onstatechange = () => {
            updateButtonsUI();
            if (ctx && ctx.state === 'running' && !isMuted) {
              if (!nextNoteTime || nextNoteTime < ctx.currentTime) {
                nextNoteTime = ctx.currentTime + 0.015;
              }
              scheduleTick();
            }
          };
        } catch (e) {
          ctx = null;
        }
        return ctx;
      };

      const playTone = (destGain, wave, freqStart, freqEnd, startTime, duration, vol = 0.35) => {
        if (!ctx || !destGain) return;
        if (destGain === bgmGain && isMuted) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(Math.max(40, freqStart), startTime);
        if (freqEnd && freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
        }
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(vol, startTime + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.022, duration));
        osc.connect(g);
        g.connect(destGain);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.02);
      };

      const playNoise = (destGain, startTime, duration, vol = 0.18, highPass = 1800) => {
        if (!ctx || !destGain) return;
        if (destGain === bgmGain && isMuted) return;
        const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = highPass;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, startTime);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        src.connect(hp);
        hp.connect(g);
        g.connect(destGain);
        src.start(startTime);
      };

      const isSpeakableChar = (ch) => {
        if (!ch || typeof ch !== 'string') return false;
        return /[\uAC00-\uD7A3\u3131-\u318E\u3040-\u30FF\u4E00-\u9FFFA-Za-z0-9]/.test(ch);
      };

      const getVoiceProfile = (opts = {}) => {
        const art = opts.art || null;
        const cd = (art && art.characterData) ? art.characterData : (art || {});
        const shape = opts.shapeType || cd.shapeType || 'circle';
        const seed = Math.abs(Number(opts.seed || cd.seed || 20261125)) || 20261125;
        const personality = String(opts.personality || '');
        const mood = String(opts.mood || '');

        let baseHz = 560;
        let wave = 'square';
        if (shape === 'square') {
          wave = 'triangle';
          baseHz = 335 + (seed % 8) * 14;
        } else if (shape === 'triangle') {
          wave = 'square';
          baseHz = 665 + (seed % 8) * 19;
        } else {
          wave = 'square';
          baseHz = 535 + (seed % 8) * 18;
        }

        if (/상큼|호기심|발랄|활발/.test(personality)) baseHz *= 1.07;
        else if (/다정|부끄럼|포근/.test(personality)) {
          wave = 'triangle';
          baseHz *= 0.96;
        } else if (/당당|시크|솔리드/.test(personality)) {
          baseHz *= 1.03;
        }

        if (mood === 'maxjoy' || mood === 'excited') baseHz *= 1.09;
        else if (mood === 'gloomy' || mood === 'flustered') baseHz *= 0.90;

        if (opts.wave) wave = opts.wave;
        if (opts.basePitchScale) baseHz *= opts.basePitchScale;

        return { baseHz, wave, shape };
      };

      const scheduleTick = () => {
        if (!ctx || ctx.state !== 'running' || isMuted) return;
        const tr = TRACKS[currentTrack] || TRACKS.opening;
        while (nextNoteTime < ctx.currentTime + 0.25) {
          const entry = tr.notes[stepIdx % tr.notes.length];
          const [leadMidi, durSteps, bassMidi, harmMidi = 0] = entry;
          const durSec = tr.stepSec * durSteps;

          if (leadMidi > 0) {
            const leadWave = tr.leadWave || 'square';
            const leadGain = tr.leadGain || 0.26;
            playTone(bgmGain, leadWave, midiToHz(leadMidi), null, nextNoteTime, durSec * 0.84, leadGain);
            if (tr.sparkle && stepIdx % 2 === 0) {
              playTone(bgmGain, 'square', midiToHz(leadMidi + 12), null, nextNoteTime + 0.012, durSec * 0.42, 0.085);
            }
          }
          if (harmMidi > 0) {
            playTone(bgmGain, tr.harmWave || 'triangle', midiToHz(harmMidi), null, nextNoteTime, durSec * 0.78, tr.harmGain || 0.14);
          }
          if (bassMidi > 0) {
            playTone(bgmGain, 'triangle', midiToHz(bassMidi), null, nextNoteTime, durSec * 0.92, 0.34);
          }
          if (tr.perc === 'battle') {
            if (stepIdx % 4 === 0) playTone(bgmGain, 'triangle', 128, 46, nextNoteTime, 0.065, 0.32);
            if (stepIdx % 4 === 2) playNoise(bgmGain, nextNoteTime, 0.055, 0.14, 2400);
            if (stepIdx % 2 === 1) playNoise(bgmGain, nextNoteTime, 0.025, 0.06, 6200);
          } else if (tr.perc === 'bounce') {
            if (stepIdx % 4 === 0) playTone(bgmGain, 'triangle', 115, 52, nextNoteTime, 0.055, 0.24);
            if (stepIdx % 8 === 4) playNoise(bgmGain, nextNoteTime, 0.045, 0.09, 3000);
            if (stepIdx % 2 === 1) playNoise(bgmGain, nextNoteTime, 0.026, 0.055, 5600);
          } else if (tr.perc === 'lounge') {
            if (stepIdx % 8 === 0 || stepIdx % 8 === 3) playTone(bgmGain, 'triangle', 102, 54, nextNoteTime, 0.05, 0.18);
            if (stepIdx % 2 === 1) playNoise(bgmGain, nextNoteTime, 0.028, 0.042, 6500);
          } else if (tr.hat && stepIdx % 2 === 1) {
            playNoise(bgmGain, nextNoteTime, 0.032, 0.06, 5200);
          }

          nextNoteTime += tr.stepSec;
          stepIdx = (stepIdx + 1) % tr.notes.length;
        }
      };

      const startScheduler = () => {
        if (!ensureCtx()) return;
        const onReady = () => {
          if (!ctx) return;
          if (!nextNoteTime || nextNoteTime < ctx.currentTime) nextNoteTime = ctx.currentTime + 0.015;
          scheduleTick();
          updateButtonsUI();
        };
        if (ctx.state === 'suspended') {
          ctx.resume().then(onReady).catch(() => {});
        } else {
          onReady();
        }
        if (!schedulerTimer) {
          schedulerTimer = setInterval(scheduleTick, 85);
        }
      };

      const updateButtonsUI = () => {
        const waitingUnlock = !isMuted && (!ctx || ctx.state !== 'running');
        document.querySelectorAll('.btn-audio-toggle').forEach(btn => {
          btn.classList.toggle('is-muted', isMuted);
          btn.classList.toggle('is-waiting-unlock', waitingUnlock);
          if (btn.classList.contains('world-nav-pill')) {
            btn.innerHTML = isMuted ? '🔇<br>BGM' : '🎵<br>BGM';
          } else {
            btn.textContent = isMuted ? '🔇 BGM 음소거' : '🎵 BGM ON';
          }
        });
      };

      return {
        isMuted: () => isMuted,
        isUnlocked: () => !!(ctx && ctx.state === 'running'),
        getState: () => ctx ? ctx.state : 'uninitialized',
        getTrack: () => currentTrack,

        tryAutoStart: function() {
          const c = ensureCtx();
          if (!c) return false;
          startScheduler();
          updateButtonsUI();
          return c.state === 'running';
        },

        unlock: function() {
          const wasBlocked = !ctx || ctx.state !== 'running';
          const c = ensureCtx();
          if (!c) return false;
          if (wasBlocked) justUnlockedAt = performance.now();
          if (c.state === 'suspended') {
            c.resume().then(() => {
              if (!isMuted && c.state === 'running') {
                if (!nextNoteTime || nextNoteTime < c.currentTime) nextNoteTime = c.currentTime + 0.015;
                scheduleTick();
              }
              updateButtonsUI();
            }).catch(() => {});
          }
          startScheduler();
          updateButtonsUI();
          return c.state === 'running';
        },

        fadeOutBgm: function(durationMs = 420) {
          if (!ctx || !bgmGain) return;
          const now = ctx.currentTime;
          const fadeSec = Math.max(0.08, durationMs / 1000);
          bgmGain.gain.cancelScheduledValues(now);
          bgmGain.gain.setValueAtTime(Math.max(0.0001, bgmGain.gain.value), now);
          bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
        },

        setTrack: function(trackName, opts = {}) {
          if (!TRACKS[trackName]) return;
          const wasOpening = currentTrack === 'opening' && trackName !== 'opening';
          const targetVol = isMuted ? 0 : BGM_TARGET_VOL;
          if (currentTrack === trackName) {
            if (ctx && bgmGain && !trackFadeTimer) {
              bgmGain.gain.setTargetAtTime(targetVol, ctx.currentTime, 0.08);
            }
            return;
          }
          if (trackFadeTimer) {
            clearTimeout(trackFadeTimer);
            trackFadeTimer = null;
          }

          const fadeMs = typeof opts.fadeMs === 'number'
            ? opts.fadeMs
            : (wasOpening ? 420 : (ctx && ctx.state === 'running' ? 160 : 0));

          if (ctx && bgmGain && ctx.state === 'running' && !isMuted && fadeMs > 0) {
            const now = ctx.currentTime;
            const fadeSec = fadeMs / 1000;
            bgmGain.gain.cancelScheduledValues(now);
            bgmGain.gain.setValueAtTime(Math.max(0.0001, bgmGain.gain.value), now);
            bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);

            trackFadeTimer = setTimeout(() => {
              trackFadeTimer = null;
              currentTrack = trackName;
              stepIdx = 0;
              if (ctx) {
                const tNow = ctx.currentTime;
                nextNoteTime = tNow + 0.04;
                bgmGain.gain.cancelScheduledValues(tNow);
                bgmGain.gain.setValueAtTime(0.0001, tNow);
                bgmGain.gain.linearRampToValueAtTime(isMuted ? 0 : BGM_TARGET_VOL, tNow + 0.34);
              }
            }, fadeMs);
          } else {
            currentTrack = trackName;
            stepIdx = 0;
            if (ctx) {
              nextNoteTime = ctx.currentTime + 0.05;
              if (bgmGain) bgmGain.gain.setValueAtTime(targetVol, ctx.currentTime);
            }
          }
        },

        toggleMute: function() {
          // 음소거 시 배경음악(BGM)만 끄고 효과음/보이스는 계속 유지
          if (!isMuted && (performance.now() - justUnlockedAt < 400 || !ctx || ctx.state !== 'running')) {
            justUnlockedAt = 0;
            this.unlock();
            this.playSfx('click');
            updateButtonsUI();
            return false;
          }
          isMuted = !isMuted;
          const c = ensureCtx();
          if (c && bgmGain) {
            const tNow = c.currentTime;
            bgmGain.gain.cancelScheduledValues(tNow);
            bgmGain.gain.setTargetAtTime(isMuted ? 0 : BGM_TARGET_VOL, tNow, 0.03);
          }
          if (!isMuted) {
            this.unlock();
          } else if (c && c.state === 'suspended') {
            c.resume().catch(() => {});
          }
          this.playSfx('click');
          updateButtonsUI();
          return isMuted;
        },

        // 언더테일 스타일 단음절 보이스 블립 (BGM 음소거 상태에서도 효과음·보이스 유지)
        playVoiceBlip: function(opts = {}) {
          if (opts.char !== undefined && !isSpeakableChar(opts.char)) return;
          const c = ensureCtx();
          if (!c || c.state !== 'running') return;

          const now = opts.atTime || c.currentTime;
          const minGap = opts.minGapSec !== undefined ? opts.minGapSec : 0.036;
          if (!opts.ignoreThrottle && (now - lastTypeBlipTime < minGap)) return;
          if (!opts.ignoreThrottle) lastTypeBlipTime = now;

          const prof = getVoiceProfile(opts);
          const jitter = 0.93 + Math.random() * 0.14;
          const fStart = prof.baseHz * jitter * (opts.pitchMul || 1);
          const fEnd = fStart * (opts.rising ? 1.07 : 0.97);
          const dur = 0.038 + Math.random() * 0.011; // 38~49ms
          const vol = prof.wave === 'triangle' ? 0.20 : 0.125;

          playTone(sfxGain, prof.wave, fStart, fEnd, now, dur, vol);
          if (prof.shape === 'square') {
            playTone(sfxGain, 'square', fStart * 1.5, fEnd * 1.5, now, dur * 0.65, 0.045);
          }
        },

        // 말풍선 등장/갱신 시 3~5음절 연속 보이스 블립
        playVoiceBurst: function(opts = {}) {
          const c = ensureCtx();
          if (!c || c.state !== 'running') return;

          const now = c.currentTime;
          const tag = opts.tag || 'bubble';
          const cooldown = opts.cooldownSec !== undefined ? opts.cooldownSec : 0.24;
          if (lastBurstTimes[tag] && (now - lastBurstTimes[tag] < cooldown)) return;
          lastBurstTimes[tag] = now;

          let count = opts.count;
          if (!count && opts.text) {
            const cleanLen = String(opts.text).replace(/[^\uAC00-\uD7A3\u3131-\u318E\u3040-\u30FF\u4E00-\u9FFFA-Za-z0-9]/g, '').length;
            count = Math.max(3, Math.min(5, Math.ceil(cleanLen / 2) || 3));
          }
          count = Math.max(3, Math.min(5, count || 4));

          const stepSec = 0.058;
          for (let i = 0; i < count; i++) {
            let pitchMul = 0.95 + ((i * 7 + (opts.seedOffset || 3)) % 5) * 0.032;
            if (opts.contour === 'rising') pitchMul = 0.92 + i * 0.075;
            else if (opts.contour === 'pleading') pitchMul = 1.08 - i * 0.055;
            this.playVoiceBlip({
              art: opts.art,
              shapeType: opts.shapeType,
              personality: opts.personality,
              mood: opts.mood,
              atTime: now + i * stepSec,
              ignoreThrottle: true,
              pitchMul,
              rising: opts.contour === 'rising'
            });
          }
        },

        playSfx: function(kind = 'click', param = 0) {
          const c = ensureCtx();
          if (!c || c.state !== 'running') return;
          const now = c.currentTime;

          switch (kind) {
            case 'click':
              playTone(sfxGain, 'square', 660, 920, now, 0.055, 0.24);
              break;
            case 'glassTap': {
              const base = 1280 + (Number(param) || 0) * 190;
              playTone(brightSfxGain, 'triangle', base, base * 0.82, now, 0.042, 0.32);
              playTone(sfxGain, 'square', base * 0.5, base * 0.38, now, 0.032, 0.16);
              playNoise(brightSfxGain, now, 0.025, 0.20, 3400);
              break;
            }
            case 'reveal':
              [261.6, 329.6, 392.0, 523.2, 659.2, 784.0, 1046.5].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.042, 0.075, 0.28);
              });
              break;
            case 'popout':
              [392.0, 523.2, 659.2, 1046.5].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.055, 0.11, 0.30);
              });
              break;
            case 'crack':
              playNoise(brightSfxGain, now, 0.11, 0.38, 1900);
              playTone(sfxGain, 'sawtooth', 210, 72, now, 0.10, 0.28);
              playTone(brightSfxGain, 'square', 1760, 1175, now + 0.015, 0.05, 0.18);
              break;
            case 'glassShatter':
              // 타격 임팩트 + 고주파 화이트 노이즈 버스트 + 유리 파편이 흩어지는 8비트 고음역 아르페지오
              playTone(sfxGain, 'sawtooth', 840, 115, now, 0.095, 0.36);
              playNoise(brightSfxGain, now, 0.17, 0.56, 2200);
              playNoise(brightSfxGain, now + 0.035, 0.29, 0.42, 3900);
              [3135.9, 4186.0, 2637.0, 3729.3, 2349.3, 4434.9, 2959.9, 3520.0].forEach((f, i) => {
                const startT = now + 0.012 + i * 0.026;
                playTone(brightSfxGain, i % 2 === 0 ? 'square' : 'triangle', f, f * 0.94, startT, 0.068, 0.25 - i * 0.018);
              });
              break;
            case 'reconstruct':
              [440, 554, 659, 880].forEach((f, i) => playTone(sfxGain, 'triangle', f, null, now + i * 0.04, 0.08, 0.32));
              break;
            case 'save':
              [392, 493.9, 587.3, 784].forEach((f, i) => playTone(sfxGain, 'square', f, null, now + i * 0.065, 0.13, 0.28));
              break;
            case 'photo':
              playNoise(brightSfxGain, now, 0.045, 0.32, 2600);
              playTone(sfxGain, 'square', 1180, 720, now + 0.03, 0.07, 0.22);
              break;
            case 'attack':
              playTone(sfxGain, 'square', 520, 140, now, 0.13, 0.34);
              playNoise(sfxGain, now + 0.04, 0.11, 0.30, 900);
              break;
            case 'ult':
              [330, 494, 659, 988].forEach((f, i) => playTone(sfxGain, 'sawtooth', f, f * 1.15, now + i * 0.04, 0.14, 0.28));
              playNoise(sfxGain, now + 0.12, 0.22, 0.38, 700);
              break;
            case 'guard':
              playTone(sfxGain, 'square', 440, 880, now, 0.09, 0.26);
              playTone(sfxGain, 'triangle', 880, 1046, now + 0.06, 0.12, 0.26);
              break;
            case 'heal':
              [523.2, 659.2, 784.0, 987.8, 1046.5].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.055, 0.11, 0.25);
              });
              break;
            case 'victory':
              [523.2, 659.2, 784.0, 1046.5, 987.8, 1046.5].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.095, i === 5 ? 0.32 : 0.09, 0.32);
              });
              break;
            case 'defeat':
              [329.6, 311.1, 293.7, 261.6].forEach((f, i) => {
                playTone(sfxGain, 'sawtooth', f, f * 0.92, now + i * 0.14, 0.16, 0.26);
              });
              break;
            case 'type':
              this.playVoiceBlip();
              break;
            case 'choiceGood':
              [659.2, 830.6, 987.8, 1318.5].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.05, 0.11, 0.26);
              });
              break;
            case 'choiceBad':
              playTone(sfxGain, 'sawtooth', 310, 210, now, 0.14, 0.24);
              playTone(sfxGain, 'sawtooth', 220, 150, now + 0.13, 0.18, 0.22);
              break;
            case 'maxJoy':
              [523.2, 659.2, 784.0, 1046.5, 1318.5, 1568.0].forEach((f, i) => {
                playTone(sfxGain, 'square', f, null, now + i * 0.075, i === 5 ? 0.36 : 0.11, 0.34);
                playTone(sfxGain, 'triangle', f * 0.5, null, now + i * 0.075, 0.12, 0.30);
              });
              break;
            case 'bubblePop': {
              const stepIdxPop = Number(param) || 0;
              const f0 = 420 + stepIdxPop * 115;
              playTone(sfxGain, 'triangle', f0, f0 * 1.75, now, 0.062, 0.28);
              playTone(sfxGain, 'square', f0 * 1.5, f0 * 1.9, now + 0.015, 0.045, 0.14);
              break;
            }
            case 'bubbleBurst':
              playTone(sfxGain, 'triangle', 480, 1280, now, 0.048, 0.32);
              playNoise(brightSfxGain, now + 0.012, 0.075, 0.26, 2600);
              playTone(sfxGain, 'square', 1046.5, 1396.9, now + 0.032, 0.07, 0.18);
              break;
            case 'pageFlip':
              // 3D 미술관 책장 넘김: 종이 스치는 노이즈 스윕 + 가벼운 플립 톤
              playNoise(brightSfxGain, now, 0.115, 0.28, 1350);
              playNoise(brightSfxGain, now + 0.045, 0.085, 0.20, 2900);
              playTone(sfxGain, 'triangle', 340, 560, now + 0.015, 0.055, 0.15);
              break;
            case 'dialTick':
              // 레트로 로터리 다이얼 틱(tick) 손맛 효과음
              playTone(sfxGain, 'triangle', 1150, 620, now, 0.024, 0.22);
              playNoise(brightSfxGain, now, 0.016, 0.14, 3400);
              break;
          }
        },

        syncUI: updateButtonsUI
      };
    })();

    // 사이트 진입 즉시 오디오 자동 시작 시도 + 첫 사용자 제스처 시 지연 없이 활성화
    if (window.MongmongAudio) {
      window.MongmongAudio.tryAutoStart();
    }
    ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(evtName => {
      document.addEventListener(evtName, () => window.MongmongAudio && window.MongmongAudio.unlock(), { capture: true, passive: true });
    });
    window.addEventListener('pageshow', () => window.MongmongAudio && window.MongmongAudio.tryAutoStart());
    window.addEventListener('focus', () => window.MongmongAudio && window.MongmongAudio.tryAutoStart());
    document.addEventListener('click', (e) => {
      if (!window.MongmongAudio) return;
      window.MongmongAudio.unlock();
      const btn = e.target && e.target.closest ? e.target.closest('button, .studio-char-bubble, .world-room-bubble, .vn-dialogue-shell, .makeup-mirror-frame') : null;
      if (!btn || btn.classList.contains('btn-audio-toggle')) return;
      if (btn.id === 'btnSkipSplash' || btn.id === 'btnEnterAtelier' || btn.id === 'btnEnter3DMuseum' || btn.id === 'btnPopout3D') return;
      if (btn.classList.contains('studio-char-bubble') || btn.classList.contains('world-room-bubble') || btn.classList.contains('vn-dialogue-shell') || btn.classList.contains('vn-float-choice')) return;
      window.MongmongAudio.playSfx('click');
    }, true);
    document.addEventListener('DOMContentLoaded', () => {
      if (!window.MongmongAudio) return;
      window.MongmongAudio.tryAutoStart();
      setTimeout(() => window.MongmongAudio && window.MongmongAudio.tryAutoStart(), 140);
    });
    /* =========================================================================
       0. 오프닝 시퀀스: 18초 Three.js + GSAP 8-Scene 스토리보드 애니메이션
       ========================================================================= */
    let splashDismissed = false;
    let splashAnimId = null;
    let splashCleanup = null;
    let openingTimeline = null;

    function dismissSplashScreen(destination = 'studio', ev = null) {
      if (splashDismissed) return;
      splashDismissed = true;
      if (window.MongmongAudio) {
        window.MongmongAudio.unlock();
        window.MongmongAudio.playSfx('reveal');
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let cx = vw * 0.5;
      let cy = vh * 0.5;
      if (ev && (ev.clientX || ev.clientY)) {
        cx = ev.clientX;
        cy = ev.clientY;
      } else if (ev && ev.currentTarget && ev.currentTarget.getBoundingClientRect) {
        const r = ev.currentTarget.getBoundingClientRect();
        cx = r.left + r.width * 0.5;
        cy = r.top + r.height * 0.5;
      }

      if (openingTimeline) {
        try { openingTimeline.kill(); } catch (e) {}
        openingTimeline = null;
      }
      if (splashAnimId) {
        cancelAnimationFrame(splashAnimId);
        splashAnimId = null;
      }

      if (typeof switchView === 'function') {
        switchView(destination);
      }
      if (destination === 'studio' && typeof creatorEngine !== 'undefined') {
        creatorEngine.nextAutoSpeechTime = performance.now() + 1400;
      }

      const splash = document.getElementById('splashScreen');
      const shell = document.getElementById('appMainShell');
      const ringEl = document.getElementById('worldRevealRing');

      const finishReveal = () => {
        if (typeof splashCleanup === 'function') {
          try { splashCleanup(); } catch (e) {}
        }
        if (splash) {
          splash.classList.add('fade-out');
          splash.style.display = 'none';
        }
        if (shell) {
          shell.style.position = 'relative';
          shell.style.inset = '';
          shell.style.zIndex = '';
          shell.style.clipPath = '';
          shell.style.pointerEvents = '';
        }
        if (destination === '3d' && typeof threeEngine !== 'undefined') threeEngine.onResize();
        else if (typeof creatorEngine !== 'undefined') creatorEngine.onResize();
      };

      if (shell && shell.animate) {
        const maxR = Math.ceil(Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy))) + 48;
        shell.style.position = 'fixed';
        shell.style.inset = '0';
        shell.style.zIndex = '100005';
        shell.style.pointerEvents = 'none';
        shell.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;

        if (ringEl) {
          ringEl.style.left = cx + 'px';
          ringEl.style.top = cy + 'px';
          ringEl.animate([
            { transform: 'scale(0.1)', opacity: 0.95 },
            { transform: `scale(${Math.max(20, maxR / 10)})`, opacity: 0 }
          ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
        }

        const anim = shell.animate([
          { clipPath: `circle(0px at ${cx}px ${cy}px)` },
          { clipPath: `circle(${maxR}px at ${cx}px ${cy}px)` }
        ], {
          duration: 680,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        });
        let done = false;
        const onEnd = () => {
          if (done) return;
          done = true;
          try { anim.cancel(); } catch (e) {}
          finishReveal();
        };
        anim.onfinish = onEnd;
        setTimeout(onEnd, 760);
      } else {
        finishReveal();
      }
    }

    function replayIntroSequence() {
      if (window.MongmongAudio) window.MongmongAudio.setTrack('opening');
      if (openingTimeline) {
        try { openingTimeline.kill(); } catch (e) {}
        openingTimeline = null;
      }
      if (splashAnimId) {
        cancelAnimationFrame(splashAnimId);
        splashAnimId = null;
      }
      if (typeof splashCleanup === 'function') {
        try { splashCleanup(); } catch (e) {}
      }
      splashDismissed = false;

      const splash = document.getElementById('splashScreen');
      if (splash) {
        splash.style.display = 'block';
        splash.classList.remove('fade-out', 'is-ended');
      }
      const endStage = document.getElementById('openingEndingStage');
      if (endStage) {
        endStage.style.opacity = '0';
        endStage.classList.remove('is-interactive');
      }
      const typed = document.getElementById('openingTypedTitle');
      if (typed) typed.textContent = '';
      const bubble = document.getElementById('openingBubble');
      if (bubble) { bubble.style.opacity = '0'; bubble.classList.remove('is-thanks'); }
      const crack = document.getElementById('openingCrackSvg');
      if (crack) crack.style.opacity = '0';
      const cursor = document.getElementById('openingCursor');
      if (cursor) cursor.style.opacity = '0';
      const fill = document.getElementById('openingProgressFill');
      if (fill) fill.style.width = '0%';
      const counter = document.getElementById('splashCounter');
      if (counter) counter.textContent = 'SCENE 01/08 · 00:00';

      initSplashAnimation();
    }

    /* =========================================================================
       공용 다국어 탈출 말풍선 데이터 & 렌더러 ("꺼내줘! / 내보내줘!")
       ========================================================================= */
    const ESCAPE_PHRASES = [
      { lang: 'KO', text: '꺼내줘!' },
      { lang: 'EN', text: 'Let me out!' },
      { lang: 'JA', text: '出して！' },
      { lang: 'ZH', text: '放我出去！' },
      { lang: 'KO', text: '내보내줘!' },
      { lang: 'ES', text: '¡Déjame salir!' },
      { lang: 'FR', text: 'Laissez-moi sortir !' },
      { lang: 'DE', text: 'Lass mich raus!' },
      { lang: 'EN', text: 'Take me out!' },
      { lang: 'IT', text: 'Fammi uscire!' },
      { lang: 'PT', text: 'Me tira daqui!' },
      { lang: 'VI', text: 'Cho tôi ra ngoài!' },
      { lang: 'TH', text: 'เอาฉันออกไปที!' },
      { lang: 'RU', text: 'Выпусти меня!' }
    ];

    function drawEscapeBubble(ctx, bx, by, bw, bh, phrase, tailToX, tailToY) {
      if (!phrase) return;
      const r = Math.min(28, bh * 0.44);
      ctx.save();

      // 말풍선 그림자 (선명한 85%)
      const drawBubblePath = (ox, oy) => {
        ctx.beginPath();
        ctx.moveTo(bx + r + ox, by + oy);
        ctx.lineTo(bx + bw - r + ox, by + oy);
        ctx.quadraticCurveTo(bx + bw + ox, by + oy, bx + bw + ox, by + r + oy);
        ctx.lineTo(bx + bw + ox, by + bh - r + oy);
        ctx.quadraticCurveTo(bx + bw + ox, by + bh + oy, bx + bw - r + ox, by + bh + oy);
        // 캐릭터 방향 아래쪽 말풍선 꼬리
        const tailBaseX = Math.max(bx + r + 24, Math.min(bx + bw - r - 24, bx + bw * 0.34));
        ctx.lineTo(tailBaseX + 18 + ox, by + bh + oy);
        ctx.lineTo(tailToX + ox, tailToY + oy);
        ctx.lineTo(tailBaseX - 10 + ox, by + bh + oy);
        ctx.lineTo(bx + r + ox, by + bh + oy);
        ctx.quadraticCurveTo(bx + ox, by + bh + oy, bx + ox, by + bh - r + oy);
        ctx.lineTo(bx + ox, by + r + oy);
        ctx.quadraticCurveTo(bx + ox, by + oy, bx + r + ox, by + oy);
        ctx.closePath();
      };

      ctx.fillStyle = 'rgba(50, 41, 66, 0.86)';
      drawBubblePath(7, 9);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#322942';
      ctx.lineWidth = 7;
      ctx.lineJoin = 'round';
      drawBubblePath(0, 0);
      ctx.fill();
      ctx.stroke();

      // 언어 코드 배지 + 텍스트 (확대 및 가독성 강화)
      const padX = Math.max(16, bw * 0.055);
      const badgeW = Math.max(46, bh * 0.62);
      const badgeH = Math.max(32, bh * 0.46);
      const badgeX = bx + padX;
      const badgeY = by + (bh - badgeH) / 2;

      ctx.fillStyle = '#8F1346';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH / 2);
      } else {
        ctx.rect(badgeX, badgeY, badgeW, badgeH);
      }
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 ${Math.round(badgeH * 0.56)}px ui-monospace, SFMono-Regular, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(phrase.lang, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);

      const textStartX = badgeX + badgeW + 14;
      const availW = bx + bw - padX - textStartX;
      let fontSize = Math.round(bh * 0.40);
      ctx.font = `900 ${fontSize}px "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans JP", "Noto Sans SC", sans-serif`;
      while (ctx.measureText(phrase.text).width > availW && fontSize > 16) {
        fontSize -= 1;
        ctx.font = `900 ${fontSize}px "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans JP", "Noto Sans SC", sans-serif`;
      }
      ctx.fillStyle = '#322942';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(phrase.text, textStartX, by + bh / 2 + 1);

      ctx.restore();
    }

    function initSplashAnimation() {
      const wrap = document.getElementById('splashThreeWrap');
      const splash = document.getElementById('splashScreen');
      if (!wrap || !splash || typeof THREE === 'undefined') return;

      if (!threeEngine.sharedUnitGeoms) threeEngine.initSharedGeoms();

      const w = window.innerWidth;
      const h = window.innerHeight;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xF5EBE3);
      scene.fog = new THREE.FogExp2(0xF5EBE3, 0.014);

      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 140);
      const camState = { x: 0, y: 1.8, z: 5.3, lx: 0, ly: 1.8, lz: 0 };
      camera.position.set(camState.x, camState.y, camState.z);
      camera.lookAt(camState.lx, camState.ly, camState.lz);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      wrap.innerHTML = '';
      wrap.appendChild(renderer.domElement);

      const allFacingUnits = [];
      const animatedActors = [];

      /* ── 공통 7규칙 입체 캐릭터 빌더 (Scene 1–8 공유) ── */
      function buildOpeningCharacter(opts) {
        const group = new THREE.Group();
        const charData = {
          seed: opts.seed || 20261125,
          shapeType: opts.shape || 'circle',
          baseSizeMultiplier: opts.sizeMult || 1.0,
          sizeVariance: 0.85,
          densityMultiplier: opts.density || 1.0,
          distribution: opts.dist || 'top',
          emotion: opts.dist === 'bottom' ? 'lethargic' : 'confident',
          customColors: opts.colors || ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'],
          lightAngleDeg: 135,
          faceMode: 'preset',
          face: opts.face || { eye: 'cartoon', nose: 'line', mouth: 'smile' },
          faceTransform: { offsetX: 0, offsetY: 0, scale: 1.0, eyeSpacing: 1.0 }
        };
        const segments = generateCharacterSegments(charData, true);
        const layout = threeEngine.computeCharacterLayout(segments, charData);

        const rad = (135 * Math.PI) / 180;
        const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
        const shadowDir = { x: -lightDir.x, y: -lightDir.y };

        const partsMap = {
          head: new THREE.Group(), torso: new THREE.Group(),
          arm_l1: new THREE.Group(), arm_r1: new THREE.Group(),
          arm_l2: new THREE.Group(), arm_r2: new THREE.Group(),
          tail: new THREE.Group()
        };
        Object.values(partsMap).forEach(g => group.add(g));

        const localFacing = [];
        segments.forEach((seg, sIdx) => {
          const x3d = (seg.x - layout.boxMidX) * layout.worldScale;
          const y3d = -(seg.y - layout.boxMidY) * layout.worldScale;
          // 3D 미술관과 동일한 깊이·두께 규격
          const z3d = ((seg.depth || 1.0) - 0.7) * 0.42 + 0.08;
          const s3d = Math.max(0.08, (seg.size || 40) * layout.worldScale);
          const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;
          const thickness = 0.052 + (sIdx % 4) * 0.011;

          const unit = threeEngine.createGeometricUnit(
            seg.shape || 'circle', s3d, seg.hex, thickness, hlRatio, lightDir, shadowDir, false, false
          );
          unit.position.set(x3d, y3d, z3d);
          unit.userData.originalZ = z3d;
          unit.userData.seqOrderZ = 0.004 + sIdx * 0.0005;
          localFacing.push(unit);
          allFacingUnits.push(unit);

          const pName = seg.part || 'torso';
          if (partsMap[pName]) partsMap[pName].add(unit);
          else partsMap.torso.add(unit);
        });

        threeEngine.appendDarkShadingUnits(segments, layout, lightDir, shadowDir, partsMap.torso, localFacing, false);
        localFacing.slice(-10).forEach(d => allFacingUnits.push(d));

        const faceMesh = threeEngine.attachFaceTextureToGroup(partsMap.head, charData, layout, localFacing);
        allFacingUnits.push(faceMesh);

        // 액자 속 X자 눈 텍스처 & 놀란 X눈 텍스처 (Scene 1~3) + 일반 놀람 텍스처
        const makeExtraTex = (faceCfg) => {
          const c = document.createElement('canvas');
          c.width = 256; c.height = 256;
          const tctx = c.getContext('2d');
          threeEngine.drawPresetFaceOnCtx(tctx, { ...charData, face: faceCfg }, 128, 128, 1.0, false, 0);
          const tex = new THREE.CanvasTexture(c);
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          return tex;
        };
        if (faceMesh && faceMesh.userData.faceInfo) {
          faceMesh.userData.faceInfo.trappedTex = makeExtraTex({ eye: 'x_eyes', nose: 'line', mouth: 'zigzag' });
          faceMesh.userData.faceInfo.surprisedTex = makeExtraTex({ eye: 'x_eyes', nose: 'dot', mouth: 'surprised' });
        }

        // 선글라스는 페이스 텍스처(eye: 'sunglasses')로 밀착 렌더링하여 3D 회전 시 오차 제거

        // 양손 쇼핑백 옵션 (Scene 6)
        if (opts.hasShoppingBags) {
          const makeBag = (colHex) => {
            const b = new THREE.Group();
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.18), new THREE.MeshBasicMaterial({ color: new THREE.Color(colHex) }));
            const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 8, 16, Math.PI), new THREE.MeshBasicMaterial({ color: 0x322942 }));
            handle.position.set(0, 0.20, 0);
            b.add(body, handle);
            return b;
          };
          const bagL = makeBag('#F72585');
          bagL.position.set(-1.15, -0.35, 0.15);
          partsMap.arm_l2.add(bagL);
          const bagR = makeBag('#FFCA3A');
          bagR.position.set(1.15, -0.35, 0.15);
          partsMap.arm_r2.add(bagR);
        }

        const actorRng = createSeededRng((opts.seed || 20261125) + 77);
        const motionRand = {
          spBodyY: 1.4 + actorRng() * 1.4,
          spBodyX: 1.1 + actorRng() * 1.2,
          ampBodyY: 0.62 + actorRng() * 0.42,
          ampBodyX: 0.16 + actorRng() * 0.14,
          ampBodyZ: 0.12 + actorRng() * 0.12,
          spWing: 2.8 + actorRng() * 2.6,
          ampWingZ: 0.38 + actorRng() * 0.36,
          ampWingY: 0.48 + actorRng() * 0.45,
          ampWingX: 0.24 + actorRng() * 0.28,
          spArm: 3.1 + actorRng() * 2.8,
          ampArmZ: 0.35 + actorRng() * 0.4,
          ampArmY: 0.45 + actorRng() * 0.45,
          spTail: 2.2 + actorRng() * 2.4,
          ph1: actorRng() * Math.PI * 2,
          ph2: actorRng() * Math.PI * 2,
          ph3: actorRng() * Math.PI * 2
        };

        const actor = {
          group, partsMap, faceMesh, localFacing, motionRand,
          extrudeFactor: opts.startFlat ? 0.015 : 1.0,
          animMode: opts.animMode || 'idle'
        };
        if (opts.scale) group.scale.setScalar(opts.scale);
        animatedActors.push(actor);
        return actor;
      }

      function applyExtrudeFactor(actor, factor) {
        actor.extrudeFactor = factor;
        actor.group.traverse(ch => {
          if (ch.userData && ch.userData.originalZ !== undefined) {
            const flatZ = ch.userData.seqOrderZ !== undefined ? ch.userData.seqOrderZ : 0.035;
            ch.position.z = THREE.MathUtils.lerp(flatZ, ch.userData.originalZ * 2.45, factor);
          }
          if (ch.userData && ch.userData.isExtrudedBody) {
            ch.scale.z = ch.userData.baseThickness * (0.015 + factor * 0.985);
          }
          if (ch.userData && ch.userData.isHighlight) {
            ch.position.z = THREE.MathUtils.lerp(0.002, ch.userData.baseHighlightZ || 0.04, factor);
          }
        });
      }

      /* ── 환경 레이어: 전경(z=+2.5), 중경(z=0), 배경(z=-6..-9) 패럴랙스 공간 ── */
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 42), new THREE.MeshBasicMaterial({ color: 0xEADCD0 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(18, -0.25, -4);
      scene.add(floor);

      const pathStrip = new THREE.Mesh(new THREE.PlaneGeometry(120, 3.2), new THREE.MeshBasicMaterial({ color: 0x322942 }));
      pathStrip.rotation.x = -Math.PI / 2;
      pathStrip.position.set(18, -0.24, 0.4);
      scene.add(pathStrip);

      // 배경 패럴랙스 (z = -5.5 ~ -9.0)
      const bgCols = ['#E7BEAC', '#1FAB95', '#117EAD', '#322942', '#8F1346'];
      for (let bx = -4; bx <= 48; bx += 4.2) {
        const col = bgCols[Math.abs(Math.round(bx)) % bgCols.length];
        const hBox = 2.6 + (Math.abs(Math.sin(bx * 0.7)) * 3.2);
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, hBox, 0.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(col) }));
        pillar.position.set(bx, hBox * 0.5 - 0.25, -6.2 - (Math.abs(Math.cos(bx)) * 2.8));
        scene.add(pillar);

        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.16, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(bgCols[(Math.abs(Math.round(bx)) + 2) % 5]) }));
        disc.rotation.x = Math.PI / 2;
        disc.position.set(bx + 1.4, 2.6 + Math.sin(bx) * 1.1, -5.4);
        scene.add(disc);
      }

      // 전경 패럴랙스 (z = +2.4 ~ +2.9) — 카메라 패닝 시 빠르게 지나감
      [6.4, 17.6, 29.8].forEach((fx, idx) => {
        const fgCol = idx === 0 ? 0x8F1346 : (idx === 1 ? 0x1FAB95 : 0x322942);
        const fgDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.14, 28), new THREE.MeshBasicMaterial({ color: fgCol }));
        fgDisc.rotation.x = Math.PI / 2;
        fgDisc.position.set(fx, 0.55 + (idx % 2) * 0.55, 2.55);
        scene.add(fgDisc);

        const fgStick = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 0.12), new THREE.MeshBasicMaterial({ color: 0xE7BEAC }));
        fgStick.position.set(fx + 0.45, 0.4, 2.45);
        scene.add(fgStick);
      });

      /* ── Scene 1~4 (x = 0): 갤러리 벽 + 액자 + 유리 + 파편 + 주인공 ── */
      const galleryWall = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 5.2), new THREE.MeshBasicMaterial({ color: 0xE7BEAC }));
      galleryWall.position.set(0, 2.1, -0.35);
      scene.add(galleryWall);

      const frameGroup = new THREE.Group();
      frameGroup.position.set(0, 1.82, 0);
      scene.add(frameGroup);

      const frameBacking = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.0), new THREE.MeshBasicMaterial({ color: 0xFAF7F2 }));
      frameBacking.position.set(0, 0, -0.05);
      frameGroup.add(frameBacking);

      const fBarMat = new THREE.MeshBasicMaterial({ color: 0x322942, transparent: true, opacity: 1 });
      const fTrimMat = new THREE.MeshBasicMaterial({ color: 0x8F1346 });
      const frameBars = [];
      [
        [3.42, 0.22, 0.18, 0, 1.56, 0.04],
        [3.42, 0.22, 0.18, 0, -1.56, 0.04],
        [0.22, 3.34, 0.18, -1.60, 0, 0.04],
        [0.22, 3.34, 0.18, 1.60, 0, 0.04]
      ].forEach(([bw, bh, bd, bx, by, bz]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), fBarMat);
        m.position.set(bx, by, bz);
        frameGroup.add(m);
        frameBars.push(m);
      });
      const innerRim = new THREE.Mesh(new THREE.BoxGeometry(3.04, 2.94, 0.04), fTrimMat);
      innerRim.position.set(0, 0, -0.03);
      frameGroup.add(innerRim);

      const frameGlass = new THREE.Mesh(
        new THREE.PlaneGeometry(2.96, 2.86),
        new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.16, depthWrite: false })
      );
      frameGlass.position.set(0, 0, 0.16);
      frameGlass.renderOrder = 35;
      frameGroup.add(frameGlass);

      // 28개 파편 메시 (Scene 4 폭발용)
      const shards = [];
      const shardGeo = threeEngine.sharedUnitGeoms.flatTri;
      const shardCols = [0xFAF7F2, 0x117EAD, 0x322942, 0x8F1346, 0xE7BEAC];
      for (let i = 0; i < 28; i++) {
        const sh = new THREE.Mesh(
          shardGeo,
          new THREE.MeshBasicMaterial({ color: shardCols[i % shardCols.length], transparent: true, opacity: 0.9, side: THREE.DoubleSide })
        );
        sh.scale.setScalar(0.18 + (i % 5) * 0.07);
        sh.position.set((Math.sin(i * 1.7) * 1.1), 1.82 + (Math.cos(i * 2.1) * 1.0), 0.18);
        sh.visible = false;
        scene.add(sh);
        shards.push({
          mesh: sh,
          vx: Math.cos(i * 0.9) * (2.5 + (i % 4) * 1.2),
          vy: Math.sin(i * 1.3) * (2.2 + (i % 3) * 1.1) + 1.4,
          vz: 2.2 + (i % 5) * 0.9,
          vrot: (i % 2 === 0 ? 1 : -1) * (4 + i * 0.3)
        });
      }
      let shardsBurst = false;

      // 주인공 (Scene 1–4): 액자 안에서 X자 눈으로 납작하게 시작
      const hero = buildOpeningCharacter({
        seed: 20261125,
        shape: 'circle',
        colors: ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'],
        dist: 'top',
        startFlat: true,
        animMode: 'trapped'
      });
      hero.group.position.set(0, 1.76, 0.02);
      scene.add(hero.group);
      applyExtrudeFactor(hero, 0.015);

      /* ── Scene 5 (x = 11.5): 카페 테이블에서 마주 앉아 대화 (가지각색 3D 컬러) ── */
      const cafeGroup = new THREE.Group();
      cafeGroup.position.set(11.5, 0, 0);
      scene.add(cafeGroup);

      const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.11, 28), new THREE.MeshBasicMaterial({ color: 0xE7BEAC }));
      tableTop.position.set(0, 0.92, 0);
      const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.24, 1.15, 16), new THREE.MeshBasicMaterial({ color: 0x322942 }));
      tableLeg.position.set(0, 0.34, 0);
      const mug1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.16, 16), new THREE.MeshBasicMaterial({ color: 0xFF595E }));
      mug1.position.set(-0.34, 1.05, 0.15);
      const mug2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.16, 16), new THREE.MeshBasicMaterial({ color: 0x00BBF9 }));
      mug2.position.set(0.32, 1.05, -0.1);
      cafeGroup.add(tableTop, tableLeg, mug1, mug2);

      const cafeA = buildOpeningCharacter({
        seed: 101, shape: 'circle',
        colors: ['#FF6B6B', '#FFD166', '#FFF3B0', '#06D6A0', '#118AB2'],
        scale: 0.85, animMode: 'chat_left'
      });
      cafeA.group.position.set(-1.35, 1.48, 0.1);
      applyExtrudeFactor(cafeA, 1.0);
      cafeGroup.add(cafeA.group);

      const cafeB = buildOpeningCharacter({
        seed: 202, shape: 'circle',
        colors: ['#7B2CBF', '#C77DFF', '#E0AAFF', '#FF9EBB', '#3C096C'],
        scale: 0.85, animMode: 'chat_right'
      });
      cafeB.group.position.set(1.35, 1.48, 0.1);
      applyExtrudeFactor(cafeB, 1.0);
      cafeGroup.add(cafeB.group);

      /* ── Scene 6 (x = 24.0): 선글라스+쇼핑백 큰 각진 캐릭터 & 벤치 작은 캐릭터 ── */
      const streetGroup = new THREE.Group();
      streetGroup.position.set(24.0, 0, 0);
      scene.add(streetGroup);

      // 벤치
      const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.65), new THREE.MeshBasicMaterial({ color: 0xE7BEAC }));
      benchSeat.position.set(1.75, 0.62, -0.35);
      const benchBack = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.48, 0.1), new THREE.MeshBasicMaterial({ color: 0x322942 }));
      benchBack.position.set(1.75, 0.92, -0.64);
      const benchLegL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.55), new THREE.MeshBasicMaterial({ color: 0x322942 }));
      benchLegL.position.set(0.95, 0.18, -0.35);
      const benchLegR = benchLegL.clone();
      benchLegR.position.set(2.55, 0.18, -0.35);
      streetGroup.add(benchSeat, benchBack, benchLegL, benchLegR);

      // 큰 각진 선글라스+쇼핑백 캐릭터 (비비드 시트러스 & 코발트)
      const bigShopper = buildOpeningCharacter({
        seed: 303, shape: 'square',
        colors: ['#FF9F1C', '#2EC4B6', '#FFBF69', '#E71D36', '#1982C4'],
        scale: 1.15,
        face: { eye: 'sunglasses', nose: 'line', mouth: 'smile' },
        hasShoppingBags: true, animMode: 'strut'
      });
      bigShopper.group.position.set(-1.15, 1.72, 0.45);
      applyExtrudeFactor(bigShopper, 1.0);
      streetGroup.add(bigShopper.group);

      // 벤치에 앉은 작은 동글 캐릭터 (파스텔 블로썸 & 세이지)
      const tinyBench = buildOpeningCharacter({
        seed: 404, shape: 'circle',
        colors: ['#F4ACB7', '#FFCAD4', '#84A98C', '#D8E2DC', '#FFE5D9'],
        scale: 0.54, animMode: 'bench_chill'
      });
      tinyBench.group.position.set(1.75, 1.28, -0.22);
      applyExtrudeFactor(tinyBench, 1.0);
      streetGroup.add(tinyBench.group);

      /* ── Scene 7 & 8 (x = 36.5): 다양한 기하학적 캐릭터들의 광장 & 하이 앵글 ── */
      const plazaGroup = new THREE.Group();
      plazaGroup.position.set(36.5, 0, 0);
      scene.add(plazaGroup);

      [3.8, 2.7, 1.6].forEach((radSize, rIdx) => {
        const ringCols = [0xE7BEAC, 0x117EAD, 0x8F1346];
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(radSize, radSize, 0.06, 36), new THREE.MeshBasicMaterial({ color: ringCols[rIdx] }));
        pad.position.set(0, -0.21 + rIdx * 0.02, -0.2);
        plazaGroup.add(pad);
      });

      const plazaConfigs = [
        { seed: 501, shape: 'triangle', colors: ['#06D6A0', '#FF7B00', '#FFD166', '#073B4C', '#EF476F'], x: -1.85, z: 0.3, scale: 0.92, mode: 'party' },
        { seed: 502, shape: 'circle', colors: ['#3A86FF', '#FF006E', '#8338EC', '#FFBE0B', '#FB5607'], x: -0.35, z: -0.55, scale: 1.0, mode: 'party' },
        { seed: 503, shape: 'square', colors: ['#52B788', '#D8F3DC', '#95D5B2', '#40916C', '#E07A5F'], x: 1.25, z: 0.25, scale: 0.88, mode: 'party' },
        { seed: 504, shape: 'circle', colors: ['#4CC9F0', '#F72585', '#7209B7', '#FFE66D', '#4361EE'], x: 2.55, z: -0.3, scale: 0.78, mode: 'party' }
      ];
      plazaConfigs.forEach(cfg => {
        const c = buildOpeningCharacter({
          seed: cfg.seed, shape: cfg.shape, colors: cfg.colors, scale: cfg.scale, animMode: cfg.mode
        });
        c.group.position.set(cfg.x, 1.55, cfg.z);
        applyExtrudeFactor(c, 1.0);
        plazaGroup.add(c.group);
      });

      /* ── HUD 제어 & 3D → 2D 말풍선 투영 ── */
      const counterEl = document.getElementById('splashCounter');
      const progressFill = document.getElementById('openingProgressFill');
      const bubbleEl = document.getElementById('openingBubble');
      const bubbleTagEl = document.getElementById('openingBubbleTag');
      const bubbleTextEl = document.getElementById('openingBubbleText');
      const cursorEl = document.getElementById('openingCursor');
      const ringEl = document.getElementById('openingClickRing');
      const clickTxtEl = document.getElementById('openingClickText');
      const crackEl = document.getElementById('openingCrackSvg');
      const endStageEl = document.getElementById('openingEndingStage');
      const typedTitleEl = document.getElementById('openingTypedTitle');

      const projVec = new THREE.Vector3();
      function updateBubbleScreenPos(worldX, worldY, worldZ) {
        if (!bubbleEl) return;
        projVec.set(worldX, worldY, worldZ).project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
        bubbleEl.style.left = Math.min(window.innerWidth - 110, Math.max(110, sx)) + 'px';
        bubbleEl.style.top = Math.min(window.innerHeight - 90, Math.max(80, sy)) + 'px';
      }

      function setHeroFace(mode) {
        if (!hero.faceMesh || !hero.faceMesh.userData.faceInfo) return;
        const info = hero.faceMesh.userData.faceInfo;
        if (mode === 'trapped' && info.trappedTex) hero.faceMesh.material.map = info.trappedTex;
        else if (mode === 'smile') hero.faceMesh.material.map = info.smileTex;
        else if (mode === 'surprised' && info.surprisedTex) hero.faceMesh.material.map = info.surprisedTex;
        else hero.faceMesh.material.map = info.normalTex;
        hero.faceMesh.material.needsUpdate = true;
      }
      setHeroFace('trapped');

      function fireClickFx(clickIdx) {
        setHeroFace('surprised');
        if (!isRecordingMp4 && window.MongmongAudio) {
          window.MongmongAudio.playSfx('glassTap', clickIdx);
        }
        if (typeof gsap === 'undefined') return;
        gsap.fromTo(cursorEl, { scale: 0.72 }, { scale: 1, duration: 0.18, ease: 'back.out(2)' });
        gsap.fromTo(ringEl, { scale: 0.25, opacity: 1 }, { scale: 2.8, opacity: 0, duration: 0.42, ease: 'power2.out' });
        gsap.fromTo(clickTxtEl,
          { opacity: 1, y: 0, scale: 0.7 },
          { opacity: 0, y: -34, scale: 1.15, duration: 0.45, ease: 'power2.out' }
        );
        const amp = 0.05 + clickIdx * 0.035;
        gsap.fromTo(frameGroup.rotation, { z: amp }, { z: 0, duration: 0.34, ease: 'elastic.out(1.2, 0.4)' });
        gsap.fromTo(frameGroup.position, { x: -amp }, { x: 0, duration: 0.34, ease: 'elastic.out(1.2, 0.4)' });
      }

      /* ── GSAP 18초 마스터 스토리보드 타임라인 ── */
      if (window.MongmongAudio) {
        window.MongmongAudio.setTrack('opening');
        window.MongmongAudio.tryAutoStart();
      }
      const tlState = { extrude: 0.015, typeChars: 0, sceneNum: 1 };
      let lastOpeningTyped = 0;
      const FULL_END_TITLE = 'MAKE YOUR MONGMONG';

      if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline({
          onUpdate: () => {
            const p = tl.progress();
            const sec = Math.min(18, Math.floor(p * 18));
            const sStr = sec < 10 ? '0' + sec : '' + sec;
            const scNum = Math.min(8, Math.max(1, Math.round(tlState.sceneNum)));
            if (counterEl) counterEl.textContent = `SCENE 0${scNum}/08 · 00:${sStr}`;
            if (progressFill) progressFill.style.width = (p * 100).toFixed(1) + '%';
          },
          onComplete: () => {
            splash.classList.add('is-ended');
            if (endStageEl) endStageEl.classList.add('is-interactive');
          }
        });
        openingTimeline = tl;

        // Scene #1 (00:00 - 00:02): 액자 속 2D 캐릭터 (X눈 표정) + "Let me go ㅠㅠ"
        tl.set(tlState, { sceneNum: 1 }, 0)
          .call(() => {
            lastOpeningTyped = 0;
            setHeroFace('trapped');
            hero.animMode = 'trapped';
            hero.group.rotation.set(0, 0, 0);
            if (bubbleTagEl) bubbleTagEl.textContent = '2D';
            if (bubbleTextEl) bubbleTextEl.textContent = 'Let me go ㅠㅠ';
            bubbleEl.classList.remove('is-thanks');
          }, null, 0.05)
          .to(bubbleEl, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.6)',
            onStart: () => {
              if (!isRecordingMp4 && window.MongmongAudio) {
                window.MongmongAudio.playVoiceBurst({ count: 4, shapeType: 'circle', contour: 'pleading', tag: 'openingBubble' });
              }
            }
          }, 0.12);

        // Scene #2 (00:02 - 00:04): 마우스 커서 등장 & 3회 클릭
        tl.set(tlState, { sceneNum: 2 }, 2.0)
          .fromTo(cursorEl,
            { left: '92vw', top: '88vh', opacity: 0 },
            { left: '50vw', top: '50vh', opacity: 1, duration: 0.45, ease: 'power2.out' }, 2.0
          )
          .call(() => fireClickFx(1), null, 2.48)
          .call(() => fireClickFx(2), null, 3.00)
          .call(() => fireClickFx(3), null, 3.52)
          .to(cursorEl, { opacity: 0, duration: 0.25 }, 3.85);

        // Scene #3 (00:04 - 00:05): 유리 금(Crack) 클로즈업
        tl.set(tlState, { sceneNum: 3 }, 4.0)
          .to(camState, { z: 3.65, y: 1.85, duration: 0.85, ease: 'power2.inOut' }, 4.0)
          .fromTo(crackEl, { opacity: 0, scale: 0.45 }, {
            opacity: 1,
            scale: 1.04,
            duration: 0.28,
            ease: 'back.out(2)',
            onStart: () => {
              if (!isRecordingMp4 && window.MongmongAudio) window.MongmongAudio.playSfx('crack');
            }
          }, 4.08);

        // Scene #4 (00:05 - 00:08): 액자 파괴 + 유리 산산조각 효과음 + 2D -> 3D 돌출 + "감사^^"
        tl.set(tlState, { sceneNum: 4 }, 5.0)
          .to(bubbleEl, { opacity: 0, scale: 0.6, duration: 0.16 }, 4.95)
          .call(() => {
            crackEl.style.opacity = '0';
            frameGlass.visible = false;
            shardsBurst = true;
            shards.forEach(s => { s.mesh.visible = true; });
            hero.animMode = 'happy_free';
            setHeroFace('smile');
            if (!isRecordingMp4 && window.MongmongAudio) {
              window.MongmongAudio.playSfx('glassShatter');
            }
          }, null, 5.0)
          .to(frameBars.map(b => b.rotation), { z: (i) => (i % 2 === 0 ? 1 : -1) * 0.28, duration: 0.5, ease: 'power2.out' }, 5.0)
          .to(fBarMat, { opacity: 0.45, duration: 0.5 }, 5.0)
          .to(hero.group.position, { z: 1.85, y: 1.85, duration: 0.9, ease: 'back.out(1.6)' }, 5.02)
          .to(tlState, {
            extrude: 1.0,
            duration: 0.95,
            ease: 'elastic.out(1.1, 0.55)',
            onUpdate: () => applyExtrudeFactor(hero, tlState.extrude)
          }, 5.02)
          .to(camState, { x: 0.3, y: 1.8, z: 5.8, duration: 1.2, ease: 'power2.out' }, 5.25)
          .call(() => {
            if (bubbleTagEl) bubbleTagEl.textContent = '3D';
            if (bubbleTextEl) bubbleTextEl.textContent = '감사^^';
            bubbleEl.classList.add('is-thanks');
          }, null, 5.45)
          .to(bubbleEl, {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.8)',
            onStart: () => {
              if (!isRecordingMp4 && window.MongmongAudio) {
                window.MongmongAudio.playVoiceBurst({ count: 3, shapeType: 'circle', contour: 'rising', mood: 'excited', tag: 'openingThanks' });
              }
            }
          }, 5.5)
          .to(bubbleEl, { opacity: 0, scale: 0.7, duration: 0.35 }, 7.6);

        // Scene #5 (00:08 - 00:10): 패럴랙스 일상 1 (카페 테이블)
        tl.set(tlState, { sceneNum: 5 }, 8.0)
          .to(camState, { x: 11.5, lx: 11.5, y: 1.75, ly: 1.65, z: 5.8, duration: 1.55, ease: 'power2.inOut' }, 8.0);

        // Scene #6 (00:10 - 00:12): 패럴랙스 일상 2 (선글라스+쇼핑백 큰 캐릭터 & 벤치 작은 캐릭터)
        tl.set(tlState, { sceneNum: 6 }, 10.0)
          .to(camState, { x: 24.0, lx: 24.0, y: 1.85, ly: 1.72, z: 6.1, duration: 1.45, ease: 'power2.inOut' }, 10.0)
          .fromTo(bigShopper.group.position, { x: -1.8 }, { x: -0.65, duration: 1.8, ease: 'power1.inOut' }, 10.1);

        // Scene #7 (00:12 - 00:14): 패럴랙스 일상 3 (삼각형 머리 등 개성 캐릭터 모임)
        tl.set(tlState, { sceneNum: 7 }, 12.0)
          .to(camState, { x: 36.5, lx: 36.5, y: 1.9, ly: 1.7, z: 6.5, duration: 1.45, ease: 'power2.inOut' }, 12.0);

        // Scene #8 (00:14 - 00:18): 하이 앵글 + "MAKE YOUR MONGMONG" 타이핑 엔딩
        tl.set(tlState, { sceneNum: 8 }, 14.0)
          .to(camState, { x: 36.5, y: 7.4, z: 9.6, lx: 36.5, ly: 1.25, lz: -0.3, duration: 2.5, ease: 'power2.inOut' }, 14.0)
          .to(endStageEl, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 14.5)
          .to(tlState, {
            typeChars: FULL_END_TITLE.length,
            duration: 2.3,
            ease: 'none',
            onUpdate: () => {
              const cnt = Math.round(tlState.typeChars);
              if (typedTitleEl) typedTitleEl.textContent = FULL_END_TITLE.slice(0, cnt);
              if (cnt > lastOpeningTyped) {
                const ch = FULL_END_TITLE.charAt(cnt - 1);
                lastOpeningTyped = cnt;
                if (!isRecordingMp4 && window.MongmongAudio) {
                  window.MongmongAudio.playVoiceBlip({ char: ch, shapeType: 'circle', minGapSec: 0.055 });
                }
              }
            }
          }, 14.8);
      }

      /* ── 실시간 렌더 루프 & 결정론적 MP4 프레임 스텝 ── */
      const clock = new THREE.Clock();
      const camQuat = new THREE.Quaternion();
      const invParentQuat = new THREE.Quaternion();
      let isRecordingMp4 = false;

      function resetOpeningVisualsForTime(tSec) {
        if (tSec < 5.0) {
          shardsBurst = false;
          frameGlass.visible = true;
          frameBars.forEach(b => {
            b.rotation.z = 0;
            b.material.opacity = 1;
          });
          shards.forEach((s, i) => {
            s.mesh.visible = false;
            s.mesh.position.set((Math.sin(i * 1.7) * 1.1), 1.82 + (Math.cos(i * 2.1) * 1.0), 0.18);
            s.mesh.rotation.set(0, 0, 0);
            s.mesh.material.opacity = 0.9;
            s.vx = Math.cos(i * 0.9) * (2.5 + (i % 4) * 1.2);
            s.vy = Math.sin(i * 1.3) * (2.2 + (i % 3) * 1.1) + 1.4;
          });
          hero.animMode = 'trapped';
          hero.group.position.set(0, 1.76, 0.02);
          hero.group.rotation.set(0, 0, 0);
          applyExtrudeFactor(hero, 0.015);
          if (tSec < 2.45) setHeroFace('trapped');
          else setHeroFace('surprised');
        }
      }

      function stepOpeningSceneAt(t, dt) {
        camera.position.set(camState.x, camState.y, camState.z);
        camera.lookAt(camState.lx, camState.ly, camState.lz);
        camera.updateMatrixWorld();
        camQuat.copy(camera.quaternion);

        // 유리 파편 물리
        if (shardsBurst) {
          shards.forEach(s => {
            if (!s.mesh.visible) return;
            s.vy -= 9.8 * dt;
            s.mesh.position.x += s.vx * dt;
            s.mesh.position.y += s.vy * dt;
            s.mesh.position.z += s.vz * dt;
            s.mesh.rotation.z += s.vrot * dt;
            s.mesh.rotation.x += s.vrot * 0.6 * dt;
            s.mesh.material.opacity = Math.max(0, s.mesh.material.opacity - dt * 0.45);
            if (s.mesh.material.opacity <= 0) s.mesh.visible = false;
          });
        }

        // 각 씬 캐릭터 모션: 팔·날개는 고정하고, 몸의 각도만 좌우/상하로 틀어 3D 두께감 노출 (3D 미술관과 동일)
        animatedActors.forEach((actor, idx) => {
          const pm = actor.partsMap;
          const m = actor.animMode;
          const mr = actor.motionRand || {};

          // 팔·날개·머리·꼬리는 움직이지 않음 (액자 탈출 직전 미세 떨림 제외)
          if (pm.head) pm.head.rotation.set(0, 0, 0);
          if (pm.arm_l1) pm.arm_l1.rotation.set(0, 0, 0);
          if (pm.arm_r1) pm.arm_r1.rotation.set(0, 0, 0);
          if (pm.arm_l2) pm.arm_l2.rotation.set(0, 0, 0);
          if (pm.arm_r2) pm.arm_r2.rotation.set(0, 0, 0);
          if (pm.tail) pm.tail.rotation.set(0, 0, 0);

          if (m === 'trapped') {
            actor.group.rotation.set(0, 0, Math.sin(t * 14) * 0.035);
          } else {
            // 3D 입체화 이후: 몸 전체 각도를 부드럽게 틀어 측면 두께와 깊이감 강조
            const spY = 0.85 + (idx % 3) * 0.22;
            const spX = 0.62 + (idx % 4) * 0.16;
            const ph = mr.ph1 || idx * 1.1;
            const bodyYaw = Math.sin(t * spY + ph) * 0.52;
            const bodyPitch = Math.cos(t * spX + ph) * 0.14;

            if (m === 'happy_free') {
              actor.group.position.y = 1.85 + Math.abs(Math.sin(t * 3.6)) * 0.14;
              actor.group.rotation.set(bodyPitch, bodyYaw, 0);
            } else if (m === 'chat_left' || m === 'chat_right') {
              const dir = m === 'chat_left' ? 1 : -1;
              actor.group.rotation.set(bodyPitch * 0.85, dir * 0.36 + bodyYaw * 0.8, 0);
            } else if (m === 'strut') {
              actor.group.position.y = 1.72 + Math.abs(Math.sin(t * 4.2)) * 0.08;
              actor.group.rotation.set(bodyPitch * 0.75, bodyYaw * 0.9, 0);
            } else if (m === 'bench_chill') {
              actor.group.rotation.set(bodyPitch * 0.8, bodyYaw * 0.75, 0);
            } else if (m === 'party') {
              actor.group.position.y = 1.55 + Math.abs(Math.sin(t * 3.5 + idx * 0.9)) * 0.16;
              actor.group.rotation.set(bodyPitch, bodyYaw, 0);
            }
          }

          // 3D 미술관(threeEngine)과 동일하게 평면 정면 vs 측면 두께 0.75 비율 블렌딩
          actor.localFacing.forEach(unit => {
            if (unit && unit.parent) {
              unit.parent.getWorldQuaternion(invParentQuat);
              invParentQuat.invert();
              const targetQuat = invParentQuat.clone().multiply(camQuat);
              if (actor.extrudeFactor > 0.02) {
                targetQuat.slerp(new THREE.Quaternion(), actor.extrudeFactor * 0.75);
              }
              unit.quaternion.copy(targetQuat);
            }
          });
        });

        // 말풍선 위치 추적 (Scenes 1–4)
        if (tlState.sceneNum <= 4) {
          updateBubbleScreenPos(hero.group.position.x + 1.05, hero.group.position.y + 0.95, hero.group.position.z);
        }

        renderer.render(scene, camera);
      }

      function animateOpening() {
        if (splashDismissed) return;
        if (!isRecordingMp4) {
          const dt = Math.min(0.05, clock.getDelta());
          const t = clock.elapsedTime;
          stepOpeningSceneAt(t, dt);
        }
        splashAnimId = requestAnimationFrame(animateOpening);
      }

      window.__openingRecorderCtx = {
        renderDeterministicFrame: (sec, dt, width, height) => {
          isRecordingMp4 = true;
          if (camera.aspect !== width / height) {
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
          }
          if (sec === 0) resetOpeningVisualsForTime(0);
          if (openingTimeline) {
            openingTimeline.pause();
            openingTimeline.seek(sec, false);
          }
          stepOpeningSceneAt(sec, dt);
          return {
            webglCanvas: renderer.domElement,
            sec,
            sceneNum: Math.min(8, Math.max(1, Math.round(tlState.sceneNum))),
            bubblePos: (() => {
              const v = new THREE.Vector3(hero.group.position.x + 1.05, hero.group.position.y + 0.95, hero.group.position.z).project(camera);
              return { x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height };
            })(),
            typedCount: Math.round(tlState.typeChars || 0)
          };
        },
        restoreLiveView: () => {
          isRecordingMp4 = false;
          onResize();
          if (openingTimeline) openingTimeline.play();
        }
      };

      function onResize() {
        const nw = window.innerWidth;
        const nh = window.innerHeight;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
      window.addEventListener('resize', onResize);

      splashCleanup = () => {
        window.removeEventListener('resize', onResize);
        window.__openingRecorderCtx = null;
        renderer.dispose();
      };

      splashAnimId = requestAnimationFrame(animateOpening);
    }

    /* ── 18초 오프닝 영상 MP4 내보내기 (WebCodecs H.264 + Mp4Muxer / MediaRecorder 폴백) ── */
    async function exportOpeningMP4() {
      const ctxApi = window.__openingRecorderCtx;
      const btn = document.getElementById('btnDownloadMp4');
      if (!ctxApi) {
        showToast('오프닝 화면이 열려 있을 때 MP4를 저장할 수 있습니다. 오프닝 다시보기를 눌러주세요!');
        return;
      }

      const W = 1280, H = 720, FPS = 30, TOTAL_SEC = 18;
      const TOTAL_FRAMES = FPS * TOTAL_SEC;
      const compCanvas = document.createElement('canvas');
      compCanvas.width = W;
      compCanvas.height = H;
      const ctx = compCanvas.getContext('2d');

      const drawOverlaysOnFrame = (info) => {
        const sec = info.sec;
        const p = sec / TOTAL_SEC;
        const scNum = info.sceneNum;
        const sStr = String(Math.min(18, Math.floor(sec))).padStart(2, '0');

        // 1. 좌상단 씬 카운터 카드
        ctx.save();
        ctx.fillStyle = 'rgba(50, 41, 66, 0.85)';
        ctx.beginPath(); ctx.roundRect(24, 24, 304, 84, 18); ctx.fill();
        ctx.fillStyle = '#FAF7F2';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(20, 18, 304, 84, 18); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#322942';
        ctx.font = '900 12px sans-serif';
        ctx.fillText('MONGMONG-ISM', 34, 38);
        ctx.fillStyle = '#5B506D';
        ctx.font = '800 10px monospace';
        ctx.fillText('Mongstyle · 2D FRAME -> 3D WORLD', 34, 54);

        ctx.fillStyle = '#322942';
        ctx.beginPath(); ctx.roundRect(34, 62, 160, 20, 10); ctx.fill();
        ctx.fillStyle = '#FAF7F2';
        ctx.font = '900 10px monospace';
        ctx.fillText(`SCENE 0${scNum}/08 · 00:${sStr}`, 44, 75);

        ctx.fillStyle = '#E7BEAC';
        ctx.beginPath(); ctx.roundRect(34, 88, 276, 5, 3); ctx.fill();
        ctx.fillStyle = '#8F1346';
        ctx.beginPath(); ctx.roundRect(34, 88, Math.max(6, 276 * p), 5, 3); ctx.fill();
        ctx.restore();

        // 2. 말풍선 ("Let me go ㅠㅠ" / "감사^^")
        let bubbleOp = 0, isThanks = false;
        if (sec >= 0.15 && sec <= 4.95) {
          bubbleOp = Math.min(1, (sec - 0.15) / 0.35);
        } else if (sec >= 5.45 && sec <= 7.8) {
          bubbleOp = sec < 5.8 ? (sec - 5.45) / 0.35 : (sec > 7.45 ? Math.max(0, (7.8 - sec) / 0.35) : 1);
          isThanks = true;
        }
        if (bubbleOp > 0.02) {
          ctx.save();
          ctx.globalAlpha = bubbleOp;
          const bx = Math.min(W - 140, Math.max(140, info.bubblePos.x));
          const by = Math.min(H - 100, Math.max(90, info.bubblePos.y));
          const msg = isThanks ? '감사^^' : 'Let me go ㅠㅠ';
          const tag = isThanks ? '3D' : '2D';
          const bw = isThanks ? 132 : 196, bh = 44;
          ctx.fillStyle = 'rgba(50,41,66,0.82)';
          ctx.beginPath(); ctx.roundRect(bx - bw / 2 - 4, by - bh / 2 + 5, bw, bh, 18); ctx.fill();
          ctx.fillStyle = '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 18); ctx.fill(); ctx.stroke();
          ctx.fillStyle = isThanks ? '#1FAB95' : '#8F1346';
          ctx.beginPath(); ctx.roundRect(bx - bw / 2 + 10, by - 11, 32, 22, 11); ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(tag, bx - bw / 2 + 26, by + 4);
          ctx.fillStyle = '#322942';
          ctx.textAlign = 'left';
          ctx.font = '900 16px sans-serif';
          ctx.fillText(msg, bx - bw / 2 + 50, by + 5);
          ctx.restore();
        }

        // 3. Scene 2 커서 & Click 이펙트
        if (sec >= 2.0 && sec <= 3.95) {
          const moveT = Math.min(1, (sec - 2.0) / 0.45);
          const cx = W * (0.92 + (0.50 - 0.92) * moveT);
          const cy = H * (0.88 + (0.50 - 0.88) * moveT);
          [2.48, 3.00, 3.52].forEach(ct => {
            if (sec >= ct && sec < ct + 0.42) {
              const f = (sec - ct) / 0.42;
              ctx.save();
              ctx.globalAlpha = 1 - f;
              ctx.strokeStyle = '#8F1346';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.arc(W * 0.5, H * 0.5, 16 + f * 52, 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = '#8F1346';
              ctx.font = '900 20px sans-serif';
              ctx.fillText('Click!', W * 0.5 + 14, H * 0.5 - 24 - f * 26);
              ctx.restore();
            }
          });
          ctx.save();
          ctx.fillStyle = '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, cy + 32);
          ctx.lineTo(cx + 9, cy + 25);
          ctx.lineTo(cx + 15, cy + 38);
          ctx.lineTo(cx + 21, cy + 35);
          ctx.lineTo(cx + 15, cy + 22);
          ctx.lineTo(cx + 26, cy + 22);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // 4. Scene 3 유리 균열
        if (sec >= 4.08 && sec < 5.0) {
          ctx.save();
          ctx.translate(W * 0.5, H * 0.5);
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          [
            [[0, 0], [-34, -52], [-74, -98], [-108, -132]],
            [[0, 0], [44, -42], [90, -74], [132, -106]],
            [[0, 0], [-54, 22], [-106, 58], [-146, 86]],
            [[0, 0], [32, 56], [78, 104], [112, 142]]
          ].forEach(pts => {
            ctx.beginPath();
            pts.forEach(([px, py], pi) => pi === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py));
            ctx.stroke();
          });
          ctx.restore();
        }

        // 5. Scene 8 하이 앵글 엔딩 타이틀 ("MAKE YOUR MONGMONG")
        if (sec >= 14.5) {
          const op = Math.min(1, (sec - 14.5) / 0.6);
          const title = 'MAKE YOUR MONGMONG'.slice(0, Math.max(0, info.typedCount));
          ctx.save();
          ctx.globalAlpha = op;
          ctx.fillStyle = 'rgba(50, 41, 66, 0.85)';
          ctx.beginPath(); ctx.roundRect(W / 2 - 332, H / 2 - 96, 680, 128, 30); ctx.fill();
          ctx.fillStyle = '#FAF7F2';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.roundRect(W / 2 - 340, H / 2 - 104, 680, 128, 30); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#322942';
          ctx.textAlign = 'center';
          ctx.font = '900 44px sans-serif';
          ctx.fillText(title, W / 2, H / 2 - 44);
          ctx.fillStyle = '#8F1346';
          ctx.font = '800 13px monospace';
          ctx.fillText('Mong-style', W / 2, H / 2 - 12);
          ctx.restore();
        }
      };

      if (btn) {
        btn.disabled = true;
        btn.textContent = '🎬 MP4 준비 중...';
      }

      try {
        let mp4Blob = null;
        const canWebCodecs = typeof VideoEncoder !== 'undefined' && typeof Mp4Muxer !== 'undefined';
        let h264Supported = false;
        if (canWebCodecs) {
          try {
            const sup = await VideoEncoder.isConfigSupported({
              codec: 'avc1.42001f',
              width: W,
              height: H,
              bitrate: 4_500_000,
              framerate: FPS
            });
            h264Supported = !!sup.supported;
          } catch (e) {}
        }

        if (canWebCodecs && h264Supported) {
          const muxer = new Mp4Muxer.Muxer({
            target: new Mp4Muxer.ArrayBufferTarget(),
            video: { codec: 'avc', width: W, height: H },
            fastStart: 'in-memory'
          });
          const encoder = new VideoEncoder({
            output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
            error: (err) => console.error('VideoEncoder error:', err)
          });
          encoder.configure({
            codec: 'avc1.42001f',
            width: W,
            height: H,
            bitrate: 4_500_000,
            framerate: FPS
          });

          for (let f = 0; f < TOTAL_FRAMES; f++) {
            const sec = f / FPS;
            const info = ctxApi.renderDeterministicFrame(sec, 1 / FPS, W, H);
            ctx.clearRect(0, 0, W, H);
            ctx.drawImage(info.webglCanvas, 0, 0, W, H);
            drawOverlaysOnFrame(info);

            const vf = new VideoFrame(compCanvas, { timestamp: Math.round(f * (1_000_000 / FPS)), duration: Math.round(1_000_000 / FPS) });
            encoder.encode(vf, { keyFrame: f % FPS === 0 });
            vf.close();

            if (f % 15 === 0) {
              if (btn) btn.textContent = `🎬 MP4 생성 중 ${Math.round((f / TOTAL_FRAMES) * 100)}%`;
              await new Promise(r => setTimeout(r, 0));
            }
          }
          await encoder.flush();
          muxer.finalize();
          mp4Blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
        } else {
          // MediaRecorder 폴백 (video/mp4 우선, 미지원 시 webm)
          const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1')
            ? 'video/mp4;codecs=avc1'
            : (MediaRecorder.isTypeSupported('video/mp4') ? 'video/mp4' : 'video/webm');
          const stream = compCanvas.captureStream(FPS);
          const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_500_000 });
          const chunks = [];
          rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
          const donePromise = new Promise(res => { rec.onstop = res; });
          rec.start();
          for (let f = 0; f < TOTAL_FRAMES; f++) {
            const sec = f / FPS;
            const info = ctxApi.renderDeterministicFrame(sec, 1 / FPS, W, H);
            ctx.clearRect(0, 0, W, H);
            ctx.drawImage(info.webglCanvas, 0, 0, W, H);
            drawOverlaysOnFrame(info);
            if (btn && f % 15 === 0) btn.textContent = `🎬 녹화 중 ${Math.round((f / TOTAL_FRAMES) * 100)}%`;
            await new Promise(r => setTimeout(r, 1000 / FPS));
          }
          rec.stop();
          await donePromise;
          mp4Blob = new Blob(chunks, { type: mime });
        }

        window.__lastOpeningMp4Blob = mp4Blob;
        const url = URL.createObjectURL(mp4Blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = mp4Blob.type.includes('webm') ? 'mongmong-opening-18s.webm' : 'mongmong-opening-18s.mp4';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast(`🎬 오프닝 영상(${(mp4Blob.size / 1024).toFixed(0)} KB) 다운로드가 시작되었습니다!`);
      } catch (err) {
        console.error('MP4 export error:', err);
        showToast('MP4 내보내기 중 오류가 발생했습니다.');
      } finally {
        ctxApi.restoreLiveView();
        if (btn) {
          btn.disabled = false;
          btn.textContent = '🎬 MP4 저장';
        }
      }
    }

    /* =========================================================================
       1. 전역 상태 & 몽몽 아틀리에 (Three.js 3D 조형 크리에이터 + 연속 기하학 UI)
       ========================================================================= */
    const SITE_PALETTE = ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'];

    const STATE = {
      seed: 20261125,
      shapeType: 'circle',
      baseSizeMultiplier: 1.0,
      sizeVariance: 0.85,
      densityMultiplier: 1.0,
      distribution: 'top', // 'top' | 'bottom' | 'balanced' | 'wings'
      lightAngleDeg: 135,
      emotion: 'confident',
      colorTheme: 'spatialbook',
      activePaintColor: '#8F1346',
      paintTarget: 'unit', // 'unit' | 'head' | 'torso' | 'arms' | 'tail' | 'all'
      partColors: {},
      unitColorOverrides: {},
      customColors: null,
      frameStyle: 'gold',
      current3DAction: 'flying',
      faceMode: 'preset',
      mood: 'happy', // 'happy' | 'surprised' | 'sleepy' | 'confident' | 'neutral'
      face: {
        eye: 'cartoon',
        nose: 'line',
        mouth: 'smile',
        brow: 'arch'
      },
      faceTransform: {
        offsetX: 0,
        offsetY: 0,
        scale: 1.0,
        eyeSpacing: 1.0
      },
      title: '새벽의 몽상가 No. 01',
      artist: 'Jeong-Soyoon',
      notes: '5색 기하 조형 인스톨레이션'
    };

    const COLOR_THEMES = {
      spatialbook: {
        name: '🎨 몽몽 기본 5색',
        colors: ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD']
      },
      sunset_pop: {
        name: '🌅 선셋 팝 5색',
        colors: ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93']
      },
      pastel_candy: {
        name: '🍬 파스텔 캔디 5색',
        colors: ['#FF99C8', '#FCF6BD', '#D0F4DE', '#A9DEF9', '#E4C1F9']
      },
      cyber_mint: {
        name: '⚡ 네온 아케이드 5색',
        colors: ['#00F5D4', '#00BBF9', '#FEE440', '#F15BB5', '#9B5DE5']
      },
      terracotta: {
        name: '🏺 어스 테라코타 5색',
        colors: ['#E07A5F', '#F2CC8F', '#81B29A', '#3D405B', '#F4F1DE']
      },
      midnight_berry: {
        name: '🫐 미드나잇 베리 5색',
        colors: ['#F72585', '#7209B7', '#3A0CA3', '#4361EE', '#4CC9F0']
      }
    };

    const ATELIER_CHATTER_LINES = [
      { tag: '정체성', text: '나는 평면 도형들이 40~85% 겹쳐서 태어난 몽몽이야!' },
      { tag: '정체성', text: '액자 속에선 납작했지만, 내 마음속 깊이는 3D로 꽉 차 있어.' },
      { tag: '정체성', text: '내 팔이 4개인 이유? 좋아하는 색을 한 번에 다 안고 싶어서!' },
      { tag: '정체성', text: '개별 도형은 늘 정면을 바라보며 나만의 입체 리듬을 만들어.' },
      { tag: '정체성', text: '80% 어두운 그림자가 깔려줘야 내 존재감이 제대로 살아나지!' },
      { tag: '정체성', text: '반짝이는 작은 하이라이트 점 하나가 내 얼굴의 포인트야.' },
      { tag: '정체성', text: '긴 꼬리는 내 기분 안테나야. 신날 땐 저절로 살랑거려!' },
      { tag: '취미', text: '내 취미는 135° 대각선 빛 아래에서 낮잠 자면서 반짝이기야.' },
      { tag: '취미', text: '심심할 땐 거울 앞에서 원·사각·삼각 변신 포즈를 연습해!' },
      { tag: '취미', text: '주말엔 거대한 3D 미술관 책장을 넘기며 산책하는 걸 좋아해.' },
      { tag: '취미', text: '동그라미 틈새로 숨바꼭질하는 게 내 숨겨진 특기거든!' },
      { tag: '취미', text: '카페 테이블에 앉아 진한 버건디 에스프레소 마시는 게 낙이야.' },
      { tag: '취미', text: '음악이 나오면 팔 4개랑 몸통을 마음대로 돌리며 3D 댄스를 춰!' },
      { tag: '취미', text: '내 작은 취미는 그림자 조각 10개를 몰래 줄 세워 두는 거야.' },
      { tag: '흥미', text: '요즘 최대 관심사는 네가 골라주는 새로운 컬러 팔레트 조합이야!' },
      { tag: '흥미', text: '거대한 입체 책 페이지 사이를 날아다닐 생각을 하면 벌써 두근거려.' },
      { tag: '흥미', text: '네 마우스 커서가 근처로 오면 간지러워서 자꾸 눈웃음이 나와!' },
      { tag: '흥미', text: '단순한 도형이 10번 이상 겹쳐서 입체가 되는 원리가 정말 신기하지?' },
      { tag: '흥미', text: '오늘은 나한테 어떤 멋있는 작품 제목을 지어줄 거야?' },
      { tag: '흥미', text: '전시장에 나가면 선글라스 낀 친구랑 쇼핑도 같이 가고 싶어!' }
    ];

    function createSeededRng(seedVal) {
      let a = (seedVal || 20261125) | 0;
      return function() {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    /* =========================================================================
       2. 사용자 전용 미술관 컬렉션 저장소 (사용자 캐릭터 이외의 샘플/큐레이션 없음)
       ========================================================================= */
    const MuseumStorage = {
      STORAGE_KEY: 'mongmong_museum_user_only_v5',

      getAll: function() {
        try {
          const raw = localStorage.getItem(this.STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
          }
        } catch (e) {}
        return [];
      },

      saveAll: function(list) {
        try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
      },

      addArtwork: function(art) {
        const list = this.getAll();
        list.push(art);
        this.saveAll(list);
        return list;
      },

      removeArtwork: function(id) {
        const list = this.getAll().filter(item => item.id !== id);
        this.saveAll(list);
        return list;
      },

      getArtworkById: function(id) {
        return this.getAll().find(a => a.id === id) || null;
      }
    };

    function generateCharacterSegments(charData, forceRegen = false) {
      if (!forceRegen && charData.segments && Array.isArray(charData.segments) && charData.segments.length > 0) {
        return charData.segments;
      }
      const rnd = createSeededRng(charData.seed || 20261125);
      const rr = (a, b) => a + (b - a) * rnd();
      const cx = 300, cy = 300, cSize = 600;
      const mult = charData.baseSizeMultiplier || 1.0;
      const baseUnitSize = cSize * 0.125 * mult;
      const variance = charData.sizeVariance !== undefined ? charData.sizeVariance : 0.85; // 30–115%
      const minScale = Math.max(0.30, 1.0 - variance * 0.65);
      const maxScale = Math.min(1.15, 0.72 + variance * 0.45);
      const density = charData.densityMultiplier || 1.0;
      const distMode = charData.distribution || 'top';

      const palette = (charData.customColors && charData.customColors.length > 0)
        ? charData.customColors
        : SITE_PALETTE;

      // 규칙 1: 처음 선택한 단일 기본 평면 도형을 끝까지 바꾸거나 변형시키지 않음
      const chosenShape = (charData.shapeType === 'square' || charData.shapeType === 'triangle') ? charData.shapeType : 'circle';

      const isTopHeavy = (distMode === 'top' || (distMode !== 'bottom' && distMode !== 'balanced' && distMode !== 'wings' && charData.emotion === 'confident'));
      const isBottomHeavy = (distMode === 'bottom');
      const isWingsWide = (distMode === 'wings');
      const torsoCenterY = isTopHeavy ? cy - 36 : (isBottomHeavy ? cy + 44 : cy);

      const segments = [];
      let globalIdx = 0;

      const pushSeg = (part, x, y, s, depth) => {
        let hex = palette[globalIdx % palette.length];
        if (charData.partColors) {
          const pKey = part.startsWith('arm_') ? 'arms' : part;
          if (charData.partColors[pKey]) hex = charData.partColors[pKey];
        }
        if (charData.unitColorOverrides && charData.unitColorOverrides[globalIdx]) {
          hex = charData.unitColorOverrides[globalIdx];
        }
        segments.push({
          unitIndex: globalIdx,
          shape: chosenShape,
          part,
          x,
          y,
          size: s,
          hex,
          depth
        });
        globalIdx++;
      };

      // 규칙 2 & 5: 최소 40% ~ 최대 85% 겹침 (step = avgDiameter * 0.15..0.60), 크기 30%~115%, 10회 이상 반복
      const stepFactor = () => rr(0.15, 0.60);
      const clampSizeScale = (v) => Math.max(0.30, Math.min(1.15, v));

      // 1. 몸통 (Torso) — 최소 10회 이상 반복
      const torsoCount = Math.max(10, Math.round((isTopHeavy ? 15 : (isBottomHeavy ? 18 : 13)) * density));
      let prevPos = { x: cx, y: torsoCenterY };
      let prevS = baseUnitSize;
      for (let i = 0; i < torsoCount; i++) {
        const sScale = clampSizeScale(rr(minScale, maxScale) * (isBottomHeavy ? (0.85 + (i / torsoCount) * 0.25) : 1.0));
        const s = baseUnitSize * sScale;
        const ang = i * 0.72 + rr(-0.2, 0.2);
        const step = ((prevS + s) * 0.5) * stepFactor();
        const posX = prevPos.x + Math.cos(ang) * step;
        const posY = prevPos.y + Math.sin(ang) * step + (isBottomHeavy ? 0.12 : -0.10) * s;
        pushSeg('torso', posX, posY, s, 0.6 + (i / torsoCount) * 0.4);
        prevPos = { x: posX, y: posY };
        prevS = s;
      }

      // 2. 머리 1개 (Head) — 규칙 6: 자신감=상부 +120% (2.2배) 분포, 무기력=하부 +120% (2.2배) 분포
      const headBaseY = isTopHeavy ? torsoCenterY - 122 : (isBottomHeavy ? torsoCenterY - 84 : torsoCenterY - 106);
      const headCount = Math.max(10, Math.round((isTopHeavy ? 22 : 10) * density));
      let headPos = { x: cx, y: headBaseY };
      let headPrevS = baseUnitSize * 0.85;
      for (let i = 0; i < headCount; i++) {
        const sScale = clampSizeScale(rr(minScale, maxScale) * (isTopHeavy ? 1.05 : 0.88));
        const s = baseUnitSize * 0.85 * sScale;
        const ang = i * 0.88 + rr(-0.18, 0.18);
        const step = ((headPrevS + s) * 0.5) * stepFactor();
        const posX = headPos.x + Math.cos(ang) * step;
        const posY = headPos.y + Math.sin(ang) * step + (isTopHeavy ? -0.12 : 0.04) * s;
        pushSeg('head', posX, posY, s, 0.95 + (i / headCount) * 0.3);
        headPos = { x: posX, y: posY };
        headPrevS = s;
      }

      // 3. 4개의 팔 (모든 단위 40~85% 겹침 유지)
      const armSpread = isWingsWide ? 1.32 : 1.0;
      const armCount = Math.max(10, Math.round((isTopHeavy ? 12 : 10) * density));
      const arms = [
        { name: 'arm_l1', dirX: -1 * armSpread, dirY: isTopHeavy ? -0.52 : (isBottomHeavy ? 0.55 : -0.25) },
        { name: 'arm_r1', dirX: 1 * armSpread, dirY: isTopHeavy ? -0.52 : (isBottomHeavy ? 0.55 : -0.25) },
        { name: 'arm_l2', dirX: -1.16 * armSpread, dirY: isTopHeavy ? -0.12 : (isBottomHeavy ? 0.85 : 0.25) },
        { name: 'arm_r2', dirX: 1.16 * armSpread, dirY: isTopHeavy ? -0.12 : (isBottomHeavy ? 0.85 : 0.25) }
      ];
      arms.forEach(arm => {
        const dirLen = Math.hypot(arm.dirX, arm.dirY) || 1;
        const ux = arm.dirX / dirLen;
        const uy = arm.dirY / dirLen;
        let armPos = { x: cx + ux * (baseUnitSize * 0.32), y: torsoCenterY + uy * (baseUnitSize * 0.22) };
        let armPrevS = baseUnitSize * 0.68;
        for (let i = 0; i < armCount; i++) {
          const sScale = clampSizeScale(rr(minScale, maxScale) * (0.65 + (i / armCount) * 0.35));
          const s = baseUnitSize * 0.68 * sScale;
          const step = ((armPrevS + s) * 0.5) * stepFactor();
          const posX = armPos.x + ux * step;
          const posY = armPos.y + uy * step;
          pushSeg(arm.name, posX, posY, s, 1.0 + (i / armCount) * 0.45);
          armPos = { x: posX, y: posY };
          armPrevS = s;
        }
      });

      // 4. 긴 꼬리 (Tail) — 하부 집중 시 +120% (2.2배) 요소 배치
      const tailCount = Math.max(10, Math.round((isBottomHeavy ? 24 : 11) * density));
      let tailPos = { x: cx, y: torsoCenterY + (baseUnitSize * 0.42) };
      let tailPrevS = baseUnitSize * 0.72;
      for (let i = 0; i < tailCount; i++) {
        const prog = i / tailCount;
        const sScale = clampSizeScale((1 - prog * 0.45) * rr(minScale, maxScale));
        const s = baseUnitSize * 0.72 * sScale;
        const step = ((tailPrevS + s) * 0.5) * rr(0.20, 0.52);
        const waveAngle = Math.PI * 0.5 + Math.cos(prog * Math.PI * 2.6) * 0.52;
        const posX = tailPos.x + Math.cos(waveAngle) * step;
        const posY = tailPos.y + Math.sin(waveAngle) * step;
        pushSeg('tail', posX, posY, s, 0.7 + prog * 0.65);
        tailPos = { x: posX, y: posY };
        tailPrevS = s;
      }

      return segments;
    }

    /* =========================================================================
       1B. 몽몽 아틀리에 — 실시간 3D 조형 프리뷰 엔진 (creatorEngine)
       ========================================================================= */
    const creatorEngine = {
      scene: null,
      camera: null,
      renderer: null,
      controls: null,
      clock: null,
      isInitialized: false,
      charGroup: null,
      frameGroup: null,
      dirLight: null,
      facingUnits: [],
      unitMeshes: [],
      raycaster: null,
      mouseVec: null,
      dragDist: 0,
      downX: 0,
      downY: 0,

      init: function() {
        if (this.isInitialized) return;
        if (typeof THREE === 'undefined') return;
        const container = document.getElementById('studioThreeContainer');
        if (!container) return;

        this.clock = new THREE.Clock();
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || (window.innerHeight - 60);

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 80);
        this.camera.position.set(0, 0.05, 5.1);

        // preserveDrawingBuffer: PNG 내보내기 지원 (인공 조명 제거 · 자연스러운 평면 스튜디오)
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
        this.renderer.setSize(w, h);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(this.renderer.domElement);

        // 제작 화면에서는 다각도 3D 회전 잠금 — 항상 정면 평면 유지
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableRotate = false;
        this.controls.enablePan = false;
        this.controls.enableZoom = true;
        this.controls.minDistance = 3.2;
        this.controls.maxDistance = 8.0;
        this.controls.target.set(0, 0.05, 0);

        this.charGroup = new THREE.Group();
        this.frameGroup = new THREE.Group();
        this.scene.add(this.frameGroup);
        this.scene.add(this.charGroup);

        this.raycaster = new THREE.Raycaster();
        this.mouseVec = new THREE.Vector2();
        this.bindPointerPaint(container);

        this.rebuildCharacter();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
        this.isInitialized = true;
      },

      bindPointerPaint: function(container) {
        this.mouseNormX = 0;
        this.mouseNormY = 0;
        this.smoothMouseX = 0;
        this.smoothMouseY = 0;
        this.pointerWorldX = 0;
        this.pointerWorldY = 0;
        this.hasPointer = false;
        this.isCharacterHovered = false;

        container.addEventListener('pointerdown', (e) => {
          this.downX = e.clientX;
          this.downY = e.clientY;
          this.dragDist = 0;
        });

        container.addEventListener('pointermove', (e) => {
          this.dragDist += Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
          this.downX = e.clientX;
          this.downY = e.clientY;

          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          this.mouseNormX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.mouseNormY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.hasPointer = true;

          // 월드 z=0 평면 포인터 좌표 추정 (부드러운 탄성 반작용용)
          this.pointerWorldX = this.mouseNormX * (2.2 * (rect.width / rect.height));
          this.pointerWorldY = this.mouseNormY * 2.2 + 0.05;

          // 마우스가 캐릭터에 닿았는지 체크 -> 눈웃음 전환
          this.mouseVec.set(this.mouseNormX, this.mouseNormY);
          this.raycaster.setFromCamera(this.mouseVec, this.camera);
          const hits = this.raycaster.intersectObjects(this.unitMeshes, true);
          this.setCharacterHoverState(hits.length > 0);
        });

        container.addEventListener('pointerleave', () => {
          this.hasPointer = false;
          this.setCharacterHoverState(false);
        });

        container.addEventListener('click', (e) => {
          if (this.dragDist > 8) return;
          const rect = container.getBoundingClientRect();
          this.mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.mouseVec, this.camera);
          const hits = this.raycaster.intersectObjects(this.unitMeshes, true);
          if (hits.length > 0) {
            if (studioUI.currentStage === 3 && STATE.paintTarget === 'unit') {
              let obj = hits[0].object;
              while (obj && obj.userData.unitIndex === undefined && obj.parent) obj = obj.parent;
              if (obj && obj.userData.unitIndex !== undefined) {
                STATE.unitColorOverrides[obj.userData.unitIndex] = STATE.activePaintColor;
                this.rebuildCharacter();
              }
            } else {
              this.triggerRandomSpeech();
            }
          }
        });
      },

      talkEndTime: 0,
      bubbleHideTime: 0,
      nextAutoSpeechTime: 0,
      lastLineIdx: -1,

      triggerRandomSpeech: function() {
        if (!Array.isArray(ATELIER_CHATTER_LINES) || ATELIER_CHATTER_LINES.length === 0) return;
        let idx = Math.floor(Math.random() * ATELIER_CHATTER_LINES.length);
        if (ATELIER_CHATTER_LINES.length > 1 && idx === this.lastLineIdx) {
          idx = (idx + 1 + Math.floor(Math.random() * (ATELIER_CHATTER_LINES.length - 1))) % ATELIER_CHATTER_LINES.length;
        }
        this.lastLineIdx = idx;
        const item = ATELIER_CHATTER_LINES[idx];
        const bubble = document.getElementById('studioCharBubble');
        const badge = document.getElementById('studioBubbleBadge');
        const text = document.getElementById('studioBubbleText');
        if (badge) badge.textContent = item.tag || '몽몽의 한마디';
        if (text) text.textContent = item.text;
        if (bubble) bubble.classList.add('is-visible');

        const studioEl = document.getElementById('viewStudio');
        const worldEl = document.getElementById('viewMongmongWorld');
        if (window.MongmongAudio && typeof splashDismissed !== 'undefined' && splashDismissed &&
            studioEl && studioEl.classList.contains('active') && !(worldEl && worldEl.classList.contains('active'))) {
          window.MongmongAudio.playVoiceBurst({
            art: { characterData: STATE },
            text: item.text,
            tag: 'atelierBubble',
            cooldownSec: 0.45
          });
        }

        const now = performance.now();
        this.talkEndTime = now + 2800;
        this.bubbleHideTime = now + 3800;
        this.nextAutoSpeechTime = now + 4800 + Math.random() * 1400;
      },

      setCharacterHoverState: function(hovered) {
        if (this.isCharacterHovered === hovered) return;
        this.isCharacterHovered = hovered;
        if (this.headFaceMesh && this.headFaceMesh.userData.faceInfo) {
          const info = this.headFaceMesh.userData.faceInfo;
          this.headFaceMesh.material.map = hovered ? info.smileTex : info.normalTex;
          this.headFaceMesh.material.needsUpdate = true;
        }
      },

      resetCamera: function() {
        if (!this.camera || !this.controls) return;
        this.camera.position.set(0, 0.05, 5.1);
        this.controls.target.set(0, 0.05, 0);
        this.controls.update();
      },

      rebuildCharacter: function() {
        if (!this.charGroup || typeof threeEngine === 'undefined') return;
        if (!threeEngine.sharedUnitGeoms) threeEngine.initSharedGeoms();

        while (this.charGroup.children.length > 0) this.charGroup.remove(this.charGroup.children[0]);
        while (this.frameGroup.children.length > 0) this.frameGroup.remove(this.frameGroup.children[0]);
        this.facingUnits = [];
        this.unitMeshes = [];

        const segments = generateCharacterSegments(STATE, true);
        const charData = {
          ...STATE,
          headCenter: { x: 300, y: (STATE.distribution === 'top' || STATE.emotion === 'confident') ? 142 : 202 },
          canvasSize: 600,
          segments
        };
        const layout = threeEngine.computeCharacterLayout(segments, charData);

        const rad = (STATE.lightAngleDeg * Math.PI) / 180;
        const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
        const shadowDir = { x: -lightDir.x, y: -lightDir.y };

        const partsMap = {
          head: new THREE.Group(),
          torso: new THREE.Group(),
          arm_l1: new THREE.Group(),
          arm_r1: new THREE.Group(),
          arm_l2: new THREE.Group(),
          arm_r2: new THREE.Group(),
          tail: new THREE.Group()
        };
        Object.values(partsMap).forEach(g => this.charGroup.add(g));

        // 제작 화면: 완전한 2D 평면 레이어링 (선택한 1개 기본 도형 유지 · 각도 고정 · 3–15% 하이라이트)
        segments.forEach((seg, sIdx) => {
          const x3d = (seg.x - layout.boxMidX) * layout.worldScale;
          const y3d = -(seg.y - layout.boxMidY) * layout.worldScale;
          const z3d = 0.01 + sIdx * 0.0022;
          const s3d = Math.max(0.08, (seg.size || 40) * layout.worldScale);
          const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01;

          const unit = threeEngine.createGeometricUnit(
            seg.shape || 'circle',
            s3d,
            seg.hex,
            0.002,
            hlRatio,
            lightDir,
            shadowDir,
            false,
            true
          );
          unit.position.set(x3d, y3d, z3d);
          unit.userData.unitIndex = seg.unitIndex;
          unit.userData.baseX = x3d;
          unit.userData.baseY = y3d;
          unit.userData.depth = seg.depth || 1.0;
          unit.userData.phase = (sIdx * 0.71) % (Math.PI * 2);
          unit.traverse(ch => { ch.userData.unitIndex = seg.unitIndex; });
          this.facingUnits.push(unit);
          this.unitMeshes.push(unit);

          const partName = seg.part || 'torso';
          if (partsMap[partName]) partsMap[partName].add(unit);
          else partsMap.torso.add(unit);
        });

        // 규칙 7: 설정한 빛과 가장 거리가 먼 부분에 어두운 색(#322942)의 동일 도형 10회 배치 (크기 12%)
        threeEngine.appendDarkShadingUnits(segments, layout, lightDir, shadowDir, partsMap.torso, this.facingUnits, true);

        // 캐릭터 정면 이목구비 배치 (가장 앞 레이어 + 호버 시 눈웃음 텍스처 전환)
        this.headFaceMesh = threeEngine.attachFaceTextureToGroup(partsMap.head, charData, layout, this.facingUnits);
        if (this.headFaceMesh && this.isCharacterHovered && this.headFaceMesh.userData.faceInfo) {
          this.headFaceMesh.material.map = this.headFaceMesh.userData.faceInfo.smileTex;
          this.headFaceMesh.material.needsUpdate = true;
        }

        // 5단계 가상 전시 액자 미리보기 (5단계이거나 액자가 선택된 경우)
        if (studioUI.currentStage === 5 && STATE.frameStyle !== 'none') {
          this.buildPreviewFrame();
        }
        studioUI.updateRuleStatus();
      },

      buildPreviewFrame: function() {
        const frameColors = {
          gold: 0xD4AF37,
          crimson: 0x8F1346,
          blue: 0x117EAD,
          dark: 0x322942
        };
        const col = frameColors[STATE.frameStyle] || 0xD4AF37;
        const fW = 3.15, fH = 3.35;

        const backing = new THREE.Mesh(
          new THREE.PlaneGeometry(fW - 0.18, fH - 0.18),
          new THREE.MeshBasicMaterial({ color: 0xFAF7F2 })
        );
        backing.position.set(0, 0.02, -0.02);
        this.frameGroup.add(backing);

        const barMat = new THREE.MeshBasicMaterial({ color: col });
        const thick = 0.15;
        const bars = [
          [fW, thick, 0, fH / 2, 0.0],
          [fW, thick, 0, -fH / 2, 0.0],
          [thick, fH + thick, -fW / 2, 0, 0.0],
          [thick, fH + thick, fW / 2, 0, 0.0]
        ];
        bars.forEach(([w, h, x, y, z]) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), barMat);
          m.position.set(x, y, z);
          this.frameGroup.add(m);
        });

        const placard = threeEngine.buildPlacardMesh(STATE.title, STATE.artist, MuseumStorage.getAll().length + 1);
        placard.position.set(0, -fH / 2 - 0.28, 0.02);
        this.frameGroup.add(placard);
      },

      animate: function() {
        requestAnimationFrame(this.animate);
        if (!this.renderer || !this.scene || !this.camera) return;
        const studioView = document.getElementById('viewStudio');
        if (!studioView || !studioView.classList.contains('active')) return;

        const t = this.clock ? this.clock.getElapsedTime() : 0;
        const tx = this.hasPointer ? (this.mouseNormX || 0) : 0;
        const ty = this.hasPointer ? (this.mouseNormY || 0) : 0;
        this.smoothMouseX = THREE.MathUtils.lerp(this.smoothMouseX || 0, tx, 0.08);
        this.smoothMouseY = THREE.MathUtils.lerp(this.smoothMouseY || 0, ty, 0.08);

        this.controls.update();

        // 제작 화면 자동 말 걸기 & 입모양 뻥긋뻥긋 애니메이션
        const now = performance.now();
        if (typeof splashDismissed !== 'undefined' && splashDismissed) {
          if (!this.nextAutoSpeechTime) {
            this.nextAutoSpeechTime = now + 1500;
          } else if (now >= this.nextAutoSpeechTime) {
            this.triggerRandomSpeech();
          }
        }
        if (this.bubbleHideTime && now >= this.bubbleHideTime) {
          this.bubbleHideTime = 0;
          const bubble = document.getElementById('studioCharBubble');
          if (bubble) bubble.classList.remove('is-visible');
        }
        if (this.headFaceMesh && this.headFaceMesh.userData.faceInfo) {
          const info = this.headFaceMesh.userData.faceInfo;
          let targetMap = this.isCharacterHovered ? info.smileTex : info.normalTex;
          if (now < this.talkEndTime) {
            const flap = (Math.sin(t * 17.5) + 1) * 0.5;
            if (this.isCharacterHovered && info.smileTalkTex) {
              targetMap = flap > 0.45 ? info.smileTalkTex : info.smileTex;
            } else if (info.talkOpenTex && info.talkMidTex) {
              if (flap > 0.65) targetMap = info.talkOpenTex;
              else if (flap > 0.28) targetMap = info.talkMidTex;
              else targetMap = info.normalTex;
            }
          }
          if (this.headFaceMesh.material.map !== targetMap) {
            this.headFaceMesh.material.map = targetMap;
            this.headFaceMesh.material.needsUpdate = true;
          }
        }

        const camQuat = this.camera.quaternion;
        const invParentQuat = new THREE.Quaternion();
        this.facingUnits.forEach(unit => {
          if (unit.userData && unit.userData.baseX !== undefined) {
            const d = unit.userData.depth || 1.0;
            const ph = unit.userData.phase || 0;
            const px = this.smoothMouseX * d * 0.14;
            const py = this.smoothMouseY * d * 0.14;
            const fx = Math.cos(t * 1.45 + ph) * 0.014 * d;
            const fy = Math.sin(t * 1.75 + ph) * 0.018 * d;
            let ex = 0, ey = 0;
            if (this.hasPointer) {
              const dx = (this.pointerWorldX || 0) - unit.userData.baseX;
              const dy = (this.pointerWorldY || 0) - unit.userData.baseY;
              const dist = Math.hypot(dx, dy);
              if (dist < 1.15 && dist > 0.01) {
                const f = Math.pow(1 - dist / 1.15, 2) * 0.075 * d;
                ex = (dx / dist) * f;
                ey = (dy / dist) * f;
              }
            }
            unit.position.x = unit.userData.baseX + px + fx + ex;
            unit.position.y = unit.userData.baseY + py + fy + ey;
          }
          if (unit.parent) {
            unit.parent.getWorldQuaternion(invParentQuat);
            invParentQuat.invert();
            unit.quaternion.copy(invParentQuat).multiply(camQuat);
          }
        });
        this.renderer.render(this.scene, this.camera);
      },

      onResize: function() {
        const container = document.getElementById('studioThreeContainer');
        if (!container || !this.renderer || !this.camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || (window.innerHeight - 60);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
    };

    /* =========================================================================
       1C. 연속 기하학 UI 변형 & 5단계 제작 컨트롤러 (studioUI)
       ========================================================================= */
    const ORBIT_FORMATIONS = {
      1: [
        { x: 14, y: 58, s: 1.0, z: 4, op: 0.92, shape: 'circle', col: '#8F1346', sub: '#E7BEAC' },
        { x: 24, y: 74, s: 0.85, z: 3, op: 0.78, shape: 'circle', col: '#117EAD', sub: '#322942' },
        { x: 74, y: 14, s: 0.95, z: 5, op: 0.88, shape: 'square', col: '#1FAB95', sub: '#E7BEAC' },
        { x: 64, y: 72, s: 0.75, z: 2, op: 0.55, shape: 'triangle', col: '#322942', sub: '#8F1346' },
        { x: 34, y: 18, s: 0.70, z: 2, op: 0.50, shape: 'circle', col: '#E7BEAC', sub: '#117EAD' },
        { x: 84, y: 76, s: 0.65, z: 2, op: 0.48, shape: 'circle', col: '#8F1346', sub: '#322942' }
      ],
      2: [
        { x: 26, y: 36, s: 0.62, z: 2, op: 0.36, shape: 'circle', col: '#8F1346', sub: '#322942' },
        { x: 16, y: 54, s: 0.96, z: 4, op: 0.85, shape: 'triangle', col: '#1FAB95', sub: '#E7BEAC' },
        { x: 70, y: 18, s: 1.12, z: 5, op: 0.95, shape: 'circle', col: '#E7BEAC', sub: '#322942' },
        { x: 68, y: 76, s: 0.95, z: 4, op: 0.86, shape: 'square', col: '#322942', sub: '#117EAD' },
        { x: 34, y: 76, s: 0.90, z: 4, op: 0.78, shape: 'circle', col: '#117EAD', sub: '#1FAB95' },
        { x: 82, y: 12, s: 0.72, z: 3, op: 0.64, shape: 'circle', col: '#8F1346', sub: '#E7BEAC' }
      ],
      3: [
        { x: 18, y: 42, s: 0.72, z: 2, op: 0.45, shape: 'circle', col: '#322942', sub: '#8F1346' },
        { x: 12, y: 68, s: 1.05, z: 5, op: 0.94, shape: 'square', col: '#117EAD', sub: '#E7BEAC' },
        { x: 66, y: 16, s: 1.08, z: 5, op: 0.92, shape: 'circle', col: '#8F1346', sub: '#1FAB95' },
        { x: 78, y: 72, s: 0.92, z: 4, op: 0.82, shape: 'circle', col: '#E7BEAC', sub: '#117EAD' },
        { x: 40, y: 12, s: 0.78, z: 3, op: 0.68, shape: 'triangle', col: '#1FAB95', sub: '#322942' },
        { x: 28, y: 78, s: 0.74, z: 3, op: 0.62, shape: 'circle', col: '#117EAD', sub: '#8F1346' }
      ],
      4: [
        { x: 22, y: 26, s: 0.54, z: 2, op: 0.32, shape: 'square', col: '#117EAD', sub: '#322942' },
        { x: 14, y: 70, s: 0.88, z: 4, op: 0.82, shape: 'circle', col: '#1FAB95', sub: '#8F1346' },
        { x: 62, y: 14, s: 0.98, z: 4, op: 0.88, shape: 'triangle', col: '#8F1346', sub: '#E7BEAC' },
        { x: 76, y: 70, s: 1.06, z: 5, op: 0.92, shape: 'circle', col: '#1FAB95', sub: '#117EAD' },
        { x: 38, y: 74, s: 0.84, z: 3, op: 0.72, shape: 'square', col: '#E7BEAC', sub: '#322942' },
        { x: 84, y: 20, s: 0.80, z: 3, op: 0.70, shape: 'circle', col: '#322942', sub: '#8F1346' }
      ],
      5: [
        { x: 16, y: 46, s: 0.58, z: 2, op: 0.35, shape: 'triangle', col: '#1FAB95', sub: '#322942' },
        { x: 20, y: 72, s: 1.00, z: 5, op: 0.90, shape: 'circle', col: '#8F1346', sub: '#E7BEAC' },
        { x: 64, y: 16, s: 1.05, z: 5, op: 0.92, shape: 'square', col: '#322942', sub: '#E7BEAC' },
        { x: 74, y: 74, s: 1.10, z: 5, op: 0.94, shape: 'circle', col: '#8F1346', sub: '#1FAB95' },
        { x: 32, y: 16, s: 0.82, z: 3, op: 0.74, shape: 'circle', col: '#117EAD', sub: '#E7BEAC' },
        { x: 84, y: 14, s: 0.86, z: 4, op: 0.80, shape: 'square', col: '#E7BEAC', sub: '#8F1346' }
      ]
    };

    const STAGE_DIAL_META = {
      1: { k: '단위 요소 크기', e: 'UNIT SIZE', col: '#322942', tc: '#FFFFFF' },
      2: { k: '빛 방향 & 밀도', e: 'LIGHT & DENSITY', col: '#E7BEAC', tc: '#322942' },
      3: { k: '캐릭터 색상', e: 'CHARACTER COLOR', col: '#117EAD', tc: '#FFFFFF' },
      4: { k: '이목구비 & 표정', e: 'EXPRESSIONS', col: '#1FAB95', tc: '#FFFFFF' },
      5: { k: '액자 & 전시 출력', e: 'FRAME & EXPORT', col: '#8F1346', tc: '#FFFFFF' }
    };

    const studioUI = {
      currentStage: 1,
      visitedStages: new Set([1]),
      dialHoverOffsetDeg: 0,
      dialDragDeg: null,

      init: function() {
        this.buildOrbitalBackdropNodes();
        this.initGeoSliders();
        this.initLightDial();
        this.initRotaryDial();
        this.updateLightVars();
        this.setStage(1);
      },

      updateRotaryDialVisual: function(displayStep = this.currentStage, isPreview = false) {
        const step = Math.max(1, Math.min(5, displayStep || 1));
        const meta = STAGE_DIAL_META[step] || STAGE_DIAL_META[1];
        const hub = document.getElementById('rotaryCenterHub');
        const badge = document.getElementById('rotaryHubBadge');
        const kEl = document.getElementById('rotaryHubK');
        const eEl = document.getElementById('rotaryHubE');
        if (hub) hub.classList.toggle('is-preview', !!isPreview);
        if (badge) {
          badge.textContent = isPreview ? `PREVIEW 0${step} / 05` : `0${step} / 05 STEP`;
          badge.style.background = meta.col;
          badge.style.color = meta.tc;
        }
        if (kEl) kEl.textContent = meta.k;
        if (eEl) eEl.textContent = meta.e;

        const rotor = document.getElementById('rotaryWheelRotor');
        if (rotor) {
          const baseRot = (3 - this.currentStage) * 19;
          const rot = this.dialDragDeg !== null ? this.dialDragDeg : (baseRot + (this.dialHoverOffsetDeg || 0));
          rotor.style.setProperty('--dial-rot', rot.toFixed(2) + 'deg');
        }
      },

      initRotaryDial: function() {
        const bar = document.getElementById('sculptStageBar');
        const disc = document.getElementById('rotaryWheelDisc');
        if (!bar || !disc) return;

        let suppressClickUntil = 0;
        let lastWheelAt = 0;
        let isDragging = false;
        let dragStartX = 0;
        let dragStartRot = 0;
        let maxDragDist = 0;

        // 1. 각 번호(01~05) 호버 시 중앙 허브 미리보기 + 틱 사운드
        disc.querySelectorAll('.rotary-hole-btn').forEach(btn => {
          btn.addEventListener('mouseenter', () => {
            const s = parseInt(btn.dataset.step, 10);
            this.updateRotaryDialVisual(s, s !== this.currentStage);
            if (window.MongmongAudio && s !== this.currentStage) {
              window.MongmongAudio.playSfx('dialTick');
            }
          });
          btn.addEventListener('mouseleave', () => {
            this.updateRotaryDialVisual(this.currentStage, false);
          });
        });

        // 2. 다이얼 영역 마우스 좌우 이동 시 커서 쪽으로 부드럽게 반응·기울어짐
        disc.addEventListener('mousemove', (e) => {
          if (isDragging) return;
          const rect = disc.getBoundingClientRect();
          const normX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
          this.dialHoverOffsetDeg = normX * 5.8;
          this.updateRotaryDialVisual(this.currentStage, false);
        });
        disc.addEventListener('mouseleave', () => {
          if (isDragging) return;
          this.dialHoverOffsetDeg = 0;
          this.updateRotaryDialVisual(this.currentStage, false);
        });

        // 3. 마우스 휠 스크롤로 다이얼 좌우 회전 전환
        bar.addEventListener('wheel', (e) => {
          e.preventDefault();
          const now = performance.now();
          if (now - lastWheelAt < 135) return;
          lastWheelAt = now;
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (delta > 0) this.nextStage();
          else if (delta < 0) this.prevStage();
        }, { passive: false });

        // 4. 다이얼 드래그 회전 후 가장 가까운 단계로 스냅
        disc.addEventListener('click', (e) => {
          if (performance.now() < suppressClickUntil) {
            e.stopPropagation();
            e.preventDefault();
          }
        }, true);

        disc.addEventListener('pointerdown', (e) => {
          isDragging = true;
          maxDragDist = 0;
          dragStartX = e.clientX;
          dragStartRot = (3 - this.currentStage) * 19;
          this.dialDragDeg = dragStartRot;
          disc.classList.add('is-dragging');
          try { disc.setPointerCapture(e.pointerId); } catch (err) {}
        });

        disc.addEventListener('pointermove', (e) => {
          if (!isDragging) return;
          const dx = e.clientX - dragStartX;
          maxDragDist = Math.max(maxDragDist, Math.abs(dx));
          const rawDeg = dragStartRot + dx * 0.28;
          this.dialDragDeg = Math.max(-46, Math.min(46, rawDeg));
          const nearest = Math.max(1, Math.min(5, Math.round(3 - this.dialDragDeg / 19)));
          this.updateRotaryDialVisual(nearest, nearest !== this.currentStage);
        });

        const endDrag = () => {
          if (!isDragging) return;
          isDragging = false;
          disc.classList.remove('is-dragging');
          const snappedRot = this.dialDragDeg !== null ? this.dialDragDeg : (3 - this.currentStage) * 19;
          this.dialDragDeg = null;
          this.dialHoverOffsetDeg = 0;
          if (maxDragDist > 7) {
            suppressClickUntil = performance.now() + 180;
            const targetStep = Math.max(1, Math.min(5, Math.round(3 - snappedRot / 19)));
            this.setStage(targetStep);
          } else {
            this.updateRotaryDialVisual(this.currentStage, false);
          }
        };
        disc.addEventListener('pointerup', endDrag);
        disc.addEventListener('pointercancel', endDrag);
      },

      buildOrbitalBackdropNodes: function() {
        for (let i = 0; i < 6; i++) {
          const el = document.getElementById('orbitNode' + i);
          if (!el) continue;
          const shape = i % 3 === 0 ? 'geo-disc' : (i % 3 === 1 ? 'geo-square' : 'geo-disc');
          el.innerHTML = `
            <div style="position:relative;display:flex;align-items:center;">
              <div class="${shape}" data-role="back" style="width:68px;height:68px;background:#E7BEAC;cursor:default;opacity:0.9;"></div>
              <div class="geo-disc" data-role="front" style="width:48px;height:48px;background:#8F1346;margin-left:-24px;margin-top:16px;cursor:default;"></div>
              <div class="geo-disc" data-role="dot" style="width:16px;height:16px;background:#322942;margin-left:-10px;margin-top:-26px;cursor:default;"></div>
            </div>
          `;
        }
      },

      setStage: function(stepNum) {
        const nextStep = Math.max(1, Math.min(5, stepNum));
        const changed = nextStep !== this.currentStage;
        this.currentStage = nextStep;
        this.visitedStages.add(this.currentStage);
        this.dialDragDeg = null;
        this.dialHoverOffsetDeg = 0;

        // 하단 반원 로터리 다이얼 5단계 업데이트 & 회전
        document.querySelectorAll('#sculptStageBar .stage-step-btn').forEach(btn => {
          const s = parseInt(btn.dataset.step, 10);
          btn.classList.toggle('active', s === this.currentStage);
          btn.classList.toggle('completed', this.visitedStages.has(s) && s !== this.currentStage);
        });
        this.updateRotaryDialVisual(this.currentStage, false);
        if (changed && window.MongmongAudio) {
          window.MongmongAudio.playSfx('dialTick');
        }

        // 오른쪽 세부 조작 패널 연속 변형 (과거=뒤로 물러남, 현재=전진, 미래=뒤에서 대기)
        document.querySelectorAll('#sculptRightDock .stage-panel-sculpt').forEach(panel => {
          const s = parseInt(panel.dataset.stage, 10);
          panel.classList.remove('is-active-stage', 'is-past-stage', 'is-future-stage');
          if (s === this.currentStage) panel.classList.add('is-active-stage');
          else if (s < this.currentStage) panel.classList.add('is-past-stage');
          else panel.classList.add('is-future-stage');
        });

        // 주변 궤도 기하학 노드 연속 이동 & 재배열
        const formation = ORBIT_FORMATIONS[this.currentStage] || ORBIT_FORMATIONS[1];
        formation.forEach((cfg, idx) => {
          const node = document.getElementById('orbitNode' + idx);
          if (!node) return;
          node.style.left = cfg.x + '%';
          node.style.top = cfg.y + '%';
          node.style.zIndex = String(cfg.z);
          node.style.opacity = String(cfg.op);
          node.style.transform = `translate(-50%, -50%) scale(${cfg.s})`;
          const front = node.querySelector('[data-role="front"]');
          const back = node.querySelector('[data-role="back"]');
          if (front) front.style.background = cfg.col;
          if (back) back.style.background = cfg.sub;
        });

        // 3단계 개별 클릭 칠하기 커서 피드백
        const canvasWrap = document.getElementById('studioThreeContainer');
        if (canvasWrap) {
          canvasWrap.classList.toggle('paint-mode', this.currentStage === 3 && STATE.paintTarget === 'unit');
        }

        if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
      },

      prevStage: function() {
        this.setStage(this.currentStage <= 1 ? 5 : this.currentStage - 1);
      },

      nextStage: function() {
        this.setStage(this.currentStage >= 5 ? 1 : this.currentStage + 1);
      },

      reconstruct: function() {
        STATE.seed = Math.floor(Math.random() * 9000000) + 100000;
        STATE.unitColorOverrides = {};
        if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
        if (window.MongmongAudio) window.MongmongAudio.playSfx('reconstruct');
        showToast('↻ 새로운 겹침 조형 배치로 재구성되었습니다!');
      },

      toggleCollectionDrawer: function() {
        const box = document.getElementById('studioCollectionChips');
        if (box) box.classList.toggle('open');
      },

      updateLightVars: function() {
        const rad = (STATE.lightAngleDeg * Math.PI) / 180;
        const shX = (-Math.cos(rad) * 6).toFixed(1) + 'px';
        const shY = (Math.sin(rad) * 6).toFixed(1) + 'px';
        const view = document.getElementById('viewStudio');
        if (view) {
          view.style.setProperty('--lx', shX);
          view.style.setProperty('--ly', shY);
        }
        const dialSun = document.getElementById('lightDialSun');
        if (dialSun) {
          const rx = 66 + Math.cos(rad) * 46;
          const ry = 66 - Math.sin(rad) * 46;
          dialSun.style.left = rx + 'px';
          dialSun.style.top = ry + 'px';
        }
        const angleDisplay = document.getElementById('angleDisplay');
        if (angleDisplay) angleDisplay.textContent = `${STATE.lightAngleDeg}°`;
      },

      updateRuleStatus: function() {
        const el = document.getElementById('stageRuleStatus');
        if (!el) return;
        const shapeMap = { circle: 'CIRCLE', square: 'SQUARE', triangle: 'TRIANGLE', mixed: 'MIXED 3D' };
        el.textContent = `UNIT ${shapeMap[STATE.shapeType] || 'CIRCLE'} · OVERLAP 40–85% · LIGHT ${STATE.lightAngleDeg}° · SHADOW 80%`;
      },

      initGeoSliders: function() {
        document.querySelectorAll('.geo-slider-wrap').forEach(wrap => {
          const track = wrap.querySelector('.geo-slider-track');
          const discsBox = wrap.querySelector('.geo-slider-discs');
          const knob = wrap.querySelector('.geo-slider-knob');
          if (!track || !discsBox || !knob) return;

          discsBox.innerHTML = '';
          const discCount = 8;
          for (let i = 0; i < discCount; i++) {
            const d = document.createElement('i');
            const sz = 10 + i * 2;
            d.style.width = sz + 'px';
            d.style.height = sz + 'px';
            discsBox.appendChild(d);
          }

          const min = parseFloat(wrap.dataset.min);
          const max = parseFloat(wrap.dataset.max);
          const step = parseFloat(wrap.dataset.step);
          const name = wrap.dataset.slider;

          const applyVal = (rawVal, triggerRebuild = true) => {
            const stepped = Math.round((Math.max(min, Math.min(max, rawVal)) - min) / step) * step + min;
            const val = parseFloat(stepped.toFixed(2));
            wrap.dataset.val = String(val);
            const pct = (val - min) / (max - min);
            knob.style.left = (8 + pct * 84) + '%';
            discsBox.querySelectorAll('i').forEach((d, idx) => {
              d.classList.toggle('filled', idx / (discCount - 1) <= pct);
            });

            if (name === 'unitScale') {
              STATE.baseSizeMultiplier = val;
              const b = document.getElementById('valUnitScale');
              if (b) b.textContent = `${val.toFixed(2)}x (${Math.round(val * 100)}%)`;
            } else if (name === 'sizeVariance') {
              STATE.sizeVariance = val;
              const b = document.getElementById('valSizeVariance');
              if (b) b.textContent = `${Math.round(val * 100)}%`;
            } else if (name === 'density') {
              STATE.densityMultiplier = val;
              const b = document.getElementById('valDensity');
              if (b) b.textContent = `${Math.round(val * 100)}%`;
            } else if (name === 'eyeSpacing') {
              STATE.faceTransform.eyeSpacing = val;
              const b = document.getElementById('valEyeSpacing');
              if (b) b.textContent = `${Math.round(val * 100)}%`;
            } else if (name === 'faceScale') {
              STATE.faceTransform.scale = val;
              const b = document.getElementById('valFaceScale');
              if (b) b.textContent = `${Math.round(val * 100)}%`;
            }

            if (triggerRebuild && creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
          };

          applyVal(parseFloat(wrap.dataset.val), false);

          const updateFromPointer = (clientX) => {
            const rect = track.getBoundingClientRect();
            const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            applyVal(min + frac * (max - min), true);
          };

          let dragging = false;
          track.addEventListener('pointerdown', (e) => {
            dragging = true;
            track.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientX);
          });
          track.addEventListener('pointermove', (e) => { if (dragging) updateFromPointer(e.clientX); });
          track.addEventListener('pointerup', () => { dragging = false; });
        });
      },

      initLightDial: function() {
        const dial = document.getElementById('lightDialSculpt');
        if (!dial) return;
        const setFromEvent = (e) => {
          const rect = dial.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          let deg = Math.round((Math.atan2(cy - e.clientY, e.clientX - cx) * 180) / Math.PI);
          if (deg < 0) deg += 360;
          STATE.lightAngleDeg = deg;
          this.updateLightVars();
          document.querySelectorAll('.btn-light').forEach(b => b.classList.remove('active-node'));
          if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
        };
        let active = false;
        dial.addEventListener('pointerdown', (e) => { active = true; dial.setPointerCapture(e.pointerId); setFromEvent(e); });
        dial.addEventListener('pointermove', (e) => { if (active) setFromEvent(e); });
        dial.addEventListener('pointerup', () => { active = false; });
      },

      applyMoodPreset: function(mood) {
        STATE.mood = mood;
        const presets = {
          happy: { eye: 'cartoon', mouth: 'smile', nose: 'line', brow: 'arch' },
          surprised: { eye: 'sparkle', mouth: 'surprised', nose: 'dot', brow: 'high' },
          sleepy: { eye: 'dreamy', mouth: 'blush', nose: 'none', brow: 'flat' },
          confident: { eye: 'cubist', mouth: 'smile', nose: 'facet', brow: 'arch' },
          neutral: { eye: 'dreamy', mouth: 'zigzag', nose: 'line', brow: 'flat' }
        };
        const p = presets[mood] || presets.happy;
        STATE.face = { ...p };
        document.querySelectorAll('#eyeSelector button').forEach(b => b.classList.toggle('active-node', b.dataset.eye === p.eye));
        document.querySelectorAll('#mouthSelector button').forEach(b => b.classList.toggle('active-node', b.dataset.mouth === p.mouth));
        if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
      },

      exportPNG: function() {
        if (!creatorEngine.renderer || !creatorEngine.scene || !creatorEngine.camera) return;
        creatorEngine.renderer.render(creatorEngine.scene, creatorEngine.camera);
        const url = creatorEngine.renderer.domElement.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(STATE.title || 'mongmong').replace(/\s+/g, '_')}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast('🖼️ 3D 캐릭터 이미지(PNG)를 내보냈습니다!');
      },

      exportJSON: function() {
        const data = {
          title: STATE.title,
          artist: STATE.artist,
          notes: STATE.notes,
          frameStyle: STATE.frameStyle,
          action: STATE.current3DAction,
          characterData: { ...STATE, segments: generateCharacterSegments(STATE, true) }
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(STATE.title || 'mongmong').replace(/\s+/g, '_')}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('📄 캐릭터 조형 데이터(JSON)를 내보냈습니다!');
      }
    };

    function getCurrentStudioSignature() {
      return JSON.stringify({
        seed: STATE.seed,
        shapeType: STATE.shapeType,
        baseSizeMultiplier: STATE.baseSizeMultiplier,
        sizeVariance: STATE.sizeVariance,
        densityMultiplier: STATE.densityMultiplier,
        distribution: STATE.distribution,
        colorTheme: STATE.colorTheme,
        customColors: STATE.customColors,
        partColors: STATE.partColors,
        unitColorOverrides: STATE.unitColorOverrides,
        lightAngleDeg: STATE.lightAngleDeg,
        mood: STATE.mood,
        face: STATE.face,
        faceTransform: STATE.faceTransform,
        frameStyle: STATE.frameStyle,
        action: STATE.current3DAction,
        title: STATE.title,
        artist: STATE.artist,
        notes: STATE.notes
      });
    }

    let lastSavedSignature = null;
    let lastSavedIndex = -1;

    function saveCurrentArtworkToMuseum(shouldSwitchTo3D = false, shouldPopout = false) {
      const sig = getCurrentStudioSignature();
      const existing = MuseumStorage.getAll();
      if (sig === lastSavedSignature && lastSavedIndex >= 0 && lastSavedIndex < existing.length) {
        if (shouldSwitchTo3D) {
          switchView('3d');
          setTimeout(() => {
            if (threeEngine.artworks && threeEngine.artworks[lastSavedIndex]) {
              threeEngine.focusArtwork(lastSavedIndex, false);
            }
          }, 200);
        } else {
          showToast('💾 이미 동일한 상태로 미술관에 저장되어 있습니다.');
        }
        return lastSavedIndex;
      }

      const segments = generateCharacterSegments(STATE, true);
      const isTopHeavy = (STATE.distribution === 'top' || STATE.emotion === 'confident');
      const activePalette = (STATE.customColors && STATE.customColors.length > 0)
        ? [...STATE.customColors]
        : [...((COLOR_THEMES[STATE.colorTheme] && COLOR_THEMES[STATE.colorTheme].colors) || SITE_PALETTE)];
      const newArt = {
        id: 'art_' + Date.now(),
        title: STATE.title || '새벽의 몽상가 No. 01',
        artist: STATE.artist || 'Jeong-Soyoon',
        notes: STATE.notes || '5색 기하 조형 인스톨레이션',
        date: '2026.11.25',
        frameStyle: STATE.frameStyle || 'gold',
        action: STATE.current3DAction || 'flying',
        characterData: {
          seed: STATE.seed,
          shapeType: STATE.shapeType,
          baseSizeMultiplier: STATE.baseSizeMultiplier,
          sizeVariance: STATE.sizeVariance,
          densityMultiplier: STATE.densityMultiplier,
          distribution: STATE.distribution,
          emotion: STATE.emotion,
          colorTheme: STATE.colorTheme || 'spatialbook',
          customColors: activePalette,
          partColors: { ...STATE.partColors },
          unitColorOverrides: { ...STATE.unitColorOverrides },
          lightAngleDeg: STATE.lightAngleDeg,
          faceMode: 'preset',
          mood: STATE.mood,
          face: { ...STATE.face },
          faceTransform: { ...STATE.faceTransform },
          segments: segments,
          headCenter: { x: 300, y: isTopHeavy ? 142 : 202 },
          canvasSize: 600
        }
      };

      const updatedList = MuseumStorage.addArtwork(newArt);
      const newIndex = updatedList.length - 1;
      lastSavedSignature = sig;
      lastSavedIndex = newIndex;
      updateCollectionUI();
      if (window.MongmongAudio) window.MongmongAudio.playSfx('save');

      if (threeEngine.isInitialized) {
        threeEngine.rebuildGallery();
        threeEngine.focusArtwork(newIndex, false);
      }

      if (shouldSwitchTo3D) {
        switchView('3d');
        if (shouldPopout) {
          setTimeout(() => {
            if (threeEngine.artworks && threeEngine.artworks[newIndex]) {
              threeEngine.focusArtwork(newIndex, false);
            }
          }, 250);
        }
      }

      showToast(`🏛️ '${newArt.title}' 캐릭터가 3D 미술관 [${newIndex + 1}번 페이지]에 전시되었습니다!`);
      return newIndex;
    }

    function handlePopoutFromStudio() { saveCurrentArtworkToMuseum(true, true); }
    function handleSaveArtworkFromStudio() { saveCurrentArtworkToMuseum(false, false); }

    function resetForNewCharacter() {
      const all = MuseumStorage.getAll();
      const nextNum = all.length + 1;
      const numStr = nextNum < 10 ? '0' + nextNum : nextNum;
      STATE.seed = Math.floor(Math.random() * 9000000) + 100000;
      STATE.title = `새벽의 몽상가 No. ${numStr}`;
      STATE.partColors = {};
      STATE.unitColorOverrides = {};

      const inputTitle = document.getElementById('inputTitle');
      if (inputTitle) inputTitle.value = STATE.title;

      studioUI.setStage(1);
      if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
      showToast('🎨 새 캐릭터를 조형할 준비가 되었습니다!');
    }

    function loadArtworkToStudio(artId) {
      const art = MuseumStorage.getArtworkById(artId);
      if (!art) return;

      STATE.title = art.title;
      STATE.artist = art.artist;
      STATE.notes = art.notes || '';
      STATE.frameStyle = art.frameStyle || 'gold';
      STATE.current3DAction = art.action || 'flying';

      const cd = art.characterData || {};
      STATE.seed = cd.seed || 20261125;
      STATE.shapeType = cd.shapeType || 'circle';
      STATE.baseSizeMultiplier = cd.baseSizeMultiplier || 1.0;
      STATE.sizeVariance = cd.sizeVariance || 0.85;
      STATE.densityMultiplier = cd.densityMultiplier || 1.0;
      STATE.distribution = cd.distribution || 'top';
      STATE.emotion = cd.emotion || 'confident';
      STATE.partColors = cd.partColors ? { ...cd.partColors } : {};
      STATE.unitColorOverrides = cd.unitColorOverrides ? { ...cd.unitColorOverrides } : {};
      STATE.lightAngleDeg = cd.lightAngleDeg || 135;
      STATE.mood = cd.mood || 'happy';
      if (cd.face) STATE.face = { ...cd.face };
      if (cd.faceTransform) STATE.faceTransform = { ...cd.faceTransform };

      const inputTitle = document.getElementById('inputTitle');
      if (inputTitle) inputTitle.value = STATE.title;
      const inputArtist = document.getElementById('inputArtist');
      if (inputArtist) inputArtist.value = STATE.artist;
      const inputNotes = document.getElementById('inputNotes');
      if (inputNotes) inputNotes.value = STATE.notes;

      studioUI.updateLightVars();
      if (creatorEngine.isInitialized) creatorEngine.rebuildCharacter();
      switchView('studio');
      showToast(`🎨 '${art.title}' 캐릭터를 몽몽 아틀리에로 불러왔습니다.`);
    }

    function deleteArtworkFromMuseum(artId, e) {
      if (e) e.stopPropagation();
      if (!confirm('이 작품을 3D 미술관에서 삭제하시겠습니까?')) return;
      MuseumStorage.removeArtwork(artId);
      updateCollectionUI();
      if (threeEngine.isInitialized) threeEngine.rebuildGallery();
      showToast('🗑️ 작품이 미술관에서 삭제되었습니다.');
    }

    function updateCollectionUI() {
      const list = MuseumStorage.getAll();
      const count = list.length;

      const navBadge = document.getElementById('navArtCountBadge');
      if (navBadge) navBadge.textContent = `${count}점 전시 중`;
      const studioBadge = document.getElementById('studioArtCountBadge');
      if (studioBadge) studioBadge.textContent = `${count}점`;

      const container = document.getElementById('studioCollectionChips');
      if (container) {
        container.innerHTML = '';
        list.forEach((art, idx) => {
          const chip = document.createElement('div');
          chip.className = 'art-chip';
          chip.innerHTML = `
            <span>#${idx + 1} ${art.title}</span>
            <span class="art-chip-del" title="삭제" onclick="deleteArtworkFromMuseum('${art.id}', event)">✕</span>
          `;
          chip.addEventListener('click', () => loadArtworkToStudio(art.id));
          container.appendChild(chip);
        });
      }
    }

    /* =========================================================================
       3. Three.js 거대한 입체 책(Giant Spatial Book) 3D 가상 미술관 엔진
       ========================================================================= */
    const BOOK_PALETTE = ['#8F1346', '#E7BEAC', '#1FAB95', '#322942', '#117EAD'];

    const threeEngine = {
      scene: null,
      camera: null,
      renderer: null,
      controls: null,
      isInitialized: false,
      clock: null,

      galleryGroup: null,
      spineGroup: null,
      artworks: [],
      focusIndex: 0,
      isStackMode: true,
      stackSpread: 0.0,
      targetSpread: 0.0,

      // 거대한 책 네비게이션 상태
      bookProgress: 0.0,
      targetProgress: 0.0,
      hoverTurn: 0.0,
      mouseGuideX: 0.0,
      mouseGuideY: 0.0,
      isDragging: false,
      dragStartX: 0,
      dragMoved: false,

      cameraAnimating: false,
      targetCameraPos: null,
      targetControlsTarget: null,

      dirLight: null,
      floorMesh: null,
      particleGroup: null,
      particles: [],
      raycaster: null,
      mouseVec: null,
      sharedUnitGeoms: null,

      init: function() {
        if (this.isInitialized) return;
        if (typeof THREE === 'undefined') return;
        this.clock = new THREE.Clock();
        this.targetCameraPos = new THREE.Vector3(0.35, 1.75, 5.2);
        this.targetControlsTarget = new THREE.Vector3(0.05, 1.6, -1.2);

        const container = document.getElementById('threeCanvasContainer');
        if (!container) return;

        const w = container.clientWidth || (window.innerWidth - 40);
        const h = container.clientHeight || (window.innerHeight - 80);

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xE2DCD3);
        this.scene.fog = new THREE.FogExp2(0xE2DCD3, 0.032);

        this.camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 120);
        this.camera.position.copy(this.targetCameraPos);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(w, h);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(this.renderer.domElement);

        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.enableRotate = false; // 좌클릭 드래그는 책장 넘기기, 우클릭/줌 지원
        this.controls.enableZoom = false;   // 휠 스크롤은 깊은 책 페이지 이동
        this.controls.target.copy(this.targetControlsTarget);

        this.initSharedGeoms();
        this.buildGalleryRoom();
        this.initParticleSystem();
        this.initBookNavigation(container);
        this.initRaycaster(container);
        this.rebuildGallery();

        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
        this.isInitialized = true;
      },

      initSharedGeoms: function() {
        const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1.0, 32);
        cyl.rotateX(Math.PI / 2);

        const box = new THREE.BoxGeometry(1.0, 1.0, 1.0);

        const triShape = new THREE.Shape();
        const h = 0.866;
        triShape.moveTo(0, h * 0.58);
        triShape.lineTo(-0.5, -h * 0.42);
        triShape.lineTo(0.5, -h * 0.42);
        triShape.closePath();
        const tri = new THREE.ExtrudeGeometry(triShape, { depth: 1.0, bevelEnabled: false });
        tri.translate(0, 0, -0.5);

        const flatCircle = new THREE.CircleGeometry(0.5, 28);
        const flatSquare = new THREE.PlaneGeometry(1.0, 1.0);
        const flatTri = new THREE.ShapeGeometry(triShape);

        this.sharedUnitGeoms = {
          circle: cyl, square: box, triangle: tri,
          flatCircle, flatSquare, flatTri
        };
      },

      buildGalleryRoom: function() {
        // 3D 공간 인공 조명 제거 — 자연스러운 스튜디오 무광(Flat Studio) 톤 유지
        // 차분한 스튜디오 바닥 & 책 등뼈 구조
        this.floorMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(60, 80),
          new THREE.MeshBasicMaterial({ color: 0xD5CFC6 })
        );
        this.floorMesh.rotation.x = -Math.PI / 2;
        this.floorMesh.position.set(0, -0.55, -18);
        this.scene.add(this.floorMesh);

        // 왼쪽 책 등뼈(Architectural Book Spine) 구조물
        this.spineGroup = new THREE.Group();
        const spinePillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 4.1, 44),
          new THREE.MeshBasicMaterial({ color: 0x322942 })
        );
        spinePillar.position.set(-2.48, 1.65, -16);
        this.spineGroup.add(spinePillar);

        // 등뼈를 따라 깊게 반복되는 바인딩 링 (원근감 강화)
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xE7BEAC });
        for (let z = 0.5; z > -36; z -= 1.8) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 10, 24), ringMat);
          ring.position.set(-2.35, 0.2 + ((Math.abs(z) % 3.6) < 1.8 ? 0.55 : 2.35), z);
          ring.rotation.y = Math.PI / 2;
          this.spineGroup.add(ring);
        }
        this.scene.add(this.spineGroup);

        this.galleryGroup = new THREE.Group();
        this.scene.add(this.galleryGroup);
      },

      initBookNavigation: function(container) {
        const updateHoverGuide = (clientX, clientY) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          this.mouseVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          this.mouseVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          this.mouseGuideX = THREE.MathUtils.clamp(this.mouseVec.x, -1, 1);
          this.mouseGuideY = THREE.MathUtils.clamp(this.mouseVec.y, -1, 1);
        };

        window.addEventListener('pointermove', (e) => {
          if (this.isDragging) {
            const dx = e.clientX - this.dragStartX;
            this.dragTotalDist = (this.dragTotalDist || 0) + Math.abs(dx);
            if (this.dragTotalDist > 6) this.dragMoved = true;
            this.dragStartX = e.clientX;
            const maxP = Math.max(0, this.artworks.length - 1);
            this.targetProgress = THREE.MathUtils.clamp(this.targetProgress - dx * 0.0055, 0, maxP);
            this.syncFocusFromProgress();
          } else if (e.target === container || container.contains(e.target)) {
            updateHoverGuide(e.clientX, e.clientY);
          }
        });

        container.addEventListener('pointerdown', (e) => {
          if (e.button === 0 || e.pointerType === 'touch') {
            this.isDragging = true;
            this.dragStartX = e.clientX;
            this.dragTotalDist = 0;
            this.dragMoved = false;
            this.lastPointerClientX = e.clientX;
            this.lastPointerClientY = e.clientY;
          }
        });

        window.addEventListener('pointerup', (e) => {
          if (e.clientX || e.clientY) {
            this.lastPointerClientX = e.clientX;
            this.lastPointerClientY = e.clientY;
          }
          if (this.isDragging) {
            this.isDragging = false;
            if (this.dragMoved || (this.dragTotalDist || 0) > 6) {
              this.dragMoved = true;
              this.lastDragEndTime = performance.now();
              if (this.isStackMode) {
                this.targetProgress = Math.round(this.targetProgress);
                this.syncFocusFromProgress();
              }
              setTimeout(() => { this.dragMoved = false; }, 260);
            }
          }
        });

        container.addEventListener('wheel', (e) => {
          e.preventDefault();
          const maxP = Math.max(0, this.artworks.length - 1);
          const step = Math.sign(e.deltaY) * Math.min(0.9, Math.max(0.45, Math.abs(e.deltaY) * 0.0032));
          this.targetProgress = THREE.MathUtils.clamp(this.targetProgress + step, 0, maxP);
          this.syncFocusFromProgress();
          const hint = document.getElementById('hudStackHint');
          if (hint) hint.classList.add('fade-out');
        }, { passive: false });
      },

      syncFocusFromProgress: function() {
        if (!this.artworks || this.artworks.length === 0) return;
        const nearest = THREE.MathUtils.clamp(Math.round(this.targetProgress), 0, this.artworks.length - 1);
        if (nearest !== this.focusIndex) {
          this.focusIndex = nearest;
          if (window.MongmongAudio) window.MongmongAudio.playSfx('pageFlip');
          const art = this.artworks[nearest];
          if (art) {
            STATE.current3DAction = art.data.action || 'flying';
            updateActionHUDButtons(STATE.current3DAction);
            this.updatePopoutButtonUI(art.isPoppedOut);
            document.querySelectorAll('.dock-card').forEach((card, idx) => {
              const isAct = idx === nearest;
              card.classList.toggle('active', isAct);
              if (isAct) card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            });
          }
        }
      },

      initParticleSystem: function() {
        this.particleGroup = new THREE.Group();
        this.scene.add(this.particleGroup);

        const particleCount = 70;
        const geom = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const colorPool = BOOK_PALETTE.map(hex => new THREE.Color(hex));

        this.particles = [];
        for (let i = 0; i < particleCount; i++) {
          const c = colorPool[i % colorPool.length];
          colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
          this.particles.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, active: false });
        }

        geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
          size: 0.08, vertexColors: true, transparent: true, opacity: 0
        });

        this.particlePoints = new THREE.Points(geom, mat);
        this.particleGroup.add(this.particlePoints);
      },

      spawnPopoutParticles: function(x, y, z) {
        if (!this.particles || !this.particlePoints) return;
        this.particles.forEach(p => {
          p.x = x; p.y = y; p.z = z;
          const theta = Math.random() * Math.PI * 2;
          const speed = 0.03 + Math.random() * 0.06;
          p.vx = Math.cos(theta) * speed;
          p.vy = Math.sin(theta) * speed + 0.02;
          p.vz = 0.04 + Math.random() * 0.07;
          p.life = 1.0;
          p.active = true;
        });
        this.particlePoints.material.opacity = 1.0;
      },

      initRaycaster: function(container) {
        this.raycaster = new THREE.Raycaster();
        this.mouseVec = new THREE.Vector2();

        container.addEventListener('click', (e) => {
          if (this.dragMoved || (performance.now() - (this.lastDragEndTime || 0)) < 320) return;
          if (typeof MongmongWorld !== 'undefined' && MongmongWorld.isTransitioning) return;

          const rect = container.getBoundingClientRect();
          const hasClickCoords = (typeof e.clientX === 'number' && typeof e.clientY === 'number' && (e.clientX !== 0 || e.clientY !== 0));
          const clickX = hasClickCoords ? e.clientX : (this.lastPointerClientX || (rect.left + rect.width * 0.5));
          const clickY = hasClickCoords ? e.clientY : (this.lastPointerClientY || (rect.top + rect.height * 0.5));

          this.mouseVec.x = ((clickX - rect.left) / rect.width) * 2 - 1;
          this.mouseVec.y = -((clickY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.mouseVec, this.camera);

          const interactiveObjects = [];
          this.artworks.forEach((art, idx) => {
            if (art.pageBaseMesh) { art.pageBaseMesh.userData.artIndex = idx; interactiveObjects.push(art.pageBaseMesh); }
            if (art.sculptureGroup) {
              art.sculptureGroup.userData.artIndex = idx;
              art.sculptureGroup.userData.isCharacterRoot = true;
              interactiveObjects.push(art.sculptureGroup);
            }
            if (art.oneMoreBubble && art.oneMoreBubble.visible) {
              art.oneMoreBubble.userData.artIndex = idx;
              art.oneMoreBubble.userData.isCharacterRoot = true;
              interactiveObjects.push(art.oneMoreBubble);
            }
          });

          const intersects = this.raycaster.intersectObjects(interactiveObjects, true);
          if (intersects.length > 0) {
            let cur = intersects[0].object;
            let hitCharacter = false;
            let foundIdx = undefined;
            while (cur) {
              if (cur.userData && cur.userData.isCharacterRoot) hitCharacter = true;
              if (cur.userData && cur.userData.artIndex !== undefined && foundIdx === undefined) {
                foundIdx = cur.userData.artIndex;
              }
              cur = cur.parent;
            }
            if (foundIdx !== undefined) {
              const art = this.artworks[foundIdx];
              if (this.focusIndex !== foundIdx) {
                this.focusArtwork(foundIdx, true);
              } else if (art && !art.isPoppedOut) {
                // 1차 클릭: 전시장에서 해당 몽몽이 입체화 등장 + "One more click!" 안내
                this.togglePopout(foundIdx, true);
                this.popoutEnterReadyAt = performance.now() + 260;
              } else if (art && art.isPoppedOut && hitCharacter) {
                // 2차 클릭: 클릭 지점 중심 원형 확장(Circle Reveal) -> MONGMONG WORLD 진입
                if (performance.now() < (this.popoutEnterReadyAt || 0)) return;
                this.popoutEnterReadyAt = performance.now() + 900;
                if (typeof MongmongWorld !== 'undefined') {
                  MongmongWorld.enterFromClick(art.data, clickX, clickY);
                }
              } else if (art && art.isPoppedOut && !hitCharacter) {
                if (performance.now() >= (this.popoutEnterReadyAt || 0)) {
                  this.togglePopout(foundIdx, false);
                }
              }
            }
          }
        });
      },

      /* ─── 규칙 7: 빛과 가장 거리가 먼 부분에 어두운 색상(#322942) 동일 도형 10회 배치 (크기 12%) ─── */
      appendDarkShadingUnits: function(segments, layout, lightDir, shadowDir, targetGroup, facingUnits, isFlat) {
        if (!segments || segments.length === 0) return;
        const ranked = segments
          .map(seg => {
            const dx = (seg.x - layout.boxMidX);
            const dy = -(seg.y - layout.boxMidY);
            const projOnLight = dx * lightDir.x + dy * lightDir.y;
            return { seg, projOnLight };
          })
          .sort((a, b) => a.projOnLight - b.projOnLight);

        const darkCount = Math.min(10, ranked.length);
        for (let dIdx = 0; dIdx < darkCount; dIdx++) {
          const ref = ranked[dIdx].seg;
          const rx = (ref.x - layout.boxMidX) * layout.worldScale;
          const ry = -(ref.y - layout.boxMidY) * layout.worldScale;
          const rz = isFlat
            ? (0.01 + segments.length * 0.0022 + dIdx * 0.0012)
            : (((ref.depth || 1.0) - 0.8) * 0.28 + 0.115);
          const rs = Math.max(0.06, (ref.size || 40) * layout.worldScale);
          const darkDot = this.createGeometricUnit(
            ref.shape || 'circle',
            rs * 0.12,
            '#322942',
            isFlat ? 0.002 : 0.016,
            0.05,
            lightDir,
            shadowDir,
            true,
            isFlat
          );
          darkDot.position.set(rx + shadowDir.x * rs * 0.30, ry + shadowDir.y * rs * 0.30, rz);
          darkDot.userData.baseX = rx + shadowDir.x * rs * 0.30;
          darkDot.userData.baseY = ry + shadowDir.y * rs * 0.30;
          darkDot.userData.depth = ref.depth || 1.0;
          darkDot.userData.phase = (dIdx * 1.1) % (Math.PI * 2);
          if (!isFlat) {
            darkDot.userData.originalZ = rz;
            darkDot.userData.seqOrderZ = 0.036 + dIdx * 0.0004;
          }
          facingUnits.push(darkDot);
          targetGroup.add(darkDot);
        }
      },

      shadeHexColor: function(hex, factor) {
        const c = new THREE.Color(hex);
        c.multiplyScalar(factor);
        return c;
      },

      /* ─── 고유 입체 조형 규칙을 따르는 단일 기하 단위 생성 (앞면 순색 + 입체 측면 두께 명암 + 80% 그림자 + 3–15% 하이라이트) ─── */
      createGeometricUnit: function(shape, size, hexColor, thickness, hlRatio, lightDir, shadowDir, isDarkShade = false, isFlat = false) {
        const unitGroup = new THREE.Group();
        const geoms = this.sharedUnitGeoms;
        const mainGeo = isFlat
          ? (shape === 'square' ? geoms.flatSquare : (shape === 'triangle' ? geoms.flatTri : geoms.flatCircle))
          : (shape === 'square' ? geoms.square : (shape === 'triangle' ? geoms.triangle : geoms.circle));
        const flatGeo = shape === 'square' ? geoms.flatSquare : (shape === 'triangle' ? geoms.flatTri : geoms.flatCircle);

        // 1. 약 80% 불투명도의 어두운 그림자 단위 (빛 반대 방향)
        if (!isDarkShade) {
          const shMat = new THREE.MeshBasicMaterial({
            color: 0x1A1526,
            transparent: true,
            opacity: 0.80,
            depthWrite: false
          });
          const shMesh = new THREE.Mesh(flatGeo, shMat);
          shMesh.scale.set(size, size, 1);
          shMesh.position.set(shadowDir.x * size * 0.12, shadowDir.y * size * 0.12, isFlat ? -0.001 : (-thickness * 0.5 - 0.008));
          unitGroup.add(shMesh);
        }

        // 2. 본체 솔리드 스튜디오 컬러 (3D 입체화 시 측면 두께 명암 분리로 동전/슬랩 두께감 표현)
        const capMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(hexColor) });
        let bodyMat = capMat;
        if (!isFlat) {
          const sideMat = new THREE.MeshBasicMaterial({ color: this.shadeHexColor(hexColor, 0.56) });
          if (shape === 'square') {
            bodyMat = [sideMat, sideMat, sideMat, sideMat, capMat, sideMat];
          } else if (shape === 'triangle') {
            bodyMat = [capMat, sideMat];
          } else {
            // Cylinder rotated PI/2 around X: group 0 = side wall, group 1 = +Z front cap, group 2 = -Z back cap
            bodyMat = [sideMat, capMat, sideMat];
          }
        }
        const bodyMesh = new THREE.Mesh(mainGeo, bodyMat);
        if (isFlat) {
          bodyMesh.scale.set(size, size, 1);
        } else {
          bodyMesh.scale.set(size, size, thickness);
          bodyMesh.userData.isExtrudedBody = true;
          bodyMesh.userData.baseThickness = thickness;
        }
        unitGroup.add(bodyMesh);

        // 3. 크기의 3–15%를 차지하는 작은 흰색 반사 하이라이트
        if (!isDarkShade) {
          const hlSize = size * hlRatio;
          const hlMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
          const hlMesh = new THREE.Mesh(flatGeo, hlMat);
          hlMesh.scale.set(hlSize, hlSize, 1);
          hlMesh.position.set(lightDir.x * size * 0.30, lightDir.y * size * 0.30, isFlat ? 0.001 : (thickness * 0.5 + 0.004));
          if (!isFlat) {
            hlMesh.userData.isHighlight = true;
            hlMesh.userData.baseHighlightZ = thickness * 0.5 + 0.004;
          }
          unitGroup.add(hlMesh);
        }

        return unitGroup;
      },

      /* ─── 책 페이지 + 입체 액자 테두리 생성 ─── */
      buildBookPageStructure: function(artData, index, pageW, pageH) {
        const pageGroup = new THREE.Group();
        const accent = artData.accent || BOOK_PALETTE[index % BOOK_PALETTE.length];

        // 1. 주 페이지 패널 (인공 조명 없는 자연스러운 종이/캔버스 톤)
        const baseGeo = new THREE.BoxGeometry(pageW, pageH, 0.036);
        const baseMat = new THREE.MeshBasicMaterial({ color: 0xEAE4DB });
        const pageBaseMesh = new THREE.Mesh(baseGeo, baseMat);
        pageBaseMesh.position.set(pageW / 2, 0, -0.018);
        pageBaseMesh.userData.artIndex = index;
        pageGroup.add(pageBaseMesh);

        // 2. 액자 내부 캔버스 매트 (Flat Artwork Mount)
        const frameW = pageW * 0.78;
        const frameH = pageH * 0.78;
        const frameCX = pageW * 0.52;
        const frameCY = 0.05;

        const innerMatMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(frameW - 0.16, frameH - 0.16),
          new THREE.MeshBasicMaterial({ color: 0xF5F0E8 })
        );
        innerMatMesh.position.set(frameCX, frameCY, 0.004);
        pageGroup.add(innerMatMesh);

        // 3. 뚜렷한 4면 입체 액자 테두리 (Picture Frame Molding)
        const framePalette = {
          gold: 0xC9A23F,
          crimson: 0x8F1346,
          blue: 0x117EAD,
          dark: 0x322942,
          none: 0x322942
        };
        const frameCol = framePalette[artData.frameStyle] || 0xC9A23F;
        const barThick = 0.13;
        const barDepth = 0.085;
        const frameMat = new THREE.MeshBasicMaterial({ color: frameCol });
        const innerLipMat = new THREE.MeshBasicMaterial({ color: 0x241D30 });

        const bars = [
          [frameW + barThick, barThick, barDepth, frameCX, frameCY + frameH / 2, barDepth * 0.5],
          [frameW + barThick, barThick, barDepth, frameCX, frameCY - frameH / 2, barDepth * 0.5],
          [barThick, frameH + barThick, barDepth, frameCX - frameW / 2, frameCY, barDepth * 0.5],
          [barThick, frameH + barThick, barDepth, frameCX + frameW / 2, frameCY, barDepth * 0.5]
        ];
        bars.forEach(([w, h, d, x, y, z]) => {
          const barMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameMat);
          barMesh.position.set(x, y, z);
          pageGroup.add(barMesh);
        });

        // 액자 안쪽 깊은 섀도우 립 라인 (입체 몰딩 구분감)
        const lips = [
          [frameW - 0.10, 0.025, 0.02, frameCX, frameCY + frameH / 2 - barThick * 0.55, 0.014],
          [frameW - 0.10, 0.025, 0.02, frameCX, frameCY - frameH / 2 + barThick * 0.55, 0.014],
          [0.025, frameH - 0.10, 0.02, frameCX - frameW / 2 + barThick * 0.55, frameCY, 0.014],
          [0.025, frameH - 0.10, 0.02, frameCX + frameW / 2 - barThick * 0.55, frameCY, 0.014]
        ];
        lips.forEach(([w, h, d, x, y, z]) => {
          const lipMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), innerLipMat);
          lipMesh.position.set(x, y, z);
          pageGroup.add(lipMesh);
        });

        // 4. 페이지 좌측 바인딩 스트립 & 코너 디스크
        const spineStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, pageH, 0.054),
          new THREE.MeshBasicMaterial({ color: 0x322942 })
        );
        spineStrip.position.set(0.09, 0, 0.008);
        pageGroup.add(spineStrip);

        const topBar = new THREE.Mesh(
          new THREE.BoxGeometry(pageW * 0.30, 0.11, 0.022),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(accent) })
        );
        topBar.position.set(pageW - pageW * 0.18, pageH * 0.5 - 0.13, 0.016);
        pageGroup.add(topBar);

        const cornerDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.15, 0.022, 28),
          new THREE.MeshBasicMaterial({ color: 0xE7BEAC })
        );
        cornerDisc.rotation.x = Math.PI / 2;
        cornerDisc.position.set(0.42, pageH * 0.5 - 0.28, 0.016);
        pageGroup.add(cornerDisc);

        // 5. 페이지 명판 (우하단 작품 번호)
        const placardMesh = this.buildPlacardMesh(artData.title, artData.artist, index + 1);
        placardMesh.position.set(pageW - 0.85, -pageH * 0.5 + 0.25, 0.028);
        pageGroup.add(placardMesh);

        return { pageGroup, pageBaseMesh };
      },

      computeCharacterLayout: function(segments, charData) {
        const cSize = charData.canvasSize || 600;
        const headSegs = segments.filter(s => s.part === 'head');
        let headCenterPos = charData.headCenter || { x: cSize / 2, y: cSize * 0.34 };
        if (headSegs.length > 0) {
          let sumX = 0, sumY = 0;
          headSegs.forEach(s => { sumX += s.x; sumY += s.y; });
          headCenterPos = { x: sumX / headSegs.length, y: sumY / headSegs.length };
        }
        const ft = charData.faceTransform || { offsetX: 0, offsetY: 0, scale: 1.0 };

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        segments.forEach(seg => {
          const pad = (seg.size || 40) * 0.7;
          if (seg.x - pad < minX) minX = seg.x - pad;
          if (seg.x + pad > maxX) maxX = seg.x + pad;
          if (seg.y - pad < minY) minY = seg.y - pad;
          if (seg.y + pad > maxY) maxY = seg.y + pad;
        });
        if (!isFinite(minX)) { minX = 150; maxX = 450; minY = 150; maxY = 450; }

        const boxW = Math.max(140, maxX - minX);
        const boxH = Math.max(140, maxY - minY);
        const boxMidX = (minX + maxX) / 2;
        const boxMidY = (minY + maxY) / 2;
        const worldScale = Math.min(2.35 / boxW, 2.25 / boxH);

        return { cSize, headCenterPos, ft, boxMidX, boxMidY, worldScale };
      },

      drawPresetFaceOnCtx: function(ctx, charData, cx, cy, faceScale, isEyeSmile = false, mouthOpenRatio = 0) {
        const eyeType = (charData.face && charData.face.eye) || 'cartoon';
        const noseType = (charData.face && charData.face.nose) || 'line';
        const mouthType = (charData.face && charData.face.mouth) || 'smile';
        const eyeSpacing = 46 * ((charData.faceTransform && charData.faceTransform.eyeSpacing) || 1.0);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(faceScale, faceScale);
        const lx = 0, ly = -22;

        if (isEyeSmile) {
          // 마우스가 닿았을 때: 행복한 눈웃음 (^^) + 볼터치
          ctx.fillStyle = 'rgba(231, 190, 172, 0.72)';
          ctx.beginPath(); ctx.ellipse(-eyeSpacing - 4, ly + 22, 18, 10, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(eyeSpacing + 4, ly + 22, 18, 10, 0, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 6.5;
          ctx.lineCap = 'round';
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            ctx.beginPath();
            ctx.arc(ex, ly + 10, 22, Math.PI * 1.12, Math.PI * 1.88);
            ctx.stroke();
          });
        } else if (eyeType === 'x_eyes') {
          // 오프닝 액자 속 X자 눈 (발버둥 / 놀란 X눈)
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#322942';
          ctx.lineWidth = 4;
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            ctx.beginPath(); ctx.arc(ex, ly, 29, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          });
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 9;
          ctx.lineCap = 'round';
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            const r = 18;
            ctx.beginPath();
            ctx.moveTo(ex - r, ly - r); ctx.lineTo(ex + r, ly + r);
            ctx.moveTo(ex + r, ly - r); ctx.lineTo(ex - r, ly + r);
            ctx.stroke();
          });
        } else if (eyeType === 'sunglasses') {
          // Scene 6 선글라스 눈 (3D 회전 시에도 눈 위치에 밀착)
          ctx.strokeStyle = '#FFE66D';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(-eyeSpacing + 24, ly - 4);
          ctx.lineTo(eyeSpacing - 24, ly - 4);
          ctx.stroke();
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            ctx.fillStyle = '#322942';
            ctx.strokeStyle = '#FFE66D';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(ex - 30, ly - 20, 60, 40, 10);
            else ctx.rect(ex - 30, ly - 20, 60, 40);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(ex - 16, ly - 10);
            ctx.lineTo(ex - 4, ly + 4);
            ctx.stroke();
          });
        } else if (eyeType === 'cartoon') {
          ctx.save();
          ctx.translate(-eyeSpacing, ly);
          ctx.rotate(-0.18);
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(0, 0, 28, 32, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#141418';
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(-5, -5, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.translate(eyeSpacing, ly - 6);
          ctx.rotate(0.2);
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#141418';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(0, 0, 22, 26, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#141418';
          ctx.beginPath();
          ctx.arc(0, 0, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(-4, -4, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (eyeType === 'dreamy') {
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.beginPath(); ctx.ellipse(ex, ly, 24, 18, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#22222E'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(ex, ly - 2, 24, Math.PI, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#312E48';
            ctx.beginPath(); ctx.arc(ex, ly, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(ex - 3, ly - 3, 3.5, 0, Math.PI * 2); ctx.fill();
          });
        } else if (eyeType === 'cubist') {
          const ex1 = -eyeSpacing;
          ctx.fillStyle = '#FFE4C4'; ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(ex1, ly, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#18181B'; ctx.beginPath(); ctx.arc(ex1, ly, 8, 0, Math.PI * 2); ctx.fill();

          const ex2 = eyeSpacing;
          ctx.fillStyle = '#DCEBFA'; ctx.beginPath(); ctx.rect(ex2 - 10, ly - 18, 20, 36); ctx.fill(); ctx.stroke();
          ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex2, ly - 12); ctx.lineTo(ex2, ly + 12); ctx.stroke();
        } else if (eyeType === 'sparkle') {
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4;
          [-1, 1].forEach(side => {
            const ex = side * eyeSpacing;
            ctx.beginPath(); ctx.moveTo(ex - 15, ly); ctx.lineTo(ex + 15, ly); ctx.moveTo(ex, ly - 15); ctx.lineTo(ex, ly + 15); ctx.stroke();
            ctx.fillStyle = '#FFD166'; ctx.beginPath(); ctx.arc(ex, ly, 5, 0, Math.PI * 2); ctx.fill();
          });
        }

        const ny = ly + 34;
        if (noseType === 'line') {
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.moveTo(0, ny - 12); ctx.lineTo(0, ny + 12); ctx.lineTo(10, ny + 12); ctx.stroke();
        } else if (noseType === 'facet') {
          ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.strokeStyle = '#18181B'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(0, ny - 14); ctx.lineTo(-10, ny + 10); ctx.lineTo(10, ny + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (noseType === 'dot') {
          ctx.fillStyle = '#18181B'; ctx.beginPath(); ctx.arc(0, ny, 6, 0, Math.PI * 2); ctx.fill();
        }

        const my = ny + 36;
        if (mouthOpenRatio > 0.05) {
          // 말 걸 때 뻥긋뻥긋 입모양 (열림 비율 0..1)
          const openH = Math.max(4, 21 * mouthOpenRatio);
          const openW = 14 + 6 * mouthOpenRatio;
          ctx.fillStyle = '#8F1346';
          ctx.strokeStyle = '#18181B';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.ellipse(0, my + 4, openW, openH, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (mouthOpenRatio > 0.35) {
            ctx.fillStyle = '#E7BEAC';
            ctx.beginPath();
            ctx.ellipse(0, my + 4 + openH * 0.38, openW * 0.62, openH * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (mouthType === 'smile') {
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.arc(0, my, 26, 0.15, Math.PI - 0.15); ctx.stroke();
        } else if (mouthType === 'surprised') {
          ctx.strokeStyle = '#18181B'; ctx.fillStyle = '#FFF0F2'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(0, my + 4, 12, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (mouthType === 'zigzag') {
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.moveTo(-18, my); ctx.lineTo(-6, my + 6); ctx.lineTo(6, my - 6); ctx.lineTo(18, my + 4); ctx.stroke();
        } else if (mouthType === 'blush') {
          ctx.fillStyle = 'rgba(255, 140, 160, 0.65)';
          ctx.beginPath(); ctx.ellipse(-eyeSpacing, my - 4, 18, 11, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(eyeSpacing, my - 4, 18, 11, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.arc(0, my, 22, 0, Math.PI); ctx.stroke();
        } else if (mouthType === 'sad') {
          ctx.strokeStyle = '#18181B'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.arc(0, my + 16, 20, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
        }
        ctx.restore();
      },

      createOneMoreBubbleObj: function() {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 192;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 512, 192);
        const bx = 18, by = 12, bw = 474, bh = 128, r = 28;
        const drawPath = (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(bx + r + ox, by + oy);
          ctx.lineTo(bx + bw - r + ox, by + oy);
          ctx.quadraticCurveTo(bx + bw + ox, by + oy, bx + bw + ox, by + r + oy);
          ctx.lineTo(bx + bw + ox, by + bh - r + oy);
          ctx.quadraticCurveTo(bx + bw + ox, by + bh + oy, bx + bw - r + ox, by + bh + oy);
          ctx.lineTo(bx + 154 + ox, by + bh + oy);
          ctx.lineTo(bx + 102 + ox, by + bh + 42 + oy);
          ctx.lineTo(bx + 118 + ox, by + bh + oy);
          ctx.lineTo(bx + r + ox, by + bh + oy);
          ctx.quadraticCurveTo(bx + ox, by + bh + oy, bx + ox, by + bh - r + oy);
          ctx.lineTo(bx + ox, by + r + oy);
          ctx.quadraticCurveTo(bx + ox, by + oy, bx + r + ox, by + oy);
          ctx.closePath();
        };
        ctx.fillStyle = 'rgba(50, 41, 66, 0.86)';
        drawPath(7, 9);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 7.5;
        ctx.lineJoin = 'round';
        drawPath(0, 0);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#8F1346';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx + 18, by + 36, 94, 54, 27);
        else ctx.rect(bx + 18, by + 36, 94, 54);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEXT', bx + 65, by + 64);

        ctx.fillStyle = '#322942';
        ctx.font = '900 37px "Pretendard", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('One more click!', bx + 128, by + 64);

        const tex = new THREE.CanvasTexture(c);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.47), mat);
        mesh.position.set(0.76, 0.28, 0.52);
        mesh.renderOrder = 42;
        mesh.visible = false;
        mesh.scale.setScalar(0.01);
        return mesh;
      },

      createSpeechBubbleObj: function(artIndex) {
        const bubbleCanvas = document.createElement('canvas');
        bubbleCanvas.width = 512;
        bubbleCanvas.height = 192;
        const bctx = bubbleCanvas.getContext('2d');
        const initialPhrase = ESCAPE_PHRASES[artIndex % ESCAPE_PHRASES.length];
        bctx.clearRect(0, 0, 512, 192);
        drawEscapeBubble(bctx, 20, 12, 472, 128, initialPhrase, 130, 182);

        const tex = new THREE.CanvasTexture(bubbleCanvas);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.48), mat);
        mesh.position.set(1.12, 1.18, 0.24);
        return { mesh, canvas: bubbleCanvas, ctx: bctx, tex, lastPhraseIdx: artIndex % ESCAPE_PHRASES.length };
      },

      rebuildGallery: function() {
        while (this.galleryGroup.children.length > 0) {
          this.galleryGroup.remove(this.galleryGroup.children[0]);
        }
        this.artworks.forEach(a => {
          if (a.spotlight) {
            this.scene.remove(a.spotlight);
            if (a.spotlight.target) this.scene.remove(a.spotlight.target);
          }
        });
        this.artworks = [];

        const emptyOverlay = document.getElementById('emptyMuseumOverlay');
        const userList = MuseumStorage.getAll().map(a => ({ ...a, isCurated: false }));
        const combinedList = userList;
        const count = combinedList.length;

        if (emptyOverlay) emptyOverlay.classList.toggle('visible', count === 0);
        if (count === 0) {
          this.renderDockCards();
          return;
        }

        const pageW = 4.7;
        const pageH = 3.55;
        const spineX = -2.35;

        combinedList.forEach((artData, i) => {
          // 왼쪽 등뼈(spineX)를 회전축으로 하는 거대한 책 페이지 피벗
          const spinePivot = new THREE.Group();
          spinePivot.position.set(spineX, 1.65, -i * 2.5);

          const { pageGroup, pageBaseMesh } = this.buildBookPageStructure(artData, i, pageW, pageH);
          spinePivot.add(pageGroup);

          const isUserArt = true;
          const charData = artData.characterData || {};
          const segments = generateCharacterSegments(charData);
          const layout = this.computeCharacterLayout(segments, charData);

          const rad = ((charData.lightAngleDeg || 135) * Math.PI) / 180;
          const lightDir = { x: Math.cos(rad), y: Math.sin(rad) };
          const shadowDir = { x: -lightDir.x, y: -lightDir.y };

          const sculptureGroup = new THREE.Group();
          sculptureGroup.position.set(pageW * 0.52, -0.02, 0.026);

          const partsMap = {
            head: new THREE.Group(), torso: new THREE.Group(),
            arm_l1: new THREE.Group(), arm_r1: new THREE.Group(),
            arm_l2: new THREE.Group(), arm_r2: new THREE.Group(),
            tail: new THREE.Group()
          };
          Object.values(partsMap).forEach(g => sculptureGroup.add(g));

          const facingUnits = [];

          segments.forEach((seg, sIdx) => {
            const x3d = (seg.x - layout.boxMidX) * layout.worldScale;
            const y3d = -(seg.y - layout.boxMidY) * layout.worldScale;
            const z3d = ((seg.depth || 1.0) - 0.7) * 0.42 + 0.08;
            const s3d = Math.max(0.08, (seg.size || 40) * layout.worldScale);
            const hlRatio = 0.03 + ((sIdx * 7) % 13) * 0.01; // 3–15%
            const thickness = 0.052 + (sIdx % 4) * 0.011;

            const unit = this.createGeometricUnit(
              seg.shape || 'circle',
              s3d,
              seg.hex || BOOK_PALETTE[sIdx % BOOK_PALETTE.length],
              thickness,
              hlRatio,
              lightDir,
              shadowDir,
              false,
              false
            );
            unit.position.set(x3d, y3d, z3d);
            unit.userData.originalZ = z3d;
            unit.userData.seqOrderZ = 0.004 + sIdx * 0.0005;
            facingUnits.push(unit);

            const partName = seg.part || 'torso';
            if (partName.startsWith('arm_l1')) partsMap.arm_l1.add(unit);
            else if (partName.startsWith('arm_r1')) partsMap.arm_r1.add(unit);
            else if (partName.startsWith('arm_l2')) partsMap.arm_l2.add(unit);
            else if (partName.startsWith('arm_r2')) partsMap.arm_r2.add(unit);
            else if (partName === 'tail') partsMap.tail.add(unit);
            else if (partName === 'head') partsMap.head.add(unit);
            else partsMap.torso.add(unit);
          });

          // 규칙 7: 설정한 빛과 가장 거리가 먼 부분에 어두운 색(#322942)의 동일 도형 10회 배치 (크기 12%)
          this.appendDarkShadingUnits(segments, layout, lightDir, shadowDir, partsMap.torso, facingUnits, false);

          if (isUserArt) {
            this.attachFaceTextureToGroup(partsMap.head, charData, layout, facingUnits);
          }

          pageGroup.add(sculptureGroup);

          // 사용자 작품 페이지에만 다국어 탈출 말풍선(팝아웃 전) + "One more click!" 말풍선(팝아웃 후)
          let speechBubbleObj = null;
          let oneMoreBubble = null;
          if (isUserArt) {
            speechBubbleObj = this.createSpeechBubbleObj(i);
            sculptureGroup.add(speechBubbleObj.mesh);
            oneMoreBubble = this.createOneMoreBubbleObj();
            sculptureGroup.add(oneMoreBubble);
          }
          sculptureGroup.userData.isCharacterRoot = true;

          this.galleryGroup.add(spinePivot);
          this.artworks.push({
            id: artData.id,
            data: artData,
            index: i,
            isUserArt,
            spinePivot,
            pageGroup,
            pageBaseMesh,
            sculptureGroup,
            facingUnits,
            partsMap,
            speechBubble: speechBubbleObj ? speechBubbleObj.mesh : null,
            oneMoreBubble,
            speechCanvas: speechBubbleObj ? speechBubbleObj.canvas : null,
            speechCtx: speechBubbleObj ? speechBubbleObj.ctx : null,
            speechTex: speechBubbleObj ? speechBubbleObj.tex : null,
            lastPhraseIdx: speechBubbleObj ? speechBubbleObj.lastPhraseIdx : 0,
            currentZ: 0.026,
            isPoppedOut: false
          });
        });

        this.renderDockCards();
        if (this.focusIndex >= count) this.focusIndex = count - 1;
        if (this.focusIndex < 0) this.focusIndex = 0;
        this.targetProgress = this.focusIndex;
        this.bookProgress = this.focusIndex;
        this.focusArtwork(this.focusIndex, false);
      },

      attachFaceTextureToGroup: function(headGroup, charData, layout, facingUnits) {
        const makeTex = (isEyeSmile, mouthOpenRatio = 0) => {
          const c = document.createElement('canvas');
          c.width = 256;
          c.height = 256;
          const ctx = c.getContext('2d');
          ctx.clearRect(0, 0, 256, 256);
          const tex = new THREE.CanvasTexture(c);
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          if (!isEyeSmile && mouthOpenRatio === 0 && charData.faceMode === 'doodle' && charData.doodleDataUrl) {
            const img = new Image();
            img.src = charData.doodleDataUrl;
            img.onload = () => { ctx.drawImage(img, 0, 0, 256, 256); tex.needsUpdate = true; };
          } else {
            this.drawPresetFaceOnCtx(ctx, charData, 128, 128, 1.0, isEyeSmile, mouthOpenRatio);
            tex.needsUpdate = true;
          }
          return tex;
        };

        const normalTex = makeTex(false, 0);
        const smileTex = makeTex(true, 0);
        const talkMidTex = makeTex(false, 0.48);
        const talkOpenTex = makeTex(false, 0.96);
        const smileTalkTex = makeTex(true, 0.90);

        let maxHeadZ = 0.30;
        let maxSeqZ = 0.04;
        headGroup.children.forEach(ch => {
          const oz = ch.userData && ch.userData.originalZ !== undefined ? ch.userData.originalZ : ch.position.z;
          if (oz > maxHeadZ) maxHeadZ = oz;
          if (ch.userData && ch.userData.seqOrderZ > maxSeqZ) maxSeqZ = ch.userData.seqOrderZ;
        });
        const faceOrigZ = maxHeadZ + 0.07;

        const planeSize = Math.max(0.32, layout.cSize * 0.28 * layout.worldScale);
        const faceMat = new THREE.MeshBasicMaterial({ map: normalTex, transparent: true, opacity: 0.98, depthWrite: false });
        const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeSize, planeSize), faceMat);
        faceMesh.renderOrder = 30;
        const hx = (layout.headCenterPos.x + layout.ft.offsetX - layout.boxMidX) * layout.worldScale;
        const hy = -(layout.headCenterPos.y + layout.ft.offsetY - layout.boxMidY) * layout.worldScale;
        faceMesh.position.set(hx, hy, faceOrigZ);
        faceMesh.scale.set(layout.ft.scale || 1.0, layout.ft.scale || 1.0, 1);
        faceMesh.userData.originalZ = faceOrigZ;
        faceMesh.userData.seqOrderZ = Math.max(0.11, maxSeqZ + 0.032);
        faceMesh.userData.baseX = hx;
        faceMesh.userData.baseY = hy;
        faceMesh.userData.depth = 1.15;
        faceMesh.userData.phase = 0;
        faceMesh.userData.faceInfo = { normalTex, smileTex, talkMidTex, talkOpenTex, smileTalkTex };
        if (facingUnits) facingUnits.push(faceMesh);
        headGroup.add(faceMesh);
        return faceMesh;
      },

      buildPlacardMesh: function(title, artist, orderNum) {
        const placardCanvas = document.createElement('canvas');
        placardCanvas.width = 512;
        placardCanvas.height = 170;
        const ctx = placardCanvas.getContext('2d');

        ctx.fillStyle = '#F5F2EC';
        ctx.fillRect(0, 0, 512, 170);
        ctx.strokeStyle = '#322942';
        ctx.lineWidth = 7;
        ctx.strokeRect(4, 4, 504, 162);

        ctx.fillStyle = '#8F1346';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`PAGE ${String(orderNum).padStart(2, '0')} · SPATIAL BOOK`, 256, 42);

        const titleStr = title || '무제';
        let titleFontSize = 28;
        ctx.font = `bold ${titleFontSize}px sans-serif`;
        while (ctx.measureText(titleStr).width > 460 && titleFontSize > 16) {
          titleFontSize -= 1;
          ctx.font = `bold ${titleFontSize}px sans-serif`;
        }
        ctx.fillStyle = '#18181B';
        ctx.fillText(titleStr, 256, 94);

        ctx.fillStyle = '#52525B';
        ctx.font = '20px sans-serif';
        ctx.fillText(`${artist || 'Jeong-Soyoon'} · 2026`, 256, 138);

        const tex = new THREE.CanvasTexture(placardCanvas);
        return new THREE.Mesh(
          new THREE.PlaneGeometry(1.15, 0.38),
          new THREE.MeshBasicMaterial({ map: tex })
        );
      },

      renderDockCards: function() {
        const dockCards = document.getElementById('dockArtCards');
        if (!dockCards) return;
        dockCards.innerHTML = '';

        this.artworks.forEach((art, idx) => {
          const card = document.createElement('div');
          card.className = `dock-card ${idx === this.focusIndex ? 'active' : ''}`;
          card.innerHTML = `
            <span>P.${idx + 1} ${art.data.title}</span>
            <span class="dock-card-badge">${art.isPoppedOut ? '✨ 입체' : (art.isUserArt ? '작품' : '챕터')}</span>
          `;
          card.addEventListener('click', () => this.focusArtwork(idx, true));
          dockCards.appendChild(card);
        });
      },

      focusArtwork: function(index, animate = true) {
        if (index === -1) {
          this.targetSpread = 1.0;
          this.isStackMode = false;
          this.targetCameraPos.set(0.4, 2.7, 9.6);
          this.targetControlsTarget.set(0, 1.5, -5.5);
          this.cameraAnimating = animate;
          const btn = document.getElementById('btnToggleStack');
          if (btn) btn.innerHTML = '📖<br>책장뷰';
          return;
        }

        if (index < 0 || index >= this.artworks.length) return;
        const changedPage = this.focusIndex !== index;
        this.focusIndex = index;
        this.targetProgress = index;
        this.targetSpread = 0.0;
        this.isStackMode = true;
        if (animate && changedPage && window.MongmongAudio) {
          window.MongmongAudio.playSfx('pageFlip');
        }
        const btnToggle = document.getElementById('btnToggleStack');
        if (btnToggle) btnToggle.innerHTML = '📖<br>서가펼침';

        const art = this.artworks[index];
        this.targetCameraPos.set(0.35, 1.75, 5.2);
        this.targetControlsTarget.set(0.05, 1.6, -1.2);
        this.cameraAnimating = animate;

        STATE.current3DAction = art.data.action || 'flying';
        updateActionHUDButtons(STATE.current3DAction);
        this.updatePopoutButtonUI(art.isPoppedOut);
        document.querySelectorAll('.dock-card').forEach((card, idx) => {
          const isAct = idx === index;
          card.classList.toggle('active', isAct);
          if (isAct) card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
      },

      togglePopout: function(targetIndex, forceState) {
        let idx = (typeof targetIndex === 'number') ? targetIndex : this.focusIndex;
        if (idx < 0) idx = 0;
        if (!this.artworks[idx]) return;

        const art = this.artworks[idx];
        art.isPoppedOut = (forceState !== undefined) ? forceState : !art.isPoppedOut;

        if (art.isPoppedOut) {
          this.spawnPopoutParticles(0.15, 1.65, 1.1);
          if (window.MongmongAudio) window.MongmongAudio.playSfx('popout');
          showToast(`✨ '${art.data.title}' 등장! 캐릭터를 한 번 더 클릭하면 MONGMONG WORLD로 입장합니다!`);
        } else {
          if (window.MongmongAudio) window.MongmongAudio.playSfx('click');
          showToast('📖 캐릭터가 다시 책 페이지 속 정지 작품으로 안착했습니다.');
        }

        this.updatePopoutButtonUI(art.isPoppedOut);
        this.renderDockCards();
      },

      updatePopoutButtonUI: function(isPopped) {
        const btn = document.getElementById('btnPopout3D');
        if (!btn) return;
        if (isPopped) {
          btn.classList.add('active-popped');
          btn.innerHTML = '✨<br>정지복귀';
        } else {
          btn.classList.remove('active-popped');
          btn.innerHTML = '✨<br>깨우기';
        }
      },

      viewWideHall: function() {
        this.focusArtwork(-1, true);
        showToast('🏛️ 거대한 공간 책의 깊은 원근감을 감상합니다.');
      },

      prevArtwork: function() {
        if (this.artworks.length === 0) return;
        this.focusArtwork(this.focusIndex <= 0 ? this.artworks.length - 1 : this.focusIndex - 1, true);
      },

      nextArtwork: function() {
        if (this.artworks.length === 0) return;
        this.focusArtwork(this.focusIndex >= this.artworks.length - 1 ? 0 : this.focusIndex + 1, true);
      },

      setAction: function(actionName) {
        if (this.focusIndex >= 0 && this.artworks[this.focusIndex]) {
          this.artworks[this.focusIndex].data.action = actionName;
          STATE.current3DAction = actionName;
          updateActionHUDButtons(actionName);
          showToast(`조형이 '${getActionKoreanName(actionName)}' 모션으로 전환되었습니다!`);
        }
      },

      setSpotlightIntensity: function() {
        this.artworks.forEach(art => { if (art.spotlight) art.spotlight.intensity = 0.2; });
      },

      resetCamera: function() {
        this.targetSpread = 0.0;
        this.isStackMode = true;
        this.targetCameraPos.set(0.35, 1.75, 5.2);
        this.targetControlsTarget.set(0.05, 1.6, -1.2);
        this.cameraAnimating = true;
      },

      deleteCurrentArtwork: function() {
        if (!this.artworks || this.artworks.length === 0) return;
        const currentArt = this.artworks[this.focusIndex];
        if (!currentArt) return;
        const title = currentArt.data.title || '선택한 작품';
        if (!confirm(`'${title}' 페이지를 3D 미술관에서 삭제하시겠습니까?`)) return;

        const remaining = MuseumStorage.removeArtwork(currentArt.id);
        updateCollectionUI();
        this.rebuildGallery();
        if (remaining.length > 0) {
          this.focusIndex = Math.min(this.focusIndex, remaining.length - 1);
          this.focusArtwork(this.focusIndex, true);
        } else {
          this.focusIndex = 0;
          this.targetProgress = 0;
        }
        showToast(`🗑️ '${title}' 페이지가 삭제되었습니다.`);
      },

      toggleStackMode: function() {
        if (this.targetSpread > 0.5) {
          this.focusArtwork(this.focusIndex, true);
        } else {
          this.focusArtwork(-1, true);
        }
      },

      animate: function() {
        requestAnimationFrame(this.animate);
        const t = this.clock.getElapsedTime();

        this.stackSpread = THREE.MathUtils.lerp(this.stackSpread, this.targetSpread, 0.055);
        this.bookProgress = THREE.MathUtils.lerp(this.bookProgress, this.targetProgress, 0.075);

        // 마우스를 오른쪽으로 움직이면 현재 페이지가 서서히 들려 다음 페이지가 드러남
        const desiredHoverTurn = (!this.isDragging && this.stackSpread < 0.3 && this.mouseGuideX > 0.05)
          ? THREE.MathUtils.smoothstep(this.mouseGuideX, 0.05, 0.95) * 0.65
          : 0.0;
        this.hoverTurn = THREE.MathUtils.lerp(this.hoverTurn, desiredHoverTurn, 0.06);

        const count = this.artworks.length;
        const pageW = 4.7;

        this.artworks.forEach((art, i) => {
          const rel = i - this.bookProgress; // 0 = 현재 페이지, >0 = 뒤쪽 깊은 페이지, <0 = 왼쪽으로 넘겨진 페이지

          // 1. 책장 넘김 & 원근 배치 계산
          let bookX = -2.35;
          let bookY = 1.65;
          let bookZ = 0;
          let bookRotY = 0;
          let bookScale = 1.0;

          if (rel < 0) {
            // 이미 넘겨진 페이지: 왼쪽 책등뼈를 축으로 회전하며 펼쳐짐
            const turnFrac = THREE.MathUtils.clamp(-rel, 0, 1.35);
            bookRotY = -turnFrac * (Math.PI * 0.68);
            bookZ = 0.25 + rel * 0.45;
            bookX = -2.35;
            bookScale = THREE.MathUtils.clamp(1.0 + rel * 0.12, 0.72, 1.0);
          } else {
            // 현재 및 뒤쪽 페이지: 앞 페이지는 크고 선명하며, 뒤쪽 페이지일수록 작아지고 겹치며 깊은 원근감 형성
            const isFront = rel < 0.85 ? (1.0 - rel / 0.85) : 0;
            bookRotY = -this.hoverTurn * isFront - Math.min(rel, 3) * 0.045;
            bookZ = -rel * 2.35;
            bookX = -2.35 + Math.min(rel, 6) * 0.34;
            bookY = 1.65 + Math.min(rel, 6) * 0.06;
            bookScale = Math.max(0.46, 1.0 - rel * 0.055);
          }

          // 서가 전체 펼치기(Wide View) 보간
          const wideX = -2.35 + (i - (count - 1) / 2) * 1.9;
          const wideZ = -i * 2.8;
          const wideRotY = -0.26;
          const wideScale = 0.88;

          art.spinePivot.position.x = THREE.MathUtils.lerp(bookX, wideX, this.stackSpread);
          art.spinePivot.position.y = THREE.MathUtils.lerp(bookY, 1.65, this.stackSpread);
          art.spinePivot.position.z = THREE.MathUtils.lerp(bookZ, wideZ, this.stackSpread);
          art.spinePivot.rotation.y = THREE.MathUtils.lerp(bookRotY, wideRotY, this.stackSpread);
          art.spinePivot.scale.setScalar(THREE.MathUtils.lerp(bookScale, wideScale, this.stackSpread));

          // 미세한 책장 호흡/탄성 휨(Subtle page bend)
          art.pageGroup.rotation.z = Math.sin(t * 1.2 + i * 0.7) * 0.008;
        });

        // 카메라 & 시차(Parallax): 전경이 배경보다 빠르게 움직여 깊은 공간감 생성
        if (this.cameraAnimating && this.targetCameraPos) {
          this.camera.position.lerp(this.targetCameraPos, 0.06);
          this.controls.target.lerp(this.targetControlsTarget, 0.06);
          if (this.camera.position.distanceTo(this.targetCameraPos) < 0.03) this.cameraAnimating = false;
        } else {
          const baseCamX = this.stackSpread > 0.4 ? 0.4 : 0.25 + this.mouseGuideX * 0.38;
          const baseCamY = this.stackSpread > 0.4 ? 2.7 : 1.75 + this.mouseGuideY * 0.22;
          const baseCamZ = this.stackSpread > 0.4 ? 9.6 : 5.2;
          this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, baseCamX, 0.045);
          this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, baseCamY, 0.045);
          this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, baseCamZ, 0.045);
          this.controls.target.x = THREE.MathUtils.lerp(this.controls.target.x, this.mouseGuideX * 0.14, 0.045);
          this.controls.target.y = THREE.MathUtils.lerp(this.controls.target.y, 1.6 + this.mouseGuideY * 0.09, 0.045);
        }
        this.controls.update();

        // 파티클 업데이트
        if (this.particles && this.particlePoints) {
          const posAttr = this.particlePoints.geometry.attributes.position;
          let anyActive = false;
          this.particles.forEach((p, idx) => {
            if (p.active) {
              p.x += p.vx; p.y += p.vy; p.z += p.vz; p.vy -= 0.0008; p.life -= 0.018;
              posAttr.setXYZ(idx, p.x, p.y, p.z);
              if (p.life <= 0) p.active = false;
              else anyActive = true;
            }
          });
          posAttr.needsUpdate = true;
          if (!anyActive && this.particlePoints.material.opacity > 0) {
            this.particlePoints.material.opacity = Math.max(0, this.particlePoints.material.opacity - 0.05);
          }
        }

        // 각 페이지의 조형 애니메이션 + 모든 평면 기하 단위가 항상 뷰어를 정면으로 바라보도록 유지
        const camQuat = this.camera.quaternion;
        const invParentQuat = new THREE.Quaternion();

        this.artworks.forEach(art => {
          const sg = art.sculptureGroup;
          if (!sg) return;

          const targetZ = art.isPoppedOut ? 1.24 : 0.026;
          art.currentZ = THREE.MathUtils.lerp(art.currentZ, targetZ, 0.08);
          sg.position.z = art.currentZ;

          const popProgress = THREE.MathUtils.clamp((art.currentZ - 0.026) / (1.24 - 0.026), 0, 1);
          const popScale = 1.0 + popProgress * 0.14;
          sg.scale.setScalar(popScale);

          const museumViewEl = document.getElementById('view3DMuseum');
          const worldViewEl = document.getElementById('viewMongmongWorld');
          const canMuseumVoice = window.MongmongAudio && typeof splashDismissed !== 'undefined' && splashDismissed &&
            museumViewEl && museumViewEl.classList.contains('active') &&
            !(worldViewEl && worldViewEl.classList.contains('active')) &&
            art.index === this.focusIndex;

          // 다국어 탈출 말풍선 (사용자 작품이 페이지 안에 있을 때만)
          if (art.speechBubble) {
            const showBubble = art.isUserArt && !art.isPoppedOut && popProgress < 0.1;
            const justAppeared = showBubble && !art.wasSpeechVisible;
            art.wasSpeechVisible = showBubble;
            art.speechBubble.visible = showBubble;
            if (showBubble) {
              art.speechBubble.position.y = 1.05 + Math.sin(t * 2.8 + art.index) * 0.02;
              const phraseIdx = Math.floor((t + art.index * 0.9) / 2.3) % ESCAPE_PHRASES.length;
              const phraseChanged = art.lastPhraseIdx !== phraseIdx;
              if (phraseChanged && art.speechCtx && art.speechTex) {
                art.lastPhraseIdx = phraseIdx;
                art.speechCtx.clearRect(0, 0, 512, 192);
                drawEscapeBubble(art.speechCtx, 20, 12, 472, 128, ESCAPE_PHRASES[phraseIdx], 130, 182);
                art.speechTex.needsUpdate = true;
              }
              if ((justAppeared || phraseChanged) && canMuseumVoice) {
                const phrase = ESCAPE_PHRASES[phraseIdx] || ESCAPE_PHRASES[0];
                window.MongmongAudio.playVoiceBurst({
                  art: art.data,
                  text: phrase.text,
                  contour: 'pleading',
                  tag: 'museumBubble_' + art.index,
                  cooldownSec: 0.9
                });
              }
            }
          }

          // 입체화 이후 "One more click!" 안내 말풍선 (캐릭터 옆 자연스럽게 등장)
          if (art.oneMoreBubble) {
            const showOneMore = art.isUserArt && art.isPoppedOut && popProgress > 0.18;
            const justOneMore = showOneMore && !art.wasOneMoreVisible;
            art.wasOneMoreVisible = showOneMore;
            art.oneMoreBubble.visible = showOneMore;
            if (showOneMore) {
              const targetScale = 1.0;
              const nextS = THREE.MathUtils.lerp(art.oneMoreBubble.scale.x, targetScale, 0.16);
              art.oneMoreBubble.scale.setScalar(nextS);
              art.oneMoreBubble.position.set(0.76, 0.28 + Math.sin(t * 3.2) * 0.035, 0.52);
              if (justOneMore && canMuseumVoice) {
                window.MongmongAudio.playVoiceBurst({
                  art: art.data,
                  count: 4,
                  contour: 'rising',
                  mood: 'excited',
                  tag: 'museumOneMore_' + art.index,
                  cooldownSec: 0.8
                });
              }
            } else {
              art.oneMoreBubble.scale.setScalar(0.05);
            }
          }

          // 입체화 시 동전·슬랩 측면 두께감이 뚜렷이 보이도록 살짝 각도를 틀어 입체 돌출 연출
          sg.rotation.y = Math.sin(t * 0.72 + art.index) * 0.24 * popProgress;
          sg.rotation.x = Math.cos(t * 0.55 + art.index) * 0.08 * popProgress;
          if (art.oneMoreBubble && art.oneMoreBubble.visible) {
            art.oneMoreBubble.rotation.set(-sg.rotation.x, -sg.rotation.y, 0);
          }

          // 평면 상태에서는 항상 뷰어 정면 유지 · 입체 팝아웃 상태에서는 측면 두께가 드러나도록 페이지 법선과 블렌딩
          if (art.facingUnits) {
            art.facingUnits.forEach(unit => {
              if (unit.parent) {
                unit.parent.getWorldQuaternion(invParentQuat);
                invParentQuat.invert();
                const targetQuat = invParentQuat.clone().multiply(camQuat);
                if (popProgress > 0.02) {
                  targetQuat.slerp(new THREE.Quaternion(), popProgress * 0.75);
                }
                unit.quaternion.copy(targetQuat);
              }
            });
          }

          // 누르기 전(popProgress=0): 완전히 납작한 평면으로 액자에 밀착 · 클릭 후: 두꺼운 동전/슬랩 두께 돌출
          sg.traverse(child => {
            if (child.userData && child.userData.originalZ !== undefined) {
              const flatZ = child.userData.seqOrderZ !== undefined ? child.userData.seqOrderZ : 0.042;
              child.position.z = THREE.MathUtils.lerp(flatZ, child.userData.originalZ * 2.45, popProgress);
            }
            if (child.userData && child.userData.isExtrudedBody) {
              child.scale.z = child.userData.baseThickness * (0.012 + popProgress * 0.988);
            }
            if (child.userData && child.userData.isHighlight) {
              child.position.z = THREE.MathUtils.lerp(0.002, child.userData.baseThickness ? (child.userData.baseThickness * 0.5 + 0.006) : child.userData.baseHighlightZ, popProgress);
            }
          });

          // 캐릭터를 클릭하기 전까지는 액자 안 평면 정지 상태로 유지
          if (!art.isPoppedOut && popProgress < 0.04) {
            sg.position.y = -0.02;
            sg.rotation.y = 0;
            if (art.partsMap.head) art.partsMap.head.position.y = 0;
            if (art.partsMap.arm_l1) art.partsMap.arm_l1.rotation.z = 0;
            if (art.partsMap.arm_r1) art.partsMap.arm_r1.rotation.z = 0;
            if (art.partsMap.arm_l2) art.partsMap.arm_l2.rotation.z = 0;
            if (art.partsMap.arm_r2) art.partsMap.arm_r2.rotation.z = 0;
            if (art.partsMap.tail) art.partsMap.tail.rotation.z = 0;
            return;
          }

          const act = art.data.action || 'flying';
          const localT = t + art.index * 1.3;
          const amp = 0.35 + popProgress * 0.85;

          if (act === 'flying') {
            sg.position.y = -0.02 + Math.sin(localT * 2.1) * 0.06 * amp;
            const flap = Math.sin(localT * 3.4) * 0.20 * amp;
            if (art.partsMap.arm_l1) art.partsMap.arm_l1.rotation.z = flap;
            if (art.partsMap.arm_r1) art.partsMap.arm_r1.rotation.z = -flap;
            if (art.partsMap.arm_l2) art.partsMap.arm_l2.rotation.z = flap * 0.7;
            if (art.partsMap.arm_r2) art.partsMap.arm_r2.rotation.z = -flap * 0.7;
            if (art.partsMap.tail) art.partsMap.tail.rotation.z = Math.cos(localT * 2.3) * 0.08 * amp;
          } else if (act === 'eating') {
            sg.position.y = -0.02 + Math.abs(Math.sin(localT * 3.4)) * 0.045 * amp;
            if (art.partsMap.head) art.partsMap.head.position.y = Math.sin(localT * 5.2) * 0.03 * amp;
            const bounceArm = Math.sin(localT * 4.5) * 0.14 * amp;
            if (art.partsMap.arm_l1) art.partsMap.arm_l1.rotation.z = bounceArm;
            if (art.partsMap.arm_r1) art.partsMap.arm_r1.rotation.z = -bounceArm;
          } else {
            sg.position.y = -0.02 + Math.sin(localT * 1.9) * 0.055 * amp;
            if (art.partsMap.arm_l1) art.partsMap.arm_l1.rotation.z = Math.cos(localT * 2.2) * 0.24 * amp;
            if (art.partsMap.arm_r1) art.partsMap.arm_r1.rotation.z = Math.sin(localT * 2.2) * 0.24 * amp;
            if (art.partsMap.tail) art.partsMap.tail.rotation.z = Math.sin(localT * 1.8) * 0.16 * amp;
          }
        });

        this.renderer.render(this.scene, this.camera);
      },

      onResize: function() {
        const container = document.getElementById('threeCanvasContainer');
        if (!container || !this.renderer) return;
        this.camera.aspect = container.clientWidth / container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.clientWidth, container.clientHeight);
      }
    };

    function lerpAngle(a, b, t) { return a + (b - a) * t; }

    function updateActionHUDButtons(activeAction) {
      document.querySelectorAll('.action-hud-group .btn-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.action === activeAction);
      });
    }

    function getActionKoreanName(act) {
      if (act === 'eating') return '별사탕 냠냠';
      if (act === 'dancing') return '입체주의 몽환 댄스';
      return '하늘 비행';
    }

    /* =========================================================================
       4. 뷰 전환 & UI 이벤트 바인딩
       ========================================================================= */
    function switchView(viewName) {
      const tabStudio = document.getElementById('tabStudio');
      const tab3DMuseum = document.getElementById('tab3DMuseum');
      const viewStudio = document.getElementById('viewStudio');
      const view3DMuseum = document.getElementById('view3DMuseum');

      if (viewName === '3d') {
        tabStudio.classList.remove('active');
        tab3DMuseum.classList.add('active');
        viewStudio.classList.remove('active');
        view3DMuseum.classList.add('active');
        if (window.MongmongAudio) window.MongmongAudio.setTrack('museum3d');
        threeEngine.init();
        threeEngine.rebuildGallery();
        setTimeout(() => threeEngine.onResize(), 80);
      } else {
        tabStudio.classList.add('active');
        tab3DMuseum.classList.remove('active');
        viewStudio.classList.add('active');
        view3DMuseum.classList.remove('active');
        if (window.MongmongAudio) window.MongmongAudio.setTrack('atelier');
        creatorEngine.init();
        setTimeout(() => creatorEngine.onResize(), 80);
      }
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.querySelector('span').textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 3800);
    }

    window.addEventListener('resize', () => {
      if (typeof creatorEngine !== 'undefined' && creatorEngine.isInitialized) creatorEngine.onResize();
      if (typeof threeEngine !== 'undefined' && threeEngine.isInitialized) threeEngine.onResize();
    });

    document.addEventListener('DOMContentLoaded', () => {
      // 미술관 조명은 0.2로 고정
      const spotlightVal = document.getElementById('spotlightIntensityVal');
      if (spotlightVal) spotlightVal.textContent = '0.2 고정';

      // 몽몽 아틀리에 3D 크리에이터 & 연속 기하학 UI 초기화
      studioUI.init();
      creatorEngine.init();

      // 1단계: 기본 기하 도형 선택
      document.querySelectorAll('#shapeSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#shapeSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.shapeType = btn.dataset.shape;
          creatorEngine.rebuildCharacter();
        });
      });

      // 2단계(3단계): 컬러 팔레트 프리셋 6종 & 5색 스와치 선택 & 적용 대상
      const getContrastText = (hex) => {
        const clean = (hex || '#322942').replace('#', '');
        const r = parseInt(clean.substring(0, 2), 16) || 0;
        const g = parseInt(clean.substring(2, 4), 16) || 0;
        const b = parseInt(clean.substring(4, 6), 16) || 0;
        return (r * 0.299 + g * 0.587 + b * 0.114) > 165 ? '#322942' : '#FFFFFF';
      };

      const applyColorThemePreset = (themeKey) => {
        const theme = COLOR_THEMES[themeKey] || COLOR_THEMES.spatialbook;
        const cols = [...theme.colors];
        STATE.colorTheme = themeKey;
        STATE.customColors = cols;
        STATE.partColors = {};
        STATE.unitColorOverrides = {};
        STATE.activePaintColor = cols[0];

        document.querySelectorAll('#palettePresetRow button').forEach(b => {
          b.classList.toggle('active-node', b.dataset.theme === themeKey);
        });

        const swatchBtns = document.querySelectorAll('#stage2SwatchRow button');
        swatchBtns.forEach((btn, i) => {
          const hex = cols[i % cols.length];
          btn.dataset.paint = hex;
          btn.style.background = hex;
          btn.style.color = getContrastText(hex);
          btn.textContent = hex;
          btn.classList.toggle('active-node', i === 0);
        });

        creatorEngine.rebuildCharacter();
        showToast(`${theme.name} 팔레트가 적용되었습니다!`);
      };

      document.querySelectorAll('#palettePresetRow button').forEach(btn => {
        btn.addEventListener('click', () => applyColorThemePreset(btn.dataset.theme));
      });

      document.querySelectorAll('#stage2SwatchRow button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#stage2SwatchRow button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.activePaintColor = btn.dataset.paint;

          const activePalette = (COLOR_THEMES[STATE.colorTheme] && COLOR_THEMES[STATE.colorTheme].colors) || SITE_PALETTE;
          if (STATE.paintTarget === 'all') {
            STATE.partColors = {};
            STATE.unitColorOverrides = {};
            STATE.customColors = [STATE.activePaintColor, ...activePalette.filter(c => c !== STATE.activePaintColor)];
            creatorEngine.rebuildCharacter();
          } else if (STATE.paintTarget !== 'unit') {
            STATE.partColors[STATE.paintTarget] = STATE.activePaintColor;
            creatorEngine.rebuildCharacter();
          }
        });
      });

      document.querySelectorAll('#paintTargetRow button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#paintTargetRow button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.paintTarget = btn.dataset.target;
          const canvasWrap = document.getElementById('studioThreeContainer');
          if (canvasWrap) canvasWrap.classList.toggle('paint-mode', STATE.paintTarget === 'unit');

          const activePalette = (COLOR_THEMES[STATE.colorTheme] && COLOR_THEMES[STATE.colorTheme].colors) || SITE_PALETTE;
          if (STATE.paintTarget === 'all') {
            STATE.partColors = {};
            STATE.unitColorOverrides = {};
            STATE.customColors = [STATE.activePaintColor, ...activePalette.filter(c => c !== STATE.activePaintColor)];
            creatorEngine.rebuildCharacter();
          } else if (STATE.paintTarget !== 'unit') {
            STATE.partColors[STATE.paintTarget] = STATE.activePaintColor;
            creatorEngine.rebuildCharacter();
          }
        });
      });

      // 3단계: 빛 방향 & 분포
      document.querySelectorAll('.btn-light').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.btn-light').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.lightAngleDeg = parseInt(btn.dataset.angle, 10);
          studioUI.updateLightVars();
          creatorEngine.rebuildCharacter();
        });
      });

      document.querySelectorAll('#distributionSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#distributionSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.distribution = btn.dataset.dist;
          STATE.emotion = STATE.distribution === 'bottom' ? 'lethargic' : 'confident';
          creatorEngine.rebuildCharacter();
        });
      });

      // 4단계: 표정 프리셋 & 눈/입 세부 조형
      document.querySelectorAll('#moodPresetSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#moodPresetSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          studioUI.applyMoodPreset(btn.dataset.mood);
        });
      });

      document.querySelectorAll('#eyeSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#eyeSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.face.eye = btn.dataset.eye;
          creatorEngine.rebuildCharacter();
        });
      });

      document.querySelectorAll('#mouthSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#mouthSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.face.mouth = btn.dataset.mouth;
          creatorEngine.rebuildCharacter();
        });
      });

      // 5단계: 액자 스타일, 3D 동작, 작품 메타데이터
      document.querySelectorAll('#frameSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#frameSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.frameStyle = btn.dataset.frame;
          creatorEngine.rebuildCharacter();
        });
      });

      document.querySelectorAll('#initialActionSelector button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#initialActionSelector button').forEach(b => b.classList.remove('active-node'));
          btn.classList.add('active-node');
          STATE.current3DAction = btn.dataset.action;
        });
      });

      const inputTitle = document.getElementById('inputTitle');
      const inputArtist = document.getElementById('inputArtist');
      const inputNotes = document.getElementById('inputNotes');
      if (inputTitle) {
        inputTitle.addEventListener('input', e => {
          STATE.title = e.target.value;
          if (studioUI.currentStage === 5) creatorEngine.rebuildCharacter();
        });
      }
      if (inputArtist) {
        inputArtist.addEventListener('input', e => {
          STATE.artist = e.target.value;
          if (studioUI.currentStage === 5) creatorEngine.rebuildCharacter();
        });
      }
      if (inputNotes) {
        inputNotes.addEventListener('input', e => { STATE.notes = e.target.value; });
      }

      updateCollectionUI();
      try { initSplashAnimation(); } catch (e) { console.error('Opening init error:', e); }
    });
  </script>
  <script src="./mongmong-world.js"></script>
</body>
</html>
