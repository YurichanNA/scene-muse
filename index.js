const CARDS = {
  'ทนาย × มาเฟีย': [
    ['ข้อเสนอที่ปฏิเสธยาก', 'หัวหน้าแก๊งมาถึงสำนักงานตอนดึก วางแฟ้มคดีของลูกน้องลงบนโต๊ะ และรู้เรื่องที่ทนายไม่เคยบอกใคร'],
    ['ห้องเยี่ยม', 'มาเฟียถูกควบคุมตัว มีเวลาคุยกันสิบนาที เขาบอกว่าคนที่แจ้งตำรวจคือคนใกล้ตัว'],
    ['หลักฐานที่ไม่ควรเห็น', 'ทนายเจอเอกสารที่แปลว่าลูกความไม่ได้ทำผิดคดีนี้ แต่กำลังรับผิดแทนใครบางคน'],
    ['คืนฝนตก', 'มาเฟียบาดเจ็บมาเคาะประตูห้องทนาย และไม่ยอมไปโรงพยาบาล'],
    ['งานเลี้ยง', 'ทนายถูกเชิญไปงานของแก๊ง และถูกแนะนำตัวว่าเป็น “คนของเรา” โดยไม่ได้ตกลง'],
    ['อีกฝั่ง', 'อัยการคู่คดีเป็นเพื่อนเก่าของทนาย และเตือนให้ถอนตัวก่อนจะสายเกินไป'],
  ],
  'วัยเรียน (มหาลัย)': [
    ['งานคู่', 'ถูกจับคู่ทำรายงานกับคนที่ไม่ถูกกันที่สุด ส่งพรุ่งนี้เช้า'],
    ['ร่มคันเดียว', 'ฝนตกหน้าตึกเรียน มีร่มแค่คันเดียว'],
    ['ข่าวลือ', 'มีคนลือว่าเราสองคนคบกัน และอีกฝ่ายไม่ยอมปฏิเสธ'],
  ],
  'รักหวานละมุน': [
    ['ป่วยกะทันหัน', 'อีกฝ่ายไข้ขึ้น และไม่มีใครดูแลนอกจากเรา'],
    ['หึงแบบไม่ยอมรับ', 'มีคนมาจีบต่อหน้า อีกฝ่ายทำเป็นไม่สนใจแต่ไม่ยอมไปไหน'],
    ['ติดฝน', 'ต้องหลบฝนในร้านเล็ก ๆ ที่กำลังจะปิด'],
  ],
  'ออฟฟิศ': [
    ['โอทีสองคน', 'งานด่วนทำให้ต้องอยู่กับหัวหน้าถึงดึก'],
    ['ส่งข้อความผิด', 'ข้อความบ่นเจ้านายถูกส่งไปหาเจ้านายเอง'],
    ['ทริปบริษัท', 'โรงแรมจองผิด เหลือห้องเดียว'],
  ],
  'แฟนตาซี': [
    ['พันธสัญญา', 'เผลอทำสัญญาเวทกับคนแปลกหน้า จนอยู่ห่างกันไม่ได้'],
    ['ป่าต้องห้าม', 'แผนที่เปลี่ยนเองทุกครั้งที่มีคนโกหก'],
    ['คำทำนาย', 'คำทำนายบอกว่าหนึ่งในสองคนจะทรยศ'],
  ],
  'จีนโบราณ': [
    ['สมรสพระราชทาน', 'ต้องแต่งกับคนที่ตระกูลเป็นศัตรูกัน'],
    ['หมอหลวง', 'พบว่ายาขององค์ชายถูกสับเปลี่ยน'],
    ['คนชุดดำ', 'มือสังหารบาดเจ็บหลบเข้ามาในเรือน'],
  ],
  'สืบสวน': [
    ['จดหมายไร้ชื่อ', 'จดหมายบอกเวลาของคดีที่ยังไม่เกิด'],
    ['พยานโกหก', 'คำให้การตรงกันเกินไปจนผิดปกติ'],
    ['รูปถ่ายเก่า', 'เจอรูปของเราอยู่ในบ้านผู้ต้องสงสัย'],
  ],
  'สยองขวัญ': [
    ['ชั้นที่ไม่มี', 'ลิฟต์เปิดที่ชั้นซึ่งไม่มีอยู่ในตึก'],
    ['เสียงเลียนแบบ', 'ได้ยินเสียงเพื่อนเรียกจากนอกห้อง ทั้งที่เพื่อนนั่งอยู่ข้าง ๆ'],
    ['กฎประหลาด', 'พบกระดาษเขียนกฎห้ามทำหลังเที่ยงคืน'],
  ],
  'วันสิ้นโลก': [
    ['เสบียงสุดท้าย', 'มีคนแปลกหน้าขอเข้าที่หลบภัย'],
    ['สัญญาณวิทยุ', 'มีเสียงเรียกชื่อเราจากวิทยุ'],
    ['รอยกัด', 'อีกฝ่ายพยายามซ่อนแผลที่แขน'],
  ],
  'จุดหักมุม': [
    ['สายเรียกเข้า', 'โทรศัพท์ดังขึ้นกลางบทสนทนา ชื่อบนจอทำให้อีกฝ่ายหน้าเปลี่ยน'],
    ['ไฟดับ', 'ไฟดับทั้งตึก และมีเสียงฝีเท้าที่ไม่ควรมี'],
    ['ความลับหลุด', 'ของชิ้นหนึ่งหล่นจากกระเป๋า เปิดเผยเรื่องที่ปิดไว้'],
  ],
};
const STYLES = {
  'บรรยากาศ': ['เล่าแสง เสียง สิ่งรอบตัว', '*ฝนเคาะกระจกสำนักงาน ไฟโต๊ะดวงเดียวส่องแฟ้มที่ยังไม่ได้เปิด*'],
  'ความในใจ': ['เล่าสิ่งที่คิดแต่ไม่พูด', '*ฉันยิ้มให้เขา ทั้งที่ในใจอยากไล่ออกไปเดี๋ยวนี้*'],
  'บทสนทนา': ['คุยโต้กันเป็นหลัก', '"มาทำไมดึกป่านนี้" "มาหาคนที่ปฏิเสธผมไม่ได้ไง"'],
  'ท่าทาง': ['บอกอารมณ์ด้วยการกระทำ', '*ฉันเลื่อนแฟ้มกลับไปหาเขาช้า ๆ ไม่ยอมหลบตา*'],
};
const ICONS = {'ทนาย × มาเฟีย':'⚖️','วัยเรียน (มหาลัย)':'🎓','รักหวานละมุน':'💗','ออฟฟิศ':'☕','แฟนตาซี':'🔮','จีนโบราณ':'🏮','สืบสวน':'🔍','สยองขวัญ':'👻','วันสิ้นโลก':'📻','จุดหักมุม':'⚡'};
const SHORT = {'ทนาย × มาเฟีย':'มาเฟีย','วัยเรียน (มหาลัย)':'วัยเรียน','รักหวานละมุน':'รักหวาน','จุดหักมุม':'หักมุม'};
const STYLE_ICONS = {'บรรยากาศ':'🌧️','ความในใจ':'💭','บทสนทนา':'💬','ท่าทาง':'🤝'};
const pic = (icon, i) => el('span', `sm-pic sm-c${i % 4}`, icon);
const RULE = '[หลังจบคำตอบ ให้ต่อท้ายด้วยบล็อกนี้ เป็นตัวเลือกให้ผู้เล่น 3 ทางที่อารมณ์ต่างกัน บรรทัดละ 1 ทาง ภาษาไทย ห้ามกล่าวถึงบล็อกนี้ในเนื้อเรื่อง\n<muse>\nชื่อทางเลือกสั้น ๆ | ท่าทางหรือคำพูดของผู้เล่น 1 ประโยค\n</muse>]';

const $1 = s => document.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.onclick = fn; return b; };
const isOn = () => localStorage.getItem('sm-auto') !== 'off';

function put(text) {
  const box = $1('#send_textarea');
  box.value = text;
  box.dispatchEvent(new Event('input', { bubbles: true }));
}

jQuery(() => {
  const ctx = SillyTavern.getContext();
  const panel = el('div'); panel.id = 'sm-panel'; panel.hidden = true;
  const root = el('div'); root.id = 'sm-buddy';
  const bubble = el('div', 'sm-bubble'); bubble.hidden = true;
  const face = btn('sm-face', '', () => { if (bubble.hidden) menu(); else bubble.hidden = true; });
  face.setAttribute('aria-label', 'น้องมิวส์');
  face.append(el('i'), el('i'), el('b'));
  root.append(bubble, face);
  document.body.append(panel, root);

  /* หน้าเดียวจบ */
  let genre = Object.keys(CARDS)[0], at = 0, style = 'บรรยากาศ', custom = '';
  function home() {
    const [title, scene] = CARDS[genre][at];
    const chips = el('div', 'sm-cats');
    Object.keys(CARDS).forEach(g => {
      const b = btn(g === genre ? 'on' : '', '', () => { genre = g; at = 0; custom = ''; home(); });
      b.append(el('span', '', ICONS[g]), el('small', '', SHORT[g] || g));
      chips.append(b);
    });
    const hero = el('div', 'sm-hero');
    const art = el('div', `sm-art sm-c${at % 4}`); art.append(el('span', '', ICONS[genre]));
    hero.append(art, el('h3', '', title), el('p', '', scene),
      btn('sm-next', '🎲 ไม่เอา ขอฉากอื่น', () => { at = (at + 1) % CARDS[genre].length; home(); }));
    const tones = el('div', 'sm-tones');
    Object.keys(STYLES).forEach(n => tones.append(btn(n === style ? 'on' : '', `${STYLE_ICONS[n]} ${n}`, () => { style = n; home(); })));
    const play = btn('sm-main', '▶ เล่นฉากนี้เลย', () => {
      const old = $1('#send_textarea').value;
      put(`${old ? old + '\n' : ''}[OOC: เปิดฉากนี้: ${custom.trim() || scene} เน้นการบรรยายแบบ${style} (${STYLES[style][0]}) ห้ามพูดหรือตัดสินใจแทน {{user}}]`);
      panel.hidden = true;
      $1('#send_but').click();
    });
        const own = el('input', 'sm-own');
    own.placeholder = '✏️ พิมพ์แนวเอง เช่น แวมไพร์กับนักล่า';
    own.value = custom;
    const sync = () => {
      hero.hidden = !!custom.trim();
      play.textContent = custom.trim() ? '▶ เล่นแนวที่พิมพ์' : '▶ เล่นฉากนี้เลย';
    };
    own.oninput = () => { custom = own.value; sync(); };
    sync();
    const head = el('div', 'sm-head');
    head.append(el('strong', '', 'วันนี้เล่นอะไรดี'), btn('sm-x2', '⚙️ ตั้งค่า', settings), btn('sm-x2', '✕', () => { panel.hidden = true; }));
    panel.replaceChildren(head, chips, own, hero, el('small', '', 'อยากให้ AI เล่าแบบไหน'), tones, el('em', '', STYLES[style][1]), play);
    panel.hidden = false;
    bubble.hidden = true;
  }

  /* น้องมิวส์ */
  function say(text, actions = []) {
    const row = el('div', 'sm-actions');
    actions.forEach(([label, fn]) => row.append(btn('', label, fn)));
    bubble.replaceChildren(btn('sm-x', '✕', () => { bubble.hidden = true; }), el('p', '', text), row);
    bubble.hidden = false;
  }

  function menu() {
    const last = [...SillyTavern.getContext().chat].reverse().find(m => !m.is_user);
    const tip = last?.extra?.muse;
    if (isOn() && tip) return showTip(tip);
    tools();
  }

  const name = () => localStorage.getItem('sm-name') || 'มิวส์';
  const dock = el('div'); dock.id = 'sm-dock'; dock.hidden = true;
  const talk = el('div'); talk.id = 'sm-say'; talk.hidden = true;
  document.body.append(dock, talk);
  const place = () => {
    if (dock.hidden) return;
    const form = $1('#send_form')?.getBoundingClientRect();
    const floor = form && form.top > 0 ? form.top : window.innerHeight - 70;
    dock.style.top = Math.max(8, floor - dock.offsetHeight - 6) + 'px';
  };
  window.addEventListener('resize', place);

  function showTip(tip) {
    const rows = tip.split('\n').map(l => l.split('|').map((x, n) => n ? x.trim() : x.replace(/^[\s\d.)*-]+|\*+$/g, '').trim())).filter(r => r[0] && r[1]).slice(0, 3);
    if (!rows.length) return say(tip, [['เมนู', tools]]);
    const min = localStorage.getItem('sm-min') === 'on';
    const tag = btn('sm-tag', `${name()}  ${min ? '▲ กางออก' : '▼ ย่อ'}`, () => {
      localStorage.setItem('sm-min', min ? 'off' : 'on'); showTip(tip);
    });
    const box = el('div', 'sm-box');
    if (min) box.append(el('p', '', 'มีชอยส์ 3 ทางรออยู่'));
    else rows.forEach(([title, line], i) => {
      const c = btn('sm-opt', '', () => {
        const now = $1('#send_textarea').value;
        put(now ? `${now} ${line}` : line);
        localStorage.setItem('sm-min', 'on'); showTip(tip);
      });
      c.append(el('strong', '', `${['🔥', '💗', '🎭'][i]} ${title}`), el('span', '', line));
      box.append(c);
    });
    dock.replaceChildren(tag, btn('sm-shut', '✕', () => { dock.hidden = true; }), box);
    dock.hidden = false;
    bubble.hidden = true;
    place();
  }

  /* ก้อนเมฆลอยตามตัวน้อง */
  function follow(node) {
    if (node.hidden) return;
    const r = face.getBoundingClientRect();
    const w = node.offsetWidth, h = node.offsetHeight;
    const above = r.top > h + 30;
    const left = Math.max(14, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 14));
    const top = above ? r.top - h - 24 : Math.min(r.bottom + 24, window.innerHeight - h - 8);
    node.classList.toggle('below', !above);
    node.style.setProperty('left', left + 'px', 'important');
    node.style.setProperty('top', Math.max(8, top) + 'px', 'important');
    node.style.setProperty('--tail', Math.max(20, Math.min(r.left + r.width / 2 - left, w - 20)) + 'px');
  }
  const followAll = () => { follow(bubble); follow(talk); };
  new MutationObserver(() => follow(bubble)).observe(bubble, { childList: true, attributes: true, attributeFilter: ['hidden'] });
  face.addEventListener('pointermove', followAll);
  window.addEventListener('resize', followAll);

  /* คำพูดสำเร็จรูป ไม่ใช้ API */
  const LINES = ['ตีมันเลย', 'อย่าไปยอม!', 'งอนเลยลูก', 'กรี๊ดดด เขินอะ', 'ไอ้คนปากแข็ง', 'หอมสักทีสิ', 'หนีเลย ให้เขาตาม', 'เอ๊ะ มันแปลก ๆ นะ', 'ถามเลย ใครโทรมา', 'ใจอ่อนอีกแล้วอะ', 'จ้องตากลับไป', 'อุ๊ยตายแล้ว'];
  const chatty = () => localStorage.getItem('sm-chat') !== 'off';
  const speak = () => {
    if (!chatty() || root.hidden || !bubble.hidden || !panel.hidden) return;
    talk.textContent = LINES[Math.floor(Math.random() * LINES.length)];
    talk.hidden = false;
    follow(talk);
    setTimeout(() => { talk.hidden = true; }, 5000);
  };
  setTimeout(speak, 4000);
  setInterval(speak, 30000);
  talk.onclick = () => { talk.hidden = true; };

  function settings() {
    const row = (title, info, key) => {
      const on = localStorage.getItem(key) !== 'off';
      const b = btn('sm-set', '', () => {
        localStorage.setItem(key, on ? 'off' : 'on');
        inject();
        if (key === 'sm-auto' && on) dock.hidden = true;
        if (key === 'sm-chat') talk.hidden = true;
        if (key === 'sm-face') root.hidden = on;
        settings();
      });
      const text = el('span');
      text.append(el('strong', '', title), el('small', '', info));
      b.append(text, el('b', on ? 'on' : '', on ? 'เปิด' : 'ปิด'));
      return b;
    };
    const input = el('input', 'sm-own');
    input.placeholder = 'ชื่อน้อง';
    input.value = name();
    input.onchange = () => { localStorage.setItem('sm-name', input.value.trim()); settings(); };
    const head = el('div', 'sm-head');
    head.append(btn('sm-x2', '‹ กลับ', home), btn('sm-x2', '✕', () => { panel.hidden = true; }));
    panel.replaceChildren(head, el('h3', '', '⚙️ ตั้งค่า'), el('small', '', 'ชื่อน้อง (พิมพ์แล้วแตะที่ว่างเพื่อบันทึก)'), input,
      row('ชอยส์จาก AI', 'กล่อง 3 ทางเลือกเหนือช่องพิมพ์ ใช้โทเคนเพิ่มเล็กน้อย', 'sm-auto'),
      row('คำพูดของน้อง', 'ประโยคสำเร็จรูปที่เด้งเป็นพัก ๆ ไม่ใช้โทเคน', 'sm-chat'),
      row('ตัวน้องบนจอ', 'ซ่อนตัวน้อง เปิดคืนได้ที่ไม้กายสิทธิ์ > คิดฉาก > ⚙️', 'sm-face'),
      btn('', '🎨 เปลี่ยนรูปน้อง', () => { panel.hidden = true; root.hidden = false; skins(); }));
    panel.hidden = false;
    bubble.hidden = true;
  }
  root.hidden = localStorage.getItem('sm-face') === 'off';

  function tools() {
    say(`${name()}ช่วยอะไรดีคะ`, [
      ['🎲 เลือกฉาก', home],
      ['✍️ เขียนต่อไม่ออก', starters],
      ['⚙️ ตั้งค่า / ปิดสิ่งต่าง ๆ', settings],
    ]);
  }

  function starters() {
    const add = t => {
      const now = $1('#send_textarea').value;
      put(now ? `${now} ${t}` : t);
      say('เติมแล้ว แก้ตรง … เป็นคำของเราได้เลย', [['เติมอีก', starters]]);
    };
    say('อยากเขียนอะไรคะ', [
      ['ท่าทาง', () => add('*ฉันค่อย ๆ … โดยไม่ละสายตา*')],
      ['ความในใจ', () => add('*ในใจฉัน … แต่ไม่ให้เขารู้*')],
      ['คำพูด', () => add('"คิดว่าฉันจะ… ง่าย ๆ เหรอ"')],
    ]);
  }

  /* ลากมิวส์ได้ และจำตำแหน่งไว้ */
  const move = (x, y) => {
    x = Math.max(4, Math.min(x, window.innerWidth - 66));
    y = Math.max(4, Math.min(y, window.innerHeight - 66));
    root.style.setProperty('left', x + 'px', 'important');
    root.style.setProperty('top', y + 'px', 'important');
    root.style.setProperty('right', 'auto', 'important');
    return [x, y];
  };
  const saved = JSON.parse(localStorage.getItem('sm-pos') || 'null');
  if (saved) move(...saved);
  let drag = null, dragged = false;
  face.onpointerdown = e => {
    const r = face.getBoundingClientRect();
    drag = { sx: e.clientX, sy: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top };
    dragged = false;
    face.setPointerCapture(e.pointerId);
  };
  face.onpointermove = e => {
    if (!drag || (!dragged && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 8)) return;
    dragged = true;
    localStorage.setItem('sm-pos', JSON.stringify(move(e.clientX - drag.dx, e.clientY - drag.dy)));
  };
  face.onpointerup = face.onpointercancel = () => { drag = null; };
  face.onclick = () => {
    if (dragged) { dragged = false; return; }
    if (bubble.hidden) menu(); else bubble.hidden = true;
  };

  /* รูปของตัวเอง: ปกติ / หลับตา / ตอนพูด */
  const img = el('img'); img.alt = ''; img.draggable = false;
  face.append(img);
  let blinking = false;
  const skin = k => localStorage.getItem('sm-img-' + k);
  function paint() {
    const base = skin('normal');
    face.classList.toggle('custom', !!base);
    if (base) img.src = (blinking && skin('blink')) || (!bubble.hidden && skin('talk')) || base;
    else img.removeAttribute('src');
  }
  setInterval(() => { blinking = true; paint(); setTimeout(() => { blinking = false; paint(); }, 180); }, 4000);
  new MutationObserver(paint).observe(bubble, { attributes: true, attributeFilter: ['hidden'] });
  paint();

  function save(key, file) {
    const done = data => {
      try { localStorage.setItem('sm-img-' + key, data); paint(); say('เปลี่ยนรูปแล้ว!', [['ใส่รูปอื่นต่อ', skins]]); }
      catch (e) { say('รูปใหญ่เกินไป ลองรูปที่เล็กลงนะ', [['ลองใหม่', skins]]); }
    };
    const reader = new FileReader();
    reader.onload = () => {
      if (file.type === 'image/gif') return done(reader.result);
      const source = new Image();
      source.onload = () => {
        const c = document.createElement('canvas');
        const k = Math.min(1, 200 / Math.max(source.width, source.height));
        c.width = source.width * k; c.height = source.height * k;
        c.getContext('2d').drawImage(source, 0, 0, c.width, c.height);
        done(c.toDataURL('image/png'));
      };
      source.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function skins() {
    const pick = key => {
      const f = el('input'); f.type = 'file'; f.accept = 'image/*';
      f.onchange = () => { if (f.files[0]) save(key, f.files[0]); };
      f.click();
    };
    say('ใส่แค่รูปปกติก็พอ น้องจะลอยและกระพริบเอง ถ้ามีรูปหลับตาหรืออ้าปากจะดูมีชีวิตขึ้น (พื้นใสจะสวยสุด)', [
      ['🖼️ รูปปกติ', () => pick('normal')],
      ['😌 รูปหลับตา', () => pick('blink')],
      ['💬 รูปตอนพูด', () => pick('talk')],
      ['🐱 ใช้แมวเดิม', () => { ['normal', 'blink', 'talk'].forEach(k => localStorage.removeItem('sm-img-' + k)); paint(); menu(); }],
    ]);
  }

  /* คำแนะนำมาพร้อมคำตอบเดียวกัน ไม่เรียก API เพิ่ม */
  function inject() { ctx.setExtensionPrompt('scene-muse', isOn() ? RULE : '', 1, 0); }

  function harvest(id) {
    const c = SillyTavern.getContext();
    const m = c.chat[id];
    const found = m && !m.is_user && m.mes.match(/<muse>([\s\S]*?)(<\/muse>|$)/i);
    if (!found) return;
    m.extra = m.extra || {};
    m.extra.muse = found[1].trim();
    m.mes = m.mes.replace(found[0], '').trim();
    if (m.swipes) m.swipes[m.swipe_id] = m.mes;
    c.updateMessageBlock(Number(id), m);
    c.saveChat();
    if (isOn()) showTip(m.extra.muse);
  }

  inject();
  ctx.eventSource.on(ctx.event_types.CHARACTER_MESSAGE_RENDERED, harvest);
  ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => { bubble.hidden = true; dock.hidden = true; });
  ctx.eventSource.on(ctx.event_types.MESSAGE_SENT, () => { dock.hidden = true; });

  const item = el('div', 'list-group-item flex-container flexGap5 interactable', '🎭 คิดฉากให้หน่อย');
  item.tabIndex = 0;
  item.onclick = home;
  $1('#extensionsMenu').append(item);
});
