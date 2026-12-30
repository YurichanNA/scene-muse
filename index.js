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
const RULE = '[หลังจบคำตอบ ให้ต่อท้ายด้วย <muse>คำแนะนำสั้น ๆ ภาษาไทยสำหรับผู้เล่นมือใหม่ 2 บรรทัด: ควรทำอะไรต่อ และตัวอย่างประโยคตอบ 1 ประโยค</muse> ห้ามกล่าวถึงแท็กนี้ในเนื้อเรื่อง]';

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
    head.append(el('strong', '', 'วันนี้เล่นอะไรดี'), btn('sm-x2', '🐱 มิวส์', () => { panel.hidden = true; menu(); }), btn('sm-x2', '✕', () => { panel.hidden = true; }));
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
    say(isOn() && tip ? tip : 'ให้ช่วยอะไรดีคะ', [
      ['🎲 เลือกฉาก', home],
      ['✍️ เขียนต่อไม่ออก', starters],
      [isOn() ? '🔔 คำแนะนำ: เปิด' : '🔕 คำแนะนำ: ปิด', () => {
        localStorage.setItem('sm-auto', isOn() ? 'off' : 'on');
        inject(); menu();
      }],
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
    if (isOn()) say(m.extra.muse);
  }

  inject();
  ctx.eventSource.on(ctx.event_types.CHARACTER_MESSAGE_RENDERED, harvest);
  ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => { bubble.hidden = true; });

  const item = el('div', 'list-group-item flex-container flexGap5 interactable', '🎭 คิดฉากให้หน่อย');
  item.tabIndex = 0;
  item.onclick = home;
  $1('#extensionsMenu').append(item);
});
