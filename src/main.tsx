import {createRoot} from 'react-dom/client';import {useEffect,useState} from 'react';
import Landing from './Landing';import Dashboard from './Dashboard';import './styles.css';import './dashboard.css';
const SECTIONS=['home','explore','research','methodology','about','dashboard'];
function App(){const [h,setH]=useState(location.hash);
useEffect(()=>{const f=()=>{setH(location.hash);window.scrollTo(0,0)};addEventListener('hashchange',f);
 // Smooth in-page navigation for landing sections (nav links + hero CTAs). Does not touch the #/dashboard route.
 const click=(e:MouseEvent)=>{const a=(e.target as Element).closest('a');const raw=a?.getAttribute('href')||'';
    const href=raw==='#/dashboard'?'#dashboard':raw;
  if(!href.startsWith('#')||!SECTIONS.includes(href.slice(1)))return;e.preventDefault();
  const id=href.slice(1);const el=document.getElementById(id);
  const top=id==='home'||!el?0:el.getBoundingClientRect().top+window.scrollY;
  window.scrollTo({top,behavior:'smooth'})};
 document.addEventListener('click',click);
 return()=>{removeEventListener('hashchange',f);document.removeEventListener('click',click)}},[]);

return h.startsWith('#/dashboard')?<Dashboard/>:<>
  <Landing/>
  <section id="dashboard" className="dashboard-embedded">
    <div className="dashboard-intro">
      <p>FROM OBSERVATION TO INTELLIGENCE</p>
      <h2>Explore the evidence.</h2>
      <span>Interactive research dashboard</span>
    </div>
    <Dashboard/>
  </section>
</>}

createRoot(document.getElementById('root')!).render(<App/>);
