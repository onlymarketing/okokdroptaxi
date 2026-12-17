const page=document.body.dataset.page,$=s=>document.querySelector(s),AIR='Chennai International Airport';
const PLACES=[AIR,'Chennai Central','Egmore','Koyambedu','Tambaram','T Nagar','Velachery','Anna Nagar','Adyar','Porur','OMR Sholinganallur','Guindy','Chengalpattu','Mahabalipuram','Kanchipuram','Vellore','Tiruvannamalai','Tirupati','Pondicherry','Villupuram','Cuddalore','Chidambaram','Kumbakonam','Thanjavur','Trichy','Salem','Erode','Tiruppur','Coimbatore','Ooty','Kodaikanal','Dindigul','Madurai','Rameswaram','Tirunelveli','Kanyakumari','Nagercoil','Thoothukudi','Hosur','Bangalore','Bangalore Airport','Mysore'];
const inp=(n,l,x='')=>`<label>${l}<input name="${n}" required autocomplete="off" ${x}></label>`;
const sel=(n,l,o)=>`<label>${l}<select name="${n}">${o.map(v=>`<option>${v}</option>`).join('')}</select></label>`;
const mob='type="tel" inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" title="10 digit mobile number" placeholder="10 digit mobile number"';
const trip={out:sel('trip','Trip type',['One-Way Trip','Round Trip']),air:sel('trip','Trip type',['Pickup from Airport','Drop to Airport']),rent:sel('trip','Package',[2,3,4,5,6,7].map(h=>`${h} Hours (${h*10} km)`))}[page];
const times=[...Array(48)].map((_,i)=>`${(Math.floor(i/2)%12)||12}:${i%2?'30':'00'} ${i<24?'AM':'PM'}`);
const day=n=>{const d=new Date(Date.now()+n*864e5);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
$('#app').innerHTML=`<form class="box">${trip}${inp('from','From','placeholder="Type pickup place"')}${page=='rent'?'':inp('to','To','placeholder="Type drop place"')}
${inp('date','Pickup date',`type="date" min="${day(0)}" value="${day(0)}"`)}<div class="quick"><button type="button" data-d="0">Today</button><button type="button" data-d="1">Tomorrow</button></div>
${sel('time','Pickup time',times)}${inp('name','Name')}${inp('mobile','Mobile number',mob)}<input class="hp" name="website" tabindex="-1" autocomplete="off">
<button>🚕 Check fare</button><small>By submitting, you agree that we may call you about this trip.</small></form><div id="out" aria-live="polite"></div>`;
const form=$('#app form');form.time.value='9:00 AM';$('#call').href='tel:'+PHONE;
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>form.date.value=day(+b.dataset.d));
for(const n of ['from','to']){const i=form[n];if(!i)continue;const box=document.createElement('div');box.className='sug';box.hidden=true;i.after(box);
  const show=()=>{const q=i.value.toLowerCase();const m=PLACES.filter(p=>p.toLowerCase().includes(q)&&p!==i.value).slice(0,8);box.innerHTML=m.map(p=>`<div>${p}</div>`).join('');box.hidden=!m.length};
  i.oninput=i.onfocus=show;i.onblur=()=>box.hidden=true;box.onpointerdown=e=>{e.preventDefault();if(e.target!==box){i.value=e.target.textContent;box.hidden=true}}}
if(page=='air'){const set=()=>{const pick=form.trip.value.startsWith('Pickup');form.from.value=pick?AIR:'';form.to.value=pick?'':AIR};form.trip.onchange=set;set()}
const q=new URLSearchParams(location.search);for(const n of ['from','to'])if(q.get(n)&&form[n])form[n].value=q.get(n);
const send=d=>fetch(API,{method:'POST',body:JSON.stringify(d)}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0;return j});
form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button:not([type])'),out=$('#out');b.disabled=true;out.textContent='Sending your request…';
  const d=Object.fromEntries(new FormData(form));d.when=d.date+' '+d.time;
  try{const j=await send({type:'fare',page,...d});out.innerHTML='<h2>Thank you! Our team will call you within 2 minutes to arrange your car and explain the rent.</h2><div class="cars">'+j.cars.map(c=>`<div class="car"><img src="${c.img}.jpg" alt="${c.name}" onerror="this.outerHTML='<i>🚖</i>'">${c.name}</div>`).join('')+'</div>';out.scrollIntoView()}
  catch(x){out.textContent='Sorry, the request was not sent. Please call us.'}b.disabled=false};
const m=document.createElement('div');m.className='modal';
m.innerHTML=`<form class="box"><img src="logo.png" alt=""><h3>📱 Your mobile number</h3><p>No OTP. Your number is kept secure and used only to contact you about your taxi booking.</p>${inp('mobile','',mob)}<button>Submit</button><button type="button" class="x">Close</button></form>`;
document.body.append(m);m.querySelector('.x').onclick=()=>m.remove();
m.querySelector('form').onsubmit=async e=>{e.preventDefault();try{await send({type:'popup',page,mobile:e.target.mobile.value});m.remove()}catch(x){alert('Not saved. Please try again.')}};
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{threshold:.05});document.querySelectorAll('.reveal').forEach(s=>io.observe(s));
