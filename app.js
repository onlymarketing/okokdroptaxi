const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const page=document.body.dataset.page,$=s=>document.querySelector(s),AIR='Chennai International Airport';
const PLACES=['Chennai International Airport', 'Central Railway Station, Chennai', 'Egmore, Chennai', 'Koyambedu, Chennai', 'Tambaram, Chennai', 'T Nagar, Chennai', 'Velachery, Chennai', 'Anna Nagar, Chennai', 'Adyar, Chennai', 'Porur, Chennai', 'Guindy, Chennai', 'Chromepet, Chennai', 'Pallavaram, Chennai', 'Perungalathur, Chennai', 'Vandalur, Chennai', 'Sholinganallur, Chennai', 'Thoraipakkam, Chennai', 'Medavakkam, Chennai', 'Ambattur, Chennai', 'Avadi, Chennai', 'Poonamallee, Chennai', 'Vadapalani, Chennai', 'Mylapore, Chennai', 'Triplicane, Chennai', 'Perambur, Chennai', 'Madhavaram, Chennai', 'Kilambakkam, Chennai', 'Navalur, Chennai', 'Siruseri, Chennai', 'Gandhipuram, Coimbatore', 'RS Puram, Coimbatore', 'Peelamedu, Coimbatore', 'Saravanampatti, Coimbatore', 'Singanallur, Coimbatore', 'Ukkadam, Coimbatore', 'Airport, Coimbatore', 'Electronic City, Bangalore', 'Whitefield, Bangalore', 'Majestic, Bangalore', 'Koramangala, Bangalore', 'Hebbal, Bangalore', 'Airport, Bangalore', 'Mattuthavani, Madurai', 'Periyar, Madurai', 'Airport, Madurai', 'Srirangam, Trichy', 'Central Bus Stand, Trichy', 'Airport, Trichy', 'Chennai', 'Coimbatore', 'Bangalore', 'Madurai', 'Trichy', 'Salem', 'Erode', 'Tiruppur', 'Vellore', 'Tirupati', 'Tiruvannamalai', 'Pondicherry', 'Villupuram', 'Cuddalore', 'Chidambaram', 'Kumbakonam', 'Thanjavur', 'Mayiladuthurai', 'Nagapattinam', 'Velankanni', 'Tiruvarur', 'Karaikal', 'Karaikudi', 'Sivaganga', 'Ramanathapuram', 'Rameswaram', 'Virudhunagar', 'Sivakasi', 'Tirunelveli', 'Tenkasi', 'Courtallam', 'Thoothukudi', 'Tiruchendur', 'Kanyakumari', 'Nagercoil', 'Dindigul', 'Palani', 'Kodaikanal', 'Theni', 'Ooty', 'Coonoor', 'Pollachi', 'Valparai', 'Mettupalayam', 'Sathyamangalam', 'Gobichettipalayam', 'Namakkal', 'Karur', 'Perambalur', 'Ariyalur', 'Jayankondam', 'Neyveli', 'Virudhachalam', 'Kallakurichi', 'Ulundurpet', 'Tindivanam', 'Gingee', 'Chengalpattu', 'Mahabalipuram', 'Kanchipuram', 'Arakkonam', 'Ranipet', 'Arcot', 'Ambur', 'Vaniyambadi', 'Tirupattur', 'Krishnagiri', 'Hosur', 'Dharmapuri', 'Yercaud', 'Mettur', 'Sriperumbudur', 'Tiruvallur', 'Tiruttani', 'Gudiyatham', 'Pattukkottai', 'Pudukkottai', 'Manapparai', 'Tiruchengode', 'Rasipuram', 'Attur', 'Udumalpet', 'Dharapuram', 'Kovilpatti', 'Rajapalayam', 'Aruppukkottai', 'Paramakudi', 'Sirkazhi', 'Vedaranyam', 'Mannargudi', 'Mysore', 'Tumkur', 'Nellore', 'Chittoor', 'Kalahasti', 'Palakkad', 'Thrissur', 'Kochi', 'Munnar', 'Trivandrum', 'Guruvayur'];
const inp=(n,l,x='')=>`<label>${l}<input name="${n}" required autocomplete="off" ${x}></label>`;
const sel=(n,l,o)=>`<label>${l}<select name="${n}">${o.map(v=>`<option>${v}</option>`).join('')}</select></label>`;
const mob='type="tel" inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" title="10 digit mobile number" placeholder="10 digit mobile number"';
const trip={out:sel('trip','Trip type',['One-Way Trip','Round Trip']),air:sel('trip','Trip type',['Pickup from Airport','Drop to Airport']),rent:sel('trip','Package',[2,3,4,5,6,7].map(h=>`${h} Hours (${h*10} km)`))}[page];
const times=[...Array(48)].map((_,i)=>`${(Math.floor(i/2)%12)||12}:${i%2?'30':'00'} ${i<24?'AM':'PM'}`);
const day=n=>{const d=new Date(Date.now()+n*864e5);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
$('#app').innerHTML=`<form class="box">${trip}${inp('from','From','placeholder="Type pickup place"')}${page=='rent'?'':inp('to','To','placeholder="Type drop place"')}
${inp('date','Pickup date',`type="date" min="${day(0)}" value="${day(0)}"`)}<div class="quick"><button type="button" data-d="0">Today</button><button type="button" data-d="1">Tomorrow</button></div>
${sel('time','Pickup time',times)}<label>Select your car</label><div class="pick"></div><input type="hidden" name="car">${inp('name','Name')}${inp('mobile','Mobile number',mob)}<input class="hp" name="website" tabindex="-1" autocomplete="off">
<button>🚕 Check fare</button><small>By submitting, you agree that we may call you about this trip.</small></form><div id="out" aria-live="polite"></div>`;
const form=$('#app form');form.time.value='9:00 AM';$('#call').href='tel:'+PHONE;
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>form.date.value=day(+b.dataset.d));
const G=typeof GKEY!=='undefined'?GKEY:'';
async function places(q){try{
  if(G){const j=await(await fetch('https://places.googleapis.com/v1/places:autocomplete',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':G},body:JSON.stringify({input:q,includedRegionCodes:['in']})})).json();return (j.suggestions||[]).map(x=>x.placePrediction.text.text)}
  const j=await(await fetch('https://photon.komoot.io/api/?limit=15&bbox=68,6,98,36&q='+encodeURIComponent(q))).json();
  return j.features.map(f=>{const p=f.properties;return [...new Set([p.name,p.street,p.district,p.city,p.county,p.state,p.postcode].filter(Boolean))].join(', ')});
}catch(x){return []}}
for(const n of ['from','to']){const i=form[n];if(!i)continue;const box=document.createElement('div');box.className='sug';box.hidden=true;i.after(box);let timer;
  const paint=m=>{box.innerHTML=[...new Set(m)].slice(0,25).map(p=>`<div>📍 <span>${esc(p)}</span></div>`).join('');box.hidden=!m.length||document.activeElement!==i};
  const show=()=>{const v=i.value,q=v.toLowerCase();const local=PLACES.filter(p=>p.toLowerCase().includes(q)).sort((a,b)=>b.toLowerCase().startsWith(q)-a.toLowerCase().startsWith(q));paint(local);clearTimeout(timer);
    if(v.length>2)timer=setTimeout(async()=>{const r=await places(v);if(i.value===v&&r.length)paint([...r,...local])},300)};
  i.oninput=i.onfocus=show;i.onblur=()=>box.hidden=true;box.onpointerdown=e=>e.preventDefault();
  box.onclick=e=>{const d=e.target.closest('.sug>div');if(d){i.value=d.querySelector('span').textContent;box.hidden=true;track()}};i.onchange=()=>track()}
if(page=='air'){const set=()=>{const pick=form.trip.value.startsWith('Pickup');form.from.value=pick?AIR:'';form.to.value=pick?'':AIR};form.trip.onchange=()=>{set();track()};set()}
const q=new URLSearchParams(location.search);for(const n of ['from','to'])if(q.get(n)&&form[n])form[n].value=q.get(n);
const send=d=>fetch(API,{method:'POST',body:JSON.stringify(d)}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0;return j});
function calc(c,d,km){
  if(page==='rent'){const p=Number(c['H'+parseInt(d.trip)]);return p?{total:p,lines:[['Package '+d.trip,p]]}:null}
  if(!km)return null;
  if(page==='air'){const r=Number(c.AirKm);if(!r)return null;const b=Number(c.AirBase)||0,x=Math.round(km*r);return {total:b+x,lines:[['Base',b],[km+' km x ₹'+r,x]]}}
  const round=d.trip==='Round Trip',r=Number(round?c.RoundKm:c.OneWayKm);if(!r)return null;
  const k=Math.max(round?km*2:km,Number(round?c.MinRound:c.MinOneWay)||0),x=Math.round(k*r),b=Number(c.Batta)||0;
  return {total:x+b,lines:[[k+' km x ₹'+r,x],['Driver batta',b]]}}
const fareHTML=(f,wait)=>f?f.lines.map(l=>`<div class="row">${esc(l[0])}<b>₹${esc(l[1])}</b></div>`).join('')+`<div class="row total">Estimated fare<b>₹${esc(f.total)}</b></div><small>Toll, parking and permit extra.</small>`:`<p>${wait?'Calculating distance and fare…':'Our team will explain the rent.'}</p>`;
form.onsubmit=e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(form));d.when=d.date+' '+d.time;const data={page,...d};
  const c=CARS.find(x=>x.Car===d.car)||CARS[0],km=KMKEY===(d.from||'').trim()+(d.to||'').trim()?KMV:0;
  const w=document.createElement('div');w.className='modal';
  w.innerHTML=`<div class="box sum"><h3>Trip details and fare</h3>${img(c)}<p><b>${esc(d.name)}</b> · ${esc(d.mobile)}<br>${esc(d.from)}${d.to?' → '+esc(d.to):''}<br>${esc(d.when)} · ${esc(d.trip)}<br>${esc(d.car)}${km?' · '+km+' km':''}</p>
  ${d.to?`<iframe class="mini" title="Route map" src="${mapURL(d.from,d.to)}"></iframe>`:''}<div class="fare">${fareHTML(calc(c,d,km),page!=='rent'&&!km)}</div><p class="status" aria-live="polite">Our team will call you within 2 minutes to arrange your car.</p><button>Confirm booking</button><button class="x">Close</button></div>`;
  document.body.append(w);photos();w.querySelector('.x').onclick=()=>w.remove();
  const st=w.querySelector('.status');
  if(page!=='rent'&&!km)getRoute(d.from,d.to).then(j=>w.querySelector('.fare').innerHTML=(j.km?`<div class="row">Distance<b>${j.km} km</b></div>`:'')+fareHTML(calc(c,d,j.km),false));
  send({type:'fare',...data}).catch(()=>st.textContent='⚠️ Request not sent. Please call '+PHONE);
  const ok=w.querySelector('button');ok.onclick=()=>{ok.disabled=true;ok.textContent='✅ Booking request sent';send({type:'confirm',...data}).catch(()=>{ok.disabled=false;ok.textContent='Not sent. Tap to retry'})}};
const m=document.createElement('div');m.className='modal';
m.innerHTML=`<form class="box"><img src="logo.png" alt=""><h3>📱 Your mobile number</h3><p>No OTP. Your number is kept secure and used only to contact you about your taxi booking.</p>${inp('mobile','',mob)}<button>Submit</button><button type="button" class="x">Close</button></form>`;
const load=()=>{try{return localStorage.getItem('mobile')||''}catch(x){return ''}};
form.mobile.value=load();
let fromTab=false;try{fromTab=sessionStorage.getItem('tab');sessionStorage.removeItem('tab')}catch(x){}
if(!fromTab)document.body.append(m);
m.querySelector('.x').onclick=()=>m.remove();
m.querySelector('form').onsubmit=e=>{e.preventDefault();const n=e.target.mobile.value;if(!/^[6-9]\d{9}$/.test(n))return;
  form.mobile.value=n;try{localStorage.setItem('mobile',n)}catch(x){}m.remove();send({type:'popup',page,mobile:n}).catch(()=>{})};
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{threshold:.05});document.querySelectorAll('.reveal').forEach(s=>io.observe(s));

const hero=$('.hero');hero.after(Object.assign(document.createElement('div'),{className:'cta',innerHTML:`<a href="tel:${PHONE}">📞 Call +91 86081 99000</a><a href="https://wa.me/${PHONE.slice(1)}">💬 WhatsApp</a>`}));
$('#app').insertAdjacentHTML('afterend','<section id="map" hidden><h2>Route map and distance</h2><p id="dist"></p><iframe title="Route map" loading="lazy"></iframe></section><section id="fleet" hidden><h2>Vehicle tariff</h2><div class="quick"><button data-w="OneWayKm">One way</button><button data-w="RoundKm">Round trip</button></div><div class="cars"></div></section>');
let last='',KMKEY='',KMV=0;const ROUTES={};
function mapURL(f,t){return `https://maps.google.com/maps?saddr=${encodeURIComponent(f)}&daddr=${encodeURIComponent(t)}&output=embed`}
function getRoute(f,t){const k=f+'|'+t;return ROUTES[k]||(ROUTES[k]=fetch(`${API}?from=${encodeURIComponent(f)}&to=${encodeURIComponent(t)}`).then(r=>r.json()).catch(()=>{delete ROUTES[k];return {km:0}}))}
async function track(){if(!form.to)return;const f=form.from.value.trim(),t=form.to.value.trim();if(!f||!t||f+t==last)return;last=f+t;
  $('#map').hidden=false;$('#map iframe').src=mapURL(f,t);$('#dist').textContent='Checking distance…';
  const j=await getRoute(f,t);if(last!=f+t)return;KMKEY=f+t;KMV=j.km;$('#dist').textContent=j.km?`Distance: ${j.km} km · Travel time: about ${j.time}`:''}
track();
const D=(n,img,wiki,s,b,o,r,bt)=>({Car:n,Image:img,wiki,Seats:s,Bags:b,OneWayKm:o,RoundKm:r,MinOneWay:130,MinRound:250,Batta:bt,Description:'',Points:'AC;Clean interiors'});
const BASECARS=[D('Sedan (4+1)','sedan.jpg','Suzuki_Dzire',4,2,14,13,400),D('Etios (4+1)','etios.jpg','Toyota_Etios',4,3,14,13,400),D('SUV / Ertiga (6+1)','suv.jpg','Suzuki_Ertiga',6,3,19,18,400),D('Innova (6+1)','innova.jpg','Toyota_Innova',7,4,19,18,400),D('Innova Crysta (6+1)','crysta.jpg','Toyota_Innova',7,4,19,18,400),D('Tempo Traveller (14)','tempo.jpg','Force_Traveller',14,10,26,24,700)];
let CARS=BASECARS,KM='OneWayKm';const PHOTO={};
const img=(c)=>`<img data-car="${esc(c.Car)}" src="${esc(PHOTO[c.Car]||c.Image)}" alt="${esc(c.Car)}" loading="lazy">`;
function photos(){document.querySelectorAll('img[data-car]').forEach(i=>{i.onerror=async()=>{i.onerror=()=>i.style.visibility='hidden';
  const n=i.dataset.car,w=(BASECARS.find(b=>b.Car===n)||{}).wiki;
  try{const j=await(await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+w)).json();i.src=PHOTO[n]=j.thumbnail.source}catch(x){i.style.visibility='hidden'}};
  if(i.complete&&!i.naturalWidth)i.onerror()})}
const rate=c=>page=='rent'||!c[KM]?'':`₹${esc(c[KM])}/km`;
function picker(){if(!CARS.some(c=>c.Car===form.car.value))form.car.value=CARS[0].Car;
  $('.pick').innerHTML=CARS.map((c,i)=>`<button type="button" class="opt${c.Car===form.car.value?' sel':''}" data-p="${i}">${img(c)}<b>${esc(c.Car)}</b><span>${rate(c)}</span></button>`).join('');
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{form.car.value=CARS[b.dataset.p].Car;document.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o===b))});photos()}
function fleet(){$('#fleet .cars').innerHTML=CARS.map((c,i)=>`<div class="car">${img(c)}<h3>${esc(c.Car)}</h3><div class="rate">${rate(c)}</div>${page!='rent'?`<small>Driver batta ₹${esc(c.Batta)}</small>`:''}<small>👤 ${esc(c.Seats)} seats · 🧳 ${esc(c.Bags)} bags<br>${esc(c.Description)}</small><ul>${String(c.Points).split(';').map(p=>`<li>${esc(p.trim())}</li>`).join('')}</ul><button data-c="${i}">Book now</button></div>`).join('');
  document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{form.car.value=CARS[b.dataset.c].Car;picker();form.scrollIntoView()});
  document.querySelectorAll('[data-w]').forEach(b=>b.classList.toggle('sel',b.dataset.w===KM));photos()}
function slider(){const x=CARS.map(c=>`<figure>${img(c)}<figcaption>${esc(c.Car)}</figcaption></figure>`).join('');$('.move').innerHTML=`<div>${x}${x}</div>`;photos()}
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{KM=b.dataset.w;fleet()});
form.trip.addEventListener('change',()=>{KM=form.trip.value=='Round Trip'?'RoundKm':'OneWayKm';picker();fleet()});
const left=document.createElement('div');left.append($('.hero h1'),$('.cta'));left.insertAdjacentHTML('beforeend','<div class="move"></div>');
$('.road').remove();$('.hero').append(left,$('#app'));
$('footer').insertAdjacentHTML('beforeend','<br><small>Car photos may be from <a href="https://en.wikipedia.org">Wikipedia / Wikimedia Commons</a> contributors (see each car’s article for licence) and are for illustration.</small>');
const draw=()=>{$('#fleet').hidden=false;picker();fleet();slider()};draw();
fetch(API).then(r=>r.json()).then(j=>{if(j.cars&&j.cars.length){CARS=j.cars;draw()}}).catch(()=>console.warn('Tariff sheet not connected: check API in config.js'));
form.insertAdjacentHTML('afterbegin','<div class="tabs">'+[['out','outstation.html','Outstation','One way · Round trip'],['air','airport.html','Airport','Pick · Drop'],['rent','rental.html','Rental','Hourly booking']].map(t=>`<a href="${t[1]}" class="${t[0]===page?'sel':''}"><b>${t[2]}</b><small>${t[3]}</small></a>`).join('')+'</div>');
document.querySelectorAll('.tabs a').forEach(a=>a.onclick=()=>{try{sessionStorage.setItem('tab',1)}catch(x){}});
$('footer').insertAdjacentHTML('beforeend','<br><small>Address suggestions: © OpenStreetMap contributors / Google</small>');
