
const ENHANCEMENTS=[
 {slot:'hope',num:'01',title:'Your Future Will Be Better Than Your Past',arabic:'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ',translit:'Wa lal-ākhiratu khayrun laka minal-ūlā',english:'And the Hereafter is better for you than the first [life]. — Surah Ad-Duhaa 93:4',repeat:'A reminder of hope from Allah'},
 {slot:'hope',num:'02',title:'Ya Razzaqu, Ya Fattahu, Ya Kareemu',arabic:'يَا رَزَّاقُ، يَا فَتَّاحُ، يَا كَرِيمُ',translit:'Ya Razzaqu, Ya Fattahu, Ya Kareemu',english:'O Provider, O Opener, O Most Generous. A daily dhikr asking Allah for halal provision and opened doors.',repeat:'Repeat around 40 times every day',counter:40}
];
const HEALING=[{"slot": "healing", "num": "01", "title": "For Sickness That Cannot Be Cured", "arabic": "رَبِّ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", "translit": "Rabbi annī massaniyad-ḍurru wa anta arḥamur-rāḥimīn", "english": "My Lord, adversity has touched me, and You are the Most Merciful of the merciful. — Surah Al-Anbiya 21:83. Read this ayat abundantly, asking Allah for tranquility.", "repeat": "Surah Al-Anbiya 21:83"}, {"slot": "healing", "num": "02", "title": "For Clear Eyesight Until Old Age", "arabic": "اللَّهُمَّ عَافِنِي فِي بَصَرِي لَا إِلَهَ إِلَّا أَنْتَ", "translit": "Allāhumma ‘āfinī fī baṣarī, lā ilāha illā anta", "english": "O Allah, grant health to my eyesight. There is no god but You.", "repeat": "A daily amalan for the eyes"}, {"slot": "healing", "num": "03", "title": "Beri Makan Ruhmu Feed Your Soul", "arabic": "الْفَاتِحَة", "translit": "Khusūṣan ilā rūḥī wal-jasadī (say your name bin/binti …), Al-Fatihah 3 times. Assalāmu‘alaika yā rūḥī, assalāmu‘alaika yā jasadī. Assalāmu‘alaika yā rijālul-ghaib, yā nūrullāh, yā nūr Muḥammad.", "english": "A practice for a calm heart: read with focus, eyes closed, right hand on the left chest. After reading, take 3 long breaths. InsyaAllah, the heart feels calm and sustenance opens.", "repeat": "Al-Fatihah 3 times"}, {"slot": "healing", "num": "04", "title": "Prophet Muhammad's Do'a for Healing", "arabic": "اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا", "translit": "Allāhumma Rabban-nās, adhibil-ba’sa, ishfi anta ash-shāfī, lā shifā’a illā shifā’uka, shifā’an lā yughādiru saqamā", "english": "O Allah, Lord of mankind, remove the harm. Heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no sickness behind. — HR. Bukhari & Muslim. Keep seeking medical treatment, and ask healing only from Allah.", "repeat": "HR. Bukhari & Muslim"}, {"slot": "healing", "num": "05", "title": "Do'a for Complete Health (Afiyah)", "arabic": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", "translit": "Allāhumma ‘āfinī fī badanī, Allāhumma ‘āfinī fī sam‘ī, Allāhumma ‘āfinī fī baṣarī, lā ilāha illā anta", "english": "O Allah, grant health to my body. O Allah, grant health to my hearing. O Allah, grant health to my eyesight. There is no god but You.", "repeat": "For body, hearing and eyesight"}];
const LS='doa-reminder-v1';
function load(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}}
function save(s){localStorage.setItem(LS,JSON.stringify(s))}
let state=load();
state.slots=state.slots||{};
SLOTS.forEach(s=>{ if(!state.slots[s.id]) state.slots[s.id]={time:s.time,on:true,index:0}; });
state.done=state.done||{}; state.favs=state.favs||[]; state.streak=state.streak||{count:0,last:''};
save(state);
const today=()=>new Date().toISOString().slice(0,10);
function renderSlots(){
  const el=document.getElementById('slots'); el.innerHTML='';
  SLOTS.forEach(s=>{
    const st=state.slots[s.id];
    const div=document.createElement('div'); div.className='slot';
    div.innerHTML=`<div><b>${s.label}</b><div class="small">Poster ${st.index+1} of 10 next${state.done[today()]&&state.done[today()][s.id]?' · Ameen said today ✓':''}</div></div>
    <div><input type="time" value="${st.time}" data-slot="${s.id}"> <label><input type="checkbox" data-on="${s.id}" ${st.on?'checked':''}> On</label></div>`;
    el.appendChild(div);
  });
  el.querySelectorAll('input[type=time]').forEach(i=>i.onchange=e=>{state.slots[e.target.dataset.slot].time=e.target.value;save(state);});
  el.querySelectorAll('input[data-on]').forEach(i=>i.onchange=e=>{state.slots[e.target.dataset.on].on=e.target.checked;save(state);});
  updateCount();
}
function updateCount(){
  const d=state.done[today()]||{}; const n=Object.keys(d).length;
  document.getElementById('today').textContent=`Today: ${n} of 5 · Streak: ${state.streak.count} day${state.streak.count===1?'':'s'}`;
}
function showDoa(slotId){
  const items=DOAS.filter(x=>x.slot===slotId);
  const st=state.slots[slotId];
  const item=items[st.index % items.length];
  st.index=(st.index+1)%items.length; save(state); renderSlots();
  showPoster(item);
}
function showPoster(item){
  const el=document.getElementById('poster');
  el.dataset.slot=item.slot; el.dataset.num=item.num;
  el.innerHTML=`
  <div class="poster poster-${item.slot}" id="flip">
    <div><b>${item.title}</b>${item.slot==='hope'?' · Daily Hope &amp; Rizq':item.slot==='healing'?' · Healing &amp; Sustenance':` · ${item.slot} ${item.num} / 10`}</div>
    <img id="posterImg" alt="${item.title} poster" src="">
    <div class="arabic-box" id="posterText" style="display:none"><div class="arabic">${item.arabic}</div></div>
    <div class="small">Tap the poster to flip and learn</div>
    <div id="learn" class="hidden">
      <div class="how"><b>HOW TO READ</b><div><i>${item.translit}</i></div></div>
      <div class="how"><b>ENGLISH</b><div>${item.english}</div></div>
      <div class="small">${item.repeat}</div>
    </div>
  </div>
  ${item.counter?`<div class="beads-wrap" aria-label="Zikir beads counter">
    <div class="beads-ring" id="beadsRing">${Array.from({length:item.counter},(_,i)=>`<span class="bead" style="--i:${i};--n:${item.counter}"></span>`).join('')}<span class="beads-marker">◆</span></div>
    <p><button class="count-btn" id="countBtn">TAP TO COUNT • 0 / ${item.counter}</button></p>
    <p class="small" id="countMsg">Tap the gold button each time you recite. The zikir beads move as you tap.</p>
    <p><button class="gold" id="countReset">Reset</button></p>
  </div>`:''}
  <p><button class="primary" id="ameen">Ameen — I have read it</button>
  <button class="gold" id="fav">♡ Favourite</button>
  ${['hope','healing'].includes(item.slot)?'':`<button class="gold" id="nextDoa">Next ${(SLOTS.find(s=>s.id===item.slot)||{}).label||item.slot} Doa</button>`}</p>`;
  fetch(`posters/${item.slot}/${item.num}.b64`).then(r=>r.text()).then(b64=>{ const img=document.getElementById('posterImg'); if(img) img.src='data:image/png;base64,'+b64.trim(); }).catch(()=>{ const t=document.getElementById('posterText'); if(t) t.style.display='block'; const img=document.getElementById('posterImg'); if(img) img.style.display='none'; });
  document.getElementById('flip').onclick=e=>{ if(e.target.closest('button'))return; document.getElementById('learn').classList.toggle('hidden'); const img=document.getElementById('posterImg'); if(img) img.style.display=document.getElementById('learn').classList.contains('hidden')?'block':'none'; };
  document.getElementById('ameen').onclick=()=>{
    const t=today(); state.done[t]=state.done[t]||{}; if(!['hope','healing'].includes(item.slot)) state.done[t][item.slot]=true;
    if(state.streak.last!==t){ const y=new Date(Date.now()-86400000).toISOString().slice(0,10); state.streak.count=(state.streak.last===y)?state.streak.count+1:1; state.streak.last=t; }
    save(state); updateCount(); renderSlots();
    document.getElementById('ameen').textContent='Ameen ✓ recorded';
  };
  const key=item.slot+'-'+item.num;
  const favBtn=document.getElementById('fav');
  const refreshFav=()=>{ favBtn.textContent=state.favs.includes(key)?'♥ Favourited':'♡ Favourite'; };
  refreshFav();
  favBtn.onclick=()=>{ state.favs=state.favs.includes(key)?state.favs.filter(x=>x!==key):[...state.favs,key]; save(state); refreshFav(); renderFavs(); };
  const nextBtn=document.getElementById('nextDoa'); if(nextBtn) nextBtn.onclick=()=>showDoa(item.slot);
  if(item.counter){
    let count=0; const ring=document.getElementById('beadsRing'); const beads=[...ring.querySelectorAll('.bead')];
    const btn=document.getElementById('countBtn'); const msg=document.getElementById('countMsg');
    const paint=()=>{
      ring.style.transform=`rotate(${-count*(360/item.counter)}deg)`;
      beads.forEach((b,i)=>{ b.classList.toggle('counted',i<count); b.classList.toggle('current',i===count-1); });
      btn.textContent=count>=item.counter?`ALHAMDULILLAH • ${item.counter} / ${item.counter}`:`TAP TO COUNT • ${count} / ${item.counter}`;
      msg.textContent=count>=item.counter?'Alhamdulillah — 40 complete. May Allah open halal doors for you.':'Tap the gold button each time you recite. The zikir beads move as you tap.';
    };
    btn.onclick=()=>{ if(count<item.counter){ count++; paint(); if(navigator.vibrate) navigator.vibrate(15); } };
    document.getElementById('countReset').onclick=()=>{ count=0; paint(); };
    paint();
  }
  el.scrollIntoView({behavior:'smooth'});
}
function renderFavs(){
  const el=document.getElementById('favs'); el.innerHTML='';
  if(!state.favs.length){ el.innerHTML='<p class="small">No favourites yet. Tap the heart on a doa to save it here.</p>'; return; }
  state.favs.forEach(k=>{
    const [slot,num]=k.split('-');
    const item=[...DOAS,...ENHANCEMENTS,...HEALING].find(x=>x.slot===slot&&x.num===num); if(!item)return;
    const b=document.createElement('button'); b.textContent=item.slot==='hope'?`Daily Hope & Rizq — ${item.title}`:item.slot==='healing'?`Healing & Sustenance — ${item.title}`:`${item.slot} ${num} — ${item.title}`; b.onclick=()=>showPoster(item); el.appendChild(b);
  });
}
document.getElementById('showNow').onclick=()=>{
  const now=new Date(); const h=now.getHours();
  const slot = h<10?'morning': h<13?'noon': h<16?'afternoon': h<19?'evening':'sleep';
  showDoa(slot);
};
function openCategory(title,items){
  document.getElementById('catTitle').textContent=title;
  const grid=document.getElementById('catGrid'); grid.innerHTML='';
  items.forEach(item=>{ const b=document.createElement('button'); b.className='hope-card'; b.innerHTML=`<b>${item.title}</b><span>${item.repeat}</span>`; b.onclick=()=>showPoster(item); grid.appendChild(b); });
  const view=document.getElementById('categoryView'); view.classList.remove('hidden'); view.scrollIntoView({behavior:'smooth'});
}
document.getElementById('catHope').onclick=()=>openCategory('Daily Hope & Rizq',ENHANCEMENTS);
document.getElementById('catHealing').onclick=()=>openCategory('Healing & Sustenance',HEALING);
document.getElementById('catBack').onclick=()=>document.getElementById('categoryView').classList.add('hidden');
document.getElementById('tabToday').onclick=()=>{document.getElementById('viewToday').classList.remove('hidden');document.getElementById('viewFavs').classList.add('hidden');};
document.getElementById('tabFavs').onclick=()=>{document.getElementById('viewToday').classList.add('hidden');document.getElementById('viewFavs').classList.remove('hidden');renderFavs();};
setInterval(()=>{
  const now=new Date(); const hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  SLOTS.forEach(s=>{ const st=state.slots[s.id]; if(st.on && st.time===hh && !(state.done[today()]&&state.done[today()][s.id])) showDoa(s.id); });
},30000);
renderSlots(); renderFavs();
