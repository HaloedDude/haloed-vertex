/* HV Dispatch concept preview. All entries are sample data. */
{
const calls=[["Traffic collision","Two units responding",150,120],["Structure fire","Fire department assigned",400,120],["Medical emergency","Waiting for a unit",300,263]];
const list=r=>r.map(a=>`<div class="li"><b>${a[0]}</b><span>${a[1]}</span><span>${a[2]}</span></div>`).join('');
const pane=document.getElementById('pane'),tabs=document.querySelector('.hvd-tabs');let sel=0;
const views={
Dispatch:()=>`<div class="cad"><ul class="calls">${calls.map((c,i)=>`<li><button data-i="${i}" aria-pressed="${i===sel}"><b>${c[0]}</b><span>${c[1]}</span></button></li>`).join('')}</ul><svg class="hvd-map" viewBox="0 0 560 390" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample map with the selected call"><path d="M0 330Q140 290 240 340T560 300V390H0Z" fill="#12406b"/><g fill="none" stroke="#2b3f68" stroke-width="16"><path d="M-200 120H760M150-10V310M400-10V300M150 225Q300 290 570 210M280 120V260"/></g><g fill="#1a2a4c"><path d="M175 20h90v75h-90zM300 20h75v75h-75zM30 145h95v70H30zM430 145h95v45h-95zM305 145h70v60h-70z"/></g>${calls.map((c,i)=>`<circle cx="${c[2]}" cy="${c[3]}" r="${i===sel?17:9}" fill="${i===sel?'#f2b84b':'#2fa8ff'}" stroke="#070b1a" stroke-width="4"/>`).join('')}<text x="${calls[sel][2]}" y="${calls[sel][3]+40}" text-anchor="middle">${calls[sel][0]}</text></svg></div>`,
Fleet:()=>list([["Patrol car 1","Police","In service"],["Engine 2","Fire department","On a call"],["Ambulance 3","Medical service","In service"],["Tow truck 1","Road service","In repair"]]),
"Duty roster":()=>list([["Friday 19:00","Patrol shift","4 of 6 filled"],["Friday 20:00","Dispatch desk","1 of 1 filled"],["Saturday 18:00","Fire crew","3 of 5 filled"],["Sunday 17:00","Medical shift","2 of 4 filled"]]),
Training:()=>[["Basic patrol course",80],["Dispatcher course",45],["Fire crew course",60],["Driver training",25]].map(a=>`<div class="li"><b>${a[0]}</b><div class="bar"><i style="width:${a[1]}%"></i></div><span>${a[1]}% done</span></div>`).join('')};
const names=Object.keys(views);
tabs.innerHTML=names.map((n,i)=>`<button role="tab" id="tab${i}" aria-controls="pane">${n}</button>`).join('');
const show=i=>{[...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});pane.setAttribute('aria-labelledby','tab'+i);pane.innerHTML=views[names[i]]()};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...tabs.children].indexOf(b))});
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const i=([...tabs.children].indexOf(document.activeElement)+d+names.length)%names.length;show(i);tabs.children[i].focus()}});
pane.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){sel=+b.dataset.i;show(0);pane.querySelector(`[data-i="${sel}"]`).focus()}});
show(0);
}
