import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import Atmosphere from './Atmosphere'
import eclipse from './public/eclipse.png'
import citadel from './public/citadel.png'
import rift from './public/rift.png'

const scenes=[eclipse,citadel,rift],names=['The Eclipse','The Citadel','The Incursion']
const lines=['The end begins.','A shadow rises.','Worlds collide.']
const links=['Home','Story','Gallery']
function Title(){
return <h1 aria-label="Avengers Doomsday"><span>Avengers</span>
<svg viewBox="0 0 800 191" aria-hidden="true">
<defs>
<linearGradient id="metal" x2="0" y2="1">
{['#fff','#b6c6bf','#fbfffc','#85948c','#45594e','#9fafa5','#ebfff1'].map((c,i)=><stop key={c} offset={[0,.16,.38,.51,.57,.78,1][i]} stopColor={c}/>)}
</linearGradient>
<filter id="grain"><feTurbulence baseFrequency=".51" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".54"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter>
<text id="letters" x="5" y="178" letterSpacing="4" fontSize="211" textLength="790" lengthAdjust="spacingAndGlyphs" fontFamily="Impact, Haettenschweiler, sans-serif">DOOMSDAY</text>
</defs>
<use href="#letters" y="5" stroke="#618371" strokeWidth="3" fill="#1b3129"/>
<use href="#letters" fill="url(#metal)" stroke="#effff5" strokeWidth="1.5" filter="url(#grain)"/>
</svg></h1>}
function Sound(){
 const ctx=useRef(),[on,set]=useState(false)
 function toggle(){
 if(!ctx.current){
 const a=ctx.current=new AudioContext(),gain=a.createGain()
 gain.gain.value=.045;gain.connect(a.destination)
 for(let f of [55,55.3,82.4,110,164.9]){
 const osc=a.createOscillator();osc.frequency.value=f;osc.connect(gain);osc.start()
 }}
 on?ctx.current.suspend():ctx.current.resume();set(!on)
 }
 return <button className="sound" aria-pressed={on} onClick={toggle}><span>{[7,15,22,12,17,6].map((h,i)=><i key={i} style={{height:h,animationDelay:i*-.22+'s'}}/>)}</span>Sound {on?'on':'off'}</button>
}
function Viewer({start,close}){
 const teaser=start===-1,[n,set]=useState(teaser?0:start),dialog=useRef()
 useEffect(()=>{
 dialog.current.showModal();document.body.style.overflow='hidden'
 return ()=>{document.body.style.overflow=''}
 },[])
 useEffect(()=>{if(teaser){const timer=setTimeout(()=>n===3?close():set(n+1),4000);return ()=>clearTimeout(timer)}},[n])
 return <dialog ref={dialog} onCancel={close} aria-label={teaser?'Fan teaser':'Gallery viewer'}>
 <div key={n} className={teaser?'film':'still'} style={{backgroundImage:'url('+scenes[n%3]+')'}}><Atmosphere/>
 <strong>{teaser?['The sun went dark.','One signal remained.','Two worlds. One sky.','DOOMSDAY'][n]:names[n]}</strong></div>
 <button className="circle close" aria-label="Close" onClick={close}>×</button>
 {teaser?<div className="timeline"/>:<Arrows change={d=>set((n+d+3)%3)}/>}</dialog>
}
function Arrows({change}){
 return <div className="arrows">{[-1,1].map(d=><button key={d} className="circle" aria-label={d<0?'Previous scene':'Next scene'} onClick={()=>change(d)}><svg width="24" height="24" viewBox="0 0 24 24" style={{transform:d<0?'rotate(180deg)':''}}><path d="M2 12h19m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.4" fill="none"/></svg></button>)}</div>
}
function App(){
 const [slide,set]=useState(0),[view,open]=useState(null),[active,mark]=useState(0)
 useEffect(()=>{
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){mark(links.indexOf(e.target.id));e.target.classList.add('seen')}}),{rootMargin:'-40% 0px -40%'})
 document.querySelectorAll('section').forEach(el=>observer.observe(el))
 return ()=>observer.disconnect()
 },[])
 return <>
 <header className={active?'dark':''}><a className="brand" href="#Home"><b>MARVEL</b><em>STUDIOS</em></a>
 <nav>{links.map((l,i)=><a key={l} className={active===i?'active':''} href={'#'+l}>{l}</a>)}</nav><Sound/></header>
 <section id="Home">
 {scenes.map((src,i)=><img className={'sky '+(slide===i?'show':'')} src={src} alt="" key={i}/>)}
 <Atmosphere/>
 <div className="hero"><Title/><p aria-live="polite" key={slide}>{lines[slide]}</p>
 <button className="play" onClick={()=>open(-1)}><svg width="16" height="18" viewBox="0 0 16 18"><path d="M2 1L15 9 2 17Z"/></svg>Watch teaser</button></div>
 <div className="controls"><div className="counter">0{slide+1}<div><i style={{left:slide*100/3+'%'}}/></div><span>03</span></div>
 <a className="scroll" href="#Story"><i/>Scroll to explore</a>
 <Arrows change={d=>set((slide+3+d)%3)}/></div>
 </section>
 <section id="Story" style={{backgroundImage:'linear-gradient(90deg,#020705 4%,transparent),url('+citadel+')'}}>
 <article><small>The story</small><h2>Two worlds.<br/>One sky.</h2><p>For seven minutes, every clock on Earth stops. When the hands move again, a second Earth hangs above the horizon.</p><p>From a fortress in Latveria, a single voice offers the Avengers a choice. Save their world, or save the one falling toward it.</p><a href="#Gallery">Explore gallery ↓</a></article></section>
 <section id="Gallery"><article><small>Concept art</small><h2>Gallery</h2><div className="grid">{scenes.map((src,i)=><button key={i} onClick={()=>open(i)}><img src={src} alt=""/><span>{names[i]} ↗</span></button>)}</div></article>
 <footer>Unofficial Avengers fan concept <a href="#Home">Back to top ↑</a></footer></section>
 {view!==null&&<Viewer start={view} close={()=>open(null)}/>}</>
}
createRoot(document.getElementById('root')).render(<App/>)

