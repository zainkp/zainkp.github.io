const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.archive article')];
const count = document.getElementById('filter-count');
if (filters && count) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    const filter = selected.dataset.filter;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const card of cards) {
      card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
    }
    const visible = cards.filter(card => !card.hidden).length;
    count.textContent = `Showing ${visible} of ${cards.length} projects.`;
  });
}
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}
},{threshold:.05})
document.querySelectorAll('.section-head,.case,.timeline article,.archive article,.about-grid,.contact').forEach(el=>observer.observe(el))
// Draw the coastal hills once at each viewport size.
const art=document.querySelector('canvas'),g=art.getContext('2d')
function hills(){
 const w=art.width=Math.min(3200,Math.round(art.clientWidth*2)),h=art.height=Math.round(art.clientHeight*w/art.clientWidth)
 let seed=2310
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const mobile=innerWidth<760
 const ridges=[
 [97,94,90,88,78,59,48,54,38,46,31,40,32],
 [101,98,93,91,85,73,67,52,60,51,44,50,40],
 [104,100,100,94,92,82,68,63,70,64,58,47,46],
 [110,105,103,97,95,94,85,80,75,70,62,58,52],
 [110,110,106,103,101,97,92,88,81,76,70,63,60],
 [115,110,108,105,106,102,99,96,88,83,80,72,68]]
 const tones=['#d8d5c8','#b8b9aa','#929a89','#626f63','#394b42','#172b26']
 ridges.forEach((points,i)=>{
  let line=new Float32Array(w)
  for(let x=0;x<w;x++){
   const p=(mobile?.31+.69*x/w:x/w)*12,k=Math.floor(p)
   line[x]=(points[k]+(p-k)*(points[k+1]-points[k]))*h/100
  }
  for(let step=w/18;step>1;step/=2){
   let a=rand()-.5,b=rand()-.5
   for(let x=0;x<w;x++){
    if(x&&Math.floor(x/step)>Math.floor((x-1)/step)){a=b;b=rand()-.5}
    line[x]+=(a+(b-a)*(x/step%1))*h*.079*(step*18/w)**.74
   }
  }
  g.fillStyle=tones[i]
  for(let x=0;x<w;x++){
   const y=line[x]
   g.fillRect(x,y,1,h)
   if(i>=2&&rand()<.33){
    let size=h*[0,0,.009,.022,.049,.119][i]*(.14+rand()**3)
    for(let j=0;j<size;j++){
     let r=j*(.02+rand()*.18)
     g.fillRect(x-r,y-size+j,r*2+1,1.6)
    }
   }
  }
  if(i<5){let mist=g.createLinearGradient(0,h*.45,0,h);mist.addColorStop(0,'#f6f1e500');mist.addColorStop(1,'#f6f1e588');g.fillStyle=mist;g.fillRect(0,0,w,h)}
 })
 let data=g.getImageData(0,0,w,h),d=data.data
 for(let i=0;i<d.length;i+=4){
  let n=(rand()-.5)*54
  if(d[i+3]<220){d[i+3]=rand()*20;d[i]=d[i+1]=d[i+2]=100}
  else for(let j=0;j<3;j++)d[i+j]+=n
 }
 g.putImageData(data,0,0)
}
hills()
let width=innerWidth
addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;hills()}})
