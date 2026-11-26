import TrainingCurves from './TrainingCurves';
import {useState,useEffect} from 'react';import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {url,useText,CLASSES,IOU,FILES,BASE} from './data';
const tabs=['Overview','Satellite','Analytics','Change','AI insights','Report','Model'];
function Img({k,label}:{k:keyof typeof FILES;label:string}){const [bad,set]=useState(false);
 return bad?<div className="ph">Placeholder: {label}<br/><code>{url(k)}</code></div>:<img src={url(k)} alt={label} onError={()=>set(true)}/>}
function Txt({k}:{k:keyof typeof FILES}){const s=useText(k);
 return s.status==='loading'?<p>Loading…</p>:s.status==='error'?<div className="ph">Not loaded: {s.error}</div>:k==='agents'?<pre>{s.data}</pre>:<div className="markdown-body"><ReactMarkdown remarkPlugins={[remarkGfm]}>{s.data!}</ReactMarkdown></div>}
function Compare(){const [p,setP]=useState(50),[seg,setSeg]=useState(false),[z,setZ]=useState(1);
 const a=seg?'seg2020':'before',b=seg?'seg2025':'after';
 return <div><div className="ctl"><button onClick={()=>setSeg(!seg)}>{seg?'Showing segmentation':'Showing original'}</button>
  <label>Zoom <input type="range" min="1" max="4" step=".1" value={z} onChange={e=>setZ(+e.target.value)}/></label></div>
  <div className="cmp"><div style={{transform:`scale(${z})`}} className="zoom"><Img k={b} label="2025"/>
   <div className="top" style={{clipPath:`inset(0 ${100-p}% 0 0)`}}><Img k={a} label="2020"/></div></div>
   <i style={{left:p+'%'}}/></div>
  <input className="sl" type="range" value={p} onChange={e=>setP(+e.target.value)}/><p className="mut">Left: 2020 · Right: 2025</p>
  <div className="leg">{[...CLASSES.map(c=>[c.name,c.color]),['Invalid','#000']].map(([n,c])=><span key={n}><b style={{background:c}}/>{n}</span>)}</div></div>}
function Analytics(){
 const {data,error}=useApi<Stat[]>('statistics');
 if(error) return <p>Backend error: {error}</p>;
 if(!data) return <p>Loading statistics...</p>;
 const rows=data.map(r=>({
   name:r.Class,
   a:Number(r['2020 Area (km2)']),
   b:Number(r['2025 Area (km2)']),
   net:Number(r['Net Change (km2)']),
   color:CLASSES.find(c=>c.name===r.Class)?.color || '#888'
 }));
 const mx=Math.max(1,...rows.map(c=>Math.max(c.a,c.b)));
 return <div><svg viewBox="0 0 700 260" className="chart">{rows.map((c,i)=><g key={c.name} transform={`translate(${i*96+20},0)`}>
  <rect x="0" y={230-c.a/mx*210} width="30" height={c.a/mx*210} fill={c.color} opacity=".45"/><rect x="34" y={230-c.b/mx*210} width="30" height={c.b/mx*210} fill={c.color}/>
  <text x="0" y="250" fontSize="10">{c.name}</text></g>)}</svg><p className="mut">Pale = 2020, solid = 2025 (predicted km²)</p>
  <table><thead><tr><th>Class</th><th>2020 km²</th><th>2025 km²</th><th>Net</th></tr></thead><tbody>{rows.map(c=>{const n=c.net;return <tr key={c.name}><td>{c.name}</td><td>{c.a.toFixed(2)}</td><td>{c.b.toFixed(2)}</td><td>{n>0?'+':''}{n.toFixed(2)}</td></tr>})}</tbody></table>
  <p className="mut">Statistics retrieved from FastAPI. <a href={url('stats')}>land_cover_statistics.csv</a> is the final source of truth.</p></div>}
function Model(){return <div><p>U-Net / ResNet34 · LoveDA · 2,522 train / 1,669 val · 256×256 · 31 epochs, best epoch 21.</p>
 <div className="bars"><div><span>Baseline mIoU</span><u style={{width:'41.99%'}}>41.99%</u></div><div><span>Advanced mIoU</span><u style={{width:'48.37%'}}>48.37%</u></div></div>
 <p>+6.38 pp mIoU. Pixel accuracy 67.81%. Barren IoU fell from 29.08% to 27.72% despite the overall gain.</p>
 <div className="bars">{IOU.map(([n,v])=><div key={n}><span>{n}</span><u style={{width:v+'%'}}>{v}%</u></div>)}</div>
 <TrainingCurves/></div>}

const API = BASE.replace(/\/data\/?$/, '');

function useApi<T>(endpoint:string) {
  const [data,setData] = useState<T|null>(null);
  const [error,setError] = useState('');
  useEffect(()=>{
    fetch(API+'/api/'+endpoint)
      .then(r=>{
        if(!r.ok) throw new Error('HTTP '+r.status);
        return r.json();
      })
      .then(setData)
      .catch(e=>setError(String(e)));
  },[endpoint]);
  return {data,error};
}

type Stat = {
  Class:string;
  '2020 Area (km2)':string;
  '2025 Area (km2)':string;
  'Net Change (km2)':string;
};

type Summary = {
  region:string;
  before_date:string;
  after_date:string;
  total_valid_area_km2:number;
  predicted_change_percent:number;
  predicted_changed_area_km2:number;
  new_barren_area_km2:number;
  vegetation_to_barren_km2:number;
};

function Overview(){
  const summary = useApi<Summary>('summary');
  const stats = useApi<Stat[]>('statistics');

  if(summary.error || stats.error)
    return <p>Backend error: {summary.error || stats.error}</p>;

  if(!summary.data || !stats.data)
    return <p>Loading research data...</p>;

  const d = summary.data;
  const net = (name:string) => Number(
    stats.data!.find(r=>r.Class===name)?.['Net Change (km2)']
  );

  const priority = d.predicted_change_percent>=30
    ? 'HIGH' : d.predicted_change_percent>=10
    ? 'MODERATE' : 'LOW';

  const signed = (v:number)=>
    (v>0?'+':'')+v.toFixed(2);

  const metrics = [
    ['Valid study area',d.total_valid_area_km2.toFixed(2),'km²'],
    ['Predicted land-cover change',d.predicted_change_percent.toFixed(2),'%'],
    ['Predicted changed area',d.predicted_changed_area_km2.toFixed(2),'km²'],
    ['Newly predicted barren',d.new_barren_area_km2.toFixed(2),'km²'],
    ['Veg. to barren transition',d.vegetation_to_barren_km2.toFixed(2),'km²'],
    ['Net barren change',signed(net('Barren')),'km²'],
    ['Net agriculture change',signed(net('Agriculture')),'km²']
  ];

  return <div>
    <h2>{d.region}</h2>
    <p className="mut">Observation period: {d.before_date} → {d.after_date}</p>
    <div className="prio">
      <span>Verification priority</span>
      <strong>{priority}</strong>
      <p>Prototype heuristic: LOW below 10%, MODERATE from 10% to below 30%, HIGH from 30%. Not a confirmed environmental risk rating.</p>
    </div>
    <div className="metrics">
      {metrics.map(([l,v,u])=>
        <div className="metric" key={l}>
          <small>{l}</small><b>{v}<i>{u}</i></b>
        </div>
      )}
    </div>
    <p className="mut">Research statistics retrieved from FastAPI.</p>
  </div>;
}
export default function Dashboard(){const [t,setT]=useState(0);
 return <div className="dash cine"><header><a href="#/">← MineWatch<i>AI</i></a><nav>{tabs.map((x,i)=><button key={x} className={i===t?'on':''} onClick={()=>setT(i)}>{x}</button>)}</nav></header>
 <main><div className="warn">Experimental prototype. Not independently validated on Sentinel-2 imagery. Predictions ≠ confirmed damage.</div>
 <section className="panel fade" key={t}>
 {t===0&&<Overview/>}
 {t===1&&<Compare/>}{t===2&&<Analytics/>}
 {t===3&&<div className="two">{(['change','newBarren','vegLoss'] as const).map(k=><figure key={k}><Img k={k} label={k}/><figcaption>{{change:'Overall predicted change (red)',newBarren:'Newly predicted barren (orange)',vegLoss:'Predicted vegetation→barren (magenta)'}[k]}</figcaption></figure>)}
  <p className="mut">Gross pixel transitions (these maps) differ from net class-area changes (Analytics table).</p></div>}
 {t===4&&<div><h3>Land cover analysis</h3><Txt k="analysis"/><h3>Risk assessment</h3><Txt k="risk"/><details><summary>View raw agent output</summary><Txt k="agents"/></details></div>}
 {t===5&&<div><a className="btn" href={url('report')} download>Download report</a> <a className="btn ghost" href={url('summary')} download>Download change_summary.json</a><Txt k="report"/></div>}
 {t===6&&<Model/>}</section>
 <p className="decor">Background: decorative landscape photograph — not imagery of the Singrauli study area.</p></main></div>}
