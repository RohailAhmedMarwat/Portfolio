import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'
import useFolio,{IDS} from '../hooks/useFolio'
import {PAGES,LABELS} from '../chapters'
import {EASE,DUR} from '../styles/tokens'
import EdgeTabs from './EdgeTabs'

export default function Folio(){
 const {i,sub,dir,go}=useFolio(),rm=useReducedMotion(),main=useRef(null),pt=useRef(null),[intro,setIntro]=useState(true)
 useEffect(()=>{const t=setTimeout(()=>setIntro(false),2600),k=()=>setIntro(false);addEventListener('keydown',k);addEventListener('pointerdown',k);return()=>{clearTimeout(t);removeEventListener('keydown',k);removeEventListener('pointerdown',k)}},[])
 useEffect(()=>{const k=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const m={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:IDS.length-1}[e.key];if(m!==undefined&&m>=0&&m<IDS.length)go(m)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i,go])
 const down=e=>{pt.current=e.target.closest('input,textarea,a,button,iframe,[data-noswipe]')?null:e.clientX}
 const up=e=>{if(pt.current==null)return;const d=e.clientX-pt.current;pt.current=null;if(e.pointerType==='mouse'&&String(getSelection()))return;if(Math.abs(d)>70)go(i+(d<0?1:-1))}
 // One animated leaf at a time: forward = current leaf swings away; back = previous leaf swings closed on top.
 const V={
  initial:d=>rm?{opacity:0}:{rotateY:d<0?-110:0,zIndex:d<0?2:0},
  animate:{rotateY:0,opacity:1},
  exit:d=>rm?{opacity:0}:{rotateY:d>0?-110:0,zIndex:d>0?2:0,opacity:d>0?[1,1,0]:.99}}
 const Page=PAGES[i]
 return(
 <div className="fixed inset-0 overflow-hidden bg-ink" style={{height:'100dvh'}}>
  <button onClick={()=>main.current?.focus()} className="sr-only z-50 bg-gold px-3 py-2 text-ink focus:not-sr-only focus:absolute focus:left-2 focus:top-2">Skip to content</button>
  <p className="sr-only" aria-live="polite">{LABELS[i]}</p>
  <div className="pool" aria-hidden="true"/><div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">{Array.from({length:22},(_,k)=><i key={k} className="dust" style={{left:`${(k*37)%100}%`,top:`${(k*53)%100}%`,animationDelay:`${-(k%7)*2}s`,animationDuration:`${14+(k%5)*4}s`}}/>)}</div><div className="vignette" aria-hidden="true"/>
  <div className="absolute inset-0 grid place-items-center px-2 pb-16 pt-2 md:px-8 md:py-8 md:pr-16" onPointerDown={down} onPointerUp={up} style={{touchAction:'pan-y'}}>
   <div className="relative h-full max-h-[720px] w-full max-w-[1040px]"><div aria-hidden className="binding absolute -inset-2 md:-inset-3"/>
    <main id="main" ref={main} tabIndex={-1} className="relative h-full outline-none" style={{perspective:2400}}>
     <AnimatePresence initial={false} custom={dir} mode="popLayout">
      <motion.div key={i} custom={dir} variants={V} initial="initial" animate="animate" exit="exit" transition={{duration:rm?DUR.fade:DUR.turn,ease:EASE}}
       className="paper grain absolute inset-0 overflow-hidden rounded-sm" style={{transformOrigin:'left center',backfaceVisibility:'hidden'}}>
       <Page go={go} sub={sub}/>
      </motion.div>
     </AnimatePresence>
    </main>
    {i>0&&<button onClick={()=>go(2)} aria-label="Open contents" title="Contents" className="perf absolute right-10 -top-1 z-20 h-24 w-8 bg-gold transition-transform hover:translate-y-1" style={{clipPath:'polygon(0 0,100% 0,100% 100%,50% 86%,0 100%)'}}/>}
    {i>0&&<button onClick={()=>go(i-1)} aria-label="Previous page" className="absolute bottom-0 left-0 z-20 h-12 w-12 origin-bottom-left bg-[linear-gradient(225deg,transparent_50%,#1d2745_50%)] transition-transform hover:scale-150"/>}
    {i<IDS.length-1&&<button onClick={()=>go(i+1)} aria-label="Next page" className="absolute bottom-0 right-0 z-20 h-12 w-12 origin-bottom-right bg-[linear-gradient(135deg,transparent_50%,#1d2745_50%)] transition-transform hover:scale-150"/>}
    {i>0&&<EdgeTabs i={i} go={go}/>}
   </div>
  </div>
  <AnimatePresence>{intro&&<motion.div key="intro" className="fixed inset-0 z-50 grid place-items-center bg-ink" exit={{opacity:0}} transition={{duration:.6}}>
   <div className="text-center"><motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:1.2}} className="foil font-serif text-5xl">Portfolio</motion.p><p className="mt-3 font-mono text-[11px] tracking-[.3em] text-mute">Press any key or tap to skip</p></div></motion.div>}</AnimatePresence>
 </div>)}
