'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const peso=n=>'₱'+Math.round(n).toLocaleString('en-PH');
const FB={eco:'linear-gradient(135deg,#1f4d2e,#8fcf8a)',land:'linear-gradient(135deg,#2f7a45,#d6c98f)',island:'linear-gradient(135deg,#1c6e8c,#a8e0d6)',custom:'linear-gradient(135deg,#4a8c5c,#f0d9a0)'};
/* ---- EDIT HERE: destinations, images live in /images, p = sample price per person ---- */
const D=[
{id:'misty',n:'Misty Heights PH',r:'Marilog District, Davao City',c:'eco',img:'Eco-stays & Glamping/Misty Heights 1.jpg',p:3500,d:'Geodesic domes, bamboo houses, and cabin tents above the sea of clouds. Our featured glamping partner.',i:['Glamping stay','Scenic mountain getaway','Itinerary planning']},
{id:'megatong',n:'Mt. Megatong',r:'Davao del Norte',c:'land',img:'Land Adventures/Davao del Norte 1.jfif',p:2800,d:'A rewarding trek with sweeping ridge views and cool mountain air.',i:['Guided trek','Trail briefing','Travel assistance']},
{id:'apo',n:'Mt. Apo',r:'Davao del Sur',c:'land',img:'Land Adventures/Davao del Sur 1.jfif',p:6500,d:'The Philippines’ highest peak. A bucket-list climb for adventure enthusiasts.',i:['Certified guide','Camping support','Permit assistance']},
{id:'kawasan',n:'Kawasan Falls',r:'Cebu',c:'land',img:'Land Adventures/Cebu Kawasan Falls 1.jfif',p:3200,d:'Turquoise multi-tiered falls ideal for canyoneering and swimming.',i:['Waterfall access','Guide','Transport']},
{id:'awao',n:'Awao Falls',r:'Davao de Oro',c:'land',img:'Land Adventures/Davao de Oro.jfif',p:2500,d:'A hidden cascade framed by lush forest and a refreshing natural pool.',i:['Waterfall trek','Local guide','Itinerary']},
{id:'samal',n:'Samal Island',r:'Davao del Norte',c:'island',img:'Interface/Samal 1.jpg',p:9250,d:'Island hopping, white-sand coves, and clear water. Our best-selling island package.',i:['Island-hopping tour','Boat transportation','Snorkeling','Travel assistance'],pr:'₱8,500 – ₱10,000'},
{id:'siargao',n:'Siargao Island',r:'Surigao del Norte',c:'island',img:'Interface/Siargao 1.jpg',p:11000,d:'Surf culture, sea caves, and palm-lined lagoons.',i:['Island tour','Boat transport','Snorkeling']},
{id:'balabac',n:'Balabac Islands',r:'Palawan',c:'island',img:'Interface/Palawan 2.jpg',p:14000,d:'Remote sandbars and untouched reefs at the edge of the country.',i:['Island hopping','Boat transport','Snorkeling']},
{id:'panglao',n:'Panglao Island',r:'Bohol',c:'island',img:'Island and Sea Adventures/Snorkeling.jpg',p:8800,d:'Powdery beaches, dolphin watching, and vibrant marine life.',i:['Island hopping','Boat transport','Snorkeling']},
{id:'elnido',n:'El Nido',r:'Palawan',c:'custom',img:'Island and Sea Adventures/El Nido 1.jfif',p:12500,d:'Island escapes and scenic lagoons, tailored to your schedule.',i:['Custom itinerary','Tour options','Travel assistance']},
{id:'bohol',n:'Bohol, Chocolate Hills',r:'Bohol',c:'custom',img:'Interface/Bohol 1.jpg',p:7800,d:'Chocolate Hills, tarsiers, and countryside tours.',i:['Countryside tour','Custom itinerary','Transport']},
{id:'banaue',n:'Banaue Rice Terraces',r:'Ifugao',c:'custom',img:'Interface/Banaue 1.jpg',p:9800,d:'Ancient rice terraces and living cultural experiences.',i:['Cultural tour','Custom itinerary','Guide']},
{id:'davao',n:'Davao City',r:'Davao Region',c:'custom',img:'Interface/Davao 1.jpg',p:4500,d:'Nature attractions and local adventures right at home.',i:['City & nature tour','Custom itinerary','Local expert']}];
const S={eco:['Eco-Stays & Glamping','Enjoy a relaxing mountain getaway through our partnership with Misty Heights PH in Datu Salumay, Marilog District, Davao City. Sleep in geodesic domes, bamboo houses, and cabin tents above the sea of clouds.',['Glamping accommodation','Scenic mountain getaway','Optional travel assistance']],
land:['Land Adventures','Hiking, trekking, camping, and waterfall exploration. We bring travelers closer to nature through organized adventures in scenic destinations.',['Guided hikes','Camping','Waterfall exploration']],
island:['Island & Sea Adventures','Island-hopping, snorkeling, kayaking, and boat excursions across crystal-clear waters, white-sand beaches, and vibrant marine life.',['Island-hopping tour','Boat transportation','Snorkeling','Itinerary planning']],
custom:['Customized Travel Packages','Make every trip your own. Packages built around your destinations, interests, schedule, and budget: family, barkada, couples, or groups.',['Family & barkada trips','Couple getaways','Group & educational tours','Personalized itineraries']]};
const M=[['📣','Social Media Marketing','We use Facebook, Instagram, and TikTok to showcase destinations, promote packages, and share travel experiences through photos, videos, and promotional posts.','Social links in the footer and contact page; photo-led destination cards.'],
['📝','Content Marketing','Destination guides, travel tips, sample itineraries, and adventure highlights help travelers make better decisions.','The Blog page and the destination detail pop-ups.'],
['🎨','Visual Branding','Green colors, nature-inspired design, and travel photographs represent sustainability and adventure. Tagline: “Discover Nature. Embrace Adventure.”','Forest-green theme, Poppins headings, leaf motifs, and the tagline in the hero.'],
['🤝','Customer Engagement','Accessible contact information and online inquiry forms, with helpful responses and recommendations that fit each traveler.','Inquiry form, order estimator, and visible Contact button.'],
['🎁','Promotional Campaigns','Seasonal discounts, group packages, and special promotions for students, families, couples, and friends.','Group discount in the Order Service calculator and the Blog promos.']];
const T=[['🎓','Young Adults & Students','Affordable trips and exciting adventures.'],['👨‍👩‍👧','Families','Relaxing, enjoyable nature experiences.'],['🥾','Adventure Enthusiasts','Hiking, camping, and water activities.'],['🌍','Eco-conscious Travelers','Sustainable and responsible tourism.'],['🎉','Groups & Friends','Customized group travel.']];
const P=[['Promo','Seasonal Barkada Deal','Gather 5 or more friends and enjoy 10% off any package. Perfect for semester breaks and long weekends.'],['Guide','5 Tips for Responsible Hiking','Pack out your trash, stay on marked trails, respect local guides, and skip single-use plastics.'],['Update','Misty Heights Partnership','Our glamping partnership brings domes, bamboo houses, and cabin tents to Marilog, Davao City.'],['Guide','Island Hopping Checklist','Reef-safe sunscreen, dry bag, water shoes, and a reusable bottle. Your reef will thank you.'],['Story','Why “Luntian”?','Luntian means green. It’s our reminder that every journey should leave a place as green as we found it.'],['News','Coming Soon','New sample itineraries and a traveler reviews section are on the way. Stay tuned.']];
const Q=[['An unforgettable experience! Everything was well organized, and the destinations were beautiful.','Happy Traveler'],['The glamping trip was exactly the reset we needed. Super smooth planning.','Barkada Group'],['Affordable, safe, and so well planned. Island hopping was the highlight!','Student Traveler']];
const src=p=>'Canva%20Images/'+p.split('/').map(encodeURIComponent).join('/');
const bg=d=>`style="--img:url(${src(d.img)});--fb:${FB[d.c]}"`;
const tag={eco:'Eco-Stay',land:'Land',island:'Island & Sea',custom:'Custom'};
const card=d=>`<article class="dc rv" data-id="${d.id}" tabindex="0" ${bg(d)}><div><span class="tag">${tag[d.c]}</span><h3>${d.n}</h3><small>📍 ${d.r}</small><p>${d.d}</p></div></article>`;
function bindCards(root){$$('.dc',root).forEach(c=>{const o=()=>openM(c.dataset.id);c.onclick=o;c.onkeydown=e=>e.key==='Enter'&&o()});reveal()}
/* ---- router ---- */
const nav=$('#nav'),menu=$('#menu');
function route(){const[h,sub]=(location.hash.slice(1)||'home').split('/');const id=$('#'+h)&&$('#'+h).classList.contains('view')?h:'home';
$$('.view').forEach(v=>v.classList.toggle('on',v.id===id));$$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href').split('/')[0]==='#'+id&&!a.classList.contains('ddt')));
if(id==='services')tab(sub||'eco');window.scrollTo(0,0);menu.classList.remove('open');$('#burger').setAttribute('aria-expanded',false);setTimeout(()=>{reveal();count()},60)}
addEventListener('hashchange',route);
$('#burger').onclick=()=>{const o=menu.classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
addEventListener('scroll',()=>{nav.classList.toggle('s',scrollY>40);const h=document.documentElement;$('#progress').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%'},{passive:true});
/* ---- reveal + counters ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function reveal(){$$('.view.on .rv:not(.in)').forEach(el=>io.observe(el))}
let counted=false;function count(){if(counted||!$('#home.on'))return;counted=true;$$('[data-n]').forEach(el=>{const t=+el.dataset.n,suffix=el.dataset.suffix||'';let n=0;const s=setInterval(()=>{n=Math.min(t,n+Math.ceil(t/40));el.textContent=n+suffix;n>=t&&clearInterval(s)},35)})}
/* ---- home ---- */
$('#featured').innerHTML=['banaue','elnido','bohol','davao','samal'].map(id=>card(D.find(d=>d.id===id))).join('');bindCards($('#featured'));
const words=['Embrace Adventure.','Explore the Islands.','Protect Our Forests.','Travel Responsibly.'];let wi=0,ci=0,del=false;
(function type(){const w=words[wi],t=$('#typed');t.textContent=w.slice(0,ci);if(!del&&ci++===w.length){del=true;return setTimeout(type,1800)}if(del&&--ci<0){del=false;ci=0;wi=(wi+1)%words.length}setTimeout(type,del?35:75)})();
let qi=0;const qd=$('#qd');qd.innerHTML=Q.map((_,i)=>`<i data-i="${i}"></i>`).join('');
function showQ(i){qi=i;const q=Q[i];$('#qt').style.opacity=0;setTimeout(()=>{$('#qt').innerHTML=`★★★★★<br>“${q[0]}”<b>${q[1]}</b>`;$('#qt').style.opacity=1},250);$$('i',qd).forEach((d,k)=>d.classList.toggle('on',k===i))}
qd.onclick=e=>e.target.dataset.i&&showQ(+e.target.dataset.i);showQ(0);setInterval(()=>showQ((qi+1)%Q.length),5500);
/* ---- services ---- */
$('#stabs').innerHTML=Object.entries(S).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join('');
$('#stabs').onclick=e=>e.target.dataset.k&&(location.hash='services/'+e.target.dataset.k);
function tab(k){if(!S[k])k='eco';const s=S[k];$$('#stabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
$('#spanel').innerHTML=`<h2>${s[0]}</h2><p>${s[1]}</p><ul>${s[2].map(x=>`<li>${x}</li>`).join('')}</ul><div class="grid">${D.filter(d=>d.c===k).map(card).join('')}</div>`;bindCards($('#spanel'))}
/* ---- destinations ---- */
let cat='all';$('#chips').innerHTML=[['all','All'],...Object.entries(tag)].map(([k,v])=>`<button class="chip" data-k="${k}">${v}</button>`).join('');
function dest(){const q=$('#search').value.toLowerCase();const l=D.filter(d=>(cat==='all'||d.c===cat)&&(d.n+d.r).toLowerCase().includes(q));
$('#dgrid').innerHTML=l.map(card).join('');$('#none').hidden=!!l.length;$$('.chip').forEach(c=>c.classList.toggle('on',c.dataset.k===cat));bindCards($('#dgrid'))}
$('#chips').onclick=e=>{if(e.target.dataset.k){cat=e.target.dataset.k;dest()}};$('#search').oninput=dest;dest();
/* ---- modal ---- */
function openM(id){const d=D.find(x=>x.id===id);$('#mimg').style.cssText=`--img:url(${src(d.img)});--fb:${FB[d.c]}`;$('#mreg').textContent='📍 '+d.r;$('#mtitle').textContent=d.n;
$('#mdesc').innerHTML=d.d+(d.pr?`<br><b>Package: ${d.pr}</b>`:'<br><i>Ask for a custom quote.</i>');$('#minc').innerHTML=d.i.map(x=>`<li>${x}</li>`).join('');$('#modal').hidden=false;
$('#mplan').onclick=e=>{e.preventDefault();$('#odest').value=d.id;closeM();upd();if(location.hash==='#order')route();else location.hash='order'}}
const closeM=()=>$('#modal').hidden=true;$('#mx').onclick=closeM;$('#modal').onclick=e=>e.target.id==='modal'&&closeM();addEventListener('keydown',e=>e.key==='Escape'&&closeM());
/* ---- order ---- */
$('#odest').innerHTML=D.map(d=>`<option value="${d.id}">${d.n} (${d.r})</option>`).join('');
$('#cdest').innerHTML=D.map(d=>`<option>${d.n}</option>`).join('');
function est(){const d=D.find(x=>x.id===$('#odest').value),t=+$('#otier').value,n=Math.max(1,+$('#opax').value||1),per=d.p*t,disc=n>=5?.1:0,sub=per*n;return{d,t,n,per,disc,tot:sub*(1-disc)}}
function upd(){const e=est();$('#osum').innerHTML=`<div class="row"><span>${e.d.n}</span><span>${peso(e.per)}/pax</span></div><div class="row"><span>Travelers</span><span>${e.n}</span></div><div class="row"><span>Group discount</span><span>${e.disc?'−10%':'—'}</span></div><div class="tot">${peso(e.tot)}</div>`}
$('#oform').oninput=upd;$('#oform').onclick=e=>{const b=e.target.closest('[data-d]');if(b){$('#opax').value=Math.max(1,(+$('#opax').value||1)+ +b.dataset.d);upd()}};upd();
$('#oform').onsubmit=e=>{e.preventDefault();const nm=$('#oname').value.trim();if(!nm)return $('#oname').focus(),toast('Please enter your name.');const x=est();
const body=`Name: ${nm}\nDestination: ${x.d.n}\nTier: ${$('#otier').selectedOptions[0].text}\nTravelers: ${x.n}\nDate: ${$('#odate').value||'Flexible'}\nEstimate: ${peso(x.tot)}`;
location.href=`mailto:lakbayluntiantravel@gmail.com?subject=${encodeURIComponent('Order Request: '+x.d.n)}&body=${encodeURIComponent(body)}`;toast('Order request ready to send! 🌿')};
/* ---- marketing ---- */
$('#mtabs').innerHTML=M.map((m,i)=>`<button data-i="${i}">${m[0]} ${m[1]}</button>`).join('');
function mk(i){$$('#mtabs button').forEach((b,k)=>b.classList.toggle('on',k===i));const m=M[i];const b=$('#mbody');b.style.animation='none';b.offsetHeight;b.style.animation='';b.innerHTML=`<div class="big">${m[0]}</div><h2>${m[1]}</h2><p>${m[2]}</p><div class="web"><b>On this website:</b> ${m[3]}</div>`}
$('#mtabs').onclick=e=>e.target.closest('button')&&mk(+e.target.closest('button').dataset.i);mk(0);
$('#tm').innerHTML=T.map(t=>`<div class="feat"><em>${t[0]}</em><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('');
/* ---- blog ---- */
$('#posts').innerHTML=P.map((p,i)=>`<article class="post rv"><div class="pi" style="--fb:${Object.values(FB)[i%4]};background:var(--fb)"></div><div><small>${p[0]}</small><h3>${p[1]}</h3><p>${p[2]}</p></div></article>`).join('');
$('#posts').onclick=e=>{const p=e.target.closest('.post');p&&p.classList.toggle('open')};
/* ---- contact ---- */
$('#cform').onsubmit=e=>{e.preventDefault();const f=e.target;let ok=true;$$('[required]',f).forEach(i=>{const bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));i.parentElement.classList.toggle('err',bad);if(bad)ok=false});
if(!ok)return $('#cmsg').textContent='Please complete the highlighted fields.';
const g=n=>f.elements[n].value||'—';const body=`Name: ${g('n')}\nEmail: ${g('e')}\nPhone: ${g('p')}\nDestination: ${g('d')}\nDate: ${g('t')}\nTravelers: ${g('x')}\nPackage: ${g('k')}\nNotes: ${g('q')}`;
location.href=`mailto:lakbayluntiantravel@gmail.com?subject=${encodeURIComponent('Travel Inquiry')}&body=${encodeURIComponent(body)}`;$('#cmsg').textContent='Thank you! Your inquiry is ready to send. 🌿';toast('Inquiry prepared!')};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3000)}
route();