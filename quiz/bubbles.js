// Copy of video-studio/characters/bubbles-v2/bubbles.js (approved Bubbles v2), used by /quiz/ results.
// Bubbles: the Idealize character (v2, approved 2026-10-20).
// Usage in a composition:  <script src="bubbles.js"></script>  then  el.innerHTML = Bubbles("explain")
// Poses: hero, explain, curious, eureka, welcome, forget. Returns an <svg> string (viewBox -20 -40 440 560).
// Add a pose by adding an entry to POSE (arms/legs are quadratic curves; hands: fist, open, point, chin, palm).
(function () {
      let uid = 0;
      const NAVY = "#1d3552", LIMB = "#1d3552";
      const STAR = (s) => `M0 ${-s} C${s * .14} ${-s * .2} ${s * .2} ${-s * .14} ${s} 0 C${s * .2} ${s * .14} ${s * .14} ${s * .2} 0 ${s} C${-s * .14} ${s * .2} ${-s * .2} ${s * .14} ${-s} 0 C${-s * .2} ${-s * .14} ${-s * .14} ${-s * .2} 0 ${-s} Z`;
      // body: glass egg centred (200, 210), rx 132, ry 142 → bottom at y 352
      const CX = 200, CY = 210, RX = 132, RY = 142;
      // ── hands (local coords, then rotated)
      function hand(kind, x, y, a = 0) {
        const g = (inner) => `<g transform="translate(${x} ${y}) rotate(${a})">${inner}</g>`;
        const st = `fill="${NAVY}" stroke="#83b6ed" stroke-opacity=".8" stroke-width="3.5"`;
        if (kind === "fist") return g(`<circle r="17" ${st}/><path d="M-6 -12 Q2 -16 8 -10" stroke="#3a5a82" stroke-width="3" fill="none"/>`);
        if (kind === "open") return g(`<rect x="-14" y="-24" width="30" height="34" rx="13" ${st}/><ellipse cx="-17" cy="0" rx="8" ry="12" transform="rotate(-30 -17 0)" ${st}/>
          <path d="M-5 -22 V-10 M3 -23 V-10 M10 -21 V-10" stroke="#3a5a82" stroke-width="3" stroke-linecap="round"/>`);
        if (kind === "point") return g(`<circle r="16" ${st}/><rect x="-5" y="-44" width="11" height="34" rx="5.5" ${st}/><ellipse cx="13" cy="2" rx="7" ry="10" transform="rotate(25 13 2)" ${st}/>`);
        if (kind === "chin") return g(`<circle r="15" ${st}/><rect x="-4" y="-36" width="10" height="26" rx="5" ${st}/>`);
        if (kind === "palm") return g(`<rect x="-17" y="-20" width="36" height="30" rx="14" ${st}/><ellipse cx="-14" cy="12" rx="7" ry="11" transform="rotate(40 -14 12)" ${st}/>`);
      }
      const arm = (sx, sy, ex, ey, hx, hy) => `<path d="M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="#83b6ed" stroke-opacity=".7" stroke-width="20" stroke-linecap="round"/><path d="M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${LIMB}" stroke-width="14" stroke-linecap="round"/>`;
      const leg = (sx, sy, kx, ky, fx, fy) => `<path d="M${sx} ${sy} Q${kx} ${ky} ${fx} ${fy}" fill="none" stroke="#83b6ed" stroke-opacity=".7" stroke-width="21" stroke-linecap="round"/><path d="M${sx} ${sy} Q${kx} ${ky} ${fx} ${fy}" fill="none" stroke="${LIMB}" stroke-width="15" stroke-linecap="round"/>`;
      // sneaker: ankle at (x, y), dir 1 = toe right, -1 = toe left
      function shoe(x, y, dir = 1, rot = 0) {
        return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${dir} 1)">
          <path d="M-24 -6 C-26 -26 4 -30 12 -16 C20 -6 44 -8 52 4 C56 10 54 16 50 18 L-28 18 C-31 10 -28 0 -24 -6 Z" fill="#f4f7fb" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-8 6 C6 0 20 -2 34 2" fill="none" stroke="#3d8fe0" stroke-width="7" stroke-linecap="round"/>
          <path d="M2 -16 l8 6 M8 -20 l8 6" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="-12" cy="-22" rx="12" ry="5" fill="${NAVY}"/>
          <rect x="-30" y="16" width="86" height="12" rx="6" fill="${NAVY}"/><path d="M-26 22 H50" stroke="#2c4a70" stroke-width="2"/></g>`;
      }
      // eyes: white sclera, navy pupil (look dx, dy), upper lid cut at `lid` (0 = open, 1 = closed), brow angle per side
      function eye(x, y, o) {
        const id = ++uid, rx = o.big ? 25 : 21, ry = o.big ? 28 : 24, lid = o.lid ?? .32;
        const lidY = y - ry + ry * 2 * lid;
        return `<clipPath id="ec${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath>
          <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${NAVY}" stroke-width="4"/>
          <g clip-path="url(#ec${id})">${o.star ? `<path d="${STAR(15)}" transform="translate(${x + (o.dx || 0)} ${y + (o.dy || 0)})" fill="${NAVY}"/>`
            : `<circle cx="${x + (o.dx || 0)}" cy="${y + (o.dy || 0)}" r="11" fill="${NAVY}"/><circle cx="${x + (o.dx || 0) - 4}" cy="${y + (o.dy || 0) - 4}" r="3.5" fill="#fff"/>`}
            <rect x="${x - rx - 2}" y="${y - ry - 2}" width="${rx * 2 + 4}" height="${lidY - (y - ry) + 2}" fill="#9cc8f2"/></g>
          ${lid > .05 ? `<path d="M${x - rx + 1} ${lidY} Q${x} ${lidY + 3} ${x + rx - 1} ${lidY}" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/>` : ""}`;
      }
      const brow = (x, y, ang, len = 46) => `<path d="M${x - len / 2} ${y} L${x + len / 2} ${y}" transform="rotate(${ang} ${x} ${y})" stroke="${NAVY}" stroke-width="9" stroke-linecap="round"/>`;
      const MOUTH = {
        smirk: (x, y) => `<path d="M${x - 26} ${y + 4} Q${x + 2} ${y + 14} ${x + 26} ${y - 8}" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 22} ${y - 12} q6 2 6 8" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`,
        talk: (x, y) => `<path d="M${x - 24} ${y - 4} Q${x} ${y + 26} ${x + 24} ${y - 4} Z" fill="${NAVY}" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 16} ${y} H${x + 16}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
        hmm: (x, y) => `<path d="M${x - 14} ${y + 4} Q${x + 2} ${y - 2} ${x + 18} ${y + 6}" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>`,
        grin: (x, y) => `<path d="M${x - 34} ${y - 6} Q${x} ${y + 40} ${x + 34} ${y - 6} Z" fill="${NAVY}" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 26} ${y - 2} Q${x} ${y + 8} ${x + 26} ${y - 2} L${x + 24} ${y + 4} Q${x} ${y + 14} ${x - 24} ${y + 4} Z" fill="#fff"/>`,
        smile: (x, y) => `<path d="M${x - 30} ${y - 6} Q${x} ${y + 26} ${x + 30} ${y - 6}" fill="none" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 34} ${y - 4} q2 -6 6 -8 M${x + 34} ${y - 4} q-2 -6 -6 -8" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`,
        ugh: (x, y) => `<path d="M${x - 20} ${y + 6} Q${x - 6} ${y - 2} ${x + 4} ${y + 4} Q${x + 14} ${y + 10} ${x + 22} ${y + 2}" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>`,
      };
      const POSE = {
        hero: { tilt: -3, eyes: [{ dx: 3, lid: .34 }, { dx: 3, lid: .34 }], brows: [[-6, -48], [8, -50]], mouth: "smirk", spark: 1,
          arms: () => arm(78, 238, 40, 300, 92, 330) + hand("fist", 92, 330) + arm(322, 228, 380, 170, 352, 104) + hand("open", 352, 100, 12),
          legs: () => leg(170, 340, 150, 400, 150, 466) + leg(232, 340, 250, 400, 262, 466) + shoe(146, 474, -1) + shoe(262, 474, 1) },
        explain: { tilt: 0, eyes: [{ dx: 6, lid: .2 }, { dx: 6, lid: .2 }], brows: [[-4, -50], [-4, -52]], mouth: "talk", spark: .9,
          arms: () => arm(78, 238, 30, 250, 24, 200) + hand("palm", 24, 192, -20) + arm(322, 238, 360, 300, 320, 330) + hand("fist", 320, 330),
          legs: () => leg(172, 340, 165, 405, 160, 466) + leg(230, 340, 240, 405, 248, 466) + shoe(156, 474, -1) + shoe(250, 474, 1) },
        curious: { tilt: 7, eyes: [{ dx: -7, dy: -4, lid: .45 }, { dx: -7, dy: -4, lid: .12, big: true }], brows: [[4, -46], [-14, -58]], mouth: "hmm", spark: .8,
          arms: () => arm(80, 250, 120, 330, 168, 302) + hand("chin", 172, 300, -10) + arm(322, 240, 360, 300, 330, 336) + hand("fist", 330, 336),
          legs: () => leg(172, 340, 160, 400, 172, 466) + leg(230, 340, 250, 410, 236, 466) + shoe(168, 474, -1) + shoe(240, 474, 1, -8) },
        eureka: { tilt: -4, eyes: [{ lid: 0, big: true, star: true }, { lid: 0, big: true, star: true }], brows: [[-12, -60], [12, -60]], mouth: "grin", spark: 2, rays: true,
          arms: () => arm(78, 232, 50, 150, 96, 92) + hand("point", 96, 86, 18) + arm(322, 240, 380, 280, 352, 320) + hand("fist", 352, 320),
          legs: () => leg(172, 340, 168, 405, 160, 466) + leg(230, 340, 290, 380, 300, 426) + shoe(156, 474, -1) + shoe(306, 432, 1, -24) },
        // Warm and open: eyes on you, soft smile, both hands open. For moments that ask for trust (the plans page).
        welcome: { tilt: 0, eyes: [{ dx: 0, dy: 2, lid: .1 }, { dx: 0, dy: 2, lid: .1 }], brows: [[-8, -56], [8, -56]], mouth: "smile", spark: 1,
          arms: () => arm(78, 238, 30, 290, 6, 250) + hand("palm", 2, 236, -40) + arm(322, 238, 370, 290, 394, 250) + hand("palm", 398, 236, 40),
          legs: () => leg(172, 340, 168, 405, 162, 466) + leg(230, 340, 234, 405, 242, 466) + shoe(158, 474, -1) + shoe(246, 474, 1) },
        forget: { tilt: 5, fade: true, eyes: [{ dx: 0, dy: 6, lid: .62 }, { dx: 0, dy: 6, lid: .62 }], brows: [[-16, -42], [16, -42]], mouth: "ugh", spark: .45, sweat: true,
          arms: () => arm(78, 250, 60, 330, 150, 240) + hand("palm", 160, 214, -10) + arm(322, 244, 350, 320, 340, 372) + hand("fist", 340, 372),
          legs: () => leg(172, 340, 176, 405, 166, 466) + leg(230, 340, 226, 405, 238, 466) + shoe(162, 474, -1) + shoe(242, 474, 1) },
      };
      function bubbles(name) {
        const P = POSE[name], id = ++uid;
        const faceY = CY - 4;
        return `<svg viewBox="-20 -40 440 560" xmlns="http://www.w3.org/2000/svg"><defs>
            <radialGradient id="g${id}" cx="42%" cy="34%" r="70%"><stop offset="0" stop-color="#f3f9ff"/><stop offset=".38" stop-color="#cfe6fb"/><stop offset=".72" stop-color="#8fc0f0"/><stop offset=".92" stop-color="#4f8fd6"/><stop offset="1" stop-color="#2f62a3"/></radialGradient>
            <linearGradient id="ir${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd6ec" stop-opacity="0"/><stop offset=".35" stop-color="#ffd6ec" stop-opacity=".7"/><stop offset=".6" stop-color="#c9f4ff" stop-opacity=".8"/><stop offset="1" stop-color="#c9f4ff" stop-opacity="0"/></linearGradient>
            <radialGradient id="gl${id}"><stop offset="0" stop-color="#9fd0ff" stop-opacity=".85"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient>
            <filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
          <ellipse cx="${CX}" cy="${CY + 40}" rx="240" ry="260" fill="url(#gl${id})" opacity="${P.fade ? .15 : P.rays ? 1 : .5}"/>
          ${P.rays ? Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i - 4.5) * .3; return `<path d="M${96 + Math.cos(a) * 40} ${50 + Math.sin(a) * 40} L${96 + Math.cos(a) * 78} ${50 + Math.sin(a) * 78}" stroke="#e6f3ff" stroke-width="6" stroke-linecap="round"/>`; }).join("") : ""}
          <ellipse cx="${CX + 4}" cy="500" rx="130" ry="14" fill="#000" opacity="${P.fade ? .1 : .28}"/>
          <g opacity="${P.fade ? .6 : 1}">
            ${P.legs()}
            <g transform="rotate(${P.tilt} ${CX} ${CY + 140})">
              <ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="url(#g${id})" ${P.fade ? 'stroke="#cfe3f8" stroke-width="4" stroke-dasharray="10 12"' : 'stroke="rgba(255,255,255,.75)" stroke-width="3"'}/>
              <path d="M${CX - RX * .8} ${CY + RY * .45} A${RX} ${RY} 0 0 0 ${CX + RX * .5} ${CY + RY * .86}" fill="none" stroke="url(#ir${id})" stroke-width="9" stroke-linecap="round"/>
              <ellipse cx="${CX - 60}" cy="${CY - 92}" rx="44" ry="17" fill="#fff" opacity=".85" transform="rotate(-34 ${CX - 60} ${CY - 92})"/>
              <circle cx="${CX + 96}" cy="${CY + 84}" r="7" fill="#fff" opacity=".9"/>
              ${eye(CX - 44, faceY, P.eyes[0])}${eye(CX + 44, faceY, P.eyes[1])}
              ${brow(CX - 44, faceY + P.brows[0][1], P.brows[0][0])}${brow(CX + 44, faceY + P.brows[1][1], P.brows[1][0])}
              ${MOUTH[P.mouth](CX + 4, faceY + 62)}
              ${P.sweat ? `<path d="M${CX + 112} ${CY - 70} q-12 18 0 24 q12 -6 0 -24 Z" fill="#cfe9ff" stroke="#83b6ed" stroke-width="3"/>` : ""}
              <g transform="translate(${P.rays ? 96 : CX + 96} ${P.rays ? 50 : CY - RY + 6}) scale(${P.spark})"><path d="${STAR(30)}" fill="#fff" filter="url(#bl${id})" opacity=".9"/><path d="${STAR(26)}" fill="#ffffff"/><path d="${STAR(11)}" fill="#cfe6ff"/></g>
              ${P.arms()}
            </g></g></svg>`;
      }
  window.Bubbles = bubbles;
  window.Bubbles.POSES = Object.keys(POSE);
})();
