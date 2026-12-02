/**
 * EVA-02 · 弐号機 (Asuka) theme — Client module. v10: clean rebuild.
 *
 * One theme, one dock (STATUS / EVA-02 / MAGI), one MAGI 質問/解決 panel.
 * Only our own elements are styled or created; widgets owned by Harness
 * (its session stats, context meter, composer) are left untouched.
 *
 *  - Theme: Unit-02 armour red / marking orange over the --dsw-* tokens.
 *  - Dock: real battery (内部電源, 活動時間), LCL, sync ratio + A.T. FIELD,
 *          and the ambient MAGI three-sage vote.
 *  - MAGI panel: almanac, three modules (strobe while deliberating, hollow
 *          neon + seal on verdict), 定期檢診, 情報 daily news, per-sage AI
 *          link, 會議錄.
 *  - Asuka replaces the mascot (hero mark, favicon, home, loading icon, sidebar).
 */
window.__ModuleLoader__.load({
  id: '@local/eva02-asuka-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;


        /* ---------- Asuka artwork: 32x32 pixel Asuka (Unit-02 colors, crispEdges) ---------- */
    const ASUKA_SVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' shape-rendering='crispEdges'>" +
      "<rect x='12' y='1' width='8' height='1' fill='#f8a03c'/><rect x='10' y='2' width='8' height='1' fill='#f8a03c'/><rect x='18' y='2' width='4' height='1' fill='#f06a22'/><rect x='5' y='3' width='3' height='1' fill='#f06a22'/>" +
      "<rect x='8' y='3' width='7' height='1' fill='#f8a03c'/><rect x='15' y='3' width='12' height='1' fill='#f06a22'/><rect x='4' y='4' width='1' height='1' fill='#f8a03c'/><rect x='5' y='4' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='9' y='4' width='4' height='1' fill='#f8a03c'/><rect x='13' y='4' width='14' height='1' fill='#f06a22'/><rect x='27' y='4' width='1' height='1' fill='#f8a03c'/><rect x='4' y='5' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='5' y='5' width='4' height='1' fill='#f06a22'/><rect x='9' y='5' width='2' height='1' fill='#f8a03c'/><rect x='11' y='5' width='16' height='1' fill='#f06a22'/><rect x='27' y='5' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='6' width='1' height='1' fill='#f8a03c'/><rect x='4' y='6' width='24' height='1' fill='#f06a22'/><rect x='28' y='6' width='1' height='1' fill='#f8a03c'/><rect x='3' y='7' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='7' width='2' height='1' fill='#f06a22'/><rect x='6' y='7' width='2' height='1' fill='#f5c33b'/><rect x='8' y='7' width='16' height='1' fill='#f06a22'/><rect x='24' y='7' width='2' height='1' fill='#f5c33b'/>" +
      "<rect x='26' y='7' width='2' height='1' fill='#f06a22'/><rect x='28' y='7' width='1' height='1' fill='#f8a03c'/><rect x='3' y='8' width='1' height='1' fill='#f8a03c'/><rect x='4' y='8' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='6' y='8' width='2' height='1' fill='#f5c33b'/><rect x='8' y='8' width='16' height='1' fill='#f06a22'/><rect x='24' y='8' width='2' height='1' fill='#f5c33b'/><rect x='26' y='8' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='28' y='8' width='1' height='1' fill='#f8a03c'/><rect x='2' y='9' width='1' height='1' fill='#f8a03c'/><rect x='3' y='9' width='26' height='1' fill='#f06a22'/><rect x='29' y='9' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='2' y='10' width='1' height='1' fill='#f8a03c'/><rect x='3' y='10' width='7' height='1' fill='#f06a22'/><rect x='10' y='10' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='10' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='13' y='10' width='6' height='1' fill='#ffdfc9'/><rect x='19' y='10' width='1' height='1' fill='#c6481a'/><rect x='20' y='10' width='2' height='1' fill='#ffdfc9'/><rect x='22' y='10' width='7' height='1' fill='#f06a22'/>" +
      "<rect x='29' y='10' width='1' height='1' fill='#f8a03c'/><rect x='2' y='11' width='1' height='1' fill='#f8a03c'/><rect x='3' y='11' width='5' height='1' fill='#f06a22'/><rect x='8' y='11' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='11' width='14' height='1' fill='#ffdfc9'/><rect x='23' y='11' width='1' height='1' fill='#eeb28e'/><rect x='24' y='11' width='5' height='1' fill='#f06a22'/><rect x='29' y='11' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='2' y='12' width='1' height='1' fill='#f8a03c'/><rect x='3' y='12' width='5' height='1' fill='#f06a22'/><rect x='8' y='12' width='1' height='1' fill='#eeb28e'/><rect x='9' y='12' width='1' height='1' fill='#ffdfc9'/>" +
      "<rect x='10' y='12' width='4' height='1' fill='#a33d14'/><rect x='14' y='12' width='3' height='1' fill='#ffdfc9'/><rect x='17' y='12' width='5' height='1' fill='#a33d14'/><rect x='22' y='12' width='1' height='1' fill='#ffdfc9'/>" +
      "<rect x='23' y='12' width='1' height='1' fill='#eeb28e'/><rect x='24' y='12' width='5' height='1' fill='#f06a22'/><rect x='29' y='12' width='1' height='1' fill='#f8a03c'/><rect x='2' y='13' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='13' width='5' height='1' fill='#f06a22'/><rect x='8' y='13' width='1' height='1' fill='#eeb28e'/><rect x='9' y='13' width='1' height='1' fill='#ffdfc9'/><rect x='10' y='13' width='5' height='1' fill='#10233c'/>" +
      "<rect x='15' y='13' width='2' height='1' fill='#ffdfc9'/><rect x='17' y='13' width='5' height='1' fill='#10233c'/><rect x='22' y='13' width='1' height='1' fill='#ffdfc9'/><rect x='23' y='13' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='24' y='13' width='5' height='1' fill='#f06a22'/><rect x='29' y='13' width='1' height='1' fill='#f8a03c'/><rect x='2' y='14' width='1' height='1' fill='#f8a03c'/><rect x='3' y='14' width='5' height='1' fill='#f06a22'/>" +
      "<rect x='8' y='14' width='1' height='1' fill='#eeb28e'/><rect x='9' y='14' width='1' height='1' fill='#ffdfc9'/><rect x='10' y='14' width='1' height='1' fill='#10233c'/><rect x='11' y='14' width='1' height='1' fill='#e8f4ff'/>" +
      "<rect x='12' y='14' width='2' height='1' fill='#2f8fff'/><rect x='14' y='14' width='1' height='1' fill='#10233c'/><rect x='15' y='14' width='2' height='1' fill='#ffdfc9'/><rect x='17' y='14' width='1' height='1' fill='#10233c'/>" +
      "<rect x='18' y='14' width='1' height='1' fill='#e8f4ff'/><rect x='19' y='14' width='2' height='1' fill='#2f8fff'/><rect x='21' y='14' width='1' height='1' fill='#10233c'/><rect x='22' y='14' width='1' height='1' fill='#ffdfc9'/>" +
      "<rect x='23' y='14' width='1' height='1' fill='#eeb28e'/><rect x='24' y='14' width='5' height='1' fill='#f06a22'/><rect x='29' y='14' width='1' height='1' fill='#f8a03c'/><rect x='2' y='15' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='15' width='5' height='1' fill='#f06a22'/><rect x='8' y='15' width='1' height='1' fill='#eeb28e'/><rect x='9' y='15' width='1' height='1' fill='#ffdfc9'/><rect x='10' y='15' width='1' height='1' fill='#10233c'/>" +
      "<rect x='11' y='15' width='1' height='1' fill='#2f8fff'/><rect x='12' y='15' width='1' height='1' fill='#1656c9'/><rect x='13' y='15' width='1' height='1' fill='#2f8fff'/><rect x='14' y='15' width='1' height='1' fill='#10233c'/>" +
      "<rect x='15' y='15' width='2' height='1' fill='#ffdfc9'/><rect x='17' y='15' width='1' height='1' fill='#10233c'/><rect x='18' y='15' width='1' height='1' fill='#2f8fff'/><rect x='19' y='15' width='1' height='1' fill='#1656c9'/>" +
      "<rect x='20' y='15' width='1' height='1' fill='#2f8fff'/><rect x='21' y='15' width='1' height='1' fill='#10233c'/><rect x='22' y='15' width='1' height='1' fill='#ffdfc9'/><rect x='23' y='15' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='24' y='15' width='5' height='1' fill='#f06a22'/><rect x='29' y='15' width='1' height='1' fill='#f8a03c'/><rect x='2' y='16' width='1' height='1' fill='#f8a03c'/><rect x='3' y='16' width='6' height='1' fill='#f06a22'/>" +
      "<rect x='9' y='16' width='1' height='1' fill='#eeb28e'/><rect x='11' y='16' width='3' height='1' fill='#10233c'/><rect x='15' y='16' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='16' width='3' height='1' fill='#10233c'/>" +
      "<rect x='22' y='16' width='1' height='1' fill='#eeb28e'/><rect x='23' y='16' width='6' height='1' fill='#f06a22'/><rect x='29' y='16' width='1' height='1' fill='#f8a03c'/><rect x='2' y='17' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='17' width='6' height='1' fill='#f06a22'/><rect x='9' y='17' width='1' height='1' fill='#eeb28e'/><rect x='10' y='17' width='12' height='1' fill='#ffdfc9'/><rect x='22' y='17' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='23' y='17' width='6' height='1' fill='#f06a22'/><rect x='29' y='17' width='1' height='1' fill='#f8a03c'/><rect x='2' y='18' width='1' height='1' fill='#f8a03c'/><rect x='3' y='18' width='6' height='1' fill='#f06a22'/>" +
      "<rect x='9' y='18' width='1' height='1' fill='#c6481a'/><rect x='10' y='18' width='1' height='1' fill='#eeb28e'/><rect x='11' y='18' width='4' height='1' fill='#ffdfc9'/><rect x='15' y='18' width='2' height='1' fill='#eeb28e'/>" +
      "<rect x='17' y='18' width='4' height='1' fill='#ffdfc9'/><rect x='21' y='18' width='1' height='1' fill='#eeb28e'/><rect x='22' y='18' width='7' height='1' fill='#f06a22'/><rect x='29' y='18' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='2' y='19' width='1' height='1' fill='#f8a03c'/><rect x='3' y='19' width='5' height='1' fill='#f06a22'/><rect x='8' y='19' width='1' height='1' fill='#c6481a'/><rect x='10' y='19' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='11' y='19' width='3' height='1' fill='#ffdfc9'/><rect x='14' y='19' width='1' height='1' fill='#d4604a'/><rect x='15' y='19' width='2' height='1' fill='#ffdfc9'/><rect x='17' y='19' width='1' height='1' fill='#d4604a'/>" +
      "<rect x='18' y='19' width='3' height='1' fill='#ffdfc9'/><rect x='21' y='19' width='1' height='1' fill='#eeb28e'/><rect x='23' y='19' width='6' height='1' fill='#f06a22'/><rect x='29' y='19' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='2' y='20' width='1' height='1' fill='#f8a03c'/><rect x='3' y='20' width='5' height='1' fill='#f06a22'/><rect x='8' y='20' width='1' height='1' fill='#c6481a'/><rect x='11' y='20' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='12' y='20' width='3' height='1' fill='#ffdfc9'/><rect x='15' y='20' width='2' height='1' fill='#d4604a'/><rect x='17' y='20' width='3' height='1' fill='#ffdfc9'/><rect x='20' y='20' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='23' y='20' width='6' height='1' fill='#f06a22'/><rect x='29' y='20' width='1' height='1' fill='#f8a03c'/><rect x='2' y='21' width='6' height='1' fill='#f06a22'/><rect x='8' y='21' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='12' y='21' width='1' height='1' fill='#eeb28e'/><rect x='13' y='21' width='6' height='1' fill='#e8a680'/><rect x='19' y='21' width='1' height='1' fill='#eeb28e'/><rect x='23' y='21' width='6' height='1' fill='#f06a22'/>" +
      "<rect x='29' y='21' width='1' height='1' fill='#c6481a'/><rect x='2' y='22' width='6' height='1' fill='#f06a22'/><rect x='8' y='22' width='1' height='1' fill='#c6481a'/><rect x='10' y='22' width='12' height='1' fill='#8c121e'/>" +
      "<rect x='23' y='22' width='6' height='1' fill='#f06a22'/><rect x='29' y='22' width='1' height='1' fill='#c6481a'/><rect x='3' y='23' width='4' height='1' fill='#f06a22'/><rect x='7' y='23' width='2' height='1' fill='#c6481a'/>" +
      "<rect x='9' y='23' width='1' height='1' fill='#f06a22'/><rect x='10' y='23' width='12' height='1' fill='#8c121e'/><rect x='22' y='23' width='1' height='1' fill='#f06a22'/><rect x='23' y='23' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='24' y='23' width='4' height='1' fill='#f06a22'/><rect x='28' y='23' width='1' height='1' fill='#c6481a'/><rect x='3' y='24' width='5' height='1' fill='#c6481a'/><rect x='8' y='24' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='10' y='24' width='5' height='1' fill='#d8262e'/><rect x='15' y='24' width='2' height='1' fill='#9ef26a'/><rect x='17' y='24' width='5' height='1' fill='#d8262e'/><rect x='22' y='24' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='24' y='24' width='5' height='1' fill='#c6481a'/><rect x='3' y='25' width='4' height='1' fill='#c6481a'/><rect x='7' y='25' width='3' height='1' fill='#f06a22'/><rect x='10' y='25' width='4' height='1' fill='#d8262e'/>" +
      "<rect x='14' y='25' width='1' height='1' fill='#9ef26a'/><rect x='15' y='25' width='2' height='1' fill='#d8262e'/><rect x='17' y='25' width='1' height='1' fill='#9ef26a'/><rect x='18' y='25' width='4' height='1' fill='#d8262e'/>" +
      "<rect x='22' y='25' width='3' height='1' fill='#f06a22'/><rect x='25' y='25' width='4' height='1' fill='#c6481a'/><rect x='4' y='26' width='2' height='1' fill='#c6481a'/><rect x='6' y='26' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='10' y='26' width='3' height='1' fill='#d8262e'/><rect x='13' y='26' width='1' height='1' fill='#9ef26a'/><rect x='14' y='26' width='4' height='1' fill='#d8262e'/><rect x='18' y='26' width='1' height='1' fill='#9ef26a'/>" +
      "<rect x='19' y='26' width='3' height='1' fill='#d8262e'/><rect x='22' y='26' width='4' height='1' fill='#f06a22'/><rect x='26' y='26' width='2' height='1' fill='#c6481a'/><rect x='4' y='27' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='5' y='27' width='2' height='1' fill='#8c121e'/><rect x='7' y='27' width='6' height='1' fill='#d8262e'/><rect x='13' y='27' width='1' height='1' fill='#9ef26a'/><rect x='14' y='27' width='4' height='1' fill='#d8262e'/>" +
      "<rect x='18' y='27' width='1' height='1' fill='#9ef26a'/><rect x='19' y='27' width='7' height='1' fill='#d8262e'/><rect x='26' y='27' width='1' height='1' fill='#8c121e'/><rect x='27' y='27' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='5' y='28' width='2' height='1' fill='#8c121e'/><rect x='7' y='28' width='5' height='1' fill='#d8262e'/><rect x='12' y='28' width='1' height='1' fill='#5cc236'/><rect x='13' y='28' width='6' height='1' fill='#9ef26a'/>" +
      "<rect x='19' y='28' width='1' height='1' fill='#5cc236'/><rect x='20' y='28' width='6' height='1' fill='#d8262e'/><rect x='26' y='28' width='1' height='1' fill='#8c121e'/><rect x='4' y='29' width='2' height='1' fill='#8c121e'/>" +
      "<rect x='6' y='29' width='21' height='1' fill='#d8262e'/><rect x='27' y='29' width='1' height='1' fill='#8c121e'/><rect x='4' y='30' width='2' height='1' fill='#8c121e'/><rect x='6' y='30' width='21' height='1' fill='#d8262e'/>" +
      "<rect x='27' y='30' width='1' height='1' fill='#8c121e'/><rect x='4' y='31' width='2' height='1' fill='#8c121e'/><rect x='6' y='31' width='21' height='1' fill='#d8262e'/><rect x='27' y='31' width='1' height='1' fill='#8c121e'/>" + '</svg>';

    /* ---------- Asuka FULL: 28x52 standing pixel Asuka (SOCE tee / yellow jacket / denim, crispEdges) ---------- */
    const ASUKA_FULL_SVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 52' shape-rendering='crispEdges'>" +
      "<rect x='12' y='0' width='4' height='1' fill='#f8a03c'/><rect x='11' y='1' width='6' height='1' fill='#f8a03c'/><rect x='9' y='2' width='5' height='1' fill='#f8a03c'/><rect x='14' y='2' width='5' height='1' fill='#f06a22'/>" +
      "<rect x='8' y='3' width='4' height='1' fill='#f8a03c'/><rect x='12' y='3' width='8' height='1' fill='#f06a22'/><rect x='6' y='4' width='2' height='1' fill='#d8262e'/><rect x='8' y='4' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='9' y='4' width='2' height='1' fill='#f8a03c'/><rect x='11' y='4' width='8' height='1' fill='#f06a22'/><rect x='19' y='4' width='1' height='1' fill='#c6481a'/><rect x='20' y='4' width='2' height='1' fill='#d8262e'/>" +
      "<rect x='5' y='5' width='1' height='1' fill='#f8a03c'/><rect x='6' y='5' width='1' height='1' fill='#d8262e'/><rect x='7' y='5' width='1' height='1' fill='#f06a22'/><rect x='8' y='5' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='9' y='5' width='10' height='1' fill='#f06a22'/><rect x='19' y='5' width='1' height='1' fill='#c6481a'/><rect x='20' y='5' width='1' height='1' fill='#f06a22'/><rect x='21' y='5' width='1' height='1' fill='#d8262e'/>" +
      "<rect x='22' y='5' width='1' height='1' fill='#f8a03c'/><rect x='4' y='6' width='1' height='1' fill='#f8a03c'/><rect x='5' y='6' width='3' height='1' fill='#f06a22'/><rect x='8' y='6' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='9' y='6' width='10' height='1' fill='#f06a22'/><rect x='19' y='6' width='1' height='1' fill='#c6481a'/><rect x='20' y='6' width='3' height='1' fill='#f06a22'/><rect x='23' y='6' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='7' width='1' height='1' fill='#f8a03c'/><rect x='5' y='7' width='3' height='1' fill='#f06a22'/><rect x='8' y='7' width='1' height='1' fill='#c6481a'/><rect x='9' y='7' width='10' height='1' fill='#f06a22'/>" +
      "<rect x='19' y='7' width='1' height='1' fill='#c6481a'/><rect x='20' y='7' width='3' height='1' fill='#f06a22'/><rect x='23' y='7' width='1' height='1' fill='#f8a03c'/><rect x='3' y='8' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='8' width='3' height='1' fill='#f06a22'/><rect x='7' y='8' width='1' height='1' fill='#c6481a'/><rect x='8' y='8' width='12' height='1' fill='#f06a22'/><rect x='20' y='8' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='21' y='8' width='3' height='1' fill='#f06a22'/><rect x='24' y='8' width='1' height='1' fill='#f8a03c'/><rect x='3' y='9' width='1' height='1' fill='#f8a03c'/><rect x='4' y='9' width='3' height='1' fill='#f06a22'/>" +
      "<rect x='7' y='9' width='1' height='1' fill='#c6481a'/><rect x='9' y='9' width='2' height='1' fill='#f06a22'/><rect x='11' y='9' width='1' height='1' fill='#ffdfc9'/><rect x='12' y='9' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='13' y='9' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='9' width='1' height='1' fill='#c6481a'/><rect x='16' y='9' width='1' height='1' fill='#ffdfc9'/><rect x='17' y='9' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='20' y='9' width='1' height='1' fill='#c6481a'/><rect x='21' y='9' width='3' height='1' fill='#f06a22'/><rect x='24' y='9' width='1' height='1' fill='#f8a03c'/><rect x='3' y='10' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='10' width='3' height='1' fill='#f06a22'/><rect x='7' y='10' width='1' height='1' fill='#c6481a'/><rect x='9' y='10' width='1' height='1' fill='#eeb28e'/><rect x='10' y='10' width='3' height='1' fill='#a33d14'/>" +
      "<rect x='13' y='10' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='10' width='3' height='1' fill='#a33d14'/><rect x='18' y='10' width='1' height='1' fill='#eeb28e'/><rect x='20' y='10' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='21' y='10' width='3' height='1' fill='#f06a22'/><rect x='24' y='10' width='1' height='1' fill='#f8a03c'/><rect x='2' y='11' width='1' height='1' fill='#f8a03c'/><rect x='3' y='11' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='7' y='11' width='1' height='1' fill='#c6481a'/><rect x='9' y='11' width='4' height='1' fill='#10233c'/><rect x='13' y='11' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='11' width='4' height='1' fill='#10233c'/>" +
      "<rect x='20' y='11' width='1' height='1' fill='#c6481a'/><rect x='21' y='11' width='4' height='1' fill='#f06a22'/><rect x='25' y='11' width='1' height='1' fill='#f8a03c'/><rect x='2' y='12' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='12' width='4' height='1' fill='#f06a22'/><rect x='7' y='12' width='1' height='1' fill='#c6481a'/><rect x='9' y='12' width='1' height='1' fill='#10233c'/><rect x='10' y='12' width='1' height='1' fill='#e8f4ff'/>" +
      "<rect x='11' y='12' width='1' height='1' fill='#1656c9'/><rect x='12' y='12' width='1' height='1' fill='#10233c'/><rect x='13' y='12' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='12' width='1' height='1' fill='#10233c'/>" +
      "<rect x='16' y='12' width='1' height='1' fill='#2f8fff'/><rect x='17' y='12' width='1' height='1' fill='#e8f4ff'/><rect x='18' y='12' width='1' height='1' fill='#10233c'/><rect x='20' y='12' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='21' y='12' width='4' height='1' fill='#f06a22'/><rect x='25' y='12' width='1' height='1' fill='#f8a03c'/><rect x='2' y='13' width='1' height='1' fill='#f8a03c'/><rect x='3' y='13' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='7' y='13' width='1' height='1' fill='#c6481a'/><rect x='9' y='13' width='1' height='1' fill='#10233c'/><rect x='10' y='13' width='1' height='1' fill='#1656c9'/><rect x='11' y='13' width='1' height='1' fill='#2f8fff'/>" +
      "<rect x='12' y='13' width='1' height='1' fill='#10233c'/><rect x='13' y='13' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='13' width='1' height='1' fill='#10233c'/><rect x='16' y='13' width='1' height='1' fill='#2f8fff'/>" +
      "<rect x='17' y='13' width='1' height='1' fill='#1656c9'/><rect x='18' y='13' width='1' height='1' fill='#10233c'/><rect x='20' y='13' width='1' height='1' fill='#c6481a'/><rect x='21' y='13' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='25' y='13' width='1' height='1' fill='#f8a03c'/><rect x='2' y='14' width='1' height='1' fill='#f8a03c'/><rect x='3' y='14' width='4' height='1' fill='#f06a22'/><rect x='7' y='14' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='10' y='14' width='2' height='1' fill='#10233c'/><rect x='13' y='14' width='2' height='1' fill='#ffdfc9'/><rect x='16' y='14' width='2' height='1' fill='#10233c'/><rect x='20' y='14' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='21' y='14' width='4' height='1' fill='#f06a22'/><rect x='25' y='14' width='1' height='1' fill='#f8a03c'/><rect x='2' y='15' width='1' height='1' fill='#f8a03c'/><rect x='3' y='15' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='7' y='15' width='1' height='1' fill='#c6481a'/><rect x='9' y='15' width='1' height='1' fill='#eeb28e'/><rect x='10' y='15' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='15' width='1' height='1' fill='#d4604a'/>" +
      "<rect x='13' y='15' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='15' width='1' height='1' fill='#d4604a'/><rect x='16' y='15' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='15' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='20' y='15' width='1' height='1' fill='#c6481a'/><rect x='21' y='15' width='4' height='1' fill='#f06a22'/><rect x='25' y='15' width='1' height='1' fill='#f8a03c'/><rect x='2' y='16' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='16' width='4' height='1' fill='#f06a22'/><rect x='7' y='16' width='1' height='1' fill='#c6481a'/><rect x='10' y='16' width='1' height='1' fill='#eeb28e'/><rect x='11' y='16' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='13' y='16' width='2' height='1' fill='#d4604a'/><rect x='15' y='16' width='2' height='1' fill='#ffdfc9'/><rect x='17' y='16' width='1' height='1' fill='#eeb28e'/><rect x='20' y='16' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='21' y='16' width='4' height='1' fill='#f06a22'/><rect x='25' y='16' width='1' height='1' fill='#f8a03c'/><rect x='2' y='17' width='1' height='1' fill='#f8a03c'/><rect x='3' y='17' width='4' height='1' fill='#f06a22'/>" +
      "<rect x='7' y='17' width='1' height='1' fill='#c6481a'/><rect x='11' y='17' width='1' height='1' fill='#eeb28e'/><rect x='12' y='17' width='4' height='1' fill='#ffdfc9'/><rect x='16' y='17' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='20' y='17' width='1' height='1' fill='#c6481a'/><rect x='21' y='17' width='4' height='1' fill='#f06a22'/><rect x='25' y='17' width='1' height='1' fill='#f8a03c'/><rect x='2' y='18' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='18' width='3' height='1' fill='#f06a22'/><rect x='6' y='18' width='1' height='1' fill='#c6481a'/><rect x='12' y='18' width='4' height='1' fill='#e8a680'/><rect x='21' y='18' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='22' y='18' width='3' height='1' fill='#f06a22'/><rect x='25' y='18' width='1' height='1' fill='#f8a03c'/><rect x='2' y='19' width='1' height='1' fill='#f8a03c'/><rect x='3' y='19' width='3' height='1' fill='#f06a22'/>" +
      "<rect x='6' y='19' width='1' height='1' fill='#c6481a'/><rect x='7' y='19' width='1' height='1' fill='#e8a33d'/><rect x='8' y='19' width='1' height='1' fill='#c07f24'/><rect x='9' y='19' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='10' y='19' width='8' height='1' fill='#f5f5f7'/><rect x='18' y='19' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='19' width='1' height='1' fill='#c07f24'/><rect x='20' y='19' width='1' height='1' fill='#e8a33d'/>" +
      "<rect x='21' y='19' width='1' height='1' fill='#c6481a'/><rect x='22' y='19' width='3' height='1' fill='#f06a22'/><rect x='25' y='19' width='1' height='1' fill='#f8a03c'/><rect x='2' y='20' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='20' width='3' height='1' fill='#f06a22'/><rect x='6' y='20' width='1' height='1' fill='#c6481a'/><rect x='7' y='20' width='1' height='1' fill='#e8a33d'/><rect x='8' y='20' width='1' height='1' fill='#c07f24'/>" +
      "<rect x='9' y='20' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='20' width='8' height='1' fill='#f5f5f7'/><rect x='18' y='20' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='20' width='1' height='1' fill='#c07f24'/>" +
      "<rect x='20' y='20' width='1' height='1' fill='#e8a33d'/><rect x='21' y='20' width='1' height='1' fill='#c6481a'/><rect x='22' y='20' width='3' height='1' fill='#f06a22'/><rect x='25' y='20' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='2' y='21' width='1' height='1' fill='#f8a03c'/><rect x='3' y='21' width='3' height='1' fill='#f06a22'/><rect x='6' y='21' width='1' height='1' fill='#c6481a'/><rect x='7' y='21' width='1' height='1' fill='#e8a33d'/>" +
      "<rect x='8' y='21' width='1' height='1' fill='#c07f24'/><rect x='9' y='21' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='21' width='8' height='1' fill='#f5f5f7'/><rect x='18' y='21' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='19' y='21' width='1' height='1' fill='#c07f24'/><rect x='20' y='21' width='1' height='1' fill='#e8a33d'/><rect x='21' y='21' width='1' height='1' fill='#c6481a'/><rect x='22' y='21' width='3' height='1' fill='#f06a22'/>" +
      "<rect x='25' y='21' width='1' height='1' fill='#f8a03c'/><rect x='2' y='22' width='1' height='1' fill='#f8a03c'/><rect x='3' y='22' width='3' height='1' fill='#f06a22'/><rect x='6' y='22' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='7' y='22' width='2' height='1' fill='#c07f24'/><rect x='9' y='22' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='22' width='1' height='1' fill='#a01822'/><rect x='11' y='22' width='2' height='1' fill='#d8262e'/>" +
      "<rect x='13' y='22' width='1' height='1' fill='#a01822'/><rect x='14' y='22' width='2' height='1' fill='#d8262e'/><rect x='16' y='22' width='1' height='1' fill='#a01822'/><rect x='17' y='22' width='1' height='1' fill='#d8262e'/>" +
      "<rect x='18' y='22' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='22' width='2' height='1' fill='#c07f24'/><rect x='21' y='22' width='1' height='1' fill='#c6481a'/><rect x='22' y='22' width='3' height='1' fill='#f06a22'/>" +
      "<rect x='25' y='22' width='1' height='1' fill='#f8a03c'/><rect x='3' y='23' width='1' height='1' fill='#f8a03c'/><rect x='4' y='23' width='2' height='1' fill='#f06a22'/><rect x='6' y='23' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='7' y='23' width='2' height='1' fill='#c07f24'/><rect x='9' y='23' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='23' width='1' height='1' fill='#d8262e'/><rect x='11' y='23' width='1' height='1' fill='#a01822'/>" +
      "<rect x='12' y='23' width='2' height='1' fill='#d8262e'/><rect x='14' y='23' width='1' height='1' fill='#a01822'/><rect x='15' y='23' width='2' height='1' fill='#d8262e'/><rect x='17' y='23' width='1' height='1' fill='#a01822'/>" +
      "<rect x='18' y='23' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='23' width='2' height='1' fill='#c07f24'/><rect x='21' y='23' width='1' height='1' fill='#c6481a'/><rect x='22' y='23' width='2' height='1' fill='#f06a22'/>" +
      "<rect x='24' y='23' width='1' height='1' fill='#f8a03c'/><rect x='3' y='24' width='1' height='1' fill='#f8a03c'/><rect x='4' y='24' width='2' height='1' fill='#f06a22'/><rect x='6' y='24' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='7' y='24' width='2' height='1' fill='#c07f24'/><rect x='9' y='24' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='24' width='8' height='1' fill='#f5f5f7'/><rect x='18' y='24' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='19' y='24' width='2' height='1' fill='#c07f24'/><rect x='21' y='24' width='1' height='1' fill='#c6481a'/><rect x='22' y='24' width='2' height='1' fill='#f06a22'/><rect x='24' y='24' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='25' width='1' height='1' fill='#f8a03c'/><rect x='4' y='25' width='2' height='1' fill='#f06a22'/><rect x='6' y='25' width='1' height='1' fill='#c6481a'/><rect x='7' y='25' width='2' height='1' fill='#c07f24'/>" +
      "<rect x='9' y='25' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='25' width='2' height='1' fill='#f5f5f7'/><rect x='12' y='25' width='2' height='1' fill='#23262e'/><rect x='14' y='25' width='1' height='1' fill='#f5f5f7'/>" +
      "<rect x='15' y='25' width='1' height='1' fill='#23262e'/><rect x='16' y='25' width='2' height='1' fill='#f5f5f7'/><rect x='18' y='25' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='25' width='2' height='1' fill='#c07f24'/>" +
      "<rect x='21' y='25' width='1' height='1' fill='#c6481a'/><rect x='22' y='25' width='2' height='1' fill='#f06a22'/><rect x='24' y='25' width='1' height='1' fill='#f8a03c'/><rect x='3' y='26' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='26' width='2' height='1' fill='#f06a22'/><rect x='6' y='26' width='1' height='1' fill='#c6481a'/><rect x='7' y='26' width='2' height='1' fill='#c07f24'/><rect x='9' y='26' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='10' y='26' width='3' height='1' fill='#f5f5f7'/><rect x='13' y='26' width='2' height='1' fill='#23262e'/><rect x='15' y='26' width='3' height='1' fill='#f5f5f7'/><rect x='18' y='26' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='19' y='26' width='2' height='1' fill='#c07f24'/><rect x='21' y='26' width='1' height='1' fill='#c6481a'/><rect x='22' y='26' width='2' height='1' fill='#f06a22'/><rect x='24' y='26' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='3' y='27' width='1' height='1' fill='#f8a03c'/><rect x='4' y='27' width='2' height='1' fill='#f06a22'/><rect x='6' y='27' width='1' height='1' fill='#c6481a'/><rect x='7' y='27' width='2' height='1' fill='#c07f24'/>" +
      "<rect x='9' y='27' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='27' width='2' height='1' fill='#f5f5f7'/><rect x='12' y='27' width='1' height='1' fill='#23262e'/><rect x='13' y='27' width='1' height='1' fill='#f5f5f7'/>" +
      "<rect x='14' y='27' width='2' height='1' fill='#23262e'/><rect x='16' y='27' width='2' height='1' fill='#f5f5f7'/><rect x='18' y='27' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='27' width='2' height='1' fill='#c07f24'/>" +
      "<rect x='21' y='27' width='1' height='1' fill='#c6481a'/><rect x='22' y='27' width='2' height='1' fill='#f06a22'/><rect x='24' y='27' width='1' height='1' fill='#f8a03c'/><rect x='3' y='28' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='28' width='2' height='1' fill='#f06a22'/><rect x='6' y='28' width='1' height='1' fill='#c6481a'/><rect x='7' y='28' width='2' height='1' fill='#c07f24'/><rect x='9' y='28' width='1' height='1' fill='#d9d9e0'/>" +
      "<rect x='10' y='28' width='8' height='1' fill='#f5f5f7'/><rect x='18' y='28' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='28' width='2' height='1' fill='#c07f24'/><rect x='21' y='28' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='22' y='28' width='2' height='1' fill='#f06a22'/><rect x='24' y='28' width='1' height='1' fill='#f8a03c'/><rect x='4' y='29' width='1' height='1' fill='#f8a03c'/><rect x='5' y='29' width='1' height='1' fill='#f06a22'/>" +
      "<rect x='6' y='29' width='1' height='1' fill='#c6481a'/><rect x='7' y='29' width='2' height='1' fill='#c07f24'/><rect x='9' y='29' width='1' height='1' fill='#d9d9e0'/><rect x='10' y='29' width='8' height='1' fill='#f5f5f7'/>" +
      "<rect x='18' y='29' width='1' height='1' fill='#d9d9e0'/><rect x='19' y='29' width='2' height='1' fill='#c07f24'/><rect x='21' y='29' width='1' height='1' fill='#c6481a'/><rect x='22' y='29' width='1' height='1' fill='#f06a22'/>" +
      "<rect x='23' y='29' width='1' height='1' fill='#f8a03c'/><rect x='4' y='30' width='1' height='1' fill='#f8a03c'/><rect x='5' y='30' width='1' height='1' fill='#f06a22'/><rect x='6' y='30' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='7' y='30' width='2' height='1' fill='#c07f24'/><rect x='9' y='30' width='1' height='1' fill='#33507c'/><rect x='10' y='30' width='8' height='1' fill='#4a6a9c'/><rect x='18' y='30' width='1' height='1' fill='#33507c'/>" +
      "<rect x='19' y='30' width='2' height='1' fill='#c07f24'/><rect x='21' y='30' width='1' height='1' fill='#c6481a'/><rect x='22' y='30' width='1' height='1' fill='#f06a22'/><rect x='23' y='30' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='31' width='1' height='1' fill='#f8a03c'/><rect x='5' y='31' width='1' height='1' fill='#f06a22'/><rect x='6' y='31' width='1' height='1' fill='#c6481a'/><rect x='7' y='31' width='1' height='1' fill='#c07f24'/>" +
      "<rect x='9' y='31' width='1' height='1' fill='#33507c'/><rect x='10' y='31' width='4' height='1' fill='#4a6a9c'/><rect x='14' y='31' width='1' height='1' fill='#23262e'/><rect x='15' y='31' width='3' height='1' fill='#4a6a9c'/>" +
      "<rect x='18' y='31' width='1' height='1' fill='#33507c'/><rect x='20' y='31' width='1' height='1' fill='#c07f24'/><rect x='21' y='31' width='1' height='1' fill='#c6481a'/><rect x='22' y='31' width='1' height='1' fill='#f06a22'/>" +
      "<rect x='23' y='31' width='1' height='1' fill='#f8a03c'/><rect x='4' y='32' width='1' height='1' fill='#f8a03c'/><rect x='5' y='32' width='1' height='1' fill='#f06a22'/><rect x='6' y='32' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='7' y='32' width='2' height='1' fill='#c07f24'/><rect x='9' y='32' width='1' height='1' fill='#33507c'/><rect x='10' y='32' width='8' height='1' fill='#4a6a9c'/><rect x='18' y='32' width='1' height='1' fill='#33507c'/>" +
      "<rect x='19' y='32' width='2' height='1' fill='#c07f24'/><rect x='21' y='32' width='1' height='1' fill='#c6481a'/><rect x='22' y='32' width='1' height='1' fill='#f06a22'/><rect x='23' y='32' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='33' width='1' height='1' fill='#f8a03c'/><rect x='5' y='33' width='1' height='1' fill='#c6481a'/><rect x='6' y='33' width='2' height='1' fill='#c07f24'/><rect x='9' y='33' width='1' height='1' fill='#33507c'/>" +
      "<rect x='10' y='33' width='8' height='1' fill='#4a6a9c'/><rect x='18' y='33' width='1' height='1' fill='#33507c'/><rect x='20' y='33' width='2' height='1' fill='#c07f24'/><rect x='22' y='33' width='1' height='1' fill='#c6481a'/>" +
      "<rect x='23' y='33' width='1' height='1' fill='#f8a03c'/><rect x='4' y='34' width='1' height='1' fill='#f8a03c'/><rect x='5' y='34' width='1' height='1' fill='#c6481a'/><rect x='6' y='34' width='1' height='1' fill='#c07f24'/>" +
      "<rect x='9' y='34' width='1' height='1' fill='#33507c'/><rect x='10' y='34' width='3' height='1' fill='#4a6a9c'/><rect x='13' y='34' width='2' height='1' fill='#ffdfc9'/><rect x='15' y='34' width='3' height='1' fill='#4a6a9c'/>" +
      "<rect x='18' y='34' width='1' height='1' fill='#33507c'/><rect x='21' y='34' width='1' height='1' fill='#c07f24'/><rect x='22' y='34' width='1' height='1' fill='#c6481a'/><rect x='23' y='34' width='1' height='1' fill='#f8a03c'/>" +
      "<rect x='4' y='35' width='3' height='1' fill='#c07f24'/><rect x='9' y='35' width='1' height='1' fill='#33507c'/><rect x='10' y='35' width='3' height='1' fill='#4a6a9c'/><rect x='13' y='35' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='15' y='35' width='3' height='1' fill='#4a6a9c'/><rect x='18' y='35' width='1' height='1' fill='#33507c'/><rect x='21' y='35' width='3' height='1' fill='#c07f24'/><rect x='4' y='36' width='1' height='1' fill='#e8a33d'/>" +
      "<rect x='5' y='36' width='2' height='1' fill='#ffdfc9'/><rect x='9' y='36' width='1' height='1' fill='#33507c'/><rect x='10' y='36' width='3' height='1' fill='#4a6a9c'/><rect x='13' y='36' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='15' y='36' width='3' height='1' fill='#4a6a9c'/><rect x='18' y='36' width='1' height='1' fill='#33507c'/><rect x='21' y='36' width='2' height='1' fill='#ffdfc9'/><rect x='23' y='36' width='1' height='1' fill='#e8a33d'/>" +
      "<rect x='5' y='37' width='2' height='1' fill='#ffdfc9'/><rect x='9' y='37' width='4' height='1' fill='#33507c'/><rect x='15' y='37' width='4' height='1' fill='#33507c'/><rect x='21' y='37' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='9' y='38' width='1' height='1' fill='#eeb28e'/><rect x='10' y='38' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='38' width='1' height='1' fill='#eeb28e'/><rect x='15' y='38' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='38' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='38' width='1' height='1' fill='#eeb28e'/><rect x='9' y='39' width='1' height='1' fill='#eeb28e'/><rect x='10' y='39' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='39' width='1' height='1' fill='#eeb28e'/><rect x='15' y='39' width='1' height='1' fill='#eeb28e'/><rect x='16' y='39' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='39' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='40' width='1' height='1' fill='#eeb28e'/><rect x='10' y='40' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='40' width='1' height='1' fill='#eeb28e'/><rect x='15' y='40' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='40' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='40' width='1' height='1' fill='#eeb28e'/><rect x='9' y='41' width='1' height='1' fill='#eeb28e'/><rect x='10' y='41' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='41' width='1' height='1' fill='#eeb28e'/><rect x='15' y='41' width='1' height='1' fill='#eeb28e'/><rect x='16' y='41' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='41' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='42' width='1' height='1' fill='#eeb28e'/><rect x='10' y='42' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='42' width='1' height='1' fill='#eeb28e'/><rect x='15' y='42' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='42' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='42' width='1' height='1' fill='#eeb28e'/><rect x='9' y='43' width='1' height='1' fill='#eeb28e'/><rect x='10' y='43' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='43' width='1' height='1' fill='#eeb28e'/><rect x='15' y='43' width='1' height='1' fill='#eeb28e'/><rect x='16' y='43' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='43' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='44' width='1' height='1' fill='#eeb28e'/><rect x='10' y='44' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='44' width='1' height='1' fill='#eeb28e'/><rect x='15' y='44' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='44' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='44' width='1' height='1' fill='#eeb28e'/><rect x='9' y='45' width='1' height='1' fill='#eeb28e'/><rect x='10' y='45' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='45' width='1' height='1' fill='#eeb28e'/><rect x='15' y='45' width='1' height='1' fill='#eeb28e'/><rect x='16' y='45' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='45' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='46' width='1' height='1' fill='#eeb28e'/><rect x='10' y='46' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='46' width='1' height='1' fill='#eeb28e'/><rect x='15' y='46' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='46' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='46' width='1' height='1' fill='#eeb28e'/><rect x='9' y='47' width='1' height='1' fill='#eeb28e'/><rect x='10' y='47' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='47' width='1' height='1' fill='#eeb28e'/><rect x='15' y='47' width='1' height='1' fill='#eeb28e'/><rect x='16' y='47' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='47' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='48' width='1' height='1' fill='#eeb28e'/><rect x='10' y='48' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='48' width='1' height='1' fill='#eeb28e'/><rect x='15' y='48' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='48' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='48' width='1' height='1' fill='#eeb28e'/><rect x='9' y='49' width='1' height='1' fill='#eeb28e'/><rect x='10' y='49' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='49' width='1' height='1' fill='#eeb28e'/><rect x='15' y='49' width='1' height='1' fill='#eeb28e'/><rect x='16' y='49' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='49' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='9' y='50' width='1' height='1' fill='#eeb28e'/><rect x='10' y='50' width='2' height='1' fill='#ffdfc9'/><rect x='12' y='50' width='1' height='1' fill='#eeb28e'/><rect x='15' y='50' width='1' height='1' fill='#eeb28e'/>" +
      "<rect x='16' y='50' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='50' width='1' height='1' fill='#eeb28e'/><rect x='9' y='51' width='1' height='1' fill='#eeb28e'/><rect x='10' y='51' width='2' height='1' fill='#ffdfc9'/>" +
      "<rect x='12' y='51' width='1' height='1' fill='#eeb28e'/><rect x='15' y='51' width='1' height='1' fill='#eeb28e'/><rect x='16' y='51' width='2' height='1' fill='#ffdfc9'/><rect x='18' y='51' width='1' height='1' fill='#eeb28e'/>" + '</svg>';

    const HELMET_SVG_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M6 46 Q4 22 20 11 Q32 3 44 11 Q60 22 58 46 L48 46 Q50 28 40 21 Q32 16 24 21 Q14 28 16 46 Z'/%3E%3Cpath d='M30 2 L38 6 L34 12 L28 9 Z'/%3E%3Crect x='16' y='26' width='12' height='5' rx='2.5'/%3E%3Crect x='36' y='26' width='12' height='5' rx='2.5'/%3E%3C/svg%3E\")";

    /** Abstract MAGI personality face (circuit head) used as tower texture mask. */
    const FACE_MASK_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' stroke='%23ffffff' stroke-width='1.5'%3E%3Cpath d='M32 6 Q14 8 13 26 Q13 38 22 46 L22 54 H42 L42 46 Q51 38 51 26 Q50 8 32 6Z'/%3E%3Cpath d='M24 28 H40 M26 34 H38'/%3E%3Ccircle cx='26' cy='31' r='2.5'/%3E%3Ccircle cx='38' cy='31' r='2.5'/%3E%3Cpath d='M20 18 L28 18 M36 18 L44 18 M32 10 V16'/%3E%3Ccircle cx='32' cy='42' r='3'/%3E%3Cpath d='M32 45 V52'/%3E%3C/svg%3E\")";

    const SAGE_COLORS = {
      'MELCHIOR-1': 'rgb(64, 200, 170)',
      'BALTHASAR-2': 'rgb(245, 158, 11)',
      'CASPER-3': 'rgb(240, 86, 116)',
    };
    const SAGE_DISPLAY = {
      'MELCHIOR-1': 'Melchior\u00b71',
      'BALTHASAR-2': 'Balthasar\u00b72',
      'CASPER-3': 'Casper\u00b73',
    };
    const SAGE_DOCK = {
      'MELCHIOR-1': 'MEL\u00b71',
      'BALTHASAR-2': 'BAL\u00b72',
      'CASPER-3': 'CAS\u00b73',
    };

    const LATTICE_TILE = (stroke, opacity) =>
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97'%3E%3Cg fill='none' stroke='" + stroke + "' stroke-opacity='" + opacity + "'%3E%3Cpath d='M28 2 54 17v62L28 94 2 79V17z'/%3E%3Cpath d='M2 17l52 30M54 17L2 47'/%3E%3C/g%3E%3C/svg%3E\") repeat";

    const THEME_CSS = `

/* ============================================================
   EVA-02 · 弐号機 — NERV command-room skin (single theme)
   ============================================================ */

/* ---------- static palette — LIGHT ---------- */
html body {
  --dsw-static-deepseek-50: rgb(254, 242, 240);
  --dsw-static-deepseek-100: rgb(254, 231, 227);
  --dsw-static-deepseek-200: rgb(252, 214, 208);
  --dsw-static-deepseek-300: rgb(248, 190, 182);
  --dsw-static-deepseek-400: rgb(240, 106, 34);
  --dsw-static-deepseek-450: rgb(228, 72, 38);
  --dsw-static-deepseek-500: rgb(216, 38, 46);
  --dsw-static-deepseek-600: rgb(178, 26, 34);
  --dsw-static-deepseek-700-delete: rgb(120, 22, 26);
  --dsw-static-deepseek-800: rgb(96, 20, 24);
  --dsw-static-deepseek-900: rgb(64, 14, 18);
  --dsw-static-blue-300: rgb(247, 173, 49);
  --dsw-static-blue-400: rgb(241, 158, 31);
  --dsw-static-blue-450: rgb(245, 125, 44);
  --dsw-static-blue-500: rgb(240, 106, 34);
  --dsw-static-blue-600: rgb(196, 74, 22);
  --dsw-static-blue-800: rgb(122, 46, 14);
  --dsw-static-blue-900: rgb(82, 30, 10);
  --dsw-static-blue-950: rgb(42, 14, 6);
  --dsw-static-red-400: rgb(238, 92, 74);
  --dsw-static-red-500: rgb(216, 38, 46);
  --dsw-static-red-600: rgb(198, 16, 26);
  --dsw-static-red-900: rgb(84, 10, 14);
  --dsw-static-violet-400: rgb(240, 106, 34);
  --dsw-static-violet-600: rgb(216, 38, 46);
  --dsw-static-green-400: rgb(94, 234, 152);
  --dsw-static-green-500: rgb(64, 222, 128);
  --dsw-static-amber-400: rgb(247, 173, 49);
  --dsw-static-amber-500: rgb(245, 158, 11);
  --dsw-static-amber-600: rgb(224, 128, 24);
}

/* ---------- static palette — DARK ---------- */
html body[data-ds-dark-theme] {
  --dsw-static-deepseek-50: rgb(40, 16, 18);
  --dsw-static-deepseek-100: rgb(54, 20, 22);
  --dsw-static-deepseek-200: rgb(88, 30, 30);
  --dsw-static-deepseek-300: rgb(216, 38, 46);
  --dsw-static-deepseek-400: rgb(240, 106, 34);
  --dsw-static-deepseek-450: rgb(245, 125, 44);
  --dsw-static-deepseek-500: rgb(216, 38, 46);
  --dsw-static-deepseek-600: rgb(160, 30, 34);
  --dsw-static-deepseek-700-delete: rgb(120, 24, 26);
  --dsw-static-deepseek-800: rgb(70, 22, 24);
  --dsw-static-deepseek-900: rgb(48, 16, 18);
  --dsw-static-blue-300: rgb(247, 173, 49);
  --dsw-static-blue-400: rgb(241, 158, 31);
  --dsw-static-blue-450: rgb(245, 125, 44);
  --dsw-static-blue-500: rgb(240, 106, 34);
  --dsw-static-blue-600: rgb(196, 74, 22);
  --dsw-static-blue-800: rgb(122, 46, 14);
  --dsw-static-blue-900: rgb(82, 30, 10);
  --dsw-static-blue-950: rgb(42, 14, 6);
  --dsw-static-red-50: rgb(44, 14, 14);
  --dsw-static-red-100: rgb(64, 18, 18);
  --dsw-static-red-400: rgb(240, 84, 66);
  --dsw-static-red-500: rgb(216, 38, 46);
  --dsw-static-red-600: rgb(255, 59, 48);
  --dsw-static-red-900: rgb(64, 10, 12);
  --dsw-static-violet-400: rgb(240, 106, 34);
  --dsw-static-violet-600: rgb(216, 38, 46);
  --dsw-static-green-400: rgb(94, 234, 152);
  --dsw-static-green-500: rgb(64, 222, 128);
  --dsw-static-amber-400: rgb(247, 173, 49);
  --dsw-static-amber-500: rgb(245, 158, 11);
  --dsw-static-amber-600: rgb(240, 140, 26);
}

/* ---------- alias tokens — LIGHT ---------- */
html body {
  --dsw-alias-bg-base: rgb(248, 244, 241);
  --dsw-alias-bg-layer-1: rgb(255, 255, 255);
  --dsw-alias-bg-layer-2: rgb(250, 245, 242);
  --dsw-alias-bg-layer-3: rgb(244, 238, 234);
  --dsw-alias-bg-module-platform: rgb(243, 236, 231);
  --dsw-alias-bg-multi-select: rgb(243, 236, 231);
  --dsw-alias-bg-overlay: rgb(240, 226, 220);
  --dsw-alias-bg-skeleton: rgba(216, 38, 46, 0.06);
  --dsw-alias-bg-mask-drop: rgba(64, 20, 16, 0.5);
  --dsw-alias-border-l1: rgba(160, 40, 30, 0.07);
  --dsw-alias-border-l2: rgba(160, 40, 30, 0.12);
  --dsw-alias-border-l2-darkmode-thin: rgba(160, 40, 30, 0.1);
  --dsw-alias-border-l3: rgba(160, 40, 30, 0.15);
  --dsw-alias-border-l4: rgba(160, 40, 30, 0.2);
  --dsw-alias-border-selected: rgb(240, 106, 34);
  --dsw-alias-brand-primary: rgb(216, 38, 46);
  --dsw-alias-brand-primary-invert: rgb(255, 250, 248);
  --dsw-alias-brand-text: rgb(216, 38, 46);
  --dsw-alias-brand-primary-new-colorprimary-new-color: rgb(216, 38, 46);
  --dsw-alias-button-primary-hover: rgb(236, 60, 52);
  --dsw-alias-button-primary-dimmed: rgb(120, 24, 28);
  --dsw-alias-button-contrast-fill: rgb(240, 106, 34);
  --dsw-alias-button-info-fill: rgb(216, 38, 46);
  --dsw-alias-button-info-hover: rgb(240, 106, 34);
  --dsw-alias-button-ghost-active-border: rgb(240, 106, 34);
  --dsw-alias-button-ghost-active-fill: rgb(254, 233, 229);
  --dsw-alias-button-ghost-active-hover: rgb(254, 222, 216);
  --dsw-alias-card-fill: rgb(255, 253, 252);
  --dsw-alias-card-fill-hover: rgb(252, 244, 241);
  --dsw-alias-hovercard-bg: rgb(48, 26, 28);
  --dsw-alias-interactive-bg-active: rgba(216, 38, 46, 0.12);
  --dsw-alias-interactive-bg-hover-accent: rgba(216, 38, 46, 0.18);
  --dsw-alias-interactive-bg-hover-danger: rgba(216, 20, 20, 0.07);
  --dsw-alias-interactive-bg-hover-solid: rgb(244, 234, 230);
  --dsw-alias-interactive-bg-hover: rgba(216, 38, 46, 0.07);
  --dsw-alias-json-tree-keyword: rgb(176, 34, 20);
  --dsw-alias-json-tree-number: rgb(176, 34, 20);
  --dsw-alias-json-tree-property: rgb(190, 74, 22);
  --dsw-alias-json-tree-string: rgb(140, 52, 16);
  --dsw-alias-json-tree-punctuation: rgb(74, 48, 44);
  --dsw-alias-json-tree-icon: rgb(150, 108, 98);
  --dsw-alias-json-tree-hover: rgba(216, 38, 46, 0.05);
  --dsw-alias-label-primary-bluish: rgb(110, 20, 18);
  --dsw-alias-label-deep-diving: color-mix(in srgb, rgb(240, 106, 34) 70%, rgb(140, 20, 12));
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, rgb(240, 106, 34) 40%, rgb(247, 173, 49));
  --dsw-alias-label-shimmer: color-mix(in srgb, rgb(160, 30, 20) 45%, transparent);
  --dsw-alias-label-secondary: rgb(112, 88, 84);
  --dsw-alias-label-tertiary: rgb(146, 116, 110);
  --dsw-alias-label-caption: rgb(178, 150, 144);
  --dsw-alias-link: rgb(228, 88, 30);
  --dsw-alias-markdown-code-block: rgb(250, 242, 239);
  --dsw-alias-markdown-code-block-banner: rgb(252, 246, 243);
  --dsw-alias-markdown-inline-code: rgb(250, 236, 232);
  --dsw-alias-markdown-citation: rgb(248, 236, 232);
  --dsw-alias-markdown-tag: rgb(248, 236, 232);
  --dsw-alias-markdown-placeholder: rgb(248, 236, 232);
  --dsw-alias-markdown-code-segment-selected: rgb(255, 255, 255);
  --dsw-alias-markdown-code-segment-unselected: rgb(252, 244, 240);
  --dsw-alias-menu-icon: rgb(64, 44, 42);
  --dsw-alias-scrollbar-bg-l1: rgb(240, 196, 186);
  --dsw-alias-scrollbar-bg-l2: rgb(240, 196, 186);
  --dsw-alias-scrollbar-hover-l1: rgb(232, 160, 140);
  --dsw-alias-scrollbar-hover-l2: rgb(232, 160, 140);
  --dsw-alias-state-done-primary: rgb(240, 106, 34);
  --dsw-alias-state-business-tertiary: rgb(254, 231, 227);
  --dsw-alias-switch-thumb: rgb(255, 255, 255);
  --dsw-alias-toast-bg: rgb(48, 26, 28);
  --dsw-alias-toast-action: rgb(245, 125, 44);
  --dsw-alias-tooltip-bg: rgb(48, 26, 28);
  --dsw-alias-trajectory-accent: rgb(240, 106, 34);
  --dsw-alias-chart-messages: rgb(240, 106, 34);
  --dsw-alias-chart-tools: rgb(64, 222, 128);
  --dsw-alias-chart-system: rgb(190, 150, 134);
  --dsw-specific-bubble: rgba(216, 38, 46, 0.08);
  --dsw-specific-bubble-highlight: rgba(216, 38, 46, 0.16);
  --dsw-specific-input-major: rgb(255, 255, 255);
  --dsw-specific-login-input: rgb(250, 242, 239);
  --dsw-specific-guide-hero: rgb(236, 196, 186);
  --dsw-specific-sidebar-right-flash: rgb(240, 106, 34);
  --dsw-menu-surface-fill: rgba(253, 249, 246, 0.9);
  --dsw-alias-menu-group-header-fill: rgba(252, 247, 244, 0.94);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-specific-selector: rgb(248, 238, 234);
  --dsw-specific-sidebar-fill: rgb(247, 239, 235);
  --dsw-specific-sidebar-nav-item-active-accent: rgb(216, 38, 46);
  --dsw-specific-sidebar-nav-item-active: rgb(252, 226, 220);
  --dsw-specific-tip: rgb(248, 238, 234);
}

/* ---------- alias tokens — DARK ---------- */
html body[data-ds-dark-theme] {
  --dsw-alias-bg-base: rgb(11, 8, 10);
  --dsw-alias-bg-layer-1: rgb(19, 12, 14);
  --dsw-alias-bg-layer-2: rgb(25, 15, 17);
  --dsw-alias-bg-layer-3: rgb(32, 19, 22);
  --dsw-alias-bg-module-platform: rgb(23, 13, 16);
  --dsw-alias-bg-multi-select: rgb(32, 19, 22);
  --dsw-alias-bg-overlay: rgb(56, 26, 30);
  --dsw-alias-bg-skeleton: rgba(255, 110, 80, 0.08);
  --dsw-alias-bg-mask-drop: rgba(30, 16, 18, 0.7);
  --dsw-alias-border-inverted: rgba(255, 140, 100, 0.06);
  --dsw-alias-border-inverted2: rgba(255, 140, 100, 0.08);
  --dsw-alias-border-l1: rgba(255, 110, 80, 0.07);
  --dsw-alias-border-l2: rgba(255, 110, 80, 0.12);
  --dsw-alias-border-l2-darkmode-thin: rgba(255, 110, 80, 0.08);
  --dsw-alias-border-l3: rgba(255, 110, 80, 0.16);
  --dsw-alias-border-l4: rgba(255, 110, 80, 0.2);
  --dsw-alias-border-selected: rgb(240, 106, 34);
  --dsw-alias-brand-primary: rgb(216, 38, 46);
  --dsw-alias-brand-primary-invert: rgb(255, 248, 246);
  --dsw-alias-brand-text: rgb(255, 248, 246);
  --dsw-alias-brand-primary-new-colorprimary-new-color: rgb(240, 106, 34);
  --dsw-alias-button-primary-hover: rgb(236, 60, 52);
  --dsw-alias-button-primary-dimmed: rgb(84, 26, 28);
  --dsw-alias-button-contrast-fill: rgb(240, 106, 34);
  --dsw-alias-button-info-fill: rgb(216, 38, 46);
  --dsw-alias-button-info-hover: rgb(240, 106, 34);
  --dsw-alias-button-ghost-active-border: rgb(240, 106, 34);
  --dsw-alias-button-ghost-active-fill: rgb(64, 26, 28);
  --dsw-alias-button-ghost-active-hover: rgb(78, 32, 34);
  --dsw-alias-card-fill: rgb(26, 16, 18);
  --dsw-alias-card-fill-hover: rgb(33, 20, 23);
  --dsw-alias-hovercard-bg: rgb(38, 23, 25);
  --dsw-alias-interactive-bg-active: rgba(255, 120, 80, 0.14);
  --dsw-alias-interactive-bg-hover-accent: rgba(255, 120, 80, 0.2);
  --dsw-alias-interactive-bg-hover-danger: rgba(255, 59, 48, 0.16);
  --dsw-alias-interactive-bg-hover-solid: rgb(38, 23, 25);
  --dsw-alias-interactive-bg-hover: rgba(255, 120, 80, 0.08);
  --dsw-alias-json-tree-keyword: #ff9e66;
  --dsw-alias-json-tree-number: #ffb37a;
  --dsw-alias-json-tree-property: #f0805a;
  --dsw-alias-json-tree-string: #ff7b6e;
  --dsw-alias-json-tree-punctuation: #f2d8d2;
  --dsw-alias-json-tree-icon: #c9a89e;
  --dsw-alias-json-tree-hover: rgba(255, 120, 80, 0.08);
  --dsw-alias-label-primary: rgb(250, 241, 237);
  --dsw-alias-label-primary-bluish: rgb(250, 241, 237);
  --dsw-alias-label-primary-foreground: rgb(255, 250, 248);
  --dsw-alias-label-primary-inverted: rgb(42, 24, 26);
  --dsw-alias-label-secondary: rgb(214, 192, 186);
  --dsw-alias-label-tertiary: rgb(170, 146, 140);
  --dsw-alias-label-caption: rgb(140, 118, 112);
  --dsw-alias-label-dimmed: rgb(96, 66, 62);
  --dsw-alias-label-deep-diving: color-mix(in srgb, rgb(240, 106, 34) 55%, rgb(216, 60, 40));
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, rgb(247, 173, 49) 45%, rgb(240, 106, 34));
  --dsw-alias-label-shimmer: rgba(255, 140, 90, 0.5);
  --dsw-alias-menu-icon: rgb(214, 192, 186);
  --dsw-alias-link: rgb(240, 120, 64);
  --dsw-alias-markdown-code-block: rgb(17, 10, 12);
  --dsw-alias-markdown-code-block-banner: rgb(26, 16, 18);
  --dsw-alias-markdown-inline-code: rgb(46, 26, 28);
  --dsw-alias-markdown-citation: rgb(33, 20, 22);
  --dsw-alias-markdown-tag: rgb(33, 20, 22);
  --dsw-alias-markdown-placeholder: rgb(33, 20, 22);
  --dsw-alias-markdown-code-segment-selected: rgb(38, 23, 25);
  --dsw-alias-markdown-code-segment-unselected: rgb(17, 10, 12);
  --dsw-alias-scrollbar-bg-l1: rgb(96, 44, 40);
  --dsw-alias-scrollbar-bg-l2: rgb(120, 52, 44);
  --dsw-alias-scrollbar-hover-l1: rgb(150, 60, 48);
  --dsw-alias-scrollbar-hover-l2: rgb(170, 72, 56);
  --dsw-alias-state-done-primary: rgb(240, 106, 34);
  --dsw-alias-state-business-tertiary: rgb(70, 22, 24);
  --dsw-alias-file-diff-added-bg: rgb(24, 44, 30);
  --dsw-alias-file-diff-added-gutter: rgb(16, 30, 20);
  --dsw-alias-file-diff-added-marker: rgb(74, 222, 128);
  --dsw-alias-file-diff-deleted-bg: rgb(64, 22, 20);
  --dsw-alias-file-diff-deleted-gutter: rgb(42, 14, 12);
  --dsw-alias-file-diff-deleted-marker: rgb(255, 90, 72);
  --dsw-alias-switch-thumb: rgb(240, 106, 34);
  --dsw-alias-toast-bg: rgb(38, 23, 25);
  --dsw-alias-toast-action: rgb(245, 125, 44);
  --dsw-alias-tooltip-bg: rgb(38, 23, 25);
  --dsw-alias-trajectory-accent: rgb(240, 106, 34);
  --dsw-alias-turn-trigger-bg: rgba(255, 120, 80, 0.08);
  --dsw-alias-turn-trigger-bg-hover: rgba(255, 120, 80, 0.14);
  --dsw-alias-chart-messages: rgb(240, 106, 34);
  --dsw-alias-chart-tools: rgb(74, 222, 128);
  --dsw-alias-chart-system: rgb(190, 150, 134);
  --dsw-specific-bubble: rgba(216, 38, 46, 0.16);
  --dsw-specific-bubble-highlight: rgba(240, 72, 54, 0.28);
  --dsw-specific-input-major: rgb(25, 15, 17);
  --dsw-specific-login-input: rgb(19, 12, 14);
  --dsw-specific-file-upload-track: rgba(255, 255, 255, 0.08);
  --dsw-specific-guide-hero: rgb(80, 40, 36);
  --dsw-specific-sidebar-right-flash: rgb(240, 106, 34);
  --dsw-menu-surface-fill: rgba(28, 17, 19, 0.86);
  --dsw-alias-menu-group-header-fill: rgba(36, 22, 24, 0.95);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-specific-selector: rgb(38, 23, 25);
  --dsw-specific-sidebar-fill: rgb(17, 10, 12);
  --dsw-specific-sidebar-nav-item-active-accent: rgb(216, 38, 46);
  --dsw-specific-sidebar-nav-item-active: rgb(56, 26, 28);
  --dsw-specific-tip: rgb(32, 19, 22);
}

/* ---------- darwin sidebar glass ---------- */
html[data-platform='darwin'] body {
  --dsw-specific-sidebar-tint: color-mix(in srgb, color-mix(in srgb, var(--dsw-specific-sidebar-fill) 97%, rgb(216, 38, 46)) 40%, transparent);
  --dsw-specific-sidebar-wash-bottom: rgb(216 38 46 / 0.08);
  --dsw-specific-sidebar-wash-bottom-clear: rgb(216 38 46 / 0);
  --dsw-specific-sidebar-wash-top: rgb(240 106 34 / 0.09);
  --dsw-specific-sidebar-wash-top-clear: rgb(240 106 34 / 0);
}
html[data-platform='darwin'] body[data-ds-dark-theme] {
  --dsw-specific-sidebar-tint: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 50%, transparent);
  --dsw-specific-sidebar-wash-bottom: rgb(216 38 46 / 0.1);
  --dsw-specific-sidebar-wash-top: rgb(240 106 34 / 0.11);
}

/* ---------- Backdrop: hex grid + warm depth ---------- */
html[data-eva2] body[data-ds-dark-theme] {
  background:
    radial-gradient(120% 90% at 50% -10%, rgba(216, 38, 46, 0.1), transparent 55%),
    radial-gradient(90% 70% at 100% 110%, rgba(240, 106, 34, 0.07), transparent 60%),
    ${LATTICE_TILE('%23f06a22', '0.05')}
    ,
    linear-gradient(rgb(11, 8, 10), rgb(11, 8, 10));
  background-attachment: fixed;
}

/* ============================================================
   AT Field: ambient lattice + full-screen deploy
   ============================================================ */

html[data-eva2] body::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147482999;
  pointer-events: none;
  background:
    radial-gradient(80% 60% at 50% 40%, rgba(240, 106, 34, 0.05), transparent 70%),
    repeating-linear-gradient(45deg, rgba(240, 106, 34, 0.5) 0 7px, rgba(10, 6, 6, 0.6) 7px 14px),
    ${LATTICE_TILE('%23f06a22', '0.055')};
  background-size: auto, 100% 3px, 56px 97px;
  background-position: 0 0, 0 0, 0 0;
  background-repeat: no-repeat, no-repeat, repeat;
}
html:not(.eva02-reduced) html[data-eva2] body::before {
  animation: eva02-lattice 9s ease-in-out infinite;
}
@keyframes eva02-lattice {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 0.85; }
}


/* ============================================================
   A.T. Field — in 3D, after the anime. A camera looks down at a floor tilted away
   from the viewer; the floor carries the hexagonal mesh and a train of octagonal
   ripples, and an octagonal prism of light rises from it (eight edges, stacked
   outline plates). --at-r is the octagon's radius, --at-h the prism's height;
   the strength tier sets both, so more sync ratio means a deeper field.
   ============================================================ */
.eva02-atfield {
  --at-dur: 2.3s;
  --at-r: 330px;
  --at-h: 165px;
  --at-text: clamp(18px, 5.4vmin, 48px);
  --at-oct: polygon(29.29% 0, 70.71% 0, 100% 29.29%, 100% 70.71%, 70.71% 100%, 29.29% 100%, 0 70.71%, 0 29.29%);
  position: fixed;
  inset: 0;
  z-index: 2147484000;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(70% 70% at 50% 50%, rgba(46, 16, 4, 0.28), rgba(8, 3, 2, 0.6) 75%);
  animation: eva02-atfield-run var(--at-dur) ease forwards;
}
.eva02-at-shake {
  position: absolute;
  inset: 0;
  animation: eva02-at-shake 0.42s steps(2, end) 1;
}
@keyframes eva02-at-shake {
  0% { transform: translate(0, 0); }
  20% { transform: translate(3px, -2px); }
  40% { transform: translate(-3px, 2px); }
  60% { transform: translate(2px, 1px); }
  80% { transform: translate(-2px, -1px); }
  100% { transform: translate(0, 0); }
}
/* the flash at the moment of deployment */
.eva02-at-flash {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(255, 236, 190, 0.9), rgba(255, 150, 50, 0.5) 38%, rgba(255, 110, 20, 0) 68%);
  animation: eva02-at-flash var(--at-dur) ease-out forwards;
}
@keyframes eva02-at-flash { 0% { opacity: 0; } 5% { opacity: 1; } 34% { opacity: 0; } 100% { opacity: 0; } }
/* the scene */
.eva02-at-scene {
  position: absolute;
  inset: 0;
  perspective: 1000px;
  perspective-origin: 50% 30%;
}
.eva02-at-ground {
  position: absolute;
  left: 50%;
  top: 56%;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
  transform: rotateX(62deg);
}
/* every plate is a square of 3.2 × radius centred on the floor's origin */
.eva02-at-ground > .eva02-at-plate {
  position: absolute;
  left: calc(var(--at-r) * -1.6);
  top: calc(var(--at-r) * -1.6);
  width: calc(var(--at-r) * 3.2);
  height: calc(var(--at-r) * 3.2);
  overflow: visible;
}
.eva02-at-plate polygon {
  fill: none;
  stroke: rgb(255, 160, 58);
  vector-effect: non-scaling-stroke;
  transform-box: fill-box;
  transform-origin: center;
  filter: drop-shadow(0 0 5px rgba(255, 150, 50, 0.95)) drop-shadow(0 0 16px rgba(255, 110, 20, 0.6));
}
.eva02-at-plate .w0 { stroke-width: 4; }
.eva02-at-plate .w1 { stroke-width: 2; transform: scale(0.84); opacity: 0.8; }
.eva02-at-plate .w2 { stroke-width: 1.5; transform: scale(0.7); opacity: 0.6; }
.eva02-at-plate.p3 polygon { stroke-width: 3; }
/* the floor outline snaps in; the upper plates rise from the floor to their height */
.eva02-at-plate.p0 { animation: eva02-at-floor calc(var(--at-dur) * 0.2) cubic-bezier(0.2, 0.9, 0.2, 1) forwards; }
.eva02-at-plate.p1 { --z: calc(var(--at-h) / 3); }
.eva02-at-plate.p2 { --z: calc(var(--at-h) * 2 / 3); }
.eva02-at-plate.p3 { --z: var(--at-h); }
.eva02-at-plate.p1, .eva02-at-plate.p2, .eva02-at-plate.p3 {
  opacity: 0;
  transform: translateZ(0);
  animation: eva02-at-rise calc(var(--at-dur) * 0.34) cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--at-dur) * 0.08) forwards;
}
@keyframes eva02-at-floor { 0% { opacity: 0; transform: scale(1.25); } 100% { opacity: 1; transform: scale(1); } }
@keyframes eva02-at-rise { 0% { opacity: 0; transform: translateZ(0); } 35% { opacity: 1; } 100% { opacity: 1; transform: translateZ(var(--z)); } }
/* eight edges stand up from the octagon's vertices */
.eva02-at-edge {
  position: absolute;
  left: calc(var(--vx) * var(--at-r) - 1px);
  top: calc(var(--vy) * var(--at-r) - var(--at-h));
  width: 2px;
  height: var(--at-h);
  background: linear-gradient(to top, rgba(255, 170, 64, 0.95), rgba(255, 170, 64, 0.3));
  box-shadow: 0 0 6px rgba(255, 150, 50, 0.8);
  transform-origin: 50% 100%;
  transform: rotateX(-90deg) scaleY(0);
  animation: eva02-at-grow var(--at-h) linear calc(var(--at-dur) * 0.08) forwards;
}
@keyframes eva02-at-grow { 0% { transform: rotateX(-90deg) scaleY(0); opacity: 1; } 100% { transform: rotateX(-90deg) scaleY(1); opacity: 1; } }
/* the hexagonal mesh lying on the floor */
.eva02-at-mesh {
  position: absolute;
  left: calc(var(--at-r) * -0.9239);
  top: calc(var(--at-r) * -0.9239);
  width: calc(var(--at-r) * 1.8478);
  height: calc(var(--at-r) * 1.8478);
  clip-path: var(--at-oct);
  background: ${LATTICE_TILE('%23ffc266', '0.55')}, radial-gradient(circle at 50% 50%, rgba(255, 180, 70, 0.42), rgba(255, 120, 24, 0.16) 58%, rgba(255, 90, 10, 0.02) 100%);
  background-size: 28px 48.5px, auto;
  transform: translateZ(0.2px);
  animation: eva02-at-mesh var(--at-dur) ease-out forwards;
}
@keyframes eva02-at-mesh { 0% { opacity: 0; } 14% { opacity: 1; } 55% { opacity: 0.75; } 100% { opacity: 0; } }
/* ripple train of octagons spreading over the floor, seen in true perspective */
.eva02-at-ripple {
  position: absolute;
  left: -1200px;
  top: -1200px;
  width: 2400px;
  height: 2400px;
  overflow: visible;
  transform: translateZ(1px);
  filter: drop-shadow(0 0 5px rgba(255, 150, 50, 0.9)) drop-shadow(0 0 16px rgba(255, 110, 20, 0.6));
}
.eva02-at-ripple polygon {
  fill: none;
  stroke: rgb(255, 170, 64);
  stroke-width: 3;
  vector-effect: non-scaling-stroke;
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: eva02-at-ripple calc(var(--at-dur) * 0.52) cubic-bezier(0.15, 0.6, 0.3, 1) forwards;
}
.eva02-at-ripple .r1 { animation-delay: calc(var(--at-dur) * 0.08); }
.eva02-at-ripple .r2 { animation-delay: calc(var(--at-dur) * 0.16); }
.eva02-at-ripple .r3 { animation-delay: calc(var(--at-dur) * 0.24); }
.eva02-at-ripple .r4 { animation-delay: calc(var(--at-dur) * 0.32); }
@keyframes eva02-at-ripple { 0% { transform: scale(0.14); opacity: 0; } 10% { opacity: 1; } 100% { transform: scale(1); opacity: 0; } }
/* HUD text, on the screen rather than in the scene */
.eva02-at-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
}
.eva02-atfield-text {
  font-size: var(--at-text);
  font-weight: 900;
  letter-spacing: 0.3em;
  text-indent: 0.3em;
  color: rgb(255, 196, 122);
  text-shadow: 0 0 12px rgba(255, 150, 50, 0.95), 0 0 42px rgba(255, 110, 20, 0.65);
  animation: eva02-atfield-text var(--at-dur) ease forwards;
}
.eva02-at-en {
  margin-top: 8px;
  font-size: max(8px, calc(var(--at-text) * 0.24));
  letter-spacing: 0.5em;
  text-indent: 0.5em;
  color: rgb(255, 154, 74);
  animation: eva02-atfield-text var(--at-dur) ease forwards;
}
.eva02-at-sub {
  margin-top: 12px;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: rgb(255, 217, 176);
  opacity: 0;
  animation: eva02-at-sub var(--at-dur) ease forwards;
}
@keyframes eva02-atfield-run { 0% { opacity: 0; } 5% { opacity: 1; } 78% { opacity: 1; } 100% { opacity: 0; } }
@keyframes eva02-atfield-text { 0% { opacity: 0; } 14% { opacity: 1; } 74% { opacity: 1; } 100% { opacity: 0; } }
@keyframes eva02-at-sub { 0%, 20% { opacity: 0; } 32% { opacity: 1; } 74% { opacity: 1; } 100% { opacity: 0; } }

/* ============================================================
   v5 · パターンブルー ambient alert (rare)
   ============================================================ */
.eva02-pattern-blue {
  position: fixed;
  inset: 0;
  z-index: 2147484000;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(60% 50% at 50% 50%, rgba(58, 160, 255, 0.14), transparent 70%),
    ${LATTICE_TILE('%233aa0ff', '0.12')};
  background-size: auto, 56px 97px;
  animation: eva02-pb-run 2.2s ease forwards;
}
.eva02-pattern-blue-text {
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: clamp(15px, 2.6vw, 24px);
  font-weight: 700;
  letter-spacing: 6px;
  color: rgb(108, 184, 255);
  text-shadow: 0 0 16px rgba(58, 160, 255, 0.9);
  animation: eva02-atfield-text 2.2s ease forwards;
}
.eva02-pattern-blue-sub {
  position: absolute;
  margin-top: 52px;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 3px;
  color: rgba(108, 184, 255, 0.75);
}
/* a real finding stays longer and names the defect */
.eva02-pattern-blue.eva02-pattern-angel { animation-duration: 4s; }
.eva02-pattern-angel .eva02-pattern-blue-text { animation-duration: 3.8s; font-size: clamp(18px, 3.2vw, 30px); letter-spacing: 8px; }
.eva02-pattern-angel .eva02-pattern-blue-sub { animation-duration: 3.8s; margin-top: 58px; }
.eva02-pattern-angel-title {
  position: absolute;
  left: 50%;
  top: calc(50% + 92px);
  transform: translateX(-50%);
  width: min(760px, 86vw);
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 13px;
  line-height: 1.6;
  letter-spacing: 1px;
  word-break: break-all;
  color: rgb(214, 232, 255);
  text-shadow: 0 0 10px rgba(58, 160, 255, 0.7);
  animation: eva02-atfield-text 3.8s ease 0.25s both;
}
@keyframes eva02-pb-run {
  0% { opacity: 0; }
  15% { opacity: 1; }
  75% { opacity: 0.85; }
  100% { opacity: 0; }
}

/* ---------- HUD overlay: faint scanlines ---------- */
html[data-eva2] body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  background-image: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.016) 0 1px, transparent 1px 3px);
}
html[data-eva2] body:not([data-ds-dark-theme])::after {
  background-image: repeating-linear-gradient(0deg, rgba(20, 22, 24, 0.02) 0 1px, transparent 1px 3px);
}

/* ---------- Text selection & markdown accents ---------- */
html[data-eva2] ::selection {
  background: rgba(216, 38, 46, 0.92);
  color: rgb(255, 250, 248);
}
html[data-eva2] blockquote {
  border-left: 3px solid rgb(216, 38, 46);
}
html[data-eva2] hr {
  background: linear-gradient(90deg, transparent, rgba(216, 38, 46, 0.55), transparent);
}

/* ---------- 明日香 mascot: the big fat fish is now Asuka ---------- */
[class*='_layer']:has(> [data-home-whale]) {
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 52' shape-rendering='crispEdges'%3E%3Crect x='12' y='0' width='4' height='1' fill='%23f8a03c'/%3E%3Crect x='11' y='1' width='6' height='1' fill='%23f8a03c'/%3E%3Crect x='9' y='2' width='5' height='1' fill='%23f8a03c'/%3E%3Crect x='14' y='2' width='5' height='1' fill='%23f06a22'/%3E%3Crect x='8' y='3' width='4' height='1' fill='%23f8a03c'/%3E%3Crect x='12' y='3' width='8' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='4' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='8' y='4' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='4' width='2' height='1' fill='%23f8a03c'/%3E%3Crect x='11' y='4' width='8' height='1' fill='%23f06a22'/%3E%3Crect x='19' y='4' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='20' y='4' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='5' y='5' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='6' y='5' width='1' height='1' fill='%23d8262e'/%3E%3Crect x='7' y='5' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='8' y='5' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='5' width='10' height='1' fill='%23f06a22'/%3E%3Crect x='19' y='5' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='20' y='5' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='21' y='5' width='1' height='1' fill='%23d8262e'/%3E%3Crect x='22' y='5' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='6' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='6' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='8' y='6' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='6' width='10' height='1' fill='%23f06a22'/%3E%3Crect x='19' y='6' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='20' y='6' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='6' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='7' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='7' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='8' y='7' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='7' width='10' height='1' fill='%23f06a22'/%3E%3Crect x='19' y='7' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='20' y='7' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='7' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='8' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='8' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='8' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='8' y='8' width='12' height='1' fill='%23f06a22'/%3E%3Crect x='20' y='8' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='8' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='8' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='9' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='9' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='9' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='9' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='11' y='9' width='1' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='9' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='13' y='9' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='9' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='16' y='9' width='1' height='1' fill='%23ffdfc9'/%3E%3Crect x='17' y='9' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='20' y='9' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='9' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='9' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='10' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='10' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='10' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='10' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='10' width='3' height='1' fill='%23a33d14'/%3E%3Crect x='13' y='10' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='10' width='3' height='1' fill='%23a33d14'/%3E%3Crect x='18' y='10' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='20' y='10' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='10' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='10' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='11' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='11' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='11' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='11' width='4' height='1' fill='%2310233c'/%3E%3Crect x='13' y='11' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='11' width='4' height='1' fill='%2310233c'/%3E%3Crect x='20' y='11' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='11' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='11' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='12' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='12' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='12' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='12' width='1' height='1' fill='%2310233c'/%3E%3Crect x='10' y='12' width='1' height='1' fill='%23e8f4ff'/%3E%3Crect x='11' y='12' width='1' height='1' fill='%231656c9'/%3E%3Crect x='12' y='12' width='1' height='1' fill='%2310233c'/%3E%3Crect x='13' y='12' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='12' width='1' height='1' fill='%2310233c'/%3E%3Crect x='16' y='12' width='1' height='1' fill='%232f8fff'/%3E%3Crect x='17' y='12' width='1' height='1' fill='%23e8f4ff'/%3E%3Crect x='18' y='12' width='1' height='1' fill='%2310233c'/%3E%3Crect x='20' y='12' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='12' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='12' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='13' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='13' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='13' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='13' width='1' height='1' fill='%2310233c'/%3E%3Crect x='10' y='13' width='1' height='1' fill='%231656c9'/%3E%3Crect x='11' y='13' width='1' height='1' fill='%232f8fff'/%3E%3Crect x='12' y='13' width='1' height='1' fill='%2310233c'/%3E%3Crect x='13' y='13' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='13' width='1' height='1' fill='%2310233c'/%3E%3Crect x='16' y='13' width='1' height='1' fill='%232f8fff'/%3E%3Crect x='17' y='13' width='1' height='1' fill='%231656c9'/%3E%3Crect x='18' y='13' width='1' height='1' fill='%2310233c'/%3E%3Crect x='20' y='13' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='13' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='13' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='14' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='14' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='14' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='10' y='14' width='2' height='1' fill='%2310233c'/%3E%3Crect x='13' y='14' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='16' y='14' width='2' height='1' fill='%2310233c'/%3E%3Crect x='20' y='14' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='14' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='14' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='15' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='15' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='15' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='9' y='15' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='15' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='15' width='1' height='1' fill='%23d4604a'/%3E%3Crect x='13' y='15' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='15' width='1' height='1' fill='%23d4604a'/%3E%3Crect x='16' y='15' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='15' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='20' y='15' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='15' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='15' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='16' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='16' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='16' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='10' y='16' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='11' y='16' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='13' y='16' width='2' height='1' fill='%23d4604a'/%3E%3Crect x='15' y='16' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='17' y='16' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='20' y='16' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='16' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='16' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='17' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='17' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='7' y='17' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='11' y='17' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='12' y='17' width='4' height='1' fill='%23ffdfc9'/%3E%3Crect x='16' y='17' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='20' y='17' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='21' y='17' width='4' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='17' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='18' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='18' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='18' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='12' y='18' width='4' height='1' fill='%23e8a680'/%3E%3Crect x='21' y='18' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='18' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='18' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='19' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='19' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='19' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='19' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='8' y='19' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='19' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='19' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='19' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='19' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='20' y='19' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='21' y='19' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='19' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='19' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='20' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='20' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='20' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='20' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='8' y='20' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='20' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='20' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='20' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='20' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='20' y='20' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='21' y='20' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='20' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='20' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='21' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='21' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='21' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='21' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='8' y='21' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='21' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='21' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='21' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='21' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='20' y='21' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='21' y='21' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='21' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='21' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='2' y='22' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='22' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='22' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='22' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='22' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='22' width='1' height='1' fill='%23a01822'/%3E%3Crect x='11' y='22' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='13' y='22' width='1' height='1' fill='%23a01822'/%3E%3Crect x='14' y='22' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='16' y='22' width='1' height='1' fill='%23a01822'/%3E%3Crect x='17' y='22' width='1' height='1' fill='%23d8262e'/%3E%3Crect x='18' y='22' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='22' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='22' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='22' width='3' height='1' fill='%23f06a22'/%3E%3Crect x='25' y='22' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='23' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='23' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='23' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='23' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='23' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='23' width='1' height='1' fill='%23d8262e'/%3E%3Crect x='11' y='23' width='1' height='1' fill='%23a01822'/%3E%3Crect x='12' y='23' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='14' y='23' width='1' height='1' fill='%23a01822'/%3E%3Crect x='15' y='23' width='2' height='1' fill='%23d8262e'/%3E%3Crect x='17' y='23' width='1' height='1' fill='%23a01822'/%3E%3Crect x='18' y='23' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='23' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='23' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='23' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='23' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='24' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='24' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='24' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='24' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='24' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='24' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='24' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='24' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='24' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='24' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='24' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='25' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='25' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='25' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='25' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='25' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='25' width='2' height='1' fill='%23f5f5f7'/%3E%3Crect x='12' y='25' width='2' height='1' fill='%2323262e'/%3E%3Crect x='14' y='25' width='1' height='1' fill='%23f5f5f7'/%3E%3Crect x='15' y='25' width='1' height='1' fill='%2323262e'/%3E%3Crect x='16' y='25' width='2' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='25' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='25' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='25' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='25' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='25' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='26' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='26' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='26' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='26' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='26' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='26' width='3' height='1' fill='%23f5f5f7'/%3E%3Crect x='13' y='26' width='2' height='1' fill='%2323262e'/%3E%3Crect x='15' y='26' width='3' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='26' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='26' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='26' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='26' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='26' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='27' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='27' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='27' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='27' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='27' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='27' width='2' height='1' fill='%23f5f5f7'/%3E%3Crect x='12' y='27' width='1' height='1' fill='%2323262e'/%3E%3Crect x='13' y='27' width='1' height='1' fill='%23f5f5f7'/%3E%3Crect x='14' y='27' width='2' height='1' fill='%2323262e'/%3E%3Crect x='16' y='27' width='2' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='27' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='27' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='27' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='27' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='27' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='3' y='28' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='28' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='28' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='28' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='28' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='28' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='28' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='28' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='28' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='28' width='2' height='1' fill='%23f06a22'/%3E%3Crect x='24' y='28' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='29' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='29' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='29' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='29' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='29' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='10' y='29' width='8' height='1' fill='%23f5f5f7'/%3E%3Crect x='18' y='29' width='1' height='1' fill='%23d9d9e0'/%3E%3Crect x='19' y='29' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='29' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='29' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='29' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='30' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='30' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='30' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='30' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='30' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='30' width='8' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='30' width='1' height='1' fill='%2333507c'/%3E%3Crect x='19' y='30' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='30' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='30' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='30' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='31' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='31' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='31' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='31' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='31' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='31' width='4' height='1' fill='%234a6a9c'/%3E%3Crect x='14' y='31' width='1' height='1' fill='%2323262e'/%3E%3Crect x='15' y='31' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='31' width='1' height='1' fill='%2333507c'/%3E%3Crect x='20' y='31' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='31' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='31' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='31' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='32' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='32' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='6' y='32' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='7' y='32' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='32' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='32' width='8' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='32' width='1' height='1' fill='%2333507c'/%3E%3Crect x='19' y='32' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='21' y='32' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='22' y='32' width='1' height='1' fill='%23f06a22'/%3E%3Crect x='23' y='32' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='33' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='33' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='6' y='33' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='33' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='33' width='8' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='33' width='1' height='1' fill='%2333507c'/%3E%3Crect x='20' y='33' width='2' height='1' fill='%23c07f24'/%3E%3Crect x='22' y='33' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='23' y='33' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='34' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='5' y='34' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='6' y='34' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='34' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='34' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='13' y='34' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='34' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='34' width='1' height='1' fill='%2333507c'/%3E%3Crect x='21' y='34' width='1' height='1' fill='%23c07f24'/%3E%3Crect x='22' y='34' width='1' height='1' fill='%23c6481a'/%3E%3Crect x='23' y='34' width='1' height='1' fill='%23f8a03c'/%3E%3Crect x='4' y='35' width='3' height='1' fill='%23c07f24'/%3E%3Crect x='9' y='35' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='35' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='13' y='35' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='35' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='35' width='1' height='1' fill='%2333507c'/%3E%3Crect x='21' y='35' width='3' height='1' fill='%23c07f24'/%3E%3Crect x='4' y='36' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='5' y='36' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='9' y='36' width='1' height='1' fill='%2333507c'/%3E%3Crect x='10' y='36' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='13' y='36' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='15' y='36' width='3' height='1' fill='%234a6a9c'/%3E%3Crect x='18' y='36' width='1' height='1' fill='%2333507c'/%3E%3Crect x='21' y='36' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='23' y='36' width='1' height='1' fill='%23e8a33d'/%3E%3Crect x='5' y='37' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='9' y='37' width='4' height='1' fill='%2333507c'/%3E%3Crect x='15' y='37' width='4' height='1' fill='%2333507c'/%3E%3Crect x='21' y='37' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='9' y='38' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='38' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='38' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='38' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='38' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='38' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='39' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='39' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='39' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='39' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='39' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='39' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='40' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='40' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='40' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='40' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='40' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='40' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='41' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='41' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='41' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='41' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='41' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='41' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='42' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='42' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='42' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='42' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='42' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='42' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='43' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='43' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='43' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='43' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='43' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='43' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='44' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='44' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='44' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='44' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='44' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='44' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='45' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='45' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='45' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='45' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='45' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='45' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='46' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='46' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='46' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='46' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='46' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='46' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='47' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='47' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='47' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='47' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='47' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='47' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='48' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='48' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='48' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='48' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='48' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='48' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='49' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='49' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='49' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='49' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='49' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='49' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='50' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='50' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='50' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='50' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='50' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='50' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='9' y='51' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='10' y='51' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='12' y='51' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='15' y='51' width='1' height='1' fill='%23eeb28e'/%3E%3Crect x='16' y='51' width='2' height='1' fill='%23ffdfc9'/%3E%3Crect x='18' y='51' width='1' height='1' fill='%23eeb28e'/%3E%3C/svg%3E) center bottom / auto 86% no-repeat;
}
[data-home-whale] {
  visibility: hidden;
}

html[data-eva2] [class*='_runningWhaleStill'] {
  display: none !important;
}
html[data-eva2] [class*='_runningWhaleAnimated'] {
  color: rgb(240, 106, 34);
  background: currentColor;
  mask-image: ${HELMET_SVG_URI};
  mask-size: 100% 100%;
  mask-position: 50% 50%;
  mask-repeat: no-repeat;
  -webkit-mask-image: ${HELMET_SVG_URI};
  -webkit-mask-size: 100% 100%;
  -webkit-mask-position: 50% 50%;
  -webkit-mask-repeat: no-repeat;
}

/* ---------- boot cinematic + power surge ---------- */

.eva02-boot {
  position: fixed;
  inset: 0;
  z-index: 2147484000;
  background: rgb(5, 3, 4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: eva02-boot-out 0.45s ease 4.35s forwards;
}
.eva02-boot.eva02-boot-mini {
  background: rgba(5, 3, 4, 0.88);
  animation-duration: 0.35s;
  animation-delay: 0.7s;
}
.eva02-boot.eva02-boot-mini .eva02-boot-line { width: 100%; opacity: 1; }
.eva02-boot-crt {
  position: absolute;
  inset: 0;
  background: rgb(255, 245, 240);
  animation:
    eva02-crt-on 0.55s cubic-bezier(0.2, 0.9, 0.1, 1) forwards,
    eva02-crt-flash 0.5s ease 0.55s forwards;
}
.eva02-boot.eva02-boot-mini .eva02-boot-crt { animation: none; opacity: 0; }
.eva02-boot-panel {
  position: relative;
  width: min(560px, 92vw);
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 13px;
  letter-spacing: 2px;
  color: rgb(240, 106, 34);
  animation: eva02-boot-panel-in 0.4s ease 0.5s both;
}
.eva02-boot.eva02-boot-mini .eva02-boot-panel { animation-delay: 0.05s; }
.eva02-boot-title {
  font-size: 18px;
  font-weight: 700;
  color: rgb(216, 38, 46);
  letter-spacing: 5px;
  margin-bottom: 14px;
  text-shadow: 0 0 8px rgba(216, 38, 46, 0.55);
}
.eva02-boot-line {
  white-space: nowrap;
  overflow: hidden;
  width: 0;
  animation: eva02-boot-type 0.3s steps(24, end) forwards;
  animation-delay: calc(0.7s + var(--i) * 0.18s);
  opacity: 0.92;
}
/* the checks stay on screen as a dimmed log while the pictures play below */
.eva02-boot-lines { animation: eva02-boot-dim 0.25s ease 1.5s forwards; }
.eva02-boot-mini .eva02-boot-line { animation-delay: calc(0.25s + var(--i) * 0.22s); }
@keyframes eva02-boot-dim { to { opacity: 0.42; } }
/* the stage keeps a fixed box, so the pictures replace each other without the layout jumping */
.eva02-boot-stage { position: relative; height: min(208px, 27vh); margin-top: 8px; }
.eva02-boot-mini .eva02-boot-stage { display: none; }
.eva02-boot-scene { position: absolute; inset: 0; opacity: 0; }
.eva02-bs-plug { animation: eva02-bs-in 0.18s ease 1.5s forwards, eva02-bs-out 0.18s ease 2.44s forwards; }
.eva02-bs-nerve { animation: eva02-bs-in 0.18s ease 2.46s forwards, eva02-bs-out 0.18s ease 3.28s forwards; }
.eva02-bs-sync { display: flex; flex-direction: column; justify-content: center; animation: eva02-bs-in 0.18s ease 3.3s forwards; }
@keyframes eva02-bs-in { to { opacity: 1; } }
@keyframes eva02-bs-out { from { opacity: 1; } to { opacity: 0; } }
.eva02-bs-svg { display: block; width: 100%; height: 118px; overflow: visible; }
.eva02-bs-label { margin-top: 2px; font-size: 13px; letter-spacing: 3px; color: rgb(255, 150, 84); text-align: center; }
.eva02-bs-label .ok { margin-left: 10px; opacity: 0; animation: eva02-bs-in 0.12s ease forwards; }
.eva02-bs-plug .ok { animation-delay: 2.08s; }
.eva02-bs-nerve .ok { animation-delay: 3.12s; }
/* picture 1 — the entry plug (the capsule) slides into the neck socket, locks, flashes: ALL GREEN */
.eva02-bs-plug .eva02-bs-svg, .eva02-bs-nerve .eva02-bs-svg { height: min(170px, 22vh); }
.eva02-bs-plug .rail { stroke: rgba(240, 106, 34, 0.4); stroke-width: 1.5; stroke-dasharray: 5 7; }
.eva02-bs-plug .neck { fill: none; stroke: rgb(255, 140, 50); stroke-width: 3; stroke-linecap: square; }
.eva02-bs-plug .plug { animation: eva02-plug-in 0.54s cubic-bezier(0.6, 0, 0.8, 0.5) 1.52s forwards; }
.eva02-bs-plug .plug .body { fill: rgb(48, 17, 9); stroke: rgb(255, 170, 80); stroke-width: 3; filter: drop-shadow(0 0 7px rgba(255, 150, 60, 0.8)); }
.eva02-bs-plug .plug .window { fill: rgba(126, 255, 184, 0.85); stroke: rgb(126, 255, 184); stroke-width: 2; }
.eva02-bs-plug .plug line { stroke: rgb(255, 170, 80); stroke-width: 2; }
@keyframes eva02-plug-in { to { transform: translateX(148px); } }
.eva02-bs-plug .sock-outer { fill: none; stroke: rgb(255, 170, 80); stroke-width: 3.5; filter: drop-shadow(0 0 8px rgba(255, 150, 60, 0.7)); animation: eva02-sock-pulse 0.45s ease 2.06s; }
.eva02-bs-plug .sock-inner { fill: rgb(7, 3, 3); stroke: rgb(255, 122, 58); stroke-width: 2; }
.eva02-bs-plug .sock-ticks line { stroke: rgb(255, 170, 80); stroke-width: 3; stroke-linecap: round; }
.eva02-bs-plug .sock-lock { fill: none; stroke: rgb(126, 255, 184); stroke-width: 3; stroke-dasharray: 14 13.5; opacity: 0.55; transform-origin: 300px 75px; animation: eva02-sock-lock 0.16s ease 2.06s forwards; }
@keyframes eva02-sock-lock { to { transform: rotate(22deg); opacity: 1; } }
.eva02-bs-plug .flash { fill: none; stroke: rgb(126, 255, 184); stroke-width: 4; opacity: 0; transform-origin: 300px 75px; animation: eva02-plug-flash 0.42s ease-out 2.06s forwards; }
@keyframes eva02-plug-flash { 0% { opacity: 0.95; transform: scale(1); } 100% { opacity: 0; transform: scale(1.55); } }
@keyframes eva02-sock-pulse { 0% { stroke-width: 3.5; } 40% { stroke-width: 9; stroke: rgb(126, 255, 184); } 100% { stroke-width: 3.5; } }
.eva02-bs-plug .ag { margin-left: 12px; color: rgb(126, 255, 184); font-weight: 800; letter-spacing: 4px; text-shadow: 0 0 12px rgba(126, 255, 184, 0.85); opacity: 0; animation: eva02-bs-in 0.1s steps(2, end) 2.12s forwards; }

/* picture 2 — the nerve link as a signal: thick spine, branches lighting as the pulse passes, head burst */
@keyframes eva02-draw { to { stroke-dashoffset: 0; } }
.eva02-bs-nerve .trunk { fill: none; stroke: rgb(255, 160, 70); stroke-width: 6; stroke-linecap: round; stroke-dasharray: 110; stroke-dashoffset: 110; filter: drop-shadow(0 0 7px rgba(255, 150, 60, 0.7)); animation: eva02-draw 0.18s ease-out 2.48s forwards; }
.eva02-bs-nerve .branch { fill: none; stroke: rgb(255, 160, 70); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 90; stroke-dashoffset: 90; opacity: 0.35; animation: eva02-branch-on 0.22s ease-out forwards; animation-delay: calc(2.61s + var(--k) * 0.065s); }
@keyframes eva02-branch-on { 0% { stroke-dashoffset: 90; opacity: 0.35; } 55% { stroke-dashoffset: 0; opacity: 1; stroke: rgb(255, 220, 120); stroke-width: 5; } 100% { stroke-dashoffset: 0; opacity: 1; stroke: rgb(255, 200, 100); stroke-width: 4; } }
.eva02-bs-nerve .node { fill: rgb(255, 160, 70); opacity: 0; transform-box: fill-box; transform-origin: center; animation: eva02-node-on 0.2s ease-out forwards; animation-delay: calc(2.68s + var(--k) * 0.065s); }
@keyframes eva02-node-on { 0% { opacity: 0; transform: scale(0.2); } 60% { opacity: 1; transform: scale(1.8); fill: rgb(255, 240, 170); } 100% { opacity: 1; transform: scale(1); fill: rgb(255, 220, 120); } }
.eva02-bs-nerve .pulse { fill: rgb(255, 250, 220); opacity: 0; filter: drop-shadow(0 0 8px rgb(255, 240, 180)) drop-shadow(0 0 16px rgb(255, 170, 60)); animation: eva02-pulse-up 0.46s cubic-bezier(0.4, 0, 0.6, 1) 2.56s forwards; }
@keyframes eva02-pulse-up { 0% { opacity: 0; transform: translateY(0); } 12% { opacity: 1; } 88% { opacity: 1; } 100% { opacity: 0; transform: translateY(-114px); } }
.eva02-bs-nerve .head { fill: rgb(7, 3, 3); stroke: rgb(255, 160, 70); stroke-width: 4; transform-box: fill-box; transform-origin: center; animation: eva02-head 0.4s ease 3.0s forwards; }
@keyframes eva02-head { 0% { fill: rgb(7, 3, 3); stroke: rgb(255, 160, 70); } 40% { fill: rgb(126, 255, 184); stroke: rgb(255, 240, 170); stroke-width: 7; transform: scale(1.25); } 100% { fill: rgb(126, 255, 184); stroke: rgb(126, 255, 184); stroke-width: 4; transform: scale(1); } }
.eva02-bs-nerve .core { fill: rgb(7, 3, 3); animation: eva02-core 0.2s ease 3.04s forwards; }
@keyframes eva02-core { to { fill: rgb(7, 40, 24); } }
.eva02-bs-nerve .burst { fill: none; stroke: rgb(126, 255, 184); stroke-width: 3; opacity: 0; transform-box: fill-box; transform-origin: center; animation: eva02-plug-flash 0.5s ease-out 3.02s forwards; }
/* picture 3 — the sync ratio counts up to the real value */
.eva02-bs-sync { text-align: center; }
.eva02-bs-sync-num { margin-top: 0; font-size: 58px; line-height: 1.1; font-weight: 700; letter-spacing: 3px; color: rgb(126, 255, 184); text-shadow: 0 0 9px rgba(126, 255, 184, 0.4); font-variant-numeric: tabular-nums; }
.eva02-bs-sync-bar { height: 9px; margin: 8px 48px 10px; border: 1px solid rgba(255, 122, 58, 0.6); border-radius: 3px; overflow: hidden; }
.eva02-bs-sync-bar i { display: block; width: 0; height: 100%; background: linear-gradient(90deg, rgb(240, 106, 34), rgb(126, 255, 184)); }
.eva02-bs-final { margin-top: 10px; font-size: 20px; font-weight: 700; letter-spacing: 8px; text-indent: 8px; color: rgb(126, 255, 184); opacity: 0; animation: eva02-bs-in 0.15s ease 4.1s forwards; }
.eva02-boot-line .ok { color: rgb(74, 222, 128); }
.eva02-boot-line .standby { color: rgb(245, 158, 11); }
.eva02-boot-stripes {
  margin-top: 12px;
  height: 6px;
  border-radius: 3px;
  background: repeating-linear-gradient(-45deg, rgb(240, 106, 34) 0 10px, rgb(5, 3, 4) 10px 20px);
  background-size: 28px 28px;
  animation: eva02-boot-stripes-run 0.6s linear infinite;
}
.eva02-boot-skip {
  position: absolute;
  right: 14px;
  bottom: 12px;
  font-size: 10px;
  letter-spacing: 2px;
  color: rgba(240, 106, 34, 0.55);
}
@keyframes eva02-boot-type { to { width: 100%; opacity: 1; } }
@keyframes eva02-boot-stripes-run { to { background-position: 28px 0; } }
@keyframes eva02-crt-on {
  0% { transform: scaleY(0.004); opacity: 1; }
  45% { transform: scaleY(0.012); }
  100% { transform: scaleY(1); opacity: 0.9; }
}
@keyframes eva02-crt-flash { to { opacity: 0; } }
@keyframes eva02-boot-panel-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes eva02-boot-out { to { opacity: 0; visibility: hidden; } }
/* reduced motion (html.eva02-reduced is set from the theme setting, see MOTION_KEY) */
html.eva02-reduced .eva02-boot { animation-duration: 0.01s; animation-delay: 0.5s; }
html.eva02-reduced .eva02-boot-crt { animation: none; opacity: 0; }
html.eva02-reduced .eva02-boot-line { animation-duration: 0.01s; animation-delay: 0s; width: 100%; }

.eva02-surge {
  position: fixed;
  inset: 0;
  z-index: 2147484000;
  pointer-events: none;
  background: radial-gradient(120% 100% at 50% 50%, rgba(245, 158, 11, 0.32), rgba(216, 38, 46, 0.18) 55%, transparent 80%);
  animation: eva02-surge-run 0.42s ease-out forwards;
}
@keyframes eva02-surge-run {
  0% { opacity: 0; }
  22% { opacity: 1; }
  100% { opacity: 0; }
}

/* ---------- Dock (two permanent rows) ---------- */
.eva02-dock {
  display: flex;
  flex-direction: column;
  width: 100%;
  pointer-events: none;
}
.eva02-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  padding: 2px 12px 2px;
  font-family: 'SF Mono', ui-monospace, 'JetBrains Mono', Menlo, monospace;
  font-size: 10.5px;
  letter-spacing: 1.2px;
  user-select: none;
  -webkit-user-select: none;
  pointer-events: none;
}
.eva02-row:last-child { padding-bottom: 6px; }
.eva02-chip {
  pointer-events: auto;
  cursor: pointer;
  padding: 1px 7px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  letter-spacing: 1.5px;
  transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}
.eva02-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
  background: var(--dsw-alias-interactive-bg-hover);
}
.eva02-at-chip {
  color: rgb(240, 106, 34);
  border-color: rgba(240, 106, 34, 0.45);
}
.eva02-at-chip:hover {
  color: rgb(247, 173, 49);
  border-color: rgb(240, 106, 34);
  background: rgba(240, 106, 34, 0.12);
  text-shadow: 0 0 6px rgba(240, 106, 34, 0.6);
}
.eva02-at-chip.eva02-at-active {
  color: rgb(247, 173, 49);
  border-color: rgb(240, 106, 34);
  background: rgba(240, 106, 34, 0.18);
  text-shadow: 0 0 6px rgba(240, 106, 34, 0.7);
  animation: eva02-at-breathe 1s ease-in-out infinite;
}
.eva02-at-chip.eva02-at-pop {
  animation: eva02-at-pop 0.55s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes eva02-at-pop {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(240, 106, 34, 0.7); }
  35% { transform: scale(1.18); background: rgba(240, 106, 34, 0.28); box-shadow: 0 0 12px 2px rgba(240, 106, 34, 0.8); }
  100% { transform: scale(1); box-shadow: 0 0 0 6px rgba(240, 106, 34, 0); }
}
@keyframes eva02-at-breathe {
  0%, 100% { box-shadow: 0 0 4px 0 rgba(240, 106, 34, 0.4); }
  50% { box-shadow: 0 0 10px 2px rgba(240, 106, 34, 0.75); }
}
/* reduced motion (html.eva02-reduced is set from the theme setting, see MOTION_KEY) */
html.eva02-reduced .eva02-at-chip.eva02-at-pop { animation: none; }
.eva02-consult-chip {
  color: rgb(245, 158, 11);
  border-color: rgba(245, 158, 11, 0.4);
}
.eva02-consult-chip:hover {
  color: rgb(250, 190, 64);
  border-color: rgb(245, 158, 11);
  background: rgba(245, 158, 11, 0.12);
  text-shadow: 0 0 6px rgba(245, 158, 11, 0.6);
}

/* ---------- v5.2 · LCL: ambient liquid, bubbles, density chip ---------- */
.eva02-lcl {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 110px;
  z-index: 2147482998;
  pointer-events: none;
  background: linear-gradient(to top, rgba(240, 150, 30, 0.17), rgba(240, 150, 30, 0.07) 55%, transparent);
  transition: height 0.4s ease, background 0.4s ease;
}
.eva02-lcl.eva02-lcl-surge {
  height: 150px;
  background: linear-gradient(to top, rgba(240, 150, 30, 0.30), rgba(240, 150, 30, 0.12) 55%, transparent);
}
.eva02-lcl-b {
  position: absolute;
  bottom: -10px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, rgba(255, 220, 160, 0.65), rgba(240, 150, 30, 0.22));
  opacity: 0;
  animation: eva02-bubble-rise 14s linear infinite;
}
.eva02-lcl-b:nth-child(2n) { width: 5px; height: 5px; }
.eva02-lcl-b:nth-child(3n) { width: 9px; height: 9px; }
.eva02-lcl.eva02-lcl-surge .eva02-lcl-b { animation-duration: 7s; }
@keyframes eva02-bubble-rise {
  0% { transform: translateY(0) translateX(0); opacity: 0; }
  12% { opacity: 0.5; }
  80% { opacity: 0.35; }
  100% { transform: translateY(-110px) translateX(10px); opacity: 0; }
}
/* reduced motion (html.eva02-reduced is set from the theme setting, see MOTION_KEY) */
html.eva02-reduced .eva02-lcl-b { animation: none; opacity: 0; }
.eva02-lcl-chip {
  color: rgb(245, 158, 11);
  opacity: 0.9;
}
.eva02-lcl-chip::before {
  content: '\u25d8';
  margin-right: 4px;
  color: rgb(240, 150, 30);
}
.eva02-lcl-chip[data-surge='true'] {
  color: rgb(250, 190, 64);
  text-shadow: 0 0 8px rgba(245, 158, 11, 0.7);
}

/* ---------- v6.3 · NERV HQ atmosphere ---------- */
.eva02-brand-mark {
  display: block;
  line-height: 0;
}
.eva02-watermark {
  position: fixed;
  left: 5px;
  bottom: 118px;
  z-index: 2147482997;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  writing-mode: vertical-rl;
  user-select: none;
  -webkit-user-select: none;
}
.eva02-watermark .jp {
  font-weight: 800;
  font-size: 30px;
  letter-spacing: 12px;
  color: rgba(255, 255, 255, 0.05);
}
.eva02-watermark .en {
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 6px;
  color: rgba(240, 106, 34, 0.3);
}
html[data-eva2] body:not([data-ds-dark-theme]) .eva02-watermark .jp {
  color: rgba(20, 10, 10, 0.06);
}
html[data-eva2] body:not([data-ds-dark-theme]) .eva02-watermark .en {
  color: rgba(178, 44, 30, 0.35);
}
.eva02-lcl::after {
  content: 'NERV // MAGI SYSTEM ONLINE \u00b7 TOKYO-3';
  position: absolute;
  left: 12px;
  bottom: 8px;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 9px;
  letter-spacing: 3px;
  color: rgba(240, 150, 30, 0.45);
}
html[data-eva2] body:not([data-ds-dark-theme]) .eva02-lcl::after {
  color: rgba(150, 80, 30, 0.5);
}
.eva02-magi-panel-head::before {
  content: '\u2b21';
  color: rgb(240, 106, 34);
  font-size: 14px;
  margin-right: 8px;
  text-shadow: 0 0 8px rgba(240, 106, 34, 0.6);
}

/* boot: LCL flood wave */
.eva02-boot-lcl {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 0;
  background: linear-gradient(to top, rgba(240, 150, 30, 0.32), rgba(240, 150, 30, 0.10) 65%, transparent);
  animation: eva02-lcl-rise 0.9s ease-out 1.3s forwards;
}
.eva02-boot.eva02-boot-mini .eva02-boot-lcl { display: none; }
@keyframes eva02-lcl-rise {
  from { height: 0; opacity: 0; }
  30% { opacity: 1; }
  to { height: 100%; opacity: 0.55; }
}

/* power / umbilical status */
.eva02-pwr {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--dsw-alias-label-tertiary);
}
.eva02-pwr-led {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgb(74, 222, 128);
  box-shadow: 0 0 5px rgba(74, 222, 128, 0.9);
  animation: eva02-led 2.4s ease-in-out infinite;
}
.eva02-pwr[data-low='true'] .eva02-pwr-led {
  background: rgb(245, 158, 11);
  box-shadow: 0 0 5px rgba(245, 158, 11, 0.9);
}
.eva02-pwr-value { min-width: 44px; }
.eva02-pwr[data-critical='true'] .eva02-pwr-led {
  background: rgb(255, 59, 48);
  box-shadow: 0 0 6px rgba(255, 59, 48, 1);
  animation-duration: 0.8s;
}
.eva02-pwr[data-critical='true'] .eva02-pwr-value {
  color: rgb(255, 59, 48);
  text-shadow: 0 0 8px rgba(255, 59, 48, 0.6);
}
.eva02-umb { color: var(--dsw-alias-label-tertiary); }
.eva02-umb::before {
  content: '';
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 1px;
  transform: rotate(45deg);
  margin-right: 5px;
  background: rgb(74, 222, 128);
  box-shadow: 0 0 4px rgba(74, 222, 128, 0.8);
}
.eva02-umb[data-mode='battery']::before {
  background: rgb(245, 158, 11);
  box-shadow: 0 0 4px rgba(245, 158, 11, 0.85);
}
.eva02-umb[data-mode='battery'] { color: rgb(245, 158, 11); opacity: 0.9; }
@keyframes eva02-led {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}

/* sync meter */
.eva02-sync-unit {
  color: rgb(216, 38, 46);
  font-weight: 700;
}
.eva02-sync-kanji {
  color: rgb(240, 106, 34);
  opacity: 0.85;
  letter-spacing: 3px;
}
.eva02-sync-track {
  position: relative;
  width: 84px;
  height: 4px;
  border-radius: 2px;
  background: rgba(216, 38, 46, 0.18);
  box-shadow: inset 0 0 0 1px rgba(240, 106, 34, 0.25);
  overflow: hidden;
}
.eva02-sync-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 2px;
  background: linear-gradient(90deg, rgb(247, 173, 49), rgb(240, 106, 34) 55%, rgb(216, 38, 46));
  box-shadow: 0 0 6px rgba(240, 106, 34, 0.8);
  transition: width 0.6s var(--ds-ease-in-out, ease);
}
.eva02-row[data-pulse='on'] .eva02-sync-fill {
  box-shadow: 0 0 10px rgba(240, 106, 34, 1);
}
.eva02-sync-value {
  color: rgb(240, 106, 34);
  min-width: 48px;
  text-align: right;
}
.eva02-sync-label {
  color: rgb(216, 38, 46);
  opacity: 0.9;
}

/* MAGI console row (always on, clickable to consult) */
.eva02-magi-row {
  pointer-events: auto;
  cursor: pointer;
}
.eva02-magi-row:hover .eva02-magi-title {
  text-shadow: 0 0 8px rgba(245, 158, 11, 0.7);
  color: rgb(250, 190, 64);
}
.eva02-magi-title {
  color: rgb(245, 158, 11);
  opacity: 0.85;
  letter-spacing: 2px;
}
.eva02-sage {
  display: flex;
  align-items: center;
  gap: 4px;
}
.eva02-sage-name {
  color: rgb(170, 146, 140);
}
.eva02-sage-role {
  color: rgb(140, 118, 112);
  opacity: 0.7;
}
.eva02-sage-dot {
  width: 6px;
  height: 6px;
  border-radius: 1px;
  transform: rotate(45deg);
  background: rgba(127, 130, 135, 0.4);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}
.eva02-sage-dot[data-vote='for'] {
  background: rgb(74, 222, 128);
  box-shadow: 0 0 5px rgba(74, 222, 128, 0.8);
}
.eva02-sage-dot[data-vote='against'] {
  background: rgb(239, 68, 68);
  box-shadow: 0 0 5px rgba(239, 68, 68, 0.8);
}
.eva02-sage-dot[data-vote='abstain'] {
  background: rgba(245, 158, 11, 0.65);
}
.eva02-magi-verdict {
  min-width: 118px;
  text-align: right;
  letter-spacing: 1.5px;
}
.eva02-verdict-ok { color: rgb(74, 222, 128); }
.eva02-verdict-deny { color: rgb(239, 68, 68); }
.eva02-verdict-hold { color: rgb(245, 158, 11); }

/* ---------- v8.3 · 每日特爆新聞 ---------- */
.eva02-news-panel {
  width: min(520px, 94vw);
  background: rgb(10, 7, 6);
  border: 2px solid rgba(255, 122, 58, 0.6);
  border-radius: 12px;
  padding: 0 0 12px;
  overflow: hidden;
  position: relative;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.6), 0 0 24px rgba(255, 64, 48, 0.12);
  animation: eva02-overlay-in 0.2s ease both;
}
.eva02-news-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgb(200, 30, 25);
  color: #fff;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 2px;
  padding: 7px 12px;
  animation: eva02-led 1.2s steps(2, end) infinite;
}
.eva02-news-banner .eva02-news-meta {
  font-weight: 400;
  font-size: 10px;
  letter-spacing: 1px;
  opacity: 0.95;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.eva02-news-close { cursor: pointer; font-size: 15px; }
.eva02-news-close:hover { color: rgb(255, 64, 48); }
.eva02-news-stamp {
  position: absolute;
  right: 16px;
  top: 52px;
  transform: rotate(-12deg);
  border: 2.5px solid rgb(255, 64, 48);
  color: rgb(255, 64, 48);
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 4px;
  text-indent: 4px;
  padding: 2px 8px;
  text-shadow: 0 0 8px currentColor;
  opacity: 0.92;
  animation: eva02-stampin 0.4s cubic-bezier(0.2, 1.5, 0.4, 1) 0.15s both;
}
.eva02-news-headline {
  margin: 16px 14px 12px;
  padding: 10px 12px;
  font-size: 14.5px;
  font-weight: 800;
  line-height: 1.6;
  color: rgb(255, 196, 150);
  border-left: 4px solid rgb(255, 64, 48);
  background: rgba(255, 64, 48, 0.07);
  text-shadow: 0 0 8px rgba(255, 122, 58, 0.35);
}
.eva02-news-item {
  display: flex;
  gap: 10px;
  font-size: 11px;
  color: rgb(214, 192, 186);
  padding: 6px 14px;
  border-bottom: 1px dashed rgba(255, 122, 58, 0.25);
  letter-spacing: 0.5px;
}
.eva02-news-item .t { color: rgb(245, 158, 11); flex: none; }
.eva02-news-special {
  margin: 12px 14px;
  padding: 8px 12px;
  font-size: 10.5px;
  line-height: 1.7;
  color: rgb(214, 192, 186);
  background: rgba(255, 64, 48, 0.05);
  border: 1px dashed rgba(255, 64, 48, 0.4);
}
.eva02-news-special b { color: rgb(255, 64, 48); }
.eva02-news-foot {
  margin: 4px 14px 0;
  font-size: 9px;
  color: rgb(120, 100, 94);
  letter-spacing: 1px;
  line-height: 1.7;
}
.eva02-magi-qrow { gap: 10px; }
.eva02-magi-input {
  background: transparent;
  border: none;
  border-bottom: 1px dashed rgba(255, 122, 58, 0.6);
  border-radius: 0;
  color: rgb(255, 196, 150);
  padding: 6px 2px;
}
.eva02-magi-input:focus {
  box-shadow: none;
  border-color: rgb(255, 122, 58);
}

/* ============================================================
   v10 · dock frame — one definition, only our own elements
   ============================================================ */
[data-composer-dock] {
  position: relative !important;
  overflow: visible !important;
  display: block !important;
  width: var(--dsh-composer-card-max-width, 720px) !important;
  max-width: 94vw !important;
  margin: 0 auto !important;
  padding: 0 14px !important;
}
.eva02-dock {
  position: relative;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
  margin-top: 2px;
  padding: 3px 0;
}
/* Harness's own widgets, dressed in the theme. Both are tagged from JS and keep
   their DOM position and behaviour (pills open the stats dialog, the meter its
   breakdown):
   - .eva02-host-stats : Harness's session-stats row → becomes the panel's head
   - .eva02-host-meter : Harness's context-occupancy meter → right end of that head */
.eva02-host-stats {
  box-sizing: border-box !important;
  margin: 0 !important;
  padding: 4px 10px !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-bottom: 1px dashed rgba(255, 122, 58, 0.22) !important;
  border-radius: 8px 8px 0 0 !important;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent) !important;
}
.eva02-host-stats [data-composer-stat],
.eva02-host-stats [data-composer-stat] * {
  color: rgb(255, 176, 122) !important;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace !important;
  font-size: 10px !important;
  letter-spacing: 1px !important;
}
.eva02-host-stats [data-composer-stat] svg { color: rgb(240, 106, 34) !important; }
.eva02-host-meter {
  position: absolute !important;
  top: 5px !important;
  right: 25px !important;
  margin: 0 !important;
  z-index: 2;
}
.eva02-host-meter, .eva02-host-meter * {
  color: rgb(255, 176, 122) !important;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace !important;
  font-size: 10px !important;
  letter-spacing: 1px !important;
}
.eva02-host-meter circle:nth-of-type(2) { stroke: rgb(240, 106, 34) !important; }

/* the frame: three rows, label column + values + actions on the right */
.eva02-dock {
  position: relative;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
  margin-top: 2px;
  padding: 1px 0;
}
/* fused onto the stats head above it: --eva02-fuse is the measured gap, set from JS */
.eva02-dock.eva02-dock--fused {
  margin-top: calc((-1) * var(--eva02-fuse, 0px) - 1px) !important;
  border-top: 0 !important;
  border-top-left-radius: 0 !important;
  border-top-right-radius: 0 !important;
}
.eva02-row {
  box-sizing: border-box;
  justify-content: flex-start;
  gap: 3px 8px;
  padding: 4px 10px;
  font-size: 10px;
  letter-spacing: 1px;
}
.eva02-row + .eva02-row { border-top: 1px dashed rgba(255, 122, 58, 0.14); }
.eva02-row::before {
  content: attr(data-tab);
  flex: none;
  width: 56px;
  margin-right: 2px;
  font-size: 9px;
  letter-spacing: 2px;
  color: rgba(240, 106, 34, 0.8);
}
.eva02-row > span { white-space: nowrap; }
.eva02-row > .eva02-chip { margin-left: auto; }
.eva02-magi-verdict { min-width: 0; }
.eva02-act {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--dsw-alias-label-tertiary);
}
.eva02-led-num {
  color: rgb(255, 59, 48);
  text-shadow: 0 0 6px rgba(255, 59, 48, 0.55);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.eva02-act[data-kind='charge'] .eva02-led-num {
  color: rgb(245, 158, 11);
  text-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
}

/* ============================================================
   v10 · MAGI 質問/解決 panel — one definition
   ============================================================ */
@keyframes eva02-rise { to { opacity: 1; transform: none; } }
@keyframes eva02-fadein { from { opacity: 0; } to { opacity: 1; } }

.eva02-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  background: rgba(5, 3, 4, 0.6);
  animation: eva02-fadein 0.18s ease both;
}
.eva02-magi-panel {
  width: min(640px, 100%);
  max-height: calc(100vh - 40px);
  overflow: auto;
  box-sizing: border-box;
  padding: 14px 16px 12px;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  color: rgb(214, 192, 186);
  border: 2px solid rgba(255, 122, 58, 0.75);
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgb(8, 5, 6), 0 0 0 2px rgba(255, 122, 58, 0.3), 0 12px 48px rgba(0, 0, 0, 0.65);
  background-image:
    repeating-linear-gradient(90deg, rgba(255, 122, 58, 0.05) 0 1px, transparent 1px 30px),
    radial-gradient(circle at 15px 34px, rgba(255, 122, 58, 0.16) 1.4px, transparent 2px),
    linear-gradient(180deg, rgb(20, 13, 15), rgb(12, 8, 9));
  background-size: auto, 30px 68px, auto;
  animation: eva02-fadein 0.2s ease both;
}

/* head: 質問 / 解決 / 情報 / 定期檢診 */
.eva02-headstrip {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}
.eva02-hs-col { display: flex; flex-direction: column; gap: 8px; }
.eva02-hs-right { align-items: flex-end; }
.eva02-hs-controls { display: flex; align-items: center; gap: 8px; }
.eva02-badge {
  display: inline-block;
  padding: 2px 10px;
  border: 1px solid;
  background: rgba(255, 255, 255, 0.02);
  font-weight: 800;
  white-space: nowrap;
}
.eva02-badge-q {
  font-size: 17px;
  letter-spacing: 8px;
  text-indent: 8px;
  color: rgb(255, 122, 58);
  border-color: rgb(255, 122, 58);
  box-shadow: 0 0 0 2px rgb(10, 7, 6), 0 0 0 3px rgba(255, 122, 58, 0.55);
  transition: color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
}
.eva02-badge-i, .eva02-badge-t {
  font-size: 13px;
  letter-spacing: 4px;
  text-indent: 4px;
  cursor: pointer;
}
.eva02-badge-i { color: rgb(96, 200, 230); border-color: rgba(96, 200, 230, 0.8); }
.eva02-badge-t {
  color: rgb(255, 122, 58);
  border-color: rgba(255, 122, 58, 0.85);
  box-shadow: 0 0 0 2px rgb(10, 7, 6), 0 0 0 3px rgba(255, 122, 58, 0.55);
}
.eva02-badge-i:hover, .eva02-badge-t:hover { background: rgba(255, 255, 255, 0.08); filter: brightness(1.25); }
.eva02-badge-t[data-busy='true'] { opacity: 0.65; animation: eva02-led 1s ease-in-out infinite; }
.eva02-codeblock {
  font-size: 9px;
  line-height: 1.55;
  letter-spacing: 1.5px;
  color: rgb(255, 138, 74);
}
.eva02-ai-badge { font-size: 10px; letter-spacing: 1px; color: rgb(170, 146, 140); }
.eva02-gear { cursor: pointer; font-size: 14px; color: rgb(170, 146, 140); }
.eva02-gear:hover { color: rgb(245, 158, 11); }

/* shared head bar (consult / 會議錄 viewers) */
.eva02-magi-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
  color: rgb(245, 158, 11);
}
.eva02-head-r { display: inline-flex; align-items: center; gap: 10px; }
.eva02-magi-close { cursor: pointer; padding: 0 6px; font-size: 18px; line-height: 1; color: rgb(170, 146, 140); }
.eva02-magi-close:hover { color: rgb(239, 68, 68); }

/* 定期檢診 console */
.eva02-diag {
  margin-bottom: 10px;
  padding: 8px 10px;
  max-height: 132px;
  overflow: auto;
  font-size: 10.5px;
  border: 1px solid rgba(74, 222, 128, 0.35);
  border-radius: 8px;
  background: rgba(10, 20, 14, 0.55);
}
.eva02-diag-line { padding: 1px 0; letter-spacing: 0.5px; color: rgb(214, 192, 186); }
.eva02-diag-line .ok { color: rgb(74, 222, 128); font-weight: 700; }
.eva02-diag-line .warn { color: rgb(245, 158, 11); }
.eva02-allgreen {
  margin-top: 6px;
  padding: 4px 8px;
  text-align: center;
  font-weight: 800;
  letter-spacing: 3px;
  color: rgb(70, 224, 140);
  border: 3px double rgba(74, 222, 128, 0.8);
  animation: eva02-stampin 0.45s cubic-bezier(0.2, 1.4, 0.3, 1);
}
@keyframes eva02-stampin {
  from { transform: scale(2.2) rotate(-8deg); opacity: 0; }
  to { transform: none; opacity: 1; }
}

/* almanac strip + divider */
.eva02-almanac {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-bottom: 10px;
  padding: 8px 12px;
  font-size: 10.5px;
  letter-spacing: 0.5px;
  color: rgb(214, 192, 186);
  border: 1px solid rgba(245, 158, 11, 0.22);
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.06);
}
.eva02-almanac b { color: rgb(245, 158, 11); }
.eva02-almanac .yi { color: rgb(74, 222, 128); }
.eva02-almanac .ji { color: rgb(239, 68, 68); }
.eva02-magi-div {
  display: flex;
  align-items: center;
  margin: 10px 0;
}
.eva02-magi-div::before, .eva02-magi-div::after { content: ''; flex: 1; height: 2px; }
.eva02-magi-div::before { background: linear-gradient(90deg, transparent, rgb(255, 75, 46)); }
.eva02-magi-div::after { background: linear-gradient(90deg, rgb(255, 75, 46), transparent); }
.eva02-magi-div span {
  padding: 0 12px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 7px;
  color: rgb(255, 75, 46);
  text-shadow: 0 0 10px rgba(255, 75, 46, 0.6);
}

/* question input */
.eva02-magi-qrow { display: flex; gap: 8px; margin-bottom: 10px; }
.eva02-magi-input {
  flex: 1;
  min-width: 0;
  padding: 7px 10px;
  font-family: inherit;
  font-size: 12.5px;
  color: rgb(255, 210, 170);
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 122, 58, 0.35);
  border-bottom: 1px dashed rgba(255, 122, 58, 0.7);
  border-radius: 6px;
  outline: none;
}
.eva02-magi-input:focus { border-color: rgb(255, 122, 58); box-shadow: 0 0 0 2px rgba(255, 122, 58, 0.12); }
.eva02-magi-go {
  cursor: pointer;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: rgb(12, 8, 8);
  background: linear-gradient(90deg, rgb(247, 173, 49), rgb(240, 106, 34));
  border: none;
  border-radius: 8px;
}
.eva02-magi-qshow { margin-bottom: 8px; font-size: 12px; letter-spacing: 0.5px; color: rgb(250, 241, 237); word-break: break-all; }
.eva02-meta { margin-bottom: 8px; font-size: 10.5px; letter-spacing: 1px; color: rgb(170, 146, 140); }
.eva02-meta b { color: rgb(245, 158, 11); }
.eva02-waiting { padding: 6px 0; font-size: 11px; letter-spacing: 2px; color: rgb(170, 146, 140); animation: eva02-led 1.2s ease-in-out infinite; }
.eva02-ainote { margin-top: 8px; font-size: 10px; letter-spacing: 0.5px; color: rgb(120, 100, 94); }

/* ---------- MAGI triad — one layout for the whole review (the anime "ALL GREEN" frame) ----------
   A wide shield on top (BALTHASAR·2, pointed bottom) and two wide blocks below with the
   inner top corner chamfered (CASPER·3, MELCHIOR·1), joined by three orange bars.
   While deliberating all three machines are active (lit) and flicker; a machine that had
   to fall back is tagged. On the verdict the flicker stops and each block takes the
   colour of its vote. Hard cuts only, like cel animation. */
.eva02-stage { position: relative; height: 312px; margin: 4px 0 8px; }
.eva02-core {
  position: absolute;
  left: 50%;
  top: 214px;
  z-index: 1;
  transform: translate(-50%, -50%);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 4px;
  text-indent: 4px;
  color: rgb(255, 122, 31);
  text-shadow: 0 0 10px rgba(255, 122, 31, 0.45);
}
/* connectors: one SVG over the stage; x follows the stage width like the blocks do,
   y is in stage pixels. Lines run a few px into the blocks so the joints are clean. */
.eva02-links { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.eva02-links line { stroke: rgb(255, 106, 30); stroke-width: 5; vector-effect: non-scaling-stroke; }
/* the blocks: orange body, mint fill 2px inside (clip-path), text above the fill */
.eva02-mod {
  position: absolute;
  box-sizing: border-box;
  width: 39%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: rgb(255, 122, 31);
  color: #000;
  animation: eva02-mod-flicker 0.42s steps(2, end) infinite;
}
/* while computing, the three machines flicker — each on its own phase */
.eva02-mod.pos-bl { animation-delay: -0.14s; }
.eva02-mod.pos-br { animation-delay: -0.28s; }
@keyframes eva02-mod-flicker { 0% { filter: brightness(1); } 50% { filter: brightness(0.55); } 100% { filter: brightness(1); } }
.eva02-mod.pos-top { left: 50%; margin-left: -19.5%; top: 6px; height: 150px; padding-bottom: 52px; clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%); }
.eva02-mod.pos-bl { left: 0; top: 172px; height: 126px; clip-path: polygon(0 0, 70% 0, 100% 42%, 100% 100%, 0 100%); }
.eva02-mod.pos-br { right: 0; top: 172px; height: 126px; clip-path: polygon(30% 0, 100% 0, 100% 100%, 0 100%, 0 42%); }
.eva02-mod-fill { position: absolute; inset: 2px; z-index: 0; clip-path: inherit; background: rgb(126, 255, 184); }
.eva02-mod-num, .eva02-mod-name { position: relative; z-index: 1; }
.eva02-mod-num { font-size: 34px; font-weight: 900; line-height: 1; }
.eva02-mod-name { font-size: 12px; font-weight: 800; letter-spacing: 1px; line-height: 1.2; }
/* the "problem" case: a machine that had to fall back to the almanac is tagged and holds still */
.eva02-mod[data-link='degraded'] { animation: none; }
/* on the block whose top-right corner is chamfered (CASPER·3) the tag would be cut off: move it left */
.eva02-mod.pos-bl > .eva02-mod-tag { right: auto; left: 11%; }
.eva02-mod-tag {
  position: absolute;
  right: 11%;
  top: 9px;
  z-index: 2;
  padding: 1px 6px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #1a0d06;
  background: rgb(255, 214, 0);
  border: 1.5px solid #1a0d06;
}
/* verdict: "BALTHASAR·2" on one line (the number is moved after the name in the DOM),
   flicker stops, each block takes the colour of its vote */
.eva02-stage.is-voted .eva02-mod { flex-direction: row; gap: 0; padding: 0; animation: none; }
.eva02-stage.is-voted .eva02-mod-name,
.eva02-stage.is-voted .eva02-mod-num { font-size: 15px; font-weight: 700; letter-spacing: 0.5px; }
.eva02-stage.is-voted .eva02-mod[data-vote='abstain'] .eva02-mod-fill { background: rgb(255, 214, 0); }
.eva02-stage.is-voted .eva02-mod[data-vote='against'] { color: #fff; }
.eva02-stage.is-voted .eva02-mod[data-vote='against'] .eva02-mod-fill { background: rgb(224, 32, 32); animation: eva02-red-pulse 1s steps(2, end) infinite; }
@keyframes eva02-red-pulse { 50% { background: rgb(150, 16, 16); } }

/* per-sage vote, score and reason under the triad: Casper | Balthasar | Melchior */
/* as wide as the triad itself, so each column sits under its block */
.eva02-info { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0 0 6px; }
.eva02-info-item { min-width: 0; }
.eva02-tower-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  white-space: nowrap;
  color: rgb(170, 146, 140);
}
.eva02-scorebar {
  flex: 1;
  min-width: 20px;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
}
.eva02-scorebar i {
  display: block;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, rgb(239, 68, 68), rgb(245, 158, 11) 55%, rgb(74, 222, 128));
  transition: width 0.95s ease;
}
.eva02-score-num { min-width: 18px; text-align: right; font-variant-numeric: tabular-nums; }
.eva02-tower-reason {
  min-height: 56px;
  margin-top: 5px;
  padding: 5px 8px;
  font-size: 10.5px;
  line-height: 1.5;
  color: rgb(216, 184, 168);
  word-break: break-word;
  background: rgb(18, 10, 8);
  border: 1px solid rgba(255, 122, 58, 0.22);
  border-radius: 8px;
  transition: opacity 0.6s ease;
}
.eva02-tower-reason:not(.is-done) { opacity: 0.45; }
@media (max-width: 560px) {
  .eva02-info { grid-template-columns: 1fr; width: auto; }
}

/* deliberation result head + verdict banner */
.eva02-delib {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}
.eva02-delib-link {
  padding: 4px 10px;
  font-size: 10.5px;
  line-height: 1.6;
  letter-spacing: 1px;
  color: rgb(255, 64, 48);
  text-shadow: 0 0 8px rgba(255, 64, 48, 0.6);
  border: 1px solid rgba(255, 64, 48, 0.7);
  background: rgba(255, 64, 48, 0.05);
}
.eva02-delib-link b { font-weight: 800; }
.eva02-delib-res {
  position: relative;
  padding: 0 26px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-align: center;
  color: rgb(255, 64, 48);
  text-shadow: 0 0 8px rgba(255, 64, 48, 0.6);
}
.eva02-delib-res::before, .eva02-delib-res::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 8px;
  background: repeating-linear-gradient(0deg, rgb(255, 64, 48) 0 5px, transparent 5px 9px);
}
.eva02-delib-res::before { left: 0; }
.eva02-delib-res::after { right: 0; }
.eva02-banner {
  margin-top: 4px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 3px;
  text-align: center;
  border: 4px double;
  border-radius: 10px;
  opacity: 0;
  transform: translateY(6px);
  animation: eva02-rise 0.3s ease 0.1s forwards;
}
.eva02-banner-ok { color: rgb(74, 222, 128); border-color: rgba(74, 222, 128, 0.75); background: rgba(74, 222, 128, 0.06); text-shadow: 0 0 12px rgba(74, 222, 128, 0.5); }
.eva02-banner-deny { color: rgb(239, 68, 68); border-color: rgba(239, 68, 68, 0.75); background: rgba(239, 68, 68, 0.06); text-shadow: 0 0 12px rgba(239, 68, 68, 0.5); }
.eva02-banner-hold { color: rgb(245, 158, 11); border-color: rgba(245, 158, 11, 0.75); background: rgba(245, 158, 11, 0.06); text-shadow: 0 0 12px rgba(245, 158, 11, 0.5); }
.eva02-banner-ok[data-vote='unanimous']::after { content: ' — ALL GREEN · 終了'; }
.eva02-banner-ok:not([data-vote='unanimous'])::after { content: ' — 承認'; }
.eva02-banner-deny::after { content: ' — 否定'; }
.eva02-banner-hold::after { content: ' — 審議中'; }
.eva02-hist { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.eva02-hist-chip {
  max-width: 100%;
  padding: 2px 8px;
  overflow: hidden;
  font-size: 10px;
  letter-spacing: 0.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  color: rgb(170, 146, 140);
  border: 1px solid rgba(255, 110, 80, 0.18);
  border-radius: 6px;
}
.eva02-hist-chip:hover { color: rgb(250, 241, 237); border-color: rgb(245, 158, 11); background: rgba(245, 158, 11, 0.1); }

/* AI link settings */
.eva02-aiform {
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid rgba(245, 158, 11, 0.25);
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.05);
}
.eva02-aiform-title { margin-bottom: 8px; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgb(245, 158, 11); }
.eva02-sagecfg { margin-bottom: 6px; padding: 6px 8px; border: 1px solid rgba(255, 110, 80, 0.14); border-radius: 8px; }
.eva02-sagecfg b { display: block; margin-bottom: 4px; font-size: 10.5px; letter-spacing: 1.5px; color: rgb(214, 192, 186); }
.eva02-aiinput {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 5px;
  padding: 6px 9px;
  font-family: inherit;
  font-size: 11.5px;
  color: rgb(250, 241, 237);
  background: rgb(9, 6, 7);
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 7px;
  outline: none;
}
.eva02-aiinput:focus { border-color: rgb(245, 158, 11); }
.eva02-aicheck { display: flex; align-items: center; gap: 6px; margin-top: 2px; font-size: 11px; cursor: pointer; color: rgb(214, 192, 186); }
.eva02-aicheck input { accent-color: rgb(240, 106, 34); }
.eva02-aibtns { display: flex; gap: 8px; margin-top: 8px; }
.eva02-aibtns button {
  padding: 6px 12px;
  font-family: inherit;
  font-size: 11px;
  letter-spacing: 1px;
  cursor: pointer;
  background: transparent;
  border-radius: 7px;
}
.eva02-ai-save { font-weight: 700; color: rgb(12, 8, 8); background: linear-gradient(90deg, rgb(247, 173, 49), rgb(240, 106, 34)); border: none; }
.eva02-ai-log { color: rgb(245, 158, 11); border: 1px solid rgba(245, 158, 11, 0.4); }
.eva02-ai-off { color: rgb(239, 68, 68); border: 1px solid rgba(239, 68, 68, 0.4); }

/* 會議錄 viewer */
.eva02-log-clear { cursor: pointer; font-size: 11px; color: rgb(170, 146, 140); }
.eva02-log-clear:hover { color: rgb(239, 68, 68); }
.eva02-log-item {
  margin-bottom: 8px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 110, 80, 0.12);
  border-radius: 10px;
  background: rgba(255, 110, 80, 0.04);
}
.eva02-log-head { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 4px; font-size: 10px; letter-spacing: 1px; }
.eva02-log-verdict { font-weight: 700; }
.eva02-log-meta { color: rgb(140, 118, 112); }
.eva02-log-q { margin-bottom: 4px; font-size: 12px; color: rgb(250, 241, 237); }
.eva02-log-sages { font-size: 10px; letter-spacing: 0.5px; color: rgb(170, 146, 140); }

/* reduced motion (html.eva02-reduced is set from the theme setting, see MOTION_KEY) */
html.eva02-reduced .eva02-mod,
html.eva02-reduced .eva02-mod.is-voted[data-vote='against'] .eva02-mod-fill,
html.eva02-reduced .eva02-status[data-tone='voting'] { animation: none; }
/* the banner starts hidden and is revealed by its animation: show it statically instead */
html.eva02-reduced .eva02-banner { animation: none; opacity: 1; transform: none; }

/* ---------- 決議 status box (double rule, like the anime's ALL GREEN / 終了) ---------- */
.eva02-status {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 92px;
  padding: 2px 8px;
  border: 2px solid currentColor;
  box-shadow: 0 0 0 2px rgb(8, 5, 6), 0 0 0 3px currentColor;
  color: rgb(255, 122, 31);
  white-space: nowrap;
}
.eva02-status small { font-size: 8.5px; font-weight: 700; letter-spacing: 1.5px; line-height: 1.2; }
.eva02-status b { font-size: 15px; font-weight: 800; letter-spacing: 3px; line-height: 1.25; }
.eva02-status[data-tone='voting'] { color: rgb(255, 59, 48); animation: eva02-led 0.4s step-end infinite; }
.eva02-status[data-tone='unanimous'], .eva02-status[data-tone='ok'] { color: rgb(126, 255, 184); }
.eva02-status[data-tone='deny'] { color: rgb(255, 59, 48); }
.eva02-status[data-tone='hold'] { color: rgb(255, 214, 0); }
.eva02-hs-controls { align-items: center; }
.eva02-core, .eva02-mod-name, .eva02-mod-num, .eva02-status {
  font-family: 'FOT-MatisseProEB', 'EVA-Matisse_Classic', 'Hiragino Sans GB', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* ---------- polish: vote-coloured labels, themed scrollbar, tighter rhythm ---------- */
.eva02-tower-vote[data-vote='for'] { color: rgb(126, 255, 184); }
.eva02-tower-vote[data-vote='against'] { color: rgb(255, 90, 80); }
.eva02-tower-vote[data-vote='abstain'] { color: rgb(255, 214, 0); }
.eva02-magi-panel { scrollbar-width: thin; scrollbar-color: rgba(255, 122, 58, 0.45) transparent; }
.eva02-magi-panel::-webkit-scrollbar { width: 6px; height: 6px; }
.eva02-magi-panel::-webkit-scrollbar-thumb { background: rgba(255, 122, 58, 0.45); border-radius: 3px; }
.eva02-magi-panel::-webkit-scrollbar-track { background: transparent; }
.eva02-headstrip { margin-bottom: 8px; }
.eva02-almanac { margin-bottom: 8px; padding: 6px 12px; }
.eva02-magi-div { margin: 6px 0; }
.eva02-magi-qrow { margin-bottom: 8px; }
.eva02-magi-qshow { margin-bottom: 4px; }
.eva02-meta { margin-bottom: 6px; }
.eva02-delib { margin-bottom: 8px; }
.eva02-banner { padding: 8px 12px; }
.eva02-hist { margin-top: 8px; }

/* ---------- news: keep the stamp clear of the headline; label measured vs fictional ---------- */
.eva02-news-headline { padding-right: 100px; }
.eva02-news-sec { margin: 10px 14px 2px; font-size: 10px; font-weight: 700; letter-spacing: 2px; color: rgb(126, 255, 184); }
.eva02-news-sec.is-fic { color: rgb(245, 158, 11); }
.eva02-news-item.is-real { color: rgb(214, 232, 226); }
.eva02-news-item.is-real .t { color: rgb(126, 255, 184); }

/* ---------- notice: why an effect did not play ---------- */
.eva02-toast {
  position: fixed;
  left: 50%;
  bottom: 84px;
  z-index: 2147483600;
  transform: translateX(-50%);
  box-sizing: border-box;
  max-width: min(560px, 88vw);
  padding: 8px 14px;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace;
  font-size: 12px;
  letter-spacing: 1px;
  line-height: 1.7;
  text-align: center;
  color: rgb(255, 214, 170);
  background: rgb(22, 12, 8);
  border: 1px solid rgba(255, 122, 58, 0.6);
  border-radius: 8px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6), 0 0 18px rgba(255, 122, 58, 0.15);
  animation: eva02-toast-in 0.2s ease both;
}
@keyframes eva02-toast-in { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
/* a notice that offers a way out is clickable */
.eva02-toast.is-action {
  cursor: pointer;
  color: rgb(196, 255, 224);
  border-color: rgba(126, 255, 184, 0.7);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6), 0 0 18px rgba(126, 255, 184, 0.2);
}
.eva02-toast.is-action:hover { background: rgb(28, 20, 12); }

/* ---------- title bar, sound switch, status badge while voting ---------- */
.eva02-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: -4px -4px 8px;
  padding: 3px 6px 6px;
  font-size: 10px;
  letter-spacing: 2px;
  color: rgb(255, 122, 58);
  border-bottom: 1px solid rgba(255, 122, 58, 0.2);
}
.eva02-titlebar-l { display: flex; align-items: center; gap: 10px; min-width: 0; white-space: nowrap; }
.eva02-titlebar-r { display: inline-flex; align-items: center; gap: 10px; }
.eva02-sound { cursor: pointer; letter-spacing: 1px; color: rgb(170, 146, 140); }
.eva02-sound:hover { color: rgb(245, 158, 11); }
.eva02-codeblock { line-height: 1.45; }
/* the reference display face is a commercial font; use it only if it is installed */
.eva02-badge-q {
  font-family: 'FOT-MatisseProEB', 'EVA-Matisse_Classic', 'Hiragino Sans GB', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
.eva02-magi-panel { transition: border-color 0.8s ease, box-shadow 0.8s ease; }
.eva02-magi-panel[data-verdict='ok'] { border-color: rgba(127, 255, 0, 0.75); box-shadow: 0 0 0 1px rgb(8, 5, 6), 0 0 0 2px rgba(127, 255, 0, 0.3), 0 12px 48px rgba(0, 0, 0, 0.65); }
.eva02-magi-panel[data-verdict='deny'] { border-color: rgba(224, 32, 32, 0.9); box-shadow: 0 0 0 1px rgb(8, 5, 6), 0 0 0 2px rgba(224, 32, 32, 0.35), 0 12px 48px rgba(0, 0, 0, 0.65); }
.eva02-magi-panel[data-verdict='hold'] { border-color: rgba(255, 228, 0, 0.7); box-shadow: 0 0 0 1px rgb(8, 5, 6), 0 0 0 2px rgba(255, 228, 0, 0.3), 0 12px 48px rgba(0, 0, 0, 0.65); }

/* ---------- shell: one box around the stats pills (first row) + our rows ----------
   Two layouts, chosen by JS (eva02-shell--row / eva02-shell--band) depending on whether
   the pills are direct siblings of our frame or wrapped in a row element of their own. */
.eva02-shell {
  box-sizing: border-box !important;
  margin: 2px 0 0 !important;
  padding: 1px 0 !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-radius: 8px !important;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent) !important;
}
/* pills as siblings: the box is a wrapping flex row — label + pills, then the frame on its own line */
.eva02-shell.eva02-shell--row {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  gap: 0 12px !important;
}
.eva02-shell--row::before {
  content: 'SESSION';
  flex: none;
  width: 46px;
  margin: 0 2px 0 10px;
  font-size: 9px;
  letter-spacing: 2px;
  color: rgba(240, 106, 34, 0.8);
}
.eva02-shell--row > [data-composer-stat] {
  padding: 5px 0 !important;
  margin: 0 !important;
  color: rgb(255, 176, 122) !important;
  font-family: 'SF Mono', ui-monospace, Menlo, monospace !important;
  font-size: 10px !important;
  letter-spacing: 1px !important;
  white-space: nowrap;
}
.eva02-shell--row > [data-composer-stat] * {
  color: inherit !important;
  font-family: inherit !important;
  font-size: inherit !important;
  letter-spacing: inherit !important;
}
.eva02-shell--row > [data-composer-stat] svg { color: rgb(240, 106, 34) !important; }
.eva02-shell--row .eva02-dock.eva02-dock--inshell {
  flex: 0 0 100% !important;
  margin: 0 !important;
  padding: 1px 0 2px !important;
  background: transparent !important;
  border: 0 !important;
  border-top: 1px dashed rgba(255, 122, 58, 0.14) !important;
  border-radius: 0 !important;
}
/* pills wrapped in a row element: that row is the header line */
.eva02-shell.eva02-shell--band .eva02-host-stats {
  display: flex !important;
  align-items: center !important;
  gap: 2px 8px !important;
  margin: 0 !important;
  padding: 4px 10px !important;
  background: transparent !important;
  border: 0 !important;
  border-bottom: 1px dashed rgba(255, 122, 58, 0.14) !important;
  border-radius: 0 !important;
}
.eva02-shell--band .eva02-host-stats::before {
  content: 'SESSION';
  flex: none;
  width: 56px;
  margin-right: 2px;
  font-size: 9px;
  letter-spacing: 2px;
  color: rgba(240, 106, 34, 0.8);
}
.eva02-shell--band .eva02-dock.eva02-dock--inshell {
  margin-left: 0 !important;
  margin-right: 0 !important;
  margin-bottom: 0 !important;
  padding: 1px 0 2px !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
}

/* ---------- LCL: density follows context occupancy, agitation follows work ---------- */
.eva02-lcl {
  height: calc(64px + var(--lcl, 0.5) * 92px);
  opacity: calc(0.5 + var(--lcl, 0.5) * 0.7);
  transition: height 0.6s ease, opacity 0.6s ease, background 0.4s ease;
}
.eva02-lcl.is-working .eva02-lcl-b { animation-duration: 6s !important; }
.eva02-lcl-chip[data-tone='clear'] { color: rgb(250, 204, 128); }
.eva02-lcl-chip[data-tone='calm'] { color: rgb(245, 158, 11); }
.eva02-lcl-chip[data-tone='murky'] { color: rgb(240, 106, 34); }
.eva02-lcl-chip[data-tone='limit'] { color: rgb(255, 59, 48); animation: eva02-led 0.8s ease-in-out infinite; }
.eva02-lcl-chip[data-tone='idle'] { color: var(--dsw-alias-label-tertiary); }

/* ---------- A.T. Field strength tiers (driven by the sync ratio) ----------
   weak: flat octagon on the floor · mid: + mesh, flash, a low prism · full: + tall prism,
   five ripples twice, shake */
.eva02-atfield.at-weak { --at-dur: 1.2s; --at-r: 230px; --at-h: 0px; --at-text: clamp(14px, 3.6vmin, 32px); }
.eva02-atfield.at-mid { --at-dur: 1.75s; --at-r: 290px; --at-h: 84px; --at-text: clamp(16px, 4.5vmin, 40px); }
.eva02-atfield.at-weak .eva02-at-flash,
.eva02-atfield.at-weak .eva02-at-mesh,
.eva02-atfield.at-weak .eva02-at-edge,
.eva02-atfield.at-weak .eva02-at-plate.p1,
.eva02-atfield.at-weak .eva02-at-plate.p2,
.eva02-atfield.at-weak .eva02-at-plate.p3,
.eva02-atfield.at-weak .eva02-at-plate .w1,
.eva02-atfield.at-weak .eva02-at-plate .w2,
.eva02-atfield.at-weak .eva02-at-ripple .r2,
.eva02-atfield.at-weak .eva02-at-ripple .r3,
.eva02-atfield.at-weak .eva02-at-ripple .r4,
.eva02-atfield.at-mid .eva02-at-plate.p1,
.eva02-atfield.at-mid .eva02-at-plate.p2,
.eva02-atfield.at-mid .eva02-at-ripple .r3,
.eva02-atfield.at-mid .eva02-at-ripple .r4 { display: none; }
.eva02-atfield.at-weak .eva02-at-shake,
.eva02-atfield.at-mid .eva02-at-shake { animation: none; }
.eva02-atfield.at-full .eva02-at-ripple polygon { animation-iteration-count: 2; }
`;

    /* ---------- MAGI deliberation data ---------- */
    const SAGES = [
      { name: 'MELCHIOR-1', role: '\u79d1' },
      { name: 'BALTHASAR-2', role: '\u52b4' },
      { name: 'CASPER-3', role: '\u5a66' },
    ];
    const VOTE_LABEL = { for: '\u8d5b\u6210', against: '\u53cd\u5bfe', abstain: '\u7559\u4fdd' };
    /** Fixed, locale-independent timestamp for the theme's own records: 2026-11-25 09:27:00. */
    const pad2 = (x) => String(x).padStart(2, '0');
    function fmtTs(ts) {
      const d = new Date(ts);
      return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
    }
    const REASONS = {
      'MELCHIOR-1': [
        '\u30b5\u30f3\u30d7\u30eb\u4e0d\u8db3\u3002\u3057\u304b\u3057\u5192\u967a\u3059\u308b\u4fa1\u5024\u306f\u3042\u308b',
        '\u30c7\u30fc\u30bf\u306f\u5426\u5b9a\u3057\u306a\u3044\u3002\u30ea\u30b9\u30af\u306f\u7ba1\u7406\u53ef\u80fd',
        '\u79d1\u5b66\u7684\u306b\u518d\u73fe\u53ef\u80fd\u3002\u554f\u984c\u306a\u3057',
        '\u52b9\u7387\u306f\u60aa\u3044\u3002\u3057\u304b\u3057\u9762\u767d\u3044',
        '\u524d\u4f8b\u306a\u3057\u3002\u3060\u304c\u672a\u77e5\u306f\u672a\u5426\u5b9a\u3067\u306f\u306a\u3044',
      ],
      'BALTHASAR-2': [
        '\u5de5\u7a0b\u306f\u554f\u984c\u306a\u3057\u3002\u5b9f\u88c5\u30b3\u30b9\u30c8\u4e2d',
        '\u73fe\u5834\u304b\u3089\u898b\u3066\u5b9f\u884c\u53ef\u80fd\u3002\u624b\u9806\u3092\u8e0f\u3081',
        '\u8a2d\u8a08\u306b\u7121\u7406\u304c\u3042\u308b\u3002\u8981\u4fee\u6b63',
        '\u624b\u9806\u3092\u8e0f\u3081\u3070\u5fc5\u305a\u901a\u308b',
        '\u4e88\u7b97\u5185\u3002\u305f\u3060\u3057\u6b8b\u671d\u306b\u6ce8\u610f',
      ],
      'CASPER-3': [
        '\u6c17\u6301\u3061\u306e\u554f\u984c\u3088\u3002\u3042\u306a\u305f\u306f\u3069\u3046\u3057\u305f\u3044\u306e\uff1f',
        '\u76f4\u611f\u3067\u306f\u8cfd\u6210\u3002\u305f\u3060\u3057\u4e00\u5ea6\u4f11\u3093\u3067',
        '\u304a\u6bcd\u3055\u3093\u306f\u53cd\u5bfe\u3057\u306a\u3044\u308f',
        '\u5fc3\u914d\u3002\u3067\u3082\u3001\u3084\u308a\u306a\u3055\u3044',
        '\u7126\u3089\u306a\u3044\u3067\u3002\u7b54\u3048\u306f\u51fa\u3066\u308b\u308f',
      ],
    };
    const AMBIENT_VOTES = () => {
      const roll = () => {
        const r = Math.random();
        return r < 0.58 ? 'for' : r < 0.88 ? 'against' : 'abstain';
      };
      return [roll(), roll(), roll()];
    };
    function verdictOf(votes) {
      const forN = votes.filter((v) => v === 'for').length;
      const againstN = votes.filter((v) => v === 'against').length;
      if (forN >= 2) return { text: '\u627f\u8a8d \u00b7 APPROVED', tone: 'ok' };
      if (againstN >= 2) return { text: '\u5374\u4e0b \u00b7 DENIED', tone: 'deny' };
      return { text: '\u5be9\u8b70\u7d99\u7d9a \u00b7 PENDING', tone: 'hold' };
    }

    /* ---------- v6 · almanac (黄历) + keyword-aware deliberation ---------- */
    function fnv(str) {
      let hash = 2166136261;
      for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    }
    const STEMS = '\u7532\u4e59\u4e19\u4e01\u620a\u5df1\u5e9a\u8f9b\u58ec\u7678';
    const BRANCHES = '\u5b50\u4e11\u5bc5\u536f\u8fb0\u5df3\u5348\u672a\u7533\u9149\u620c\u4ea5';
    const LUCK_COLORS = ['\u8d64\u7ea2', '\u91d1\u6a59', '\u7425\u73c0', '\u9752\u84dd', '\u6708\u767d'];
    const YI_POOL = ['\u7f16\u7801', '\u91cd\u6784', '\u63d0\u4ea4\u4ee3\u7801', '\u62cd\u677f\u5b9a\u6848', '\u4f11\u606f\u6478\u9c7c', '\u559d\u5496\u5561', '\u65e9\u70b9\u7761\u89c9', '\u5927\u80c6\u8868\u767d', '\u590d\u76d8\u603b\u7ed3', '\u5199\u6587\u6863', '\u8fd0\u52a8', '\u6e05\u7406\u6536\u4ef6\u7bb1'];
    const JI_POOL = ['\u6df1\u591c\u6539\u751f\u4ea7', '\u5927\u989d\u6d88\u8d39', '\u53e3\u55e8\u4e89\u8bba', '\u8fde\u7eed\u71ac\u591c', '\u51b2\u52a8\u5241\u624b', '\u75af\u72c2\u5f00\u4f1a', '\u5fd8\u8bb0 commit', '\u7a7a\u8179\u52a0\u73ed', '\u76f2\u76ee\u5408\u5e76', '\u5e26\u60c5\u7eea\u4e0a\u7ebf'];
    const CATS = [
      { key: 'code', label: '\u4ee3\u7801\u5de5\u7a0b', kw: ['\u4ee3\u7801', '\u91cd\u6784', 'bug', '\u4fee\u590d', '\u63d0\u4ea4', '\u5408\u5e76', '\u90e8\u7f72', '\u4e0a\u7ebf', '\u5f00\u53d1', '\u6d4b\u8bd5', '\u63a5\u53e3', '\u6570\u636e\u5e93', '\u7f16\u8bd1', '\u62a5\u9519', '\u811a\u672c', '\u7a0b\u5e8f', '\u8fd0\u7ef4', '\u53d1\u5e03', 'commit', 'merge', 'api', '\u4ee3\u7801\u5e93'], bias: { 'MELCHIOR-1': 12, 'BALTHASAR-2': 8, 'CASPER-3': -2 } },
      { key: 'rest', label: '\u4f11\u606f\u517b\u751f', kw: ['\u4f11\u606f', '\u7761\u89c9', '\u7761', '\u7d2f', '\u6478\u9c7c', '\u5047\u671f', '\u4f11\u5047', '\u8eba', '\u6446\u70c2', '\u653e\u677e'], bias: { 'MELCHIOR-1': 4, 'BALTHASAR-2': 10, 'CASPER-3': 14 } },
      { key: 'food', label: '\u996e\u98df\u8865\u7ed9', kw: ['\u5403', '\u996d', '\u5916\u5356', '\u559d', '\u5496\u5561', '\u5976\u8336', '\u5bb5\u591c', '\u65e9\u9910', '\u665a\u9910'], bias: { 'MELCHIOR-1': -2, 'BALTHASAR-2': 10, 'CASPER-3': 8 } },
      { key: 'money', label: '\u6d88\u8d39\u7406\u8d22', kw: ['\u4e70', '\u6295\u8d44', '\u6d88\u8d39', '\u82b1\u94b1', '\u8d2d\u7269', '\u5241\u624b', '\u4f18\u60e0', '\u9884\u7b97'], bias: { 'MELCHIOR-1': -4, 'BALTHASAR-2': -6, 'CASPER-3': 2 } },
      { key: 'love', label: '\u4eba\u9645\u611f\u60c5', kw: ['\u8868\u767d', '\u544a\u767d', '\u7ea6\u4f1a', '\u559c\u6b22', '\u604b\u7231', '\u76f8\u4eb2', '\u793e\u4ea4', '\u670b\u53cb'], bias: { 'MELCHIOR-1': -6, 'BALTHASAR-2': 0, 'CASPER-3': 10 } },
      { key: 'study', label: '\u5b66\u4e60\u4fee\u884c', kw: ['\u5b66\u4e60', '\u8003\u8bd5', '\u8003\u8bc1', '\u770b\u4e66', '\u8bba\u6587', '\u80cc', '\u7ec3\u4e60', '\u590d\u4e60', '\u6559\u7a0b'], bias: { 'MELCHIOR-1': 10, 'BALTHASAR-2': 4, 'CASPER-3': 2 } },
    ];
    const CAT_GENERIC = { key: 'general', label: '\u65e5\u5e38\u4e8b\u52a1', bias: { 'MELCHIOR-1': 0, 'BALTHASAR-2': 2, 'CASPER-3': 4 } };
    const OVERTIME_KW = ['\u52a0\u73ed', '\u71ac\u591c', '\u901a\u5bb5', '\u8d76\u5de5\u671f'];

    function dayInfo(d) {
      const ds = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const h = fnv('day::' + ds);
      const base = 35 + (h % 41);
      const jdn = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) + 2440588;
      const g = (jdn + 49) % 60;
      const gz = STEMS[g % 10] + BRANCHES[g % 12];
      const pick = (pool, salt, n) => {
        const out = [];
        let cursor = h ^ salt;
        for (let k = 0; k < pool.length * 3 && out.length < n; k++) {
          cursor = Math.imul(cursor, 16777619) >>> 0;
          const item = pool[(cursor >>> 4) % pool.length];
          if (!out.includes(item)) out.push(item);
        }
        return out;
      };
      return {
        ds,
        gz,
        base,
        yi: pick(YI_POOL, 0x9e37, 2),
        ji: pick(JI_POOL, 0x51ed, 2),
        hours: [h % 24, (h >>> 5) % 24],
        num: (h % 9) + 1,
        color: LUCK_COLORS[(h >>> 8) % LUCK_COLORS.length],
      };
    }

    function detectCat(qLower) {
      for (const cat of CATS) {
        if (cat.kw.some((k) => qLower.includes(k))) return cat;
      }
      return CAT_GENERIC;
    }

    /** Almanac-weighted deliberation: day luck + category bias + hour luck.
     *  Same question in the same hour ⇒ same verdict; it shifts with time. */
    function deliberate(question) {
      const now = new Date();
      const day = dayInfo(now);
      const qLower = question.trim().toLowerCase();
      const cat = detectCat(qLower);
      const hour = now.getHours();
      const luckyHour = day.hours.includes(hour);
      const overtime = OVERTIME_KW.some((k) => question.includes(k));
      const scores = SAGES.map((sage, i) => {
        const bias = cat.bias[sage.name] || 0;
        let s = day.base + bias + (luckyHour ? 8 : 0) + 2;
        s += (fnv(qLower + '::' + sage.name + '::' + day.ds + '::h' + hour) % 11) - 5;
        if (overtime) {
          if (sage.name === 'CASPER-3') s -= 20;
          else if (sage.name === 'MELCHIOR-1') s -= 4;
          else s -= 2;
        }
        return Math.round(Math.min(96, Math.max(15, s)));
      });
      const qi = (fnv(qLower + '::qi::' + day.ds) % 33) - 16;
      const avg = Math.round(Math.min(95, Math.max(10, scores.reduce((a, b) => a + b, 0) / 3 + qi)));
      const votes = scores.map((s) => (s >= 62 ? 'for' : s >= 42 ? 'abstain' : 'against'));
      const verdict = avg >= 58
        ? { text: '\u627f\u8a8d \u00b7 APPROVED', tone: 'ok' }
        : avg >= 42
          ? { text: '\u5be9\u8b70\u7d99\u7d9a \u00b7 PENDING', tone: 'hold' }
          : { text: '\u5374\u4e0b \u00b7 DENIED', tone: 'deny' };
      const reasons = scores.map((s, i) => {
        const pool = REASONS[SAGES[i].name];
        let r = pool[fnv(qLower + '::' + SAGES[i].name + '::' + day.ds) % pool.length];
        if (overtime && SAGES[i].name === 'CASPER-3') r = '\u53c8\u52a0\u73ed\uff1f\u8eab\u4f53\u8981\u7d27\uff0c\u5148\u53bb\u7761\uff01';
        if (overtime && SAGES[i].name === 'MELCHIOR-1') r = '\u7dcb\u9598\u30a8\u30ea\u30a2\u691c\u77e5\u3002\u7dcb\u6025\u5ea6\u4e0b\u306f\u5224\u65ad\u3092\u7591\u3046\u3079\u3057';
        return r;
      });
      return { votes, reasons, scores, avg, verdict, cat, day, hour, luckyHour, overtime };
    }

    /** Status box content for a verdict: [tone, small line, big line]. */
    function statusFor(tone, unanimous) {
      if (unanimous) return ['unanimous', 'ALL GREEN', '終了'];
      if (tone === 'ok') return ['ok', 'APPROVED', '承認'];
      if (tone === 'deny') return ['deny', 'REJECT', '否定'];
      return ['hold', 'PENDING', '審議中'];
    }
    /** Escape must close only the topmost overlay when several are stacked. */
    function isTopOverlay(overlay) {
      const all = document.querySelectorAll('.eva02-overlay');
      return all.length === 0 || all[all.length - 1] === overlay;
    }

    function esc(s) {
      return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    /* ---------- v7 · MAGI AI link (OpenAI-compatible endpoint) ---------- */
    const AI_KEY_STORE = 'eva02-magi-ai';
    function loadAI() {
      try { return JSON.parse(localStorage.getItem(AI_KEY_STORE) || 'null'); } catch (e) { return null; }
    }
    function saveAI(cfg) {
      try {
        if (cfg && (cfg.endpoint || cfg.model || cfg.key || cfg.pilot || cfg.off || cfg.sages)) {
          localStorage.setItem(AI_KEY_STORE, JSON.stringify(cfg));
        } else {
          localStorage.removeItem(AI_KEY_STORE);
        }
      } catch (e) { /* ignore */ }
    }
    const BOOT_KEY = 'eva02-boot-mode';
    function loadBootMode() {
      try { return localStorage.getItem(BOOT_KEY) || 'full'; } catch (e) { return 'full'; }
    }
    /* Default AI link: local laya endpoint (user swaps model later). */
    const DEFAULT_AI = { endpoint: 'http://127.0.0.1:8000/v1', model: 'laya', key: '' };
    function resolveAI() {
      const saved = loadAI();
      if (saved && saved.off) return null;
      const n = normalizeAI(saved);
      if (n && SAGES.some((s) => {
        const c = n.sages && n.sages[s.name];
        return !!(c && c.endpoint && c.model);
      })) return n;
      const sages = {};
      SAGES.forEach((s) => { sages[s.name] = Object.assign({}, DEFAULT_AI); });
      return { pilot: (saved && saved.pilot) || '', sages, injectAlmanac: true, injectLog: true, isDefault: true };
    }
    /* Per-sage persona prompts: each sage may hit its own endpoint/model. */
    const SAGE_PROMPTS = {
      'MELCHIOR-1': '\u4f60\u662fNERV MAGI\u7b2c\u4e00\u8d24\u8005MELCHIOR-1\uff08\u79d1\u5b66\u8005\u00b7\u79d1\uff09\uff1a\u51b7\u9759\u7406\u6027\u7684\u79d1\u5b66\u5bb6\uff0c\u91cd\u89c6\u6570\u636e\u3001\u53ef\u9a8c\u8bc1\u6027\u4e0e\u98ce\u9669\u3002',
      'BALTHASAR-2': '\u4f60\u662fNERV MAGI\u7b2c\u4e8c\u8d24\u8005BALTHASAR-2\uff08\u52b4\u4f5c\u8005\u00b7\u52b4\uff09\uff1a\u52a1\u5b9e\u7684\u57f7\u884c\u8005\uff0c\u91cd\u89c6\u5de5\u7a0b\u843d\u5730\u3001\u6210\u672c\u4e0e\u6b65\u9aa4\u3002',
      'CASPER-3': '\u4f60\u662fNERV MAGI\u7b2c\u4e09\u8d24\u8005CASPER-3\uff08\u5a66\u4eba\u00b7\u5a66\uff09\uff1a\u611f\u6027\u7684\u4fdd\u8b77\u8005\uff0c\u91cd\u8996\u63d0\u554f\u8005\u7684\u8eab\u5fc3\u611f\u53d7\u4e0e\u76f4\u89c9\u3002',
    };
    const SAGE_JSON_SPEC = '\u53ea\u8f93\u51fa\u4e25\u683cJSON\uff0c\u4e0d\u8981\u4efb\u4f55\u5176\u4ed6\u6587\u5b57\uff1a{"vote":"for|against|abstain","score":\u6574\u65700-100,"reason":"\u4e0d\u8fc730\u5b57\u7684\u7b2c\u4e00\u4eba\u79f0\u610f\u89c1"}';

    function buildAlmanacBlock() {
      const day = dayInfo(new Date());
      return '\u4eca\u65e5\u9ec4\u5386\uff1a' + day.ds + ' ' + day.gz + '\u65e5 \u00b7 \u57fa\u7840\u8fd0\u52bf' + day.base
        + ' \u00b7 \u5b9c\uff1a' + day.yi.join('/') + ' \u00b7 \u5fcc\uff1a' + day.ji.join('/')
        + ' \u00b7 \u5409\u65f6\uff1a' + day.hours.join(',') + '\u65f6';
    }
    function buildLogBlock() {
      const items = loadLog().slice(0, 3);
      if (!items.length) return '';
      return '\u65e2\u5f80\u4f1a\u8bae\u53c2\u8003\uff1a' + items.map((it) => '[' + new Date(it.ts).toLocaleDateString() + '] ' + it.q + ' \u2192 ' + it.verdict + '(' + it.avg + ')').join('\uff1b');
    }
    async function aiSage(sage, q, sCfg, extra) {
      let url = sCfg.endpoint.trim().replace(/\/+$/, '');
      if (!url.includes('chat/completions')) url += '/chat/completions';
      const user = '\u8b70\u984c\uff1a' + q + (extra ? '\n' + extra : '') + '\n\u8bf7\u4ee5\u6b64\u8d24\u8005\u4eba\u683c\u5ba1\u8bae\u5e76\u7ed9\u51faJSON\u3002';
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json' }, sCfg.key ? { Authorization: 'Bearer ' + sCfg.key } : {}),
          body: JSON.stringify({
            model: sCfg.model,
            messages: [
              { role: 'system', content: SAGE_PROMPTS[sage.name] + SAGE_JSON_SPEC },
              { role: 'user', content: user },
            ],
            temperature: 0.7,
            stream: false,
          }),
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
        const json = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
        return {
          vote: ['for', 'against', 'abstain'].includes(json.vote) ? json.vote : 'abstain',
          score: Math.round(Math.min(100, Math.max(0, Number(json.score) || 50))),
          reason: String(json.reason || '').slice(0, 60),
        };
      } finally {
        clearTimeout(to);
      }
    }
    function normalizeAI(cfg) {
      if (!cfg) return null;
      if (cfg.sages) return cfg;
      if (cfg.endpoint && cfg.model) {
        const sages = {};
        SAGES.forEach((s) => { sages[s.name] = { endpoint: cfg.endpoint, model: cfg.model, key: cfg.key || '' }; });
        return { pilot: cfg.pilot || '', sages, injectAlmanac: true, injectLog: true };
      }
      return cfg.pilot ? { pilot: cfg.pilot, sages: {} } : null;
    }
    async function aiDeliberateAll(question, cfg) {
      const useAlmanac = cfg.injectAlmanac !== false;
      const useLog = cfg.injectLog !== false;
      const extra = [useAlmanac ? buildAlmanacBlock() : '', useLog ? buildLogBlock() : ''].filter(Boolean).join('\n');
      const fallback = deliberate(question);
      const results = await Promise.allSettled(SAGES.map((sage) => {
        const sc = cfg.sages && cfg.sages[sage.name];
        if (!(sc && sc.endpoint && sc.model)) return Promise.resolve(null);
        return aiSage(sage, question, sc, extra);
      }));
      const votes = [];
      const scores = [];
      const reasons = [];
      const aiSages = [];
      let degraded = false;
      results.forEach((r, i) => {
        const ok = r.status === 'fulfilled' && r.value;
        if (ok) {
          aiSages.push(SAGES[i].name);
          votes.push(r.value.vote);
          scores.push(r.value.score);
          reasons.push(r.value.reason);
        } else {
          degraded = true;
          votes.push(fallback.votes[i]);
          scores.push(fallback.scores[i]);
          reasons.push('[\u9ec4\u5386] ' + fallback.reasons[i]);
        }
      });
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      const forN = votes.filter((v) => v === 'for').length;
      const againstN = votes.filter((v) => v === 'against').length;
      const label = forN >= 2 ? '\u627f\u8a8d \u00b7 APPROVED' : againstN >= 2 ? '\u5374\u4e0b \u00b7 DENIED' : '\u5be9\u8b70\u7d99\u7d9a \u00b7 PENDING';
      const tone = forN >= 2 ? 'ok' : againstN >= 2 ? 'deny' : 'hold';
      return { votes, scores, reasons, verdict: { text: label, tone }, avg, aiSages, degraded, usedAlmanac: useAlmanac, usedLog: useLog };
    }

    /* ---------- motion preference: 'follow' the OS, or force 'on' / 'off' ----------
       The theme's effects are the reason it exists, so when nothing has been chosen they
       play in full even if the OS asks for reduced motion; the OS setting is honoured
       explicitly with 'follow', and everything can be switched off with 'off'. */
    const MOTION_KEY = 'eva02-motion';
    const MOTION_OPTIONS = [['follow', '動態效果 · 跟隨系統設定'], ['on', '動態效果 · 全部開啟'], ['off', '動態效果 · 全部關閉']];
    function loadMotion() {
      try {
        const v = localStorage.getItem(MOTION_KEY);
        return v === 'follow' || v === 'off' ? v : 'on';
      } catch (e) { return 'on'; }
    }
    function prefersReduced() {
      const mode = loadMotion();
      if (mode === 'on') return false;
      if (mode === 'off') return true;
      return typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    /** Mirrors the effective preference onto <html> for the stylesheet. */
    function syncMotionClass() {
      try { document.documentElement.classList.toggle('eva02-reduced', prefersReduced()); } catch (e) { /* ignore */ }
    }
    function saveMotion(v) {
      try { localStorage.setItem(MOTION_KEY, v); } catch (e) { /* ignore */ }
      syncMotionClass();
    }

    /* ---------- A.T. Field full-screen deploy ---------- */
    // Real numbers read from Harness, published by the host-band step once a second.
    const hostStore = { steps: 0, turns: 0, ctx: null, working: false };
    /** Sync ratio from this session's step count: 40% at start, approaching 99% as work deepens. */
    function syncFromSteps(steps) {
      return Math.round(Math.min(99.4, 99 - 59 * Math.exp(-steps / 120)) * 10) / 10;
    }
    /** Regular octagon inscribed in the unit circle (flat top): the shape of an A.T. Field. */
    const AT_OCTAGON = '0.9239,-0.3827 0.3827,-0.9239 -0.3827,-0.9239 -0.9239,-0.3827 -0.9239,0.3827 -0.3827,0.9239 0.3827,0.9239 0.9239,0.3827';
    /** The octagon's eight vertices (unit circumradius, flat top), for the prism's edges. */
    const AT_OCTAGON_V = [[0.9239, -0.3827], [0.3827, -0.9239], [-0.3827, -0.9239], [-0.9239, -0.3827], [-0.9239, 0.3827], [-0.3827, 0.9239], [0.3827, 0.9239], [0.9239, 0.3827]];
    function atTier(sync) {
      if (sync >= 90) return 'full';
      if (sync >= 70) return 'mid';
      return 'weak';
    }

    /** A short notice at the bottom of the screen: used when an effect could not play, so
     *  the user is told why instead of seeing nothing happen. */
    function evaToast(text, ms, action) {
      try {
        const t = document.createElement('div');
        t.className = 'eva02-toast' + (action ? ' is-action' : '');
        t.textContent = action ? text + ' · 點此開啟' : text;
        if (action) t.addEventListener('click', () => { t.remove(); action(); });
        document.body.appendChild(t);
        setTimeout(() => t.remove(), ms || 4200);
      } catch (e) { /* ignore */ }
    }

    /* ---------- A.T. Field deploy — strength follows the sync ratio ---------- */
    function deployATField(sync) {
      // The event chain (liquid surge) always fires so the dock reacts even when the
      // full-screen animation is reduced away.
      try {
        window.dispatchEvent(new Event('eva02-lcl-pulse'));
        window.dispatchEvent(new Event('eva02-at-deploy'));
      } catch (e) { /* ignore */ }
      if (prefersReduced()) {
        // Nothing will be visible: say why, and where to change it.
        // The notice is clickable: one click turns motion on and deploys the field right away.
        evaToast(loadMotion() === 'off'
          ? 'A.T. 立場未展開：動態效果設定為「全部關閉」'
          : 'A.T. 立場未展開：動態效果設定為「跟隨系統」，而系統的「減少動態效果」是開啟的', 7000, () => {
          saveMotion('on');
          deployATField(sync);
        });
        return;
      }
      const s = typeof sync === 'number' ? sync : syncFromSteps(hostStore.steps);
      const power = Math.round(((s - 40) / 59.4) * 100);
      const tier = atTier(s);
      const el = document.createElement('div');
      try {
      el.className = 'eva02-atfield at-' + tier;
      const plate = (cls, inner) =>
        '<svg class="eva02-at-plate ' + cls + '" viewBox="-1.6 -1.6 3.2 3.2" aria-hidden="true">' + inner + '</svg>';
      const oct = '<polygon points="' + AT_OCTAGON + '"></polygon>';
      el.innerHTML =
        '<div class="eva02-at-shake">' +
          '<div class="eva02-at-flash"></div>' +
          '<div class="eva02-at-scene"><div class="eva02-at-ground">' +
            '<div class="eva02-at-mesh"></div>' +
            '<svg class="eva02-at-ripple" viewBox="-1 -1 2 2" aria-hidden="true">' +
              [0, 1, 2, 3, 4].map((k) => '<polygon class="r' + k + '" points="' + AT_OCTAGON + '"></polygon>').join('') +
            '</svg>' +
            AT_OCTAGON_V.map((v) => '<i class="eva02-at-edge" style="--vx:' + v[0] + ';--vy:' + v[1] + '"></i>').join('') +
            plate('p0', '<polygon class="w2" points="' + AT_OCTAGON + '"></polygon><polygon class="w1" points="' + AT_OCTAGON + '"></polygon><polygon class="w0" points="' + AT_OCTAGON + '"></polygon>') +
            plate('p3', oct) + plate('p1', oct) + plate('p2', oct) +
          '</div></div>' +
          '<div class="eva02-at-center">' +
            '<div class="eva02-atfield-text">A.T. FIELD</div>' +
            '<div class="eva02-at-en">ABSOLUTE TERROR FIELD · ' + (tier === 'full' ? '全展開' : '展開') + '</div>' +
            '<div class="eva02-at-sub">同步率 ' + s.toFixed(1) + '% · 強度 ' + power + '%</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(el);
      } catch (e) {
        evaToast('A.T. 立場展開失敗：' + (e && e.message ? e.message : String(e)), 6000);
        return;
      }
      const done = () => el.remove();
      // Child layers animate too and their events bubble: only our own end closes the overlay.
      el.addEventListener('animationend', (e) => { if (e.target === el) done(); });
      setTimeout(done, 2600);
    }

    /* ---------- パターンブルー ambient alert ---------- */
    function patternBlue(angel) {
      // Reduced motion: the ambient egg simply does not play; a real finding is still told.
      if (prefersReduced()) {
        if (angel) evaToast('使徒検知 · ' + angel.title, 6000);
        return;
      }
      const el = document.createElement('div');
      el.className = 'eva02-pattern-blue' + (angel ? ' eva02-pattern-angel' : '');
      el.innerHTML =
        '<div style="text-align:center">' +
          (angel
            ? '<div class="eva02-pattern-blue-text">警告 · パターン青 · 使徒検知</div>' +
              '<div class="eva02-pattern-blue-sub">MAGI SYSTEM · 異常檢知' + (angel.tool ? ' — ' + esc(angel.tool) : '') + '</div>' +
              '<div class="eva02-pattern-angel-title">' + esc(angel.title) + '</div>'
            : '<div class="eva02-pattern-blue-text">警告 · パターンブルー</div>' +
              '<div class="eva02-pattern-blue-sub">MAGI SYSTEM · 緑色信號標本檢知</div>') +
        '</div>';
      document.body.appendChild(el);
      const done = () => el.remove();
      // Child layers animate too and their events bubble: only our own end closes the overlay.
      el.addEventListener('animationend', (e) => { if (e.target === el) done(); });
      setTimeout(done, angel ? 4400 : 2400);
    }

    /* ---------- Boot cinematic (full/mini/off + PILOT auth + quotes) ---------- */
    const ASUKA_QUOTES = [
      '\u3042\u3093\u305f\u30d0\u30ab\u3041\uff01\uff1f',
      '\u79c1\u3092\u898b\u3066\uff01',
      '\u7dba\u9e97\u3067\u3057\u3087\uff1f',
      '\u3042\u3093\u305f\u3001\u6b7b\u306c\u3064\u3082\u308a\uff1f',
      '\u30d1\u30d5\u30a9\u30fc\u30de\u30f3\u30b9\uff16\uff10\uff05\uff1f\u7b11\u308f\u305b\u306a\u3044\u3067',
    ];
    function runBootCinematic() {
      const reduce = prefersReduced();
      const mode = loadBootMode();
      if (mode === 'off') return () => {};
      let booted = false;
      try { booted = sessionStorage.getItem('eva02-booted') === '1'; } catch (e) { /* storage off */ }
      const mini = booted || mode === 'mini';
      try { sessionStorage.setItem('eva02-booted', '1'); } catch (e) { /* ignore */ }
      const el = document.createElement('div');
      el.className = 'eva02-boot' + (mini ? ' eva02-boot-mini' : '');
      const pilot = (loadAI() && loadAI().pilot) || 'A10-PATTERN';
      const quote = ASUKA_QUOTES[Math.floor(Math.random() * ASUKA_QUOTES.length)];
      const lines = mini
        ? [
          'NERV // EVA-02 \u518d\u8d77\u52d5',
          'PILOT \u8ba4\u8bc1: ' + esc(pilot) + ' <span class="ok">OK</span>',
          'SYNC RATIO CHECK \u2014 ' + quote,
        ]
        : [
          'NERV // EVA-02 \u8d77\u52d5\u30b7\u30fc\u30b1\u30f3\u30b9',
          '\u4e3b\u96fb\u6e90\u6295\u5165 ................. <span class="ok">OK</span>',
          'PILOT \u8a8d\u8bc1: ' + esc(pilot) + ' <span class="ok">OK</span>',
          'LCL \u6ce8\u5165 ..................... <span class="ok">OK</span>',
        ];
      // Three staged pictures after the checks (full mode only).
      // The entry plug is the capsule itself: it slides in from the left, its nose disappears into
      // the neck socket, the lock ring turns, a ring of light bursts — ALL GREEN.
      const sockTicks = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
        .map((a) => '<line x1="300" y1="22" x2="300" y2="32" transform="rotate(' + a + ' 300 75)"></line>').join('');
      const plugScene =
        '<svg class="eva02-bs-svg" viewBox="0 0 420 150" aria-hidden="true">' +
          '<line class="rail" x1="24" y1="75" x2="396" y2="75"></line>' +
          '<path class="neck" d="M254 16 H372 M254 134 H372"></path>' +
          '<g class="plug">' +
            '<rect class="body" x="30" y="57" width="150" height="36" rx="18"></rect>' +
            '<rect class="window" x="50" y="66" width="34" height="18" rx="4"></rect>' +
            '<line x1="122" y1="59" x2="122" y2="91"></line><line x1="140" y1="59" x2="140" y2="91"></line>' +
          '</g>' +
          '<circle class="sock-outer" cx="300" cy="75" r="42"></circle>' +
          '<circle class="sock-inner" cx="300" cy="75" r="28"></circle>' +
          '<g class="sock-ticks">' + sockTicks + '</g>' +
          '<circle class="sock-lock" cx="300" cy="75" r="35"></circle>' +
          '<circle class="flash" cx="300" cy="75" r="44"></circle>' +
        '</svg>' +
        '<div class="eva02-bs-label">エントリープラグ挿入<span class="ok">装着完了</span><span class="ag">ALL GREEN</span></div>';
      // The nerve link as a signal: a thick spine, branches that light as the pulse passes them,
      // then the head bursts when the pulse arrives.
      const nerveY = [126, 110, 94, 78, 62];
      const nerveBranches = nerveY.map((y, k) => [-1, 1].map((side) => {
        const x = 210 + side * (62 - k * 3);
        return '<path class="branch" style="--k:' + k + '" d="M210 ' + y + ' L' + x + ' ' + (y - 24) + '"></path>' +
          '<circle class="node" style="--k:' + k + '" cx="' + x + '" cy="' + (y - 24) + '" r="4.5"></circle>';
      }).join('')).join('');
      const nerveScene =
        '<svg class="eva02-bs-svg" viewBox="0 0 420 150" aria-hidden="true">' +
          '<path class="trunk" d="M210 140 L210 38"></path>' +
          nerveBranches +
          '<circle class="head" cx="210" cy="26" r="13"></circle>' +
          '<circle class="core" cx="210" cy="26" r="5"></circle>' +
          '<circle class="pulse" cx="210" cy="140" r="7"></circle>' +
          '<circle class="burst" cx="210" cy="26" r="14"></circle>' +
        '</svg>' +
        '<div class="eva02-bs-label">神経接続<span class="ok">リンク確立</span></div>';
      const syncScene =
        '<div class="eva02-bs-sync-num"><span class="n">0.0</span>%</div>' +
        '<div class="eva02-bs-sync-bar"><i></i></div>' +
        '<div class="eva02-bs-label">SYNC RATIO \u00b7 \u30b7\u30f3\u30af\u30ed\u7387</div>' +
        '<div class="eva02-bs-final">EVA-02 \u8d77\u52d5</div>';
      el.innerHTML =
        '<div class="eva02-boot-crt"></div>' +
        '<div class="eva02-boot-lcl"></div>' +
        '<div class="eva02-boot-panel">' +
        '<div class="eva02-boot-title">EVA-02 \u00b7 \u5f10\u53f7\u6a5f \u8d77\u52d5</div>' +
        '<div class="eva02-boot-lines">' + lines.map((l, i) => '<div class="eva02-boot-line" style="--i:' + i + '">' + l + '</div>').join('') + '</div>' +
        (mini ? '' :
          '<div class="eva02-boot-stage">' +
            '<div class="eva02-boot-scene eva02-bs-plug">' + plugScene + '</div>' +
            '<div class="eva02-boot-scene eva02-bs-nerve">' + nerveScene + '</div>' +
            '<div class="eva02-boot-scene eva02-bs-sync">' + syncScene + '</div>' +
          '</div>') +
        '<div class="eva02-boot-stripes"></div>' +
        '</div>' +
        '<div class="eva02-boot-skip">CLICK TO SKIP</div>';
      const timers = [];
      const done = () => {
        timers.forEach(clearTimeout);
        el.remove();
      };
      if (!mini) {
        // The sync ratio counts up to the real value, read when the last picture starts
        // (by then the session's step count has usually been published).
        timers.push(setTimeout(() => {
          if (!el.isConnected) return;
          const target = syncFromSteps(hostStore.steps);
          const numEl = el.querySelector('.eva02-bs-sync .n');
          const bar = el.querySelector('.eva02-bs-sync-bar i');
          const t0 = performance.now();
          const DUR = 650;
          const tick = (now) => {
            if (!el.isConnected) return;
            const p = Math.min(1, (now - t0) / DUR);
            if (numEl) numEl.textContent = (target * (0.5 - Math.cos(Math.PI * p) / 2)).toFixed(1);
            if (bar) bar.style.width = (target * (0.5 - Math.cos(Math.PI * p) / 2)) + '%';
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, reduce ? 0 : 3400));
      }
      timers.push(setTimeout(done, reduce ? 700 : mini ? 1150 : 4900));
      const timer = timers[timers.length - 1];      el.addEventListener('click', done, { once: true });
      document.body.appendChild(el);
      return done;
    }

    const HIST_KEY = 'eva02-magi-history';
    function loadHistory() {
      try { return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); } catch (e) { return []; }
    }
    function saveHistory(entry) {
      const list = loadHistory().filter((x) => x.q !== entry.q);
      list.unshift(entry);
      try { localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 5))); } catch (e) { /* ignore */ }
      return list.slice(0, 5);
    }
    const LOG_KEY = 'eva02-magi-log';
    function loadLog() {
      try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (e) { return []; }
    }
    function saveLog(r) {
      const list = loadLog();
      list.unshift(r);
      try { localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 20))); } catch (e) { /* ignore */ }
    }
    function countUp(el, target, dur) {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(target * (0.5 - Math.cos(Math.PI * p) / 2));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    /* ---------- v7.1 · 會議録 viewer ---------- */
    function openLog() {
      const overlay = document.createElement('div');
      overlay.className = 'eva02-overlay';
      overlay.innerHTML =
        '<div class="eva02-magi-panel" role="dialog" aria-label="MAGI log">' +
        '<div class="eva02-magi-panel-head"><span>MAGI // \u4f1a\u8bae\u5f55</span><span class="eva02-head-r"><span class="eva02-log-clear" title="\u6e05\u7a7a\u8bb0\u5f55">\u6e05\u7a7a</span><span class="eva02-magi-close" title="\u5173\u95ed">\u00d7</span></span></div>' +
        '<div class="eva02-log-list"></div>' +
        '</div>';
      const list = overlay.querySelector('.eva02-log-list');
      const render = () => {
        const items = loadLog();
        if (!items.length) {
          list.innerHTML = '<div class="eva02-waiting">\u5c1a\u65e0\u4f1a\u8bae\u8bb0\u5f55</div>';
          return;
        }
        list.innerHTML = items.map((it) =>
          '<div class="eva02-log-item">' +
          '<div class="eva02-log-head"><span class="eva02-log-verdict eva02-verdict-' + it.tone + '">' + esc(it.verdict) + '</span>' +
          '<span class="eva02-log-meta">' + fmtTs(it.ts) + (it.mode ? ' \u00b7 ' + esc(it.mode) : '') + ' \u00b7 \u7efc\u5408 ' + it.avg + '</span></div>' +
          '<div class="eva02-log-q">' + esc(it.q) + '</div>' +
          '<div class="eva02-log-sages">' + (it.votes || []).map((v, ix) =>
            (SAGES[ix] ? SAGES[ix].name : '#' + ix) + ' ' + (STAMP_WORD[v] || VOTE_LABEL[v] || v) + (it.scores && it.scores[ix] != null ? ' ' + it.scores[ix] : '')
          ).join(' \u00b7 ') + '</div>' +
          '</div>'
        ).join('');
      };
      render();
      const done = () => {
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
      };
      const onKey = (e) => { if (e.key === 'Escape' && isTopOverlay(overlay)) done(); };
      const panel = overlay.querySelector('.eva02-magi-panel');
      overlay.addEventListener('click', (e) => {
        if (!e.target.isConnected) return;
        if (!panel.contains(e.target)) done();
      });
      overlay.querySelector('.eva02-magi-close').addEventListener('click', done);
      overlay.querySelector('.eva02-log-clear').addEventListener('click', () => {
        try { localStorage.removeItem(LOG_KEY); } catch (e) { /* ignore */ }
        render();
      });
      document.addEventListener('keydown', onKey, true);
      document.body.appendChild(overlay);
    }

    /* ---------- v8.3 · 每日特爆新聞 (deterministic daily NERV news) ---------- */
    const NEWS_ITEMS = [
      '便利店：戰鬥用應急食品全面補貨完畢',
      '氣象台：午後 30% 機率出現「圖案藍」級雷雨',
      '地鐵站：無人認領公事包已移交 NERV 檢查',
      '學界：補習班出席率暴跌，原因不明',
      '醫院：N2 地雷後遺症門診今日休診',
      '第二新東京市：避難演習最快紀錄 4 分 44 秒',
      '超市：即食麵銷量暴增 300%，民眾稱「以防萬一」',
      '電台：深夜巨大機械啟動聲，官方回應「是雷聲」',
    ];
    const NEWS_SPECIAL = [
      '本報記者深夜潛入 NERV 地下，拍到巨大白色機體一角；相關報道次日全數撤回，記者稱「我只是看到了未來」。',
      '有市民報告凌晨聽到巨大機械啟動聲，自衛隊回應「是雷聲」。隨後本市雷聲持續了 40 分鐘。',
      '街頭採訪「你支持人類補完計畫嗎？」——受訪者紛紛表示「聽不懂，但大受震撼」。',
    ];
    function openDailyNews() {
      const day = dayInfo(new Date());
      const h = fnv('news::' + day.ds);
      const pick = (pool, salt, n) => {
        const out = [];
        let cur = h ^ salt;
        for (let k = 0; k < pool.length * 3 && out.length < n; k++) {
          cur = Math.imul(cur, 16777619) >>> 0;
          const t = pool[(cur >>> 4) % pool.length];
          if (!out.includes(t)) out.push(t);
        }
        return out;
      };
      // Two layers: measured facts from this machine and session on top, fiction below (labelled).
      const sync = syncFromSteps(hostStore.steps);
      const batt = hostStore.battery || null;
      const quote = ASUKA_QUOTES[h % ASUKA_QUOTES.length];
      const items = pick(NEWS_ITEMS, 0x9e37, 2);
      const special = NEWS_SPECIAL[(h >>> 7) % NEWS_SPECIAL.length];
      const issue = (h % 900) + 100;
      const times = ['06:00', '09:14'];
      const measured = [
        ['SYNC', 'EVA-02 同步率 ' + sync.toFixed(1) + '% · 本會話 ' + hostStore.steps + ' 步'],
        ['LCL', '上下文占用 ' + (hostStore.ctx === null ? '—' : hostStore.ctx + '%') + ' · 狀態 ' + lclState(hostStore.ctx).word],
        ['PWR', batt
          ? '內部電源 ' + (Math.round(batt.level * 1000) / 10).toFixed(1) + '% · ' + (batt.charging ? '充電中' : '放電中')
          : '內部電源：此環境無電池 API'],
        ['LOG', 'MAGI 會議錄 ' + loadLog().length + ' 條 · 今日黃曆底分 ' + day.base],
      ];
      const overlay = document.createElement('div');
      overlay.className = 'eva02-overlay';
      overlay.innerHTML =
        '<div class="eva02-news-panel" role="dialog" aria-label="NERV daily news">' +
          '<div class="eva02-news-banner"><span>特報 · BREAKING NEWS</span><span class="eva02-news-meta">' + day.ds + ' · NERV DAILY 第 ' + issue + ' 號<span class="eva02-news-close" title="關閉">×</span></span></div>' +
          '<div class="eva02-news-stamp">特爆</div>' +
          '<div class="eva02-news-headline">EVA-02 同步率 ' + sync.toFixed(1) + '% · 駕駛員明日香：「' + quote + '」</div>' +
          '<div class="eva02-news-sec">實測快訊 · 來自本機與本會話</div>' +
          '<div class="eva02-news-list">' +
            measured.map((r) => '<div class="eva02-news-item is-real"><span class="t">' + r[0] + '</span><span>' + esc(r[1]) + '</span></div>').join('') +
          '</div>' +
          '<div class="eva02-news-sec is-fic">娛樂版 · 純屬虛構 · 隨日期變化</div>' +
          '<div class="eva02-news-list">' +
            items.map((t, i) => '<div class="eva02-news-item"><span class="t">' + times[i] + '</span><span>' + esc(t) + '</span></div>').join('') +
          '</div>' +
          '<div class="eva02-news-special"><b>特別報道</b> — ' + esc(special) + '</div>' +
          '<div class="eva02-news-foot">今日黃曆：' + day.gz + '日 · 宜 ' + day.yi.join('/') + ' · 忌 ' + day.ji.join('/') + '<br>NERV DAILY · 實測快訊為真實數據，其餘為娛樂內容</div>' +
        '</div>';
      const done = () => {
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
      };
      const onKey = (e) => { if (e.key === 'Escape' && isTopOverlay(overlay)) done(); };
      const panelEl = overlay.querySelector('.eva02-news-panel');
      overlay.addEventListener('click', (e) => {
        if (!e.target.isConnected) return;
        if (!panelEl.contains(e.target)) done();
      });
      overlay.querySelector('.eva02-news-close').addEventListener('click', done);
      document.addEventListener('keydown', onKey, true);
      document.body.appendChild(overlay);
    }

    /* ---------- Favicon: the tab fish becomes Asuka ---------- */
    function swapFavicon() {
      const prev = document.querySelector('link[rel~="icon"]');
      const link = prev || document.createElement('link');
      if (!prev) {
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      const original = prev ? prev.getAttribute('href') : null;
      link.type = 'image/svg+xml';
      link.href = 'data:image/svg+xml,' + encodeURIComponent(ASUKA_SVG);
      return () => {
        if (original !== null) link.setAttribute('href', original);
        else link.remove();
      };
    }

    /** Asuka brand mark injected into conversation.hero.brand.mark. (full standing pixel) */
    function AsukaMark(props) {
      const size = (props && props.height) || 84;             // height in px
      const width = Math.round(size * 28 / 52);
      return h('div', {
        className: props && props.className,
        style: { display: 'block', width: width, height: size },
        dangerouslySetInnerHTML: { __html: ASUKA_FULL_SVG.replace('<svg ', '<svg width="' + width + '" height="' + size + '" ') },
      });
    }

    /** LCL density chip: drifts around 96-99%, surges on AT/consult events. */
    /** LCL state word from context-window occupancy (what Harness reports as "NN%"). */
    function lclState(pct) {
      if (pct === null || pct === undefined) return { word: '靜穩', tone: 'idle' };
      if (pct < 50) return { word: '清澄', tone: 'clear' };
      if (pct < 75) return { word: '安定', tone: 'calm' };
      if (pct < 90) return { word: '混濁', tone: 'murky' };
      return { word: '限界', tone: 'limit' };
    }
    /** LCL chip: density = context-window occupancy (real); agitated while the agent works. */
    function LclChip() {
      const [snap, setSnap] = React.useState({ ctx: hostStore.ctx, working: hostStore.working });
      React.useEffect(() => {
        const read = () => setSnap((prev) => (
          prev.ctx === hostStore.ctx && prev.working === hostStore.working ? prev : { ctx: hostStore.ctx, working: hostStore.working }
        ));
        read();
        window.addEventListener('eva02-host', read);
        const id = setInterval(read, 2000);
        return () => { window.removeEventListener('eva02-host', read); clearInterval(id); };
      }, []);
      const st = lclState(snap.ctx);
      const title = st.tone === 'limit'
        ? '上下文已接近上限 — 建議執行 /compact 壓縮'
        : 'LCL 濃度 = 上下文窗口占用率（Harness 實測）';
      return h('span', { className: 'eva02-lcl-chip', 'data-tone': st.tone, 'data-working': snap.working ? 'true' : 'false', title },
        'LCL ' + st.word + (snap.ctx === null || snap.ctx === undefined ? '' : ' ' + snap.ctx + '%'));
    }

    /** Row 1: internal power (REAL battery link) + umbilical + sync + AT chip. */
    /** Row SESSION: mirrors harness session stats (parsed from hidden pills). */
    function EvaStatusRow() {
      const [simPwr, setSimPwr] = React.useState(100.0);
      const [batt, setBatt] = React.useState(undefined);
      React.useEffect(() => {
        const id = setInterval(() => {
          setSimPwr((prev) => (prev <= 97.4 ? 100.0 : Math.round((prev - 0.1) * 10) / 10));
        }, 1500);
        return () => clearInterval(id);
      }, []);
      React.useEffect(() => {
        let mounted = true;
        let battery = null;
        const update = () => {
          if (mounted && battery) {
            hostStore.battery = { level: battery.level, charging: battery.charging };
            setBatt({
              level: battery.level,
              charging: battery.charging,
              dischargingTime: battery.dischargingTime,
              chargingTime: battery.chargingTime,
            });
          }
        };
        if (typeof navigator.getBattery === 'function') {
          navigator.getBattery().then((b) => {
            if (!mounted) return;
            battery = b;
            update();
            b.addEventListener('levelchange', update);
            b.addEventListener('chargingchange', update);
            b.addEventListener('dischargingtimechange', update);
            b.addEventListener('chargingtimechange', update);
          }).catch(() => { if (mounted) setBatt(null); });
        } else {
          setBatt(null);
        }
        return () => {
          mounted = false;
          if (battery) {
            battery.removeEventListener('levelchange', update);
            battery.removeEventListener('chargingchange', update);
            battery.removeEventListener('dischargingtimechange', update);
            battery.removeEventListener('chargingtimechange', update);
          }
        };
      }, []);
      const real = !!batt;
      const level = real ? Math.round(batt.level * 1000) / 10 : simPwr;
      const capped = real && !batt.charging && level >= 79.5;
      const charging = real ? (batt.charging || capped) : level >= 100;
      const critical = real && !charging && level <= 20;
      const low = real ? (!charging && level < 95) : level < 100;
      const pwrTitle = real
        ? (critical
          ? '活動限界接近 — 請盡快接上電源'
          : capped
            ? '已達充電上限 · 定格保持（顯示為當前電量 level）'
            : charging
              ? '筆記本電池聯動 · 充電中'
              : '筆記本電池聯動 · 放電中')
        : '模擬電源（此環境無電池 API）';
      const umbText = real
        ? (capped
          ? '上限 80%'
          : charging
            ? '充電中'
            : critical
              ? '活動限界'
              : '內部電源')
        : (level < 100 ? '內部電源' : '接続');
      const fmtHMS = (s) => {
        const t = Math.floor(s);
        return Math.floor(t / 3600) + ':' + String(Math.floor((t % 3600) / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
      };
      const fmtMS = (s) => {
        const t = Math.floor(s);
        return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
      };
      let act = null;
      let actKind = 'discharge';
      if (real && !charging && isFinite(batt.dischargingTime) && batt.dischargingTime > 0) {
        act = fmtHMS(batt.dischargingTime);
      } else if (real && charging && !capped && isFinite(batt.chargingTime) && batt.chargingTime > 0) {
        act = fmtMS(batt.chargingTime);
        actKind = 'charge';
      }
      return h('div', { className: 'eva02-row', 'data-tab': 'STATUS' },
        h('span', {
          className: 'eva02-pwr',
          'data-low': low ? 'true' : 'false',
          'data-critical': critical ? 'true' : 'false',
          title: pwrTitle,
        },
          h('span', { className: 'eva02-pwr-led' }),
          h('span', { className: 'eva02-pwr-value' }, '內部電源 ' + level.toFixed(1) + '%'),
        ),
        h('span', {
          className: 'eva02-umb',
          'data-mode': charging && !critical ? 'cable' : 'battery',
        }, umbText),
        act ? h('span', {
          className: 'eva02-act',
          'data-kind': actKind,
        },
          actKind === 'charge' ? '滿充 ' : '活動時間 ',
          h('span', { className: 'eva02-led-num' }, act)) : null,
        h(LclChip, null),
      );
    }

    /** Row SESSION: mirrors harness session stats (parsed from hidden pills). */
    /** Row EVA-02: sync ratio (from this session's steps) + A.T. FIELD chip. */
    function EvaLinkRow() {
      const [steps, setSteps] = React.useState(hostStore.steps);
      const chipRef = React.useRef(null);
      const timerRef = React.useRef(null);
      const [atActive, setAtActive] = React.useState(false);
      React.useEffect(() => {
        const read = () => setSteps((prev) => (prev === hostStore.steps ? prev : hostStore.steps));
        read();
        window.addEventListener('eva02-host', read);
        const id = setInterval(read, 2500);
        return () => { window.removeEventListener('eva02-host', read); clearInterval(id); };
      }, []);
      React.useEffect(() => () => clearTimeout(timerRef.current), []);
      const sync = syncFromSteps(steps);
      const power = Math.round(((sync - 40) / 59.4) * 100);
      const handleAt = () => {
        deployATField(sync);
        const chip = chipRef.current;
        if (chip) {
          chip.classList.remove('eva02-at-pop');
          void chip.offsetWidth;
          chip.classList.add('eva02-at-pop');
        }
        setAtActive(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setAtActive(false), 2300);
      };
      return h('div', { className: 'eva02-row', 'data-tab': 'EVA-02' },
        h('span', { className: 'eva02-sync-unit' }, 'EVA-02'),
        h('span', { className: 'eva02-sync-kanji' }, '弐号機'),
        h('span', { className: 'eva02-sync-track', title: '同步率 = 99 − 59 × e^(−步數/120)，取自本會話步數（' + steps + ' 步）' },
          h('span', { className: 'eva02-sync-fill', style: { width: sync + '%' } })),
        h('span', { className: 'eva02-sync-value' }, sync.toFixed(1) + '%'),
        h('span', { className: 'eva02-sync-label' }, 'SYNC RATIO'),
        h('span', {
          className: 'eva02-chip eva02-at-chip' + (atActive ? ' eva02-at-active' : ''),
          ref: chipRef,
          onClick: handleAt,
          title: '展開 A.T. 立場 — 強度隨同步率變化（目前 ' + power + '%）',
        }, atActive ? '⬡ AT 展開中' : '⬡ A.T. FIELD'));
    }

    /** Row 2: MAGI console, clickable to open the consult panel. */
    function MagiRow() {
      const [phase, setPhase] = React.useState('brief');
      const [revealed, setRevealed] = React.useState(0);
      const [votes, setVotes] = React.useState(null);
      React.useEffect(() => {
        let tick = 0;
        const id = setInterval(() => {
          tick += 1;
          setPhase((prevPhase) => {
            if (prevPhase === 'brief') {
              if (tick % 2 === 0) {
                setVotes(AMBIENT_VOTES());
                setRevealed(0);
                return 'vote';
              }
              return 'brief';
            }
            if (prevPhase === 'vote') {
              setRevealed((r) => {
                const next = r + 1;
                if (next >= SAGES.length) setPhase('verdict');
                return next;
              });
              return 'vote';
            }
            if (tick % 8 === 0) return 'brief';
            return 'verdict';
          });
        }, 1100);
        return () => clearInterval(id);
      }, []);
      const settled = phase === 'verdict' && votes;
      const verdict = settled ? verdictOf(votes) : null;
      const heading = phase === 'brief'
        ? 'MAGI\u30fb\u5be9\u8b70'
        : phase === 'vote'
          ? 'MAGI\u30fb\u6295\u7968'
          : 'MAGI\u30fb\u6c7a\u8b70';
      return h('div', {
        className: 'eva02-row eva02-magi-row',
        'data-tab': 'MAGI',
        onClick: () => openMagiConsult(),
        title: 'MAGI SYSTEM \u00b7 \u4e09\u8ce2\u8005 \u2014 \u70b9\u51fb\u5411 MAGI \u63d0\u95ee',
      },
        h('span', { className: 'eva02-magi-title' }, heading),
        SAGES.map((sage, i) => h('span', { className: 'eva02-sage', key: sage.name },
          h('span', {
            className: 'eva02-sage-dot',
            'data-vote': votes && i < revealed ? votes[i] : 'none',
          }),
          h('span', {
            className: 'eva02-sage-name',
            style: { color: SAGE_COLORS[sage.name], opacity: 0.8 },
            title: sage.name === 'MELCHIOR-1'
              ? '\u79d1\u5b66\u8005\u306e\u610f\u898b'
              : sage.name === 'BALTHASAR-2'
                ? '\u52b4\u4f5c\u8005\u306e\u610f\u898b'
                : '\u5a66\u4eba\u306e\u610f\u898b',
          }, SAGE_DOCK[sage.name] || sage.name),
          h('span', { className: 'eva02-sage-role' }, sage.role),
        )),
        h('span', {
          className: 'eva02-magi-verdict ' + (settled ? 'eva02-verdict-' + verdict.tone : 'eva02-verdict-hold'),
        }, settled ? (verdict.tone === 'ok' ? 'APPROVED' : verdict.tone === 'deny' ? 'DENIED' : 'PENDING') : '\u5be9\u8b70\u4e2d'),
        h('span', {
          className: 'eva02-chip eva02-consult-chip',
          title: 'MAGI \u6703\u8b70 \u2014 \u8f93\u5165\u6703\u8bae\u8bae\u9898\u4ea4\u4e09\u8d24\u8005\u5ba1\u8bae',
        }, 'MAGI \u6703\u8b70'),
      );
    }

    /** Dock: both rows permanently, no mode switching. */

    /* ---------- MAGI stage: three modules in a triangle ---------- */
    /** Review order and labels of the triad, as on the anime screen (2 top, 3 left, 1 right). */
    const REVIEW_ORDER = ['BALTHASAR-2', 'CASPER-3', 'MELCHIOR-1'];
    const SAGE_NO = { 'MELCHIOR-1': '1', 'BALTHASAR-2': '2', 'CASPER-3': '3' };
    const SAGE_SHORT = { 'MELCHIOR-1': 'MELCHIOR', 'BALTHASAR-2': 'BALTHASAR', 'CASPER-3': 'CASPER' };
    const STAMP_WORD = { for: '承認', against: '否定', abstain: '留保' };
    function stageHTML() {
      const mod = (name, pos) =>
        '<div class="eva02-mod pos-' + pos + '" data-sage="' + name + '" data-vote="none" style="--i:' + REVIEW_ORDER.indexOf(name) + '">' +
          '<div class="eva02-mod-fill"></div>' +
          '<div class="eva02-mod-num">' + SAGE_NO[name] + '</div>' +
          '<div class="eva02-mod-name">' + SAGE_SHORT[name] + '</div>' +
        '</div>';
      const info = (name) =>
        '<div class="eva02-info-item" data-sage="' + name + '">' +
          '<div class="eva02-tower-meta">' +
            '<span class="eva02-sage-dot" data-vote="none"></span>' +
            '<span class="eva02-tower-vote" data-vote="none">審議中</span>' +
            '<span class="eva02-scorebar"><i></i></span>' +
            '<span class="eva02-score-num">--</span>' +
          '</div>' +
          '<div class="eva02-tower-reason">審議中 …</div>' +
        '</div>';
      return '<div class="eva02-stage">' +
          '<svg class="eva02-links" viewBox="0 0 604 312" preserveAspectRatio="none" aria-hidden="true">' +
            '<line x1="247" y1="121" x2="194" y2="205"></line>' +
            '<line x1="357" y1="121" x2="410" y2="205"></line>' +
            '<line x1="228" y1="262" x2="376" y2="262"></line>' +
          '</svg>' +
          '<div class="eva02-core">MAGI</div>' +
          mod('BALTHASAR-2', 'top') + mod('CASPER-3', 'bl') + mod('MELCHIOR-1', 'br') +
        '</div>' +
        '<div class="eva02-info">' + info('CASPER-3') + info('BALTHASAR-2') + info('MELCHIOR-1') + '</div>';
    }
    function almanacHTML(day) {
      return '<div class="eva02-almanac">' +
        '<span><b>今日黃曆</b> ' + day.ds + ' · ' + day.gz + '日</span>' +
        '<span>基礎運勢 <b>' + day.base + '</b></span>' +
        '<span class="yi">宜 ' + day.yi.join('·') + '</span>' +
        '<span class="ji">忌 ' + day.ji.join('·') + '</span>' +
        '<span>吉時 ' + day.hours.join('時·') + '時</span>' +
        '<span>幸運數 ' + day.num + ' · 幸運色 ' + day.color + '</span>' +
        '</div>';
    }
    /* ---------- MAGI beeps (reference: 2200Hz pulses while voting, 2000Hz 承認 / 3400Hz 否定) ---------- */
    let audio = null;
    let beepNodes = null;
    function soundOn() {
      try { return localStorage.getItem('eva02-sound') !== 'off'; } catch (e) { return true; }
    }
    /** Must be called from a user gesture (the 決議 click); returns null when audio is unavailable. */
    function audioCtx() {
      try {
        if (!audio) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          audio = new AC();
        }
        if (audio.state === 'suspended') audio.resume();
        return audio;
      } catch (e) { return null; }
    }
    function startBeep() {
      if (!soundOn()) return;
      const ctx = audioCtx();
      if (!ctx) return;
      stopBeep();
      try {
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.value = 2200;
        const gate = ctx.createGain();
        gate.gain.value = 0.03;
        const pulse = ctx.createOscillator();
        pulse.type = 'square';
        pulse.frequency.value = 10;
        const depth = ctx.createGain();
        depth.gain.value = 0.03;
        pulse.connect(depth);
        depth.connect(gate.gain);
        osc.connect(gate);
        gate.connect(ctx.destination);
        osc.start();
        pulse.start();
        beepNodes = { osc, pulse, gate };
      } catch (e) {
        beepNodes = null;
      }
    }
    /** Stops the voting beep; with a verdict tone also plays the short result note. */
    function stopBeep(tone) {
      const ctx = audio;
      if (beepNodes) {
        const nodes = beepNodes;
        beepNodes = null;
        try {
          const t = ctx.currentTime;
          nodes.gate.gain.cancelScheduledValues(t);
          nodes.gate.gain.setTargetAtTime(0, t, 0.005);
          nodes.osc.stop(t + 0.05);
          nodes.pulse.stop(t + 0.05);
        } catch (e) { /* ignore */ }
      }
      if (!tone || !ctx || !soundOn()) return;
      try {
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.value = tone === 'deny' ? 3400 : 2000;
        const gain = ctx.createGain();
        const t = ctx.currentTime;
        gain.gain.value = 0;
        gain.gain.setTargetAtTime(0.05, t, 0.005);
        gain.gain.setTargetAtTime(0, t + 0.5, 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.8);
      } catch (e) { /* ignore */ }
    }

    function redSurge() {
      const s = document.createElement('div');
      s.className = 'eva02-surge';
      document.body.appendChild(s);
      const end = () => s.remove();
      s.addEventListener('animationend', end, { once: true });
      setTimeout(end, 600);
    }

    /* ---------- MAGI 質問/解決 panel ---------- */
    function openMagiConsult() {
      const day = dayInfo(new Date());
      const overlay = document.createElement('div');
      overlay.className = 'eva02-overlay';
      overlay.innerHTML =
        '<div class="eva02-magi-panel" role="dialog" aria-label="MAGI consult">' +
          '<div class="eva02-titlebar">' +
            '<span class="eva02-titlebar-l"><span>MAGI SYSTEM // 三賢者會議</span><span class="eva02-ai-badge"></span></span>' +
            '<span class="eva02-titlebar-r">' +
              '<span class="eva02-sound" title="決議音效 開/關"></span>' +
              '<span class="eva02-gear" title="AI 接入設定">⚙</span>' +
              '<span class="eva02-magi-close" title="關閉">×</span>' +
            '</span>' +
          '</div>' +
          '<div class="eva02-headstrip">' +
            '<div class="eva02-hs-col">' +
              '<span class="eva02-badge eva02-badge-q">提訴</span>' +
              '<div class="eva02-codeblock">CODE : 132<br>FILE : MAGI_SYS<br>EXTENTION : 2048<br>EX_MODE : ON<br>PRIORITY : A</div>' +
            '</div>' +
            '<div class="eva02-hs-col eva02-hs-right">' +
              '<span class="eva02-badge eva02-badge-q">決議</span>' +
              '<div class="eva02-hs-controls">' +
                '<span class="eva02-status" data-tone="pending"><small>STANDBY</small><b>待命</b></span>' +
                '<span class="eva02-badge eva02-badge-i" title="每日特爆新聞">情報</span>' +
                '<span class="eva02-badge eva02-badge-t" title="執行全機診斷">定期檢診</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          almanacHTML(day) +
          '<div class="eva02-magi-div"><span>MAGI</span></div>' +
          '<div class="eva02-magi-qrow">' +
            '<input class="eva02-magi-input" maxlength="120" placeholder="輸入會議議題，例如：今天適合重構嗎？">' +
            '<button class="eva02-magi-go" type="button">審議</button>' +
          '</div>' +
          '<div class="eva02-magi-result"><div class="eva02-waiting">輸入議題後按審議 — 三賢者待命中…</div></div>' +
          '<div class="eva02-ainote">※ NERV 娛樂演出 · 黃曆邏輯，隨日期與時辰變化</div>' +
        '</div>';
      const panel = overlay.querySelector('.eva02-magi-panel');
      const input = overlay.querySelector('.eva02-magi-input');
      const result = overlay.querySelector('.eva02-magi-result');
      const statusEl = overlay.querySelector('.eva02-status');
      let runSeq = 0;
      const setStatus = (tone, small, big) => {
        statusEl.setAttribute('data-tone', tone);
        statusEl.innerHTML = '<small>' + small + '</small><b>' + big + '</b>';
      };
      const badgeAI = overlay.querySelector('.eva02-ai-badge');

      const onKey = (e) => { if (e.key === 'Escape' && isTopOverlay(overlay)) done(); };
      const done = () => {
        stopBeep();
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
      };
      // Only a click on the backdrop itself closes the panel.
      overlay.addEventListener('click', (e) => { if (e.target === overlay) done(); });
      overlay.querySelector('.eva02-magi-close').addEventListener('click', done);
      const soundEl = overlay.querySelector('.eva02-sound');
      const refreshSound = () => { soundEl.textContent = soundOn() ? '♪ ON' : '♪ OFF'; };
      refreshSound();
      soundEl.addEventListener('click', () => {
        try { localStorage.setItem('eva02-sound', soundOn() ? 'off' : 'on'); } catch (e) { /* ignore */ }
        if (!soundOn()) stopBeep();
        refreshSound();
      });
      document.addEventListener('keydown', onKey, true);
      document.body.appendChild(overlay);
      input.focus();

      const refreshBadge = () => {
        const r = resolveAI();
        if (!r) { badgeAI.textContent = '○ 黃曆模式（已斷開 AI）'; return; }
        if (r.isDefault) { badgeAI.textContent = '◉ AI · 預設 laya'; return; }
        let n = 0;
        SAGES.forEach((s) => {
          const c = r.sages && r.sages[s.name];
          if (c && c.endpoint && c.model) n++;
        });
        badgeAI.textContent = n ? '◉ AI · ' + n + '/3 賢者在線' : '○ 黃曆模式';
      };
      refreshBadge();

      overlay.querySelector('.eva02-gear').addEventListener('click', () => {
        let form = overlay.querySelector('.eva02-aiform');
        if (form) { form.remove(); return; }
        const cur = resolveAI() || { pilot: '', sages: {} };
        const cfgOf = (name) => {
          const c = cur.sages && cur.sages[name];
          return (c && (c.endpoint || c.model || c.key)) ? c : DEFAULT_AI;
        };
        form = document.createElement('div');
        form.className = 'eva02-aiform';
        form.innerHTML =
          '<div class="eva02-aiform-title">MAGI × AI · 三賢者獨立對接（OpenAI 相容）</div>' +
          SAGES.map((s) => {
            const c = cfgOf(s.name);
            return '<div class="eva02-sagecfg"><b>' + (SAGE_DISPLAY[s.name] || s.name) + ' · ' + s.role + '</b>' +
              '<input class="eva02-aiinput" data-sage="' + s.name + '" data-k="endpoint" placeholder="介面位址，如 http://127.0.0.1:8000/v1" value="' + esc(c.endpoint || '') + '">' +
              '<input class="eva02-aiinput" data-sage="' + s.name + '" data-k="model" placeholder="模型名，如 laya" value="' + esc(c.model || '') + '">' +
              '<input class="eva02-aiinput" data-sage="' + s.name + '" data-k="key" type="password" placeholder="API Key（本地服務可留空）" value="' + esc(c.key || '') + '">' +
              '</div>';
          }).join('') +
          '<input class="eva02-aiinput" data-k="pilot" placeholder="駕駛員名（開機 PILOT 認證用）" value="' + esc(cur.pilot || '') + '">' +
          '<select class="eva02-aiinput" data-k="motion">' +
            MOTION_OPTIONS.map((o) =>
              '<option value="' + o[0] + '"' + (loadMotion() === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
          '</select>' +
          '<select class="eva02-aiinput" data-k="boot">' +
            [['full', '開機動畫 · 完整起動序列'], ['mini', '開機動畫 · 快速閃現'], ['off', '開機動畫 · 關閉']].map((o) =>
              '<option value="' + o[0] + '"' + (loadBootMode() === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
          '</select>' +
          '<label class="eva02-aicheck"><input type="checkbox" data-flag="injectAlmanac"' + (cur.injectAlmanac !== false ? ' checked' : '') + '> 今日黃曆資訊注入審議提示</label>' +
          '<label class="eva02-aicheck"><input type="checkbox" data-flag="injectLog"' + (cur.injectLog !== false ? ' checked' : '') + '> 會議錄歷史注入審議提示</label>' +
          '<div class="eva02-aibtns">' +
            '<button class="eva02-ai-save" type="button">儲存並啟用</button>' +
            '<button class="eva02-ai-log" type="button">會議錄</button>' +
            '<button class="eva02-ai-off" type="button">全部斷開，回黃曆</button>' +
          '</div>' +
          '<div class="eva02-ainote">已預填本地 laya 端點（http://127.0.0.1:8000/v1），後續換模型直接改欄位儲存即可；金鑰僅存瀏覽器本地</div>' +
          '<div class="eva02-ainote">動態效果：跟隨系統時，若系統開啟「減少動態效果」，AT 立場展開、開機動畫、LCL 氣泡與閃爍都不播放。' +
            (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? '目前系統設定為開啟。' : '目前系統設定為關閉。') + '</div>';
        panel.insertBefore(form, overlay.querySelector('.eva02-almanac'));
        form.querySelector('.eva02-ai-save').addEventListener('click', () => {
          const sages = {};
          const values = {};
          const flags = {};
          let boot = null;
          let partial = false;
          form.querySelectorAll('[data-sage]').forEach((el) => {
            const s = el.getAttribute('data-sage');
            sages[s] = sages[s] || { endpoint: '', model: '', key: '' };
            sages[s][el.getAttribute('data-k')] = el.value.trim();
          });
          SAGES.forEach((s) => {
            const c = sages[s.name];
            if (c && ((c.endpoint && !c.model) || (!c.endpoint && c.model))) partial = true;
          });
          if (partial) {
            form.querySelector('.eva02-ainote').textContent = '介面位址與模型名需成對填寫';
            return;
          }
          form.querySelectorAll('[data-k]:not([data-sage])').forEach((el) => {
            const k = el.getAttribute('data-k');
            if (k === 'boot') boot = el.value;
            else values[k] = el.value.trim();
          });
          form.querySelectorAll('[data-flag]').forEach((el) => { flags[el.getAttribute('data-flag')] = el.checked; });
          if (boot) { try { localStorage.setItem(BOOT_KEY, boot); } catch (e) { /* ignore */ } }
          if (values.motion) saveMotion(values.motion);
          saveAI({ pilot: values.pilot || '', sages, injectAlmanac: flags.injectAlmanac !== false, injectLog: flags.injectLog !== false });
          refreshBadge();
          form.remove();
        });
        form.querySelector('.eva02-ai-log').addEventListener('click', () => openLog());
        form.querySelector('.eva02-ai-off').addEventListener('click', () => {
          saveAI({ off: true, pilot: (loadAI() || {}).pilot || '', sages: {} });
          refreshBadge();
          form.remove();
        });
      });

      // 定期檢診: full-system diagnostic run
      const teikei = overlay.querySelector('.eva02-badge-t');
      let diagBusy = false;
      teikei.addEventListener('click', () => {
        if (diagBusy) return;
        diagBusy = true;
        teikei.setAttribute('data-busy', 'true');
        let box = overlay.querySelector('.eva02-diag');
        if (!box) {
          box = document.createElement('div');
          box.className = 'eva02-diag';
          panel.insertBefore(box, overlay.querySelector('.eva02-almanac'));
        }
        box.innerHTML = '';
        const pilot = (loadAI() && loadAI().pilot) || 'A10-PATTERN';
        const glitch = Math.random() < 0.12;
        const lines = [
          '啟動檢查 : MAGI 全體…連接 <b class="ok">OK</b>',
          'SYSTEM CHECK : MELCHIOR-1 … <b class="ok">OK</b>',
          'SYSTEM CHECK : BALTHASAR-2 … <b class="ok">OK</b>',
          'SYSTEM CHECK : CASPER-3 … <b class="ok">OK</b>',
          'A10 充電 (' + esc(pilot) + ') … <b class="ok">OK</b>',
          glitch ? '模式分析 … <span class="warn">微弱訊號檢出 → 自動修復</span>' : '模式分析 … <b class="ok">OK</b>',
          '定期檢診 : EXT 2048 … 完了',
        ];
        lines.forEach((l, i) => setTimeout(() => {
          if (!box.isConnected) return;
          box.insertAdjacentHTML('beforeend', '<div class="eva02-diag-line">' + l + '</div>');
          box.scrollTop = box.scrollHeight;
        }, 240 * i + 120));
        const total = 240 * lines.length + 420;
        setTimeout(() => {
          if (!box.isConnected) return;
          box.insertAdjacentHTML('beforeend', '<div class="eva02-allgreen">ALL GREEN · 終了</div>');
        }, total);
        setTimeout(() => {
          diagBusy = false;
          teikei.setAttribute('data-busy', 'false');
        }, total + 3000);
      });
      overlay.querySelector('.eva02-badge-i').addEventListener('click', () => openDailyNews());

      // Fill the existing stage in place: blocks take their vote colour, then the verdict lands.
      const fill = (q, d, metaHtml, mode) => {
        const stage = result.querySelector('.eva02-stage');
        stopBeep(stage ? d.verdict.tone : null);
        if (!stage) return;
        const tone = d.verdict.tone;
        const unanimous = tone === 'ok' && d.votes.every((v) => v === 'for');
        stage.classList.add('is-voted');
        REVIEW_ORDER.forEach((name, k) => setTimeout(() => {
          const si = SAGES.findIndex((s) => s.name === name);
          if (si < 0) return;
          const vote = d.votes[si];
          const score = d.scores[si];
          const mod = stage.querySelector('.eva02-mod[data-sage="' + name + '"]');
          if (mod) {
            mod.classList.add('is-voted');
            mod.setAttribute('data-vote', vote);
            // a machine that could not reach its model and fell back is the "problem" case
            const fellBack = mode === '降級' || (mode === 'AI' && Array.isArray(d.aiSages) && !d.aiSages.includes(name));
            if (fellBack) {
              mod.setAttribute('data-link', 'degraded');
              const tag = document.createElement('span');
              tag.className = 'eva02-mod-tag';
              tag.textContent = '黃曆';
              // the tag floats at the block's top-right; in the DOM it stays ahead of the name
              mod.insertBefore(tag, mod.querySelector('.eva02-mod-num'));
            }
            // "BALTHASAR·2": prefix the number with the dot and move it after the name
            const numEl = mod.querySelector('.eva02-mod-num');
            if (numEl && numEl.textContent.indexOf('·') < 0) {
              numEl.textContent = '·' + numEl.textContent;
              mod.appendChild(numEl);
            }
          }
          const info = result.querySelector('.eva02-info-item[data-sage="' + name + '"]');
          if (!info) return;
          const dot = info.querySelector('.eva02-sage-dot');
          if (dot) dot.setAttribute('data-vote', vote);
          const voteEl = info.querySelector('.eva02-tower-vote');
          if (voteEl) {
            voteEl.textContent = STAMP_WORD[vote] || vote;
            voteEl.setAttribute('data-vote', vote);
          }
          const bar = info.querySelector('.eva02-scorebar i');
          if (bar) requestAnimationFrame(() => { bar.style.width = score + '%'; });
          const num = info.querySelector('.eva02-score-num');
          if (num) countUp(num, score, 850);
          const reason = info.querySelector('.eva02-tower-reason');
          if (reason) {
            reason.textContent = d.reasons[si];
            reason.classList.add('is-done');
          }
        }, 220 * k));
        setTimeout(() => {
          if (!stage.isConnected) return;
          result.insertAdjacentHTML('beforeend',
            metaHtml +
            '<div class="eva02-delib">' +
              '<div class="eva02-delib-link">DIRECT LINK CONNECTION: <b>MAGI 01</b><br>ACCESS MODE: <b>SUPERUSER</b></div>' +
              '<div class="eva02-delib-res">RESULT OF THE DELIBERATION<br>MOTION:' + esc(q.slice(0, 16)).toUpperCase() + '</div>' +
            '</div>' +
            '<div class="eva02-banner eva02-banner-' + tone + '" data-vote="' + (unanimous ? 'unanimous' : tone) + '">' +
              'MAGI 決議 · ' + d.verdict.text + ' · 綜合 ' + d.avg + '</div>');
          const today = d.day ? d.day.ds : new Date().toISOString().slice(0, 10);
          saveHistory({ q, avg: d.avg, t: today });
          saveLog({ q, avg: d.avg, tone, verdict: d.verdict.text, votes: d.votes, scores: d.scores, reasons: d.reasons, mode: mode || '', ts: Date.now() });
          const hist = loadHistory();
          if (hist.length) {
            result.insertAdjacentHTML('beforeend', '<div class="eva02-hist">' + hist.map((x, i) =>
              '<span class="eva02-hist-chip" data-i="' + i + '" title="重新決議">' +
              esc(x.q.slice(0, 16)) + (x.q.length > 16 ? '…' : '') + ' ' + x.avg + '</span>').join('') + '</div>');
            result.querySelectorAll('.eva02-hist-chip').forEach((chip) => chip.addEventListener('click', (e) => {
              e.stopPropagation();
              const item = hist[Number(chip.getAttribute('data-i'))];
              if (item) run(item.q);
            }));
          }
          setStatus(...statusFor(tone, unanimous));
          panel.setAttribute('data-verdict', tone);
          // The A.T. Field belongs to the dock chip and to the agent starting work — not to a verdict.
          if (tone === 'deny') redSurge();
        }, 220 * REVIEW_ORDER.length + 700);
      };

      const run = (preset) => {
        const q = String(preset !== undefined ? preset : input.value).trim();
        if (!q) {
          input.focus();
          return;
        }
        input.value = q;
        result.innerHTML = '<div class="eva02-magi-qshow">Q: ' + esc(q) + '</div>' + stageHTML();
        // 審議中: every machine is active and flickering (CSS, see .eva02-mod) until the result
        // arrives. The beep starts here — this click is the gesture.
        setStatus('voting', 'NOW', '審議中');
        panel.setAttribute('data-verdict', '');
        const seq = ++runSeq;
        const stageEl = result.querySelector('.eva02-stage');
        startBeep();
        // Safety net: never leave the beep running if no result ever arrives.
        setTimeout(() => {
          if (seq === runSeq && stageEl.isConnected && !stageEl.classList.contains('is-voted')) stopBeep(null);
                }, 25000);
        const aiCfg = resolveAI();
        const aiOn = !!aiCfg && SAGES.some((s) => {
          const c = aiCfg.sages && aiCfg.sages[s.name];
          return !!(c && c.endpoint && c.model);
        });
        if (aiOn) {
          Promise.all([aiDeliberateAll(q, aiCfg), new Promise((res) => setTimeout(res, 1500))]).then(([d]) => {
            const parts = ['AI LINK · ' + d.aiSages.length + '/3 賢者在線'];
            if (aiCfg.isDefault) parts.push('預設 laya');
            if (d.usedAlmanac) parts.push('黃曆已注入');
            if (d.usedLog) parts.push('會議錄已注入');
            if (d.degraded) parts.push('<span style="color:rgb(239,68,68)">' + (d.aiSages.length ? '部分賢者降級黃曆' : '全員賢者降級黃曆') + '</span>');
            fill(q, d, '<div class="eva02-meta">' + parts.join(' · ') + '</div>', 'AI');
          }).catch(() => {
            const d = deliberate(q);
            fill(q, d, '<div class="eva02-meta"><span style="color:rgb(239,68,68)">AI LINK OFFLINE · 已降級</span> · 黃曆推演 · ' + d.cat.label + '</div>', '降級');
          });
          return;
        }
        setTimeout(() => {
          const d = deliberate(q);
          const catNote = '檢知分類：<b>' + d.cat.label + '</b>' +
            (d.luckyHour ? ' · 現為吉時 <b style="color:rgb(74,222,128)">+8</b>' : '') +
            (d.overtime ? ' · <span style="color:rgb(239,68,68)">⚠ 檢知加班/熬夜詞根</span>' : '');
          fill(q, d, '<div class="eva02-meta">' + catNote + ' · 綜合評分 <b>' + d.avg + '</b>/100</div>', '黃曆');
        }, 1250);
      };
      overlay.querySelector('.eva02-magi-go').addEventListener('click', () => run());
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
    }

    /* ---------- "Apostle detected": watch the eva02Angels projection ---------- */
    const FIRST_SEEN_FRESH_MS = 30000;
    /** Silent error boundary: a problem in the watch must never show up in the dock. */
    class AngelBoundary extends React.Component {
      constructor(props) { super(props); this.state = { err: null }; }
      static getDerivedStateFromError(err) { return { err }; }
      componentDidCatch(err) { console.error('[eva02] angel watch failed:', err); }
      render() { return this.state.err ? null : this.props.children; }
    }
    /**
     * Reads the Host-published `eva02Angels` view through the slot's standard
     * `useProjection` prop and announces every new finding once.
     */
    function AngelWatch(props) {
      const useProjection = props && props.useProjection;
      // Called on every render, as hooks must be. Undefined while the Host half is not active.
      const view = typeof useProjection === 'function' ? useProjection('eva02Angels') : undefined;
      const hit = view && view.last ? view.last : null;
      const hitId = hit ? hit.id : 0;
      const seen = React.useRef(null);
      React.useEffect(() => {
        if (!hit || seen.current === hit.id) return;
        const first = seen.current === null;
        seen.current = hit.id;
        // The first value usually comes from the log when the page loads: old news is not announced again.
        if (first && Date.now() - hit.time > FIRST_SEEN_FRESH_MS) return;
        if (hit.kind === 'fixed') evaToast('使徒殲滅 · 戰果確認 — ' + hit.title, 5200);
        else patternBlue(hit);
      }, [hitId]);
      return null;
    }

    /* ---------- dock: three rows, each isolated by an error boundary ---------- */
    class EvaBoundary extends React.Component {
      constructor(props) { super(props); this.state = { err: null }; }
      static getDerivedStateFromError(err) { return { err }; }
      componentDidCatch(err) {
        console.error('[eva02] dock row "' + (this.props && this.props.label) + '" failed:', err);
      }
      render() {
        if (this.state.err) {
          return h('div', { className: 'eva02-row', 'data-tab': this.props.label, style: { color: 'rgb(255, 64, 48)' } },
            'EVA-02 UI ERROR · ' + String(this.state.err.message || this.state.err));
        }
        return this.props.children;
      }
    }
    function StatusDock(props) {
      return h('div', { className: 'eva02-dock' },
        h(AngelBoundary, null, h(AngelWatch, { useProjection: props && props.useProjection })),
        h(EvaBoundary, { label: 'STATUS' }, h(EvaStatusRow, null)),
        h(EvaBoundary, { label: 'EVA-02' }, h(EvaLinkRow, null)),
        h(EvaBoundary, { label: 'MAGI' }, h(MagiRow, null)));
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        console.info('[eva02] v10 apply start');
        const onReady = (fn) => {
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
          else fn();
        };
        // Every step is isolated: one failing step must not take down the others.
        const step = (name, fn) => {
          try { fn(); } catch (e) { console.error('[eva02] step "' + name + '" failed:', e); }
        };

        step('motion', () => ctx.effect(() => {
          syncMotionClass();
          const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
          const onChange = () => syncMotionClass();
          if (mq && mq.addEventListener) mq.addEventListener('change', onChange);
          return () => {
            if (mq && mq.removeEventListener) mq.removeEventListener('change', onChange);
            try { document.documentElement.classList.remove('eva02-reduced'); } catch (e) { /* ignore */ }
          };
        }));

        step('theme', () => ctx.effect(() => {
          const style = document.createElement('style');
          style.id = 'eva02-asuka-theme';
          style.textContent = THEME_CSS;
          onReady(() => document.head.appendChild(style));
          document.documentElement.setAttribute('data-eva2', 'engaged');
          return () => {
            style.remove();
            document.documentElement.removeAttribute('data-eva2');
          };
        }));

        step('boot', () => ctx.effect(() => {
          let dispose = () => {};
          onReady(() => { dispose = runBootCinematic() || (() => {}); });
          return () => dispose();
        }));

        step('pattern-blue', () => ctx.effect(() => {
          let timer;
          const schedule = (ms) => {
            timer = setTimeout(() => {
              if (Math.random() < 0.5) patternBlue();
              schedule(240000 + Math.random() * 300000);
            }, ms);
          };
          schedule(180000 + Math.random() * 120000);
          return () => clearTimeout(timer);
        }));

        step('favicon', () => ctx.effect(() => {
          let dispose = () => {};
          onReady(() => { dispose = swapFavicon(); });
          return () => dispose();
        }));

        step('ambient', () => ctx.effect(() => {
          let remove = () => {};
          const onDeploy = () => {
            const lcl = document.querySelector('.eva02-lcl');
            if (!lcl) return;
            lcl.classList.add('eva02-lcl-surge');
            setTimeout(() => lcl.classList.remove('eva02-lcl-surge'), 2000);
          };
          window.addEventListener('eva02-at-deploy', onDeploy);
          onReady(() => {
            const lcl = document.createElement('div');
            lcl.className = 'eva02-lcl';
            for (let i = 0; i < 6; i++) {
              const b = document.createElement('span');
              b.className = 'eva02-lcl-b';
              b.style.left = (8 + i * 15) + '%';
              b.style.animationDelay = (i * 3.2) + 's';
              b.style.animationDuration = (12 + i * 2.5) + 's';
              lcl.appendChild(b);
            }
            const wm = document.createElement('div');
            wm.className = 'eva02-watermark';
            wm.innerHTML = '<span class="jp">特務機関</span><span class="en">NERV</span>';
            document.body.appendChild(lcl);
            document.body.appendChild(wm);
            remove = () => { lcl.remove(); wm.remove(); };
          });
          return () => {
            window.removeEventListener('eva02-at-deploy', onDeploy);
            remove();
          };
        }));

        /** An editor the user can actually type in right now (hidden ones do not count). */
        const hasVisibleEditor = (el) => {
          if (!el || typeof el.querySelectorAll !== 'function') return false;
          return [...el.querySelectorAll('textarea, [contenteditable="true"]')]
            .some((x) => (typeof x.getClientRects === 'function' ? x.getClientRects().length > 0 : true));
        };
        // Guard against runaway DOM nesting. The theme once re-wrapped its own sidebar mark every
        // 1.5 s; about 1700 nested boxes later Blink's layout recursion overflowed the stack and
        // the renderer process died (four crashes, 2026-11-23..25). A crash report names no page
        // content, so this measures the page's real nesting depth and, when it gets deep, writes
        // the chain to the console at error level — which DSH's own crash report keeps.
        step('dom-depth', () => ctx.effect(() => {
          const DEEP = 400;
          let reported = 0;
          let timer = 0;
          const label = (el) => {
            if (el.nodeType === 3) return '#text';
            if (el.nodeType !== 1) return String(el.nodeName).toLowerCase();
            const cls = typeof el.className === 'string' ? el.className.trim() : (el.getAttribute && el.getAttribute('class')) || '';
            return el.tagName.toLowerCase() + (el.id ? '#' + String(el.id).slice(0, 24) : '') +
              (cls ? '.' + cls.split(/\s+/).slice(0, 3).map((c) => c.slice(0, 28)).join('.') : '');
          };
          const measure = () => {
            if (!document.body) return;
            // Iterative on purpose: measuring depth must not itself depend on stack depth.
            let worst = { depth: 0, node: null }, count = 0;
            const stack = [{ node: document.body, depth: 0 }];
            while (stack.length) {
              const item = stack.pop();
              count++;
              if (item.depth > worst.depth) worst = item;
              const kids = item.node.childNodes || [];
              for (let k = kids.length - 1; k >= 0; k--) stack.push({ node: kids[k], depth: item.depth + 1 });
            }
            if (worst.depth < DEEP || (reported && worst.depth < reported + 100)) return;
            reported = worst.depth;
            const chain = [];
            for (let n = worst.node; n && n.nodeType === 1; n = n.parentElement) chain.push(label(n));
            chain.reverse();
            // The repeating unit, judged without the innermost links (the content at the bottom).
            let period = 0, rounds = 0;
            const core = chain.slice(0, -6);
            for (let p = 1; p <= 8 && !period; p++) {
              const tail = core.slice(-64);
              if (tail.length >= p * 4 && tail.every((x, k) => k < p || x === tail[k - p])) period = p;
            }
            if (period) for (let k = core.length - 1; k >= period && core[k] === core[k - period]; k--) rounds++;
            console.error('[eva02-depth] ' + JSON.stringify({
              depth: worst.depth, nodes: count, at: new Date().toISOString(),
              repeatingUnit: period ? core.slice(core.length - period).join(' > ') : '(none in the last 64 links)',
              rounds: Math.round(rounds / (period || 1)),
              top: chain.slice(0, 14), bottom: chain.slice(-24),
            }));
          };
          timer = setInterval(measure, 60000);
          return () => clearInterval(timer);
        }));

        step('host-band', () => ctx.effect(() => {
          // Harness renders its own session-stats row and context-occupancy meter next to
          // our dock. Tag them so CSS can dress them in the theme and fuse the stats row
          // onto the top of the frame. Only class names are added to Harness elements (they
          // keep their DOM position and behaviour); the single style value we write goes on
          // OUR frame: the measured gap to the stats row above it.
          const tagged = new Set();
          let band = null;
          let shellEl = null;
          let fuse = -1;
          const tag = () => {
            const frames = document.querySelectorAll('.eva02-dock');
            const frame = frames.length ? frames[frames.length - 1] : null;
            if (!frame) return;
            // Stats row = the outermost ancestor of a stats pill that does not contain our frame.
            let nextBand = null;
            const pill = document.querySelector('[data-composer-stat]');
            if (pill) {
              let node = pill;
              while (node.parentElement && node.parentElement !== document.body && !node.parentElement.querySelector('.eva02-dock')) {
                node = node.parentElement;
              }
              if (node !== pill && node.tagName !== 'BODY' && node.tagName !== 'HTML' && node.getBoundingClientRect().height < 80) {
                nextBand = node;
              }
            }
            if (nextBand !== band) {
              if (band && band.isConnected && band !== nextBand) {
                band.classList.remove('eva02-host-stats');
                tagged.delete(band);
              }
              band = nextBand;
              if (band && !band.classList.contains('eva02-host-stats')) {
                band.classList.add('eva02-host-stats');
                tagged.add(band);
              }
            }
            // Shell = the element containing BOTH the stats pills and our frame.
            //  · wrapped: the pills sit in a row element of their own (band) → its parent.
            //  · siblings: Harness renders the pills as direct siblings of our frame with no
            //    row element → the pills' parent is the box and the pills form its first row.
            const frameRect = frame.getBoundingClientRect();
            // Measured on the real page (v10.15.2 self-report): Harness wraps the slot entries in a
            // classless div that is display:contents — a 0×0 box holding the pills and our frame.
            // It is the tight parent by construction, so it needs no size test (an earlier one
            // rejected it precisely because its own box is empty) and becomes a real flex box
            // once the shell class is set. The wrapped-row path keeps the size guards.
            let cand = null;
            let tight = false;
            if (pill && pill.parentElement && pill.parentElement !== document.body
              && pill.parentElement.querySelector('.eva02-dock')) {
              cand = pill.parentElement;
              tight = true;
            } else if (band && band.isConnected) {
              cand = band.parentElement;
            }
            let shell = null;
            if (cand && cand !== document.body && !hasVisibleEditor(cand)) {
              if (tight) shell = cand;
              else {
                const r = cand.getBoundingClientRect();
                if (r.height > 0 && r.height < 220 && Math.abs(r.width - frameRect.width) < 80) shell = cand;
              }
            }
            if (shell !== shellEl) {
              if (shellEl && shellEl.isConnected) shellEl.classList.remove('eva02-shell');
              shellEl = shell;
              if (shellEl && !shellEl.classList.contains('eva02-shell')) shellEl.classList.add('eva02-shell');
            }
            if (shellEl) {
              // which layout the box uses depends on how the pills arrive
              shellEl.classList.toggle('eva02-shell--row', !band);
              shellEl.classList.toggle('eva02-shell--band', !!band);
            }
            frame.classList.toggle('eva02-dock--inshell', !!shellEl);

            // Context meter ("61%"): a direct child of the dock container that is not ours.
            let meterEl = null;
            const dc = document.querySelector('[data-composer-dock]');
            if (dc) {
              for (const child of dc.children) {
                if (child.classList.contains('eva02-dock') || child.querySelector('.eva02-dock')) continue;
                const text = (child.textContent || '').replace(/\s+/g, ' ').trim();
                if (/^\d+%$/.test(text)) {
                  meterEl = child;
                  if (!tagged.has(child)) {
                    child.classList.add('eva02-host-meter');
                    tagged.add(child);
                  }
                } else if (tagged.has(child)) {
                  child.classList.remove('eva02-host-meter');
                  tagged.delete(child);
                }
              }
            }
            // Publish the real numbers our own widgets are driven by:
            //   steps → sync ratio → A.T. Field strength;  context occupancy → LCL density.
            let steps = 0;
            let turns = 0;
            const pills = document.querySelectorAll('[data-composer-stat]');
            let counts = null;
            for (const p of pills) {
              if (/步|steps|ステップ/.test(p.textContent || '')) { counts = p; break; }
            }
            if (!counts) {
              for (const p of pills) {
                if (((p.textContent || '').match(/\d+/g) || []).length >= 2) { counts = p; break; }
              }
            }
            if (counts) {
              const nums = (counts.textContent || '').match(/\d+/g) || [];
              turns = Number(nums[0]) || 0;
              steps = Number(nums[1]) || 0;
            }
            const meterText = meterEl ? (meterEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const ctx = meterText && /^\d+%$/.test(meterText) ? parseInt(meterText, 10) : null;
            const working = !!document.querySelector('[class*="_runningIcon"]');
            if (steps !== hostStore.steps || turns !== hostStore.turns || ctx !== hostStore.ctx || working !== hostStore.working) {
              hostStore.steps = steps;
              hostStore.turns = turns;
              hostStore.ctx = ctx;
              hostStore.working = working;
              try { window.dispatchEvent(new Event('eva02-host')); } catch (e) { /* ignore */ }
            }
            const liquid = document.querySelector('.eva02-lcl');
            if (liquid) {
              liquid.style.setProperty('--lcl', String(ctx === null ? 0.5 : Math.min(1, Math.max(0, ctx / 100))));
              liquid.classList.toggle('is-working', working);
            }
            // Fuse the frame onto the stats row. `fuse` is the gap we already removed, so the
            // measurement below is the natural gap and cannot oscillate.
            if (band && band.isConnected) {
              if (fuse < 0) fuse = 0;
              frame.classList.add('eva02-dock--fused');
              const gap = Math.round(frame.getBoundingClientRect().top - band.getBoundingClientRect().bottom) + fuse;
              if (gap !== fuse && gap >= -4 && gap <= 60) {
                fuse = gap;
                frame.style.setProperty('--eva02-fuse', fuse + 'px');
              }
            } else if (fuse >= 0) {
              frame.classList.remove('eva02-dock--fused');
              frame.style.removeProperty('--eva02-fuse');
              fuse = -1;
            }
          };
          const id = setInterval(tag, 1000);
          onReady(tag);
          return () => {
            clearInterval(id);
            tagged.forEach((n) => { if (n.isConnected) n.classList.remove('eva02-host-stats', 'eva02-host-meter'); });
            if (shellEl && shellEl.isConnected) shellEl.classList.remove('eva02-shell');
            const frame = document.querySelector('.eva02-dock');
            if (frame) {
              frame.classList.remove('eva02-dock--fused', 'eva02-dock--inshell');
              frame.style.removeProperty('--eva02-fuse');
            }
          };
        }));

        step('slots', () => {
          ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
            name: 'conversation.composer.dock', id: 'eva02-asuka-theme', order: 5,
          }, StatusDock));
          ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
            name: 'conversation.hero.brand.mark', id: 'eva02-asuka-theme', order: 1,
          }, AsukaMark));
        });

        step('sidebar-mark', () => ctx.effect(() => {
          const inserted = [];
          const hidden = [];
          let tries = 0;
          // Harness's logo is the svg of the row that is not inside our mark. ("The first svg" is
          // ours once the swap is done; that mistake re-wrapped the mark on every watcher tick.)
          const logoSvg = (row) => {
            const svgs = row.querySelectorAll('svg');
            for (let k = 0; k < svgs.length; k++) {
              let inside = false;
              for (let p = svgs[k].parentElement; p && p !== row; p = p.parentElement) {
                if (p.classList && p.classList.contains('eva02-brand-mark')) inside = true;
              }
              if (!inside) return svgs[k];
            }
            return null;
          };
          // Nesting an earlier version left behind: keep only the outermost mark.
          const flatten = (row) => {
            row.querySelectorAll('.eva02-brand-mark .eva02-brand-mark').forEach((node) => node.remove());
            for (let k = inserted.length - 1; k >= 0; k--) if (!inserted[k].isConnected) inserted.splice(k, 1);
          };
          const swap = () => {
            const row = document.querySelector('[class*="_logoRow"]');
            if (!row) return false;
            flatten(row);
            const svg = logoSvg(row);
            if (!svg) return false;
            if (svg.style.display === 'none') return true;   // already swapped: our mark sits before it
            const span = document.createElement('span');
            span.className = 'eva02-brand-mark';
            span.innerHTML = ASUKA_SVG.replace('<svg ', '<svg width="24" height="24" ');
            svg.style.display = 'none';
            hidden.push(svg);
            if (svg.parentNode) svg.parentNode.insertBefore(span, svg);
            inserted.push(span);
            return true;
          };
          const timer = setInterval(() => {
            if (swap()) clearInterval(timer);
            else if (++tries > 60) clearInterval(timer);
          }, 500);
          const watcher = setInterval(() => {
            const row = document.querySelector('[class*="_logoRow"]');
            if (!row) return;
            // Only when Harness drew a new, visible logo (the old one and our mark went with it),
            // or when an earlier version left nesting behind.
            const svg = logoSvg(row);
            if ((svg && svg.style.display !== 'none') || row.querySelectorAll('.eva02-brand-mark').length > 1) swap();
          }, 1500);
          return () => {
            clearInterval(timer);
            clearInterval(watcher);
            inserted.forEach((n) => n.remove());
            hidden.forEach((s) => { s.style.display = ''; });
          };
        }));

        console.info('[eva02] v10 apply done');
      },
    };
  },
});
