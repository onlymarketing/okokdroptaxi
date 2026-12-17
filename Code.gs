// Script Properties: BOT_TOKEN, CHAT_ID.  First time: setup() function-a oru thadava Run pannunga.
const HEAD=['Car','Image','Seats','Bags','OneWayKm','RoundKm','Batta','MinOneWay','MinRound','AirBase','AirKm','H2','H3','H4','H5','H6','H7','Description','Points','Show'];
function setup(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(ss.getSheetByName('Tariff'))return;
  const s=ss.insertSheet('Tariff');s.appendRow(HEAD);
  [['Sedan (4+1)','sedan.jpg',4,2,14,13,400,'Budget friendly for small families','AC; Clean interiors'],
   ['Etios (4+1)','etios.jpg',4,3,14,13,400,'Extra legroom and boot space','AC; Large boot'],
   ['SUV / Ertiga (6+1)','suv.jpg',6,3,19,18,400,'For family trips','AC; Extra luggage space'],
   ['Innova (6+1)','innova.jpg',7,4,19,18,400,'Comfortable for long journeys','AC; Good legroom'],
   ['Innova Crysta (6+1)','crysta.jpg',7,4,19,18,400,'Premium comfort','AC; Premium seats'],
   ['Tempo Traveller (14)','tempo.jpg',14,10,26,24,700,'For group tours','AC; Pushback seats']
  ].forEach(c=>s.appendRow([c[0],c[1],c[2],c[3],c[4],c[5],c[6],130,250,'','','','','','','','',c[7],c[8],'yes']));
  s.setFrozenRows(1);
}
function cars(){
  const v=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Tariff').getDataRange().getValues();
  return v.slice(1).map(r=>Object.fromEntries(v[0].map((h,i)=>[h,r[i]]))).filter(c=>c.Car&&String(c.Show).toLowerCase()!=='no');
}
function route(from,to){
  try{const leg=Maps.newDirectionFinder().setOrigin(from).setDestination(to).setRegion('in').getDirections().routes[0].legs[0];
    return {km:Math.round(leg.distance.value/1000),time:leg.duration.text};}catch(e){return {km:0,time:''};}
}
function fare(c,d,km){
  if(!c)return null;
  if(d.page==='rent'){const p=Number(c['H'+parseInt(d.trip)]);return p?{total:p,lines:[['Package '+d.trip,p]]}:null;}
  if(!km)return null;
  if(d.page==='air'){const r=Number(c.AirKm);if(!r)return null;const b=Number(c.AirBase)||0,x=Math.round(km*r);return {total:b+x,lines:[['Base',b],[km+' km x ₹'+r,x]]};}
  const round=d.trip==='Round Trip',r=Number(round?c.RoundKm:c.OneWayKm);if(!r)return null;
  const k=Math.max(round?km*2:km,Number(round?c.MinRound:c.MinOneWay)||0),x=Math.round(k*r),b=Number(c.Batta)||0;
  return {total:x+b,lines:[[k+' km x ₹'+r,x],['Driver batta',b]]};
}
function doGet(e){
  const p=e.parameter;
  return out(p.from&&p.to?route(p.from.slice(0,150),p.to.slice(0,150)):{cars:cars()});
}
function doPost(e){
  try{
    const d=JSON.parse(e.postData.contents);
    if(d.website||!/^[6-9]\d{9}$/.test(d.mobile))return out({ok:false});
    let km=0,f=null;
    if(d.type!=='popup'){if(d.page!=='rent')km=route(d.from,d.to).km;f=fare(cars().find(c=>c.Car===d.car),d,km);}
    const labels=['Type','Page','Trip','Car','Name','Mobile','From','To','Pickup','KM','Fare'];
    const row=[d.type,d.page,d.trip,d.car,d.name,d.mobile,d.from,d.to,d.when,km||'',f?f.total:''].map(safe);
    const lock=LockService.getScriptLock();lock.waitLock(20000);
    const ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName('Bookings')||ss.insertSheet('Bookings');
    if(!sh.getLastRow())sh.appendRow(['Timestamp'].concat(labels,['Telegram']));
    sh.appendRow([new Date()].concat(row,['pending']));const n=sh.getLastRow();lock.releaseLock();
    let status='sent';
    try{const p=PropertiesService.getScriptProperties();
      UrlFetchApp.fetch('https://api.telegram.org/bot'+p.getProperty('BOT_TOKEN')+'/sendMessage',{method:'post',payload:{chat_id:p.getProperty('CHAT_ID'),text:labels.map((l,i)=>l+': '+(row[i]||'-')).join('\n')}});
    }catch(x){status='failed';}
    sh.getRange(n,13).setValue(status);
    return out({ok:true,km:km,fare:f});
  }catch(x){console.error(x);return out({ok:false});}
}
function safe(v){v=String(v||'').slice(0,200);return /^[=+\-@]/.test(v)?"'"+v:v;}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
