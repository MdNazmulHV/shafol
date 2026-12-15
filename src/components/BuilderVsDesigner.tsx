import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUESTIONS=[
 {q:'What is the website for?',a:['Testing an idea','Portfolio for jobs','Business inquiries']},
 {q:'How many pages and languages?',a:['One page, one language','A few pages','Bangla and English, growing']},
 {q:'Who will build and update it?',a:['Me, I have time','Me, with difficulty','I want it done for me']},
 {q:'How important is Google search?',a:['Not important yet','Somewhat important','Very important']},
];
const ROWS:[string,string,string][]=[
 ['Speed to first page','Fast if you do the work','Draft in 7 days after deal, content and advance'],
 ['Design control','Template limits','Structure built around your offer'],
 ['SEO','Basic settings, you plan structure','Titles, intent and internal links planned'],
 ['Ownership','Depends on export terms','Domain and hosting in your name'],
 ['Bangla and English','Check font and layout support','Both languages planned in layout'],
 ['WhatsApp and bKash inquiry','Add-ons may be needed','Inquiry flow tested end to end'],
 ['Support','Help articles and tickets','WhatsApp daily 9 AM to 5 PM'],
];
export default function BuilderVsDesigner(){
 const [answers,setAnswers]=useState<number[]>([]);
 const [view,setView]=useState<'table'|'builder'|'designer'>('table');
 const [monthly,setMonthly]=useState(800);
 const [domain,setDomain]=useState(1200);
 const [hosting,setHosting]=useState(3000);
 const [pkg,setPkg]=useState(6999);
 const score=answers.reduce((s,v)=>s+v,0);
 const done=answers.length===4;
 const builderYear=monthly*12+domain;
 const designerYear=pkg+domain+hosting;
 const btn=(active:boolean)=>`min-h-[48px] rounded-xl px-4 py-2 font-bold ${active?'bg-[#0A192F] text-white':'bg-[#E6F7FB] text-[#0A192F]'}`;
 return <section aria-label="Interactive builder versus designer tools" className="mt-12 space-y-10">
  <div className="rounded-3xl bg-[#E6F7FB] p-5 sm:p-7">
   <h2 className="text-2xl font-bold text-[#0A192F]">Decision quiz: builder or designer?</h2>
   <p className="mt-2 text-lg text-[#0A192F]">Answer 4 questions. No data is sent anywhere.</p>
   {QUESTIONS.map((item,i)=><fieldset key={item.q} className="mt-6"><legend className="text-lg font-bold text-[#0A192F]">{i+1}. {item.q}</legend>
    <div className="mt-3 flex flex-wrap gap-2">{item.a.map((label,v)=><button key={label} type="button" aria-pressed={answers[i]===v} onClick={()=>{const n=[...answers];n[i]=v;setAnswers(n);}} className={btn(answers[i]===v)}>{label}</button>)}</div></fieldset>)}
   {done&&<div className="mt-7 rounded-2xl bg-white p-5" role="status"><p className="text-xl font-bold text-[#0A192F]">{score<=2?'An AI builder is probably enough for now.':score<=5?'Either can work. Compare full year cost below.':'A designer is the safer choice for this goal.'}</p>
   <p className="mt-2 text-lg">{score<=2?'Test the idea, keep your text and images in your own files, and read export terms before paying for a year.':score<=5?'If your time is free and pages stay simple, build it yourself. If inquiries or jobs depend on it, get it built properly.':'Your answers point to trust, search and inquiries. See Shafol packages and proof before deciding.'}</p>
   <p className="mt-3 flex flex-wrap gap-3"><Link className="underline font-bold" to="/pricing">Compare pricing</Link><Link className="underline font-bold" to="/work">See work and demos</Link><Link className="underline font-bold" to="/contact">Ask on WhatsApp</Link></p></div>}
  </div>

  <div className="rounded-3xl border border-[#00B4D8] p-5 sm:p-7">
   <h2 className="text-2xl font-bold dark:text-white">First year cost estimator</h2>
   <p className="mt-2 text-lg">Move the sliders with your own builder quote. Shafol package prices are fixed below.</p>
   {([['Builder monthly fee (BDT)',monthly,setMonthly,0,5000,100],['Domain per year (BDT)',domain,setDomain,0,5000,100],['Hosting per year, designer site (BDT)',hosting,setHosting,0,10000,250]] as const).map(([label,val,set,min,max,step])=>
    <label key={label} className="mt-5 block text-lg font-bold">{label}: {val.toLocaleString()} BDT
     <input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(Number(e.target.value))} className="mt-2 w-full accent-[#00B4D8]" /></label>)}
   <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Shafol package">
    {[3999,6999,14999].map(p=><button key={p} type="button" aria-pressed={pkg===p} onClick={()=>setPkg(p)} className={btn(pkg===p)}>Shafol {p.toLocaleString()} BDT</button>)}
   </div>
   <div className="mt-6 grid gap-4 sm:grid-cols-2">
    <div className="rounded-2xl bg-[#E6F7FB] p-5"><p className="font-bold text-[#0A192F]">Builder, first year</p><p className="mt-1 text-3xl font-bold text-[#0A192F]">{builderYear.toLocaleString()} BDT</p><p className="mt-1">Subscription repeats every year, plus add-ons and your time.</p></div>
    <div className="rounded-2xl bg-[#0A192F] p-5 text-white"><p className="font-bold">Designer, first year</p><p className="mt-1 text-3xl font-bold">{designerYear.toLocaleString()} BDT</p><p className="mt-1">Package once, domain and hosting in your name. Year two is mainly renewal.</p></div>
   </div>
  </div>

  <div>
   <h2 className="text-2xl font-bold dark:text-white">Comparison table</h2>
   <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Comparison view">
    {(['table','builder','designer'] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} className={btn(view===v)}>{v==='table'?'Side by side':v==='builder'?'Builder only':'Designer only'}</button>)}
   </div>
   <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-left text-base">
    <thead><tr><th className="border p-3">Question</th>{view!=='designer'&&<th className="border p-3">AI builder</th>}{view!=='builder'&&<th className="border p-3">Designer</th>}</tr></thead>
    <tbody>{ROWS.map(r=><tr key={r[0]}><th className="border p-3">{r[0]}</th>{view!=='designer'&&<td className="border p-3">{r[1]}</td>}{view!=='builder'&&<td className="border p-3">{r[2]}</td>}</tr>)}</tbody>
   </table></div>
  </div>
 </section>;
}
