import {useLayoutEffect,useRef} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import {url} from './data';
gsap.registerPlugin(ScrollTrigger);
const A='/assets';
function Slot({src,label,cls}:{src:string;label:string;cls:string}){
 return <div className={'l slot '+cls}><span className="ph2">{label}<br/><code>{src}</code></span><img src={src} alt="" onError={e=>(e.currentTarget.style.display='none')}/></div>}
const stages:[string,string,number,number][]=[
 ['Entering the atmosphere','Descent from orbit',1.6,4.2],
 ['The Indian subcontinent','Terrain emerges beneath the cloud',4.6,6.4],
 ['Singrauli, India','≈ 24.2° N · 82.7° E — open-pit mining landscape',6.8,9.4],
 ['Sentinel-2 · 6 March 2020','Original satellite imagery',9.8,11],
 ['Sentinel-2 · 5 March 2025','Original satellite imagery',11.2,12.6],
 ['Predicted land-cover segmentation','U-Net ResNet34 · validated on LoveDA only, not independently on this imagery',12.8,14.2],
 ['Predicted change · 44.56% of 493.09 km²','Prototype output — requires field verification',14.4,99]];
const stats:[string,number,number,string][]=[['Valid study area',493.09,2,'km²'],['Predicted change',44.56,2,'%'],['Predicted changed area',219.71,2,'km²'],['Newly predicted barren',101.25,2,'km²'],['Veg.→barren transition',46.74,2,'km²'],['Net barren increase',89.41,2,'km²'],['Net agriculture decrease',86.47,2,'km²']];
export default function Landing(){
 const root=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis=reduce?null:new Lenis();if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  const ctx=gsap.context(()=>{
   gsap.set('.ring',{xPercent:-50,yPercent:-50,scale:2.2});
   if(!reduce){
    const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.scene',start:'top top',end:'+=1000%',scrub:1,pin:true}});
    tl.to('.hero-copy,.cue',{y:-80,opacity:0,duration:1,ease:'power1.in'},0)
      .to('.earthwrap',{scale:5,duration:4.2,ease:'power2.in'},0)
      .to('.glow',{opacity:1,duration:3},0)
      .fromTo('.clouds',{scale:1,opacity:0},{scale:16,opacity:.9,duration:3.4,ease:'power2.in'},1.5)
      .to('.clouds',{opacity:0,duration:1},4.6)
      .fromTo('.haze',{opacity:0},{opacity:.92,duration:1.5},2.6).to('.haze',{opacity:0,duration:1.6},4.1)
      .to('.earthwrap',{opacity:0,duration:1},4.2)
      .fromTo('.terrain',{clipPath:'circle(0% at 60% 55%)',scale:1.6},{clipPath:'circle(150% at 60% 55%)',scale:1.15,duration:2.2,ease:'power2.out'},3.6)
      .to('.terrain',{scale:5,duration:2.4,ease:'power2.inOut'},6)
      .to('.ring',{opacity:1,scale:1,duration:.6},6.6).to('.ring',{opacity:0,duration:.4},8.2)
      .fromTo('.aerial',{clipPath:'circle(0% at 58% 45%)',scale:1.4},{clipPath:'circle(150% at 58% 45%)',scale:1,duration:2,ease:'power2.inOut'},7.6)
      .fromTo('.s2020',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.2},9.6)
      .fromTo('.s2025',{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:1.4},11)
      .fromTo('.sseg',{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(150% at 50% 50%)',duration:1.4},12.6)
      .fromTo('.schg',{opacity:0},{opacity:1,duration:1.2},14.2)
      .to('.tag-decor',{opacity:0,duration:.3},9.4).to('.tag-sci',{opacity:1,duration:.3},9.6)
      .to({},{duration:1},15.4);
    stages.forEach(([,,a,b],i)=>{const s=`.stage-${i}`;tl.fromTo(s,{opacity:0,y:30},{opacity:1,y:0,duration:.4},a);if(b<90)tl.to(s,{opacity:0,y:-30,duration:.4},b-.4)});
   }
   gsap.utils.toArray<HTMLElement>('.num').forEach(el=>{const v=+el.dataset.v!,dp=+el.dataset.d!;const o={n:reduce?v:0};
    ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{n:v,duration:1.8,ease:'power2.out',onUpdate:()=>{el.textContent=o.n.toFixed(dp)}})});el.textContent=reduce?v.toFixed(dp):'0'});
   gsap.utils.toArray<HTMLElement>('.rise').forEach(el=>reduce||gsap.from(el,{y:60,opacity:0,scrollTrigger:{trigger:el,start:'top 88%'},duration:1}));
  },root);
  return()=>{ctx.revert();lenis?.destroy()}},[]);
 return <div ref={root} className="landing">
  <nav className="nav"><b>MineWatch<i>AI</i></b>{['Home','Explore','Research','Methodology','About'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}<a className="pill" href="#/dashboard">Dashboard</a></nav>
  <section className="scene" id="home">
   <div className="l earthwrap"><div className="earth" style={{backgroundImage:`url(${A}/earth_horizon.jpg)`}}/></div>
   <div className="l clouds" style={{backgroundImage:`url(${A}/earth_horizon.jpg)`}}/>
   <Slot cls="terrain" src={`${A}/india_orbit_terrain.jpg`} label="PHOTO NEEDED: orbital/high-altitude view of central India terrain"/>
   <Slot cls="aerial" src={`${A}/aerial_open_pit.jpg`} label="PHOTO NEEDED: aerial open-pit mining landscape"/>
   <Slot cls="s2020" src={url('before')} label="before_2020.png (scientific)"/>
   <Slot cls="s2025" src={url('after')} label="after_2025.png (scientific)"/>
   <Slot cls="sseg" src={url('seg2025')} label="segmentation_2025.png (scientific)"/>
   <Slot cls="schg" src={url('change')} label="change_map.png (scientific)"/>
   <div className="l glow"/><div className="l haze"/><div className="l vig"/><div className="ring"/>
   <div className="hero-copy"><p className="eyebrow">MineWatch AI · Environmental monitoring research</p>
    <h1>The Earth is changing.<br/><span>We’re watching.</span></h1>
    <p className="sub">Understanding the environmental footprint of mining through satellite imagery, deep learning and agentic artificial intelligence.</p>
    <a className="btn" href="#explore">Explore the Landscape</a><a className="btn ghost" href="#research">Discover Our Research</a></div>
   <div className="cue">Scroll to descend</div>
   {stages.map(([t,s],i)=><div key={t} className={'stage stage-'+i}><h3>{t}</h3><p>{s}</p></div>)}
   <span className="tag tag-decor">Decorative photography</span><span className="tag tag-sci">Scientific imagery · precomputed outputs</span>
  </section>
  <section id="explore" className="sec"><h2 className="rise">Why watch land cover?</h2><p className="rise big">Mining landscapes change quickly. Comparing satellite observations across years can point to areas that deserve <em>further field investigation</em>. MineWatch AI flags predicted change — it does not confirm damage.</p></section>
  <section id="methodology" className="sec"><h2 className="rise">The pipeline</h2>
   <ol className="steps">{['Sentinel-2 observation','U-Net ResNet34 segmentation','Geospatial change detection','LangGraph multi-agent analysis','Environmental monitoring report'].map((s,i)=><li className="rise" key={s}><span>0{i+1}</span>{s}</li>)}</ol></section>
  <section id="research" className="sec"><h2 className="rise">Singrauli, India · 6 Mar 2020 → 5 Mar 2025</h2>
   <div className="grid">{stats.map(([l,v,d,u])=><div className="rise stat" key={l}><span className="num" data-v={v} data-d={d}/> <small>{u}</small><p>{l}</p></div>)}</div>
   <a className="btn" href="#/dashboard">Open the research dashboard →</a></section>
  <section className="sec"><h2 className="rise">Agentic intelligence</h2><p className="rise big">Land Cover Analysis Agent → Environmental Risk Assessment Agent → Report Generation Agent, orchestrated with LangGraph, powered by Groq, then reviewed by a final LLM reviewer.</p></section>
  <section id="about" className="sec"><h2 className="rise">Scientific transparency</h2>
   <ul className="rise lim"><li>Experimental prototype. Model validated on LoveDA, not independently on the target Sentinel-2 imagery.</li><li>Domain shift, resolution, seasonality and classification errors may affect predictions.</li><li>Barren land does not necessarily indicate mining. Vegetation = forest + agriculture.</li><li>HIGH verification priority = predicted change ≥ 30% (prototype heuristic), not confirmed environmental risk.</li></ul>
   
   <div className="rise team-section">
    <h2>Meet the team.</h2>
    <p>The minds behind MineWatch AI.</p>
    <div className="team-grid">
     <div className="team-card">
      <span className="team-initials">SK</span>
      <h3>Srisharada K</h3>
      <p>Model training and frontend development</p>
      <a href="https://github.com/SHAR36-36" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
     </div>
     <div className="team-card">
      <span className="team-initials">SV</span>
      <h3>Saidhanya V</h3>
      <p>Data preprocessing and agent development</p>
      <a href="https://github.com/Dhanya006" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
     </div>
    </div>
   </div>
</section>
 </div>}
