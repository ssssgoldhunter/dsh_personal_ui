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
        });

        /* ---------- New-chat page background: the provided Asuka artwork, pixelated.
           Applied via JS on the [data-home-whale] parent layer (class-hash proof). ---------- */
        const ASUKA_POSTER_URI = 'data:image/webp;base64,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';
        step('home-poster-bg', () => ctx.effect(() => {
          let applied = null;
          const tag = () => {
            const whale = document.querySelector('[data-home-whale]');
            if (!whale) {
              // Left the new-chat page (dialog opened): strip the background so the
              // conversation view keeps its original look.
              if (applied && applied.isConnected) applied.style.background = '';
              applied = null;
              return;
            }
            // The whale's immediate parent is `display:contents` (no box — backgrounds
            // are unpaintable there). Climb to the nearest ancestor with a real box.
            let layer = whale.parentElement;
            while (layer && layer.getClientRects().length === 0) layer = layer.parentElement;
            if (layer && applied !== layer) {
              layer.style.background = 'url("' + ASUKA_POSTER_URI + '") center / contain no-repeat';
              applied = layer;
              console.info('[eva02] home poster applied to', layer.className || layer.tagName);
            }
          };
          const id = setInterval(tag, 800);
          onReady(tag);
          return () => {
            clearInterval(id);
            if (applied && applied.isConnected) applied.style.background = '';
          };
        }));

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
