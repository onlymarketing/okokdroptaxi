const BASE=new URL('.',document.currentScript.src).href;
const API='PASTE_APPS_SCRIPT_URL';   // Apps Script web app URL
const PHONE='+91XXXXXXXXXX';         // unga number
const page=document.body.dataset.page, $=s=>document.querySelector(s);
const valid=m=>/^[6-9]\d{9}$/.test(m);
document.getElementById('call').href='tel:'+PHONE;
const field=(n,l,extra='')=>`<label>${l}<input name="${n}" required ${extra}></label>`;
const select=(n,l,o)=>`<label>${l}<select name="${n}">${o.map(x=>`<option>${x}</option>`).join('')}</select></label>`;
const mob='inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" title="10 digit mobile number"';
const trip={out:select('trip','Trip type',['One-Way Trip','Round Trip']),
  air:select('trip','Trip type',['Pickup from Airport','Drop to Airport']),
  rent:select('trip','Package',[2,3,4,5,6,7].map(h=>`${h} Hours (${h*10} km)`))}[page];
$('#app').innerHTML=`<form class="box">${trip}${field('from','From')}${page=='rent'?'':field('to','To')}
${field('when','Pickup date and time','type="datetime-local"')}${field('name','Name')}${field('mobile','Mobile number',mob)}
<input class="hp" name="website" tabindex="-1" autocomplete="off">
<button>Check fare</button><small>By submitting, you agree that we may call you about this trip.</small></form><div id="out" aria-live="polite"></div>`;
const form=$('form');
if(page=='air'){const sync=()=>{const pick=form.trip.value.startsWith('Pickup'),a=pick?form.from:form.to,b=pick?form.to:form.from;
  a.value='Chennai International Airport';a.readOnly=true;if(b.readOnly){b.value='';b.readOnly=false}};form.trip.onchange=sync;sync()}
const send=d=>fetch(API,{method:'POST',body:JSON.stringify(d)}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0;return j});
form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button'),out=$('#out');b.disabled=true;out.textContent='Sending your request…';
  try{const j=await send({type:'fare',page,...Object.fromEntries(new FormData(form))});
    out.innerHTML='<p><b>Thank you! Our team will call you within 2 minutes to arrange your car and explain the rent.</b></p>'+j.cars.map(c=>
    `<div class="car"><img src="${BASE}images/${c.img}.jpg" alt="${c.name}" onerror="this.remove()">${c.name}</div>`).join('');
  }catch(x){out.textContent='Could not check the fare. Please call us.'}b.disabled=false};
if(!sessionStorage.getItem('asked')){const m=document.createElement('div');m.className='modal';
  m.innerHTML=`<div><form class="box"><h2>Get a call back with your fare</h2><p>No OTP. Our team will call you about your taxi booking.</p>
  ${field('mobile','Mobile number',mob)}<button>Call me back</button><button type="button" class="link">Just see the website</button></form></div>`;
  document.body.append(m);const close=()=>{sessionStorage.setItem('asked',1);m.remove()};
  m.querySelector('.link').onclick=close;
  m.querySelector('form').onsubmit=async e=>{e.preventDefault();const n=e.target.mobile.value;if(!valid(n))return;
    try{await send({type:'popup',page,mobile:n});close()}catch(x){alert('Not saved. Please try again.')}}}
