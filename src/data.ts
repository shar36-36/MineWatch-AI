// Single place to configure where research outputs live. Override with VITE_DATA_BASE in .env
export const BASE: string = (import.meta.env.VITE_DATA_BASE as string) || '/data';
export const FILES = {
  before:'before_2020.png', after:'after_2025.png', seg2020:'segmentation_2020.png', seg2025:'segmentation_2025.png',
  change:'change_map.png', newBarren:'new_barren_map.png', vegLoss:'vegetation_loss_map.png',
  stats:'land_cover_statistics.csv', summary:'change_summary.json', agents:'agent_results.json',
  analysis:'analysis.txt', risk:'risk_assessment.txt', report:'environmental_report.md',
  history:'advanced_training_history.csv', baseline:'baseline_full_validation.csv'
};
export const url=(k:keyof typeof FILES)=>`${BASE}/${FILES[k]}`;
export type Load<T>={status:'loading'|'ok'|'error';data?:T;error?:string};
import {useEffect,useState} from 'react';
export function useText(k:keyof typeof FILES):Load<string>{
  const [s,set]=useState<Load<string>>({status:'loading'});
  useEffect(()=>{fetch(url(k)).then(r=>{if(!r.ok)throw new Error(`${r.status} ${url(k)}`);return r.text()})
    .then(d=>{if(d.trim().startsWith('<!'))throw new Error('file not found: '+url(k));set({status:'ok',data:d})})
    .catch(e=>set({status:'error',error:String(e.message)}))},[k]);return s}
export function parseCsv(t:string){const [h,...r]=t.trim().split(/\r?\n/);const c=h.split(',').map(x=>x.trim());
  return r.map(l=>Object.fromEntries(l.split(',').map((v,i)=>[c[i],v.trim()])))}
// Values copied from the project brief (rounded). The CSV, when present, overrides them.
export const CLASSES=[
 {name:'Background',a:191.78,b:181.12,color:'#8a8a8a'},{name:'Building',a:0.08,b:0.02,color:'#d33a2c'},
 {name:'Road',a:0.64,b:2.45,color:'#e8c92f'},{name:'Water',a:31.31,b:35.61,color:'#2f7fd0'},
 {name:'Barren',a:26.59,b:116.0,color:'#8b5a2b'},{name:'Forest',a:0.15,b:1.82,color:'#1d5b2a'},
 {name:'Agriculture',a:242.55,b:156.08,color:'#9ccc65'}];
export const IOU:[string,number][]=[['Background',51.53],['Building',53.07],['Road',52.57],['Water',64.08],['Barren',27.72],['Forest',36.33],['Agriculture',53.27]];
