// Script Properties la: BOT_TOKEN, CHAT_ID
// Rate = base + km * perKm. null = "We will call you". UNGA RATE PODUNGA.
const CARS = [
  {name:'Sedan', img:'sedan', one:null, round:null, air:null, rent:{}},
  {name:'Business Sedan', img:'business', one:null, round:null, air:null, rent:{}},
  {name:'SUV', img:'suv', one:null, round:null, air:null, rent:{}}
];  // rent example: rent:{2:500, 3:700}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website || !/^[6-9]\d{9}$/.test(d.mobile)) return out({ok:false});
    let km = '', cars = [];
    if (d.type === 'fare') {
      if (d.page !== 'rent') {
        try {
          const r = Maps.newDirectionFinder().setOrigin(d.from).setDestination(d.to).getDirections();
          km = Math.round(r.routes[0].legs[0].distance.value / 1000);
        } catch (x) { km = ''; }
      }
      cars = CARS.map(c => {
        let fare = null;
        if (d.page === 'rent') fare = c.rent[parseInt(d.trip)] || null;
        else {
          const round = d.trip === 'Round Trip';
          const t = d.page === 'air' ? c.air : round ? c.round : c.one;
          if (t && km) fare = Math.round(t[0] + km * (round ? 2 : 1) * t[1]);
        }
        return {name:c.name, img:c.img, fare:fare};
      });
    }
    const row = [d.type, d.page, d.trip, d.name, d.mobile, d.from, d.to, d.when, km,
      cars.map(c => c.name + ': ' + (c.fare || '-')).join(', ')].map(safe);
    lock.waitLock(20000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
    if (!sh.getLastRow()) sh.appendRow(['Timestamp','Type','Page','Trip','Name','Mobile','From','To','Pickup','KM','Fares','Telegram']);
    sh.appendRow([new Date()].concat(row, ['pending']));
    const n = sh.getLastRow();
    lock.releaseLock();
    let status = 'sent';
    try {
      const p = PropertiesService.getScriptProperties();
      const labels = ['Type','Page','Trip','Name','Mobile','From','To','Pickup','KM','Fares'];
      UrlFetchApp.fetch('https://api.telegram.org/bot' + p.getProperty('BOT_TOKEN') + '/sendMessage', {
        method:'post', payload:{chat_id:p.getProperty('CHAT_ID'),
        text: labels.map((l,i) => l + ': ' + (row[i] || '-')).join('\n')}});
    } catch (x) { status = 'failed'; }
    sh.getRange(n, 12).setValue(status);
    return out({ok:true, km:km, cars:cars});
  } catch (x) { console.error(x); return out({ok:false}); }
}
function safe(v){ v = String(v || '').slice(0,200); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
