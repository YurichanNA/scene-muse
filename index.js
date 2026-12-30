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
  'บรรยากาศ': 'เล่าสิ่งรอบตัว: แสง เสียง กลิ่น อากาศ แล้วค่อยให้ตัวละครขยับ',
  'ความในใจ': 'ใส่ความคิดที่ตัวละครไม่พูดออกมา ให้ขัดกับสิ่งที่พูด',
  'บทสนทนา': 'ประโยคสั้น โต้กันไปมา มีนัยซ่อนอยู่',
  'ท่าทาง': 'สื่ออารมณ์ผ่านมือ สายตา ระยะห่าง แทนการบอกตรง ๆ',
};

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
let style = 'บรรยากาศ';
let custom = '';

function put(text) {
  const box = document.querySelector('#send_textarea');
  box.value = text;
  box.dispatchEvent(new Event('input', { bubbles: true }));
  box.focus();
}

function card(title, body) {
  const b = el('button', 'sm-card');
  b.append(el('strong', '', title), el('span', '', body));
  b.onclick = () => {
    put(`[OOC: ดำเนินฉากต่อไปนี้: ${body} สไตล์การบรรยาย: ${STYLES[style]} ห้ามพูดหรือตัดสินใจแทน {{user}}]`);
    document.querySelector('#sm-panel').hidden = true;
    say('ใส่ฉากลงช่องพิมพ์ให้แล้ว! กดปุ่มส่งที่กะพริบอยู่ได้เลย แล้วรอ AI เปิดฉากนะ');
    const send = document.querySelector('#send_but');
    send.classList.add('sm-glow');
    send.addEventListener('click', () => send.classList.remove('sm-glow'), { once: true });
  };
  return b;
}

async function askAI(list, button) {
  button.disabled = true;
  button.textContent = 'กำลังคิด…';
  try {
    const { generateQuietPrompt } = SillyTavern.getContext();
    const out = await generateQuietPrompt({ quietPrompt: (custom ? `[แนวที่ต้องการ: ${custom}] ` : '') + '[OOC: หยุดสวมบทชั่วคราว จากเรื่องที่ผ่านมา เสนอเหตุการณ์ต่อไป 3 แบบที่ต่างกัน (ดราม่า / หวาน / หักมุม) ภาษาไทย แบบละ 1-2 ประโยค หนึ่งแบบต่อหนึ่งบรรทัด ไม่ต้องมีคำนำ]' });
    const lines = String(out).split('\n').map(s => s.replace(/^[\s\d.)*-]+/, '').trim()).filter(Boolean).slice(0, 3);
    if (!lines.length) throw new Error('empty');
    list.replaceChildren(...lines.map((s, i) => card(`ไอเดียที่ ${i + 1}`, s)));
  } catch (e) {
    console.error('[Scene Muse]', e);
    list.replaceChildren(el('p', '', 'คิดไม่สำเร็จ ลองเช็กว่าเชื่อมต่อโมเดลและเปิดแชทอยู่ แล้วกดอีกครั้งนะ'));
  }
  button.disabled = false;
  button.textContent = 'ให้ AI คิดจากแชทนี้';
}

jQuery(() => {
  const panel = el('div');
  panel.id = 'sm-panel';
  panel.hidden = true;
  const head = el('div', 'sm-head');
  const close = el('button', 'sm-close', '✕');
  close.onclick = () => { panel.hidden = true; };
  head.append(el('h3', '', 'วันนี้เล่นอะไรดี'), close);
  const tabs = el('div', 'sm-row');
  const styles = el('div', 'sm-row');
  const list = el('div', 'sm-list');
  const chips = (row, names, pick) => names.forEach((name, i) => {
    const b = el('button', 'sm-chip' + (i ? '' : ' on'), name);
    b.onclick = () => {
      row.querySelectorAll('.on').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      pick(name);
    };
    row.append(b);
  });
  const show = name => list.replaceChildren(...CARDS[name].map(([t, d]) => card(t, d)));
  chips(tabs, Object.keys(CARDS), show);
  chips(styles, Object.keys(STYLES), name => { style = name; });
  const ai = el('button', 'sm-ai', 'ให้ AI คิดจากแชทนี้');
  ai.onclick = () => askAI(list, ai);
  const input = el('input', 'sm-input');
  input.placeholder = 'พิมพ์แนวเอง เช่น แวมไพร์ × นักล่า แล้วกดปุ่ม AI';
  input.oninput = () => { custom = input.value.trim(); };
  const steps = el('div', 'sm-steps');
  ['1 เลือกแนว', '2 แตะการ์ด', '3 กดส่ง'].forEach(t => steps.append(el('span', '', t)));
  panel.append(head, steps, input, tabs, el('small', '', 'สไตล์บรรยาย'), styles, list, ai);
  document.body.append(panel);
  show(Object.keys(CARDS)[0]);

  const menu = el('div', 'list-group-item flex-container flexGap5 interactable', '🎭 คิดฉากให้หน่อย');
  menu.tabIndex = 0;
  menu.onclick = () => { panel.hidden = false; };
  document.querySelector('#extensionsMenu').append(menu);
});

/* น้องมิวส์: ผู้ช่วยสอนใช้และไกด์ */
let say = () => {};

jQuery(() => {
  const root = el('div'); root.id = 'sm-buddy';
  const bubble = el('div', 'sm-bubble'); bubble.hidden = true;
  const face = el('button', 'sm-face'); face.setAttribute('aria-label', 'เปิดน้องมิวส์');
  face.append(el('i'), el('i'), el('b'));
  root.append(bubble, face);
  document.body.append(root);
  let auto = localStorage.getItem('sm-auto') !== 'off';
  let busy = false;

  say = (text, actions = []) => {
    const x = el('button', 'sm-x', '✕');
    x.onclick = () => { bubble.hidden = true; };
    const row = el('div', 'sm-actions');
    [...actions, ['กลับเมนู', menu]].forEach(([label, fn]) => {
      const b = el('button', '', label); b.onclick = fn; row.append(b);
    });
    bubble.replaceChildren(x, el('p', '', text), row);
    bubble.hidden = false;
  };

  function menu() {
    say('ให้ช่วยอะไรดีคะ', [
      ['🎲 ไม่รู้จะเล่นอะไร', () => { bubble.hidden = true; document.querySelector('#sm-panel').hidden = false; }],
      ['✍️ เขียนต่อไม่ออก', starters],
      ['👀 อ่านแล้วแนะนำหน่อย', guide],
      ['📖 สอนใช้', () => tour(0)],
      [auto ? '🔔 ไกด์อัตโนมัติ: เปิด' : '🔕 ไกด์อัตโนมัติ: ปิด', () => {
        auto = !auto; localStorage.setItem('sm-auto', auto ? 'on' : 'off'); menu();
      }],
    ]);
  }

  function tour(i) {
    const pages = [
      '1/3 ยังไม่มีเรื่อง? กด 🎲 เลือกแนว แล้วแตะการ์ด 1 ใบ',
      '2/3 ข้อความจะไปอยู่ในช่องพิมพ์ กดส่ง แล้วรอ AI เปิดฉาก',
      '3/3 ถึงตาเราตอบ ถ้านึกไม่ออก กด ✍️ หรือ 👀 ได้เลย',
    ];
    say(pages[i], i < 2 ? [['ต่อไป', () => tour(i + 1)]] : []);
  }

  function starters() {
    const add = text => {
      const now = document.querySelector('#send_textarea').value;
      put(now ? `${now} ${text}` : text);
      say('เติมให้แล้ว แก้ตรง … เป็นคำของเรา หรือกดเพิ่มอีกท่อนก็ได้', [['เลือกเพิ่ม', starters]]);
    };
    say('เลือกท่อนที่อยากเขียน', [
      ['ท่าทาง', () => add('*ฉันค่อย ๆ … โดยไม่ละสายตาจากเขา*')],
      ['ความในใจ', () => add('*ในใจฉัน … แต่จะไม่ให้เขารู้*')],
      ['คำพูด', () => add('"คุณคิดว่าฉันจะ… ง่าย ๆ เหรอ"')],
    ]);
  }

  async function guide() {
    if (busy) return;
    const ctx = SillyTavern.getContext();
    const chatId = ctx.getCurrentChatId();
    if (!chatId) return say('เปิดแชทกับตัวละครก่อนนะคะ แล้วเดี๋ยวช่วยดูให้');
    busy = true; root.classList.add('thinking');
    say('กำลังอ่านอยู่นะ…');
    const draft = document.querySelector('#send_textarea').value.trim();
    try {
      const out = await ctx.generateQuietPrompt({ quietPrompt: `[OOC: หยุดสวมบท คุณคือโค้ชโรลเพลย์สำหรับมือใหม่ อ่านเรื่องล่าสุด${draft ? ` และร่างของผู้เล่น: "${draft}"` : ' และคำบรรยายล่าสุดของผู้เล่น'} ตอบภาษาไทยสั้น ๆ 3 บรรทัด: จุดที่ดี / สิ่งที่ควรทำต่อ / ตัวอย่างประโยคของผู้เล่น 1 ประโยค]` });
      if (ctx.getCurrentChatId() === SillyTavern.getContext().getCurrentChatId() && chatId === SillyTavern.getContext().getCurrentChatId()) say(String(out).trim() || 'ยังคิดไม่ออก ลองอีกครั้งนะ');
      else bubble.hidden = true;
    } catch (e) {
      console.error('[Scene Muse]', e);
      say('อ่านไม่สำเร็จ ลองเช็กว่าเชื่อมต่อโมเดลอยู่ไหม', [['ลองใหม่', guide]]);
    }
    busy = false; root.classList.remove('thinking');
  }

  face.onclick = () => { if (bubble.hidden) menu(); else bubble.hidden = true; };
  const { eventSource, event_types } = SillyTavern.getContext();
  eventSource.on(event_types.MESSAGE_RECEIVED, () => { if (auto) setTimeout(guide, 1500); });
  if (!localStorage.getItem('sm-seen')) {
    localStorage.setItem('sm-seen', '1');
    say('สวัสดีค่ะ ฉันชื่อน้องมิวส์ แตะหน้าฉันเมื่อไหร่ก็ได้นะ', [['สอนใช้ 3 ขั้น', () => tour(0)]]);
  }
});
