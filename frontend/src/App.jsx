import React, { useState } from 'react';
import { House, Ruler, BedDouble, Bath, Layers3, ArrowRight, RotateCcw, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

const initial = { house_size: 1800, bedrooms: 3, bathrooms: 2, floors: 1 };
const fields = [
  {key:'house_size', label:'House size', hint:'Total built-up area', unit:'sq ft', Icon:Ruler, min:100, max:10000, step:50},
  {key:'bedrooms', label:'Bedrooms', hint:'Number of bedrooms', unit:'rooms', Icon:BedDouble, min:0, max:12, step:1},
  {key:'bathrooms', label:'Bathrooms', hint:'Number of bathrooms', unit:'rooms', Icon:Bath, min:0, max:10, step:0.5},
  {key:'floors', label:'Floors', hint:'Number of floors', unit:'floors', Icon:Layers3, min:1, max:5, step:1},
];
export default function App(){
  const [values,setValues] = useState(initial);
  const [result,setResult] = useState(null);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [health,setHealth] = useState('checking');
  React.useEffect(()=>{ fetch('http://127.0.0.1:8000/health').then(r=>r.json()).then(d=>setHealth(d.model_loaded?'ready':'error')).catch(()=>setHealth('offline')); },[]);
  const update=(key,value)=>setValues(v=>({...v,[key]:Number(value)}));
  async function submit(e){
    e.preventDefault(); setLoading(true); setError(''); setResult(null);
    try{
      const response=await fetch('http://127.0.0.1:8000/predict',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
      const data=await response.json();
      if(!response.ok) throw new Error(data.detail || 'Prediction request failed');
      setResult(data.predicted_price);
    }catch(err){setError(err.message.includes('Failed to fetch')?'Cannot connect to API. Start the FastAPI backend on port 8000.':err.message);}
    finally{setLoading(false);}
  }
  const reset=()=>{setValues(initial);setResult(null);setError('');};
  const format=n=>new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(n);
  return <main className="page">
    <nav className="nav"><div className="brand"><div className="brand-icon"><House size={19}/></div><span>haven<span className="brand-dot">.</span></span></div><div className="nav-right"><span className={`status ${health}`}><i/>{health==='ready'?'Model online':health==='checking'?'Checking API':health==='error'?'Model error':'API offline'}</span><span className="nav-tag">ML POWERED</span></div></nav>
    <section className="hero"><div className="eyebrow"><Sparkles size={14}/> SMART PROPERTY ESTIMATOR</div><h1>Find your home's<br/><em>estimated value.</em></h1><p className="hero-copy">A simple way to explore a property's estimated price. Enter a few details and let the model do the math.</p></section>
    <section className="workspace">
      <form className="form-card" onSubmit={submit}>
        <div className="card-head"><div><div className="step">PROPERTY DETAILS <span>01 / 01</span></div><h2>Tell us about the home</h2><p>Adjust the details below to match the property.</p></div><div className="head-house"><House size={23}/></div></div>
        <div className="fields">{fields.map(({key,label,hint,unit,Icon,min,max,step},i)=><div className="field" key={key}>
          <div className="field-top"><div className="field-name"><span className="field-icon"><Icon size={17}/></span><div><label htmlFor={key}>{label}</label><small>{hint}</small></div></div><span className="field-index">0{i+1}</span></div>
          <div className="input-row"><input id={key} type="number" min={min} max={max} step={step} value={values[key]} onChange={e=>update(key,e.target.value)} required/><span>{unit}</span></div>
          <input className="range" aria-label={`${label} slider`} type="range" min={min} max={max} step={step} value={values[key]} onChange={e=>update(key,e.target.value)}/>
          <div className="range-labels"><span>{min.toLocaleString('en-IN')}</span><span>{max.toLocaleString('en-IN')}</span></div>
        </div>)}</div>
        <div className="actions"><button className="reset" type="button" onClick={reset}><RotateCcw size={15}/> Reset</button><button className="predict" type="submit" disabled={loading}>{loading?'Calculating…':<>Estimate property value <ArrowRight size={17}/></>}</button></div>
        {error&&<div className="error"><AlertCircle size={17}/>{error}</div>}
      </form>
      <aside className="result-card">
        <div className="result-top"><span className="result-label">YOUR ESTIMATE</span><span className="spark"><Sparkles size={16}/></span></div>
        {result!==null?<><div className="result-placeholder success"><CheckCircle2 size={18}/> Estimate generated</div><div className="price">₹{format(result)}</div><p className="result-description">Predicted price returned by your trained machine-learning model.</p></>:<><div className="result-graphic"><div className="graphic-circle"><House size={34}/></div><span className="orbit orbit-one"/><span className="orbit orbit-two"/></div><div className="empty-title">Your estimate<br/>will appear here</div><p className="result-description">Complete the property details and run an estimate to see the model's prediction.</p></>}
        <div className="result-divider"/>
        <div className="summary-title">PROPERTY SUMMARY</div>
        <div className="summary">{fields.map(({key,label,unit,Icon})=><div className="summary-row" key={key}><span><Icon size={15}/>{label}</span><b>{format(values[key])} <small>{unit}</small></b></div>)}</div>
        <div className="disclaimer"> <span>ⓘ</span> This is a model-based estimate, not a formal property valuation. Accuracy depends on the data used to train your model.</div>
      </aside>
    </section>
    <footer><span>HAVEN <b>·</b> HOUSE PRICE PREDICTION</span><span>Built with React + FastAPI</span></footer>
  </main>;
}
