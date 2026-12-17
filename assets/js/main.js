// ===== CONFIG: set your WhatsApp number (country code + number, digits only) =====
const WHATSAPP_NUMBER = "919999999999";
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=`https://wa.me/${WHATSAPP_NUMBER}`;a.target='_blank';a.rel='noopener'});
// nav: close mobile menu + active link
const menu=document.getElementById('menu');
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',()=>{if(menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu).hide()}));
const links=[...document.querySelectorAll('.nav-link')];
const secs=links.map(l=>document.querySelector(l.getAttribute('href')));
addEventListener('scroll',()=>{let i=0;secs.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<160)i=k});links.forEach((l,k)=>l.classList.toggle('active',k===i))},{passive:true});
// testimonial slider
(()=>{const track=document.querySelector('.track'),cards=[...track.children],dots=document.querySelector('.dots');let idx=0,t;
const per=()=>innerWidth<576?1:innerWidth<992?2:3;
function build(){const pages=cards.length-per()+1;idx=Math.min(idx,pages-1);dots.innerHTML='';dots.style.display=pages>1?'flex':'none';
for(let i=0;i<pages;i++){const b=document.createElement('button');b.setAttribute('aria-label','Go to slide '+(i+1));b.onclick=()=>{go(i);auto()};dots.append(b)}go(idx)}
function go(i){const pages=cards.length-per()+1;idx=(i+pages)%pages;const w=cards[0].offsetWidth+16;track.style.transform=`translateX(${-idx*w}px)`;[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===idx))}
function auto(){clearInterval(t);t=setInterval(()=>go(idx+1),5000)}
addEventListener('resize',build);build();auto();
})();
// appointment form
const f=document.getElementById('apptForm'),d=document.getElementById('date');
d.min=new Date().toISOString().split('T')[0];
f.addEventListener('submit',e=>{e.preventDefault();
const rules={name:v=>v.trim().length>=2,phone:v=>/^\+?\d[\d\s-]{8,13}$/.test(v.trim()),service:v=>!!v,date:v=>v&&v>=d.min};
let ok=true;for(const k in rules){const el=document.getElementById(k);const good=rules[k](el.value);el.classList.toggle('is-invalid',!good);if(!good)ok=false}
const msg=document.getElementById('formMsg');if(!ok){msg.className='mt-2 small text-danger';msg.textContent='Please correct the highlighted fields.';return}
const text=`Hello, I'd like to book an appointment.%0AName: ${encodeURIComponent(name.value.trim())}%0APhone: ${encodeURIComponent(phone.value.trim())}%0AService: ${encodeURIComponent(service.value)}%0ADate: ${date.value}`;
msg.className='mt-2 small text-success';msg.textContent='Opening WhatsApp to confirm your appointment…';
window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,'_blank','noopener');f.reset()});
f.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',()=>el.classList.remove('is-invalid')));
