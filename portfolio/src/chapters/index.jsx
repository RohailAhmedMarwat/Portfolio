import {useEffect,useState} from 'react'
import {Layout,Server,Database,Wrench,Megaphone,Film,Youtube,ExternalLink,Github,Play,Eye} from 'lucide-react'
import P from '../data/profile'
import skills from '../data/skills'
import exp from '../data/experience'
import services from '../data/services'
import process from '../data/process'
import socials from '../data/socials'
import {sendMessage,NotConnected} from '../services/contact'

export const RN=['','I','II','III','IV','V','VI','VII','VIII','IX','X']
export const LABELS=['Cover','Title Page','Contents','About','Skills','Projects','Experience','Services','Process','Contact','Colophon']
const tc=i=>`00:${String(i).padStart(2,'0')}`
const ini=P.name.split(' ').map(w=>w[0]).join('')

/* ---------- shared pieces ---------- */
const Frame=()=><><div aria-hidden className="pointer-events-none absolute inset-2 border border-white/10 md:inset-4"/><div aria-hidden className="pointer-events-none absolute inset-3 border border-gold/20 md:inset-5"/>{['left-3 top-3 md:left-5 md:top-5 border-l border-t','right-3 top-3 md:right-5 md:top-5 border-r border-t','bottom-3 left-3 md:bottom-5 md:left-5 border-b border-l','bottom-3 right-3 md:bottom-5 md:right-5 border-b border-r'].map(c=><i key={c} aria-hidden className={`pointer-events-none absolute z-10 h-5 w-5 border-gold/70 md:h-7 md:w-7 ${c}`}/>)}</>
const Diamond=()=><div aria-hidden className="my-4 flex items-center gap-3 text-gold/70"><i className="h-px flex-1 bg-white/15"/>◆<i className="h-px flex-1 bg-white/15"/></div>
const Sheet=({i,title,children})=>(
 <div className="relative h-full"><Frame/>
  <section aria-labelledby={`h${i}`} className="rise relative h-full overflow-y-auto px-7 py-8 md:px-14 md:py-12">
   <p className="font-mono text-[11px] tracking-[.25em] text-gold">{RN[i]} <span className="text-mute">{tc(i)}</span></p>
   <h2 id={`h${i}`} className="font-serif text-fluid-lg leading-tight">{title}</h2><Diamond/>{children}
   <p aria-hidden className="mt-8 font-mono text-[10px] text-mute/70">{`/* page ${RN[i]}: ${title.toLowerCase()} */`}</p>
  </section></div>)
const Seal=({children,onClick,href,big})=>{
 const c=`grid place-items-center rounded-full font-mono font-medium tracking-wider text-ink shadow-[0_6px_20px_#000a,inset_0_-4px_8px_#0003,inset_0_3px_6px_#fff6] bg-[radial-gradient(circle_at_35%_30%,#F3E2B0,#D9B66B_55%,#8C6E2E)] transition-transform hover:scale-105 ${big?'mx-auto mt-8 h-28 w-28 text-center text-[11px]':'h-12 w-12 text-[10px]'}`
 if(href)return <a href={href} target="_blank" rel="noreferrer" className={c}>{children}</a>
 if(onClick)return <button onClick={onClick} className={c}>{children}</button>
 return <span aria-disabled="true" className={`${c} opacity-30`}>{children}</span>}
const Btn=({children,onClick,href,type='button',disabled})=>{
 const c='inline-flex min-h-11 items-center gap-2 border border-gold/50 px-5 font-mono text-[11px] uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-40'
 return href?<a href={href} target="_blank" rel="noreferrer" className={c}>{children}</a>:<button type={type} onClick={onClick} disabled={disabled} className={c}>{children}</button>}
const Photo=({cls=''})=>{const[ok,setOk]=useState(true)
 return ok?<img src={P.photo} alt={`Portrait of ${P.name}`} loading="lazy" onError={()=>setOk(false)} className={`object-cover object-[50%_28%] ${cls}`}/>:<span role="img" aria-label={`Initials of ${P.name}`} className="grid h-full w-full place-items-center font-serif text-6xl text-gold">{ini}</span>}

/* ---------- 0 Cover ---------- */
const Cover=({go})=>(
 <div className="sweep relative grid h-full place-items-center text-center" style={{background:'radial-gradient(120% 100% at 30% 10%,#1d2745,#080c16)'}}>
  <Frame/><div aria-hidden className="absolute inset-4 border-4 border-double border-gold/30 md:inset-6"/>
  <div className="relative z-10 px-6">
   <p className="font-mono text-[11px] tracking-[.4em] text-mute">Portfolio</p>
   <p className="foil mt-6 font-serif text-fluid-xl font-bold leading-none">{P.name}</p>
   <p className="mx-auto mt-5 max-w-md font-mono text-[11px] leading-6 text-mute">{P.identity}</p>
   <p className="mt-3 font-serif text-lg italic text-gold/70">MMXXVI</p>
   <Seal big onClick={()=>go(1)}>Open the Portfolio</Seal>
  </div></div>)

/* ---------- I Title page ---------- */
const Title=({go})=>(
 <div className="relative h-full"><Frame/>
  <section className="rise relative grid h-full content-start gap-6 overflow-y-auto px-7 py-10 md:grid-cols-2 md:content-center md:items-center md:px-14">
   <div className="relative mx-auto h-56 w-56 md:h-72 md:w-72">
    <div aria-hidden className="absolute inset-0 rounded-full border border-gold/40"/>
    <div aria-hidden className="absolute inset-2 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-gold/50"/>
    <div className="absolute inset-5 overflow-hidden rounded-full border border-white/15 bg-coal"><Photo cls="h-full w-full"/></div>
   </div>
   <div>
    <p className="font-mono text-[11px] tracking-[.25em] text-gold">I <span className="text-mute">{tc(1)}</span></p>
    <h1 className="font-serif text-fluid-xl leading-none">{P.name}</h1>
    <p className="mt-3 font-serif text-xl italic text-gold/90">{P.headline}</p>
    <p className="mt-4 text-sm leading-7 text-white/80">{P.intro}</p>
    <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-mute"><span className="h-2 w-2 rounded-full bg-gold"/>{P.availability}</p>
    <div className="mt-5 flex flex-wrap gap-3"><Btn onClick={()=>go(5)}>Explore My Work</Btn><Btn onClick={()=>go(9)}>Let's Talk</Btn></div><div className="mt-4"><SocialRow/></div>
    <p className="mt-5 font-mono text-[11px] text-mute">Currently at {P.workplace}, {P.roles.join(' and ')}</p><p className="mt-3 font-mono text-[10px] text-mute">Turn the page: click a corner, swipe, or use the arrow keys.</p>
   </div>
  </section></div>)

/* ---------- II Contents ---------- */
const Contents=({go})=>(
 <Sheet i={2} title="Contents"><nav aria-label="Contents" className="max-w-xl">
  {LABELS.slice(1).map((l,k)=>{const n=k+1;return(
   <button key={n} onClick={()=>go(n)} className="group flex min-h-11 w-full items-baseline gap-3 py-2 text-left">
    <span className="w-10 font-mono text-xs text-gold">{RN[n]}</span><span className="font-serif text-2xl transition-colors group-hover:text-gold">{l}</span>
    <span aria-hidden className="flex-1 border-b border-dotted border-white/25"/><span className="font-mono text-xs text-mute">{tc(n)}</span></button>)})}
 </nav></Sheet>)

/* ---------- III About ---------- */
const About=()=>(
 <Sheet i={3} title="About"><div className="grid gap-8 md:grid-cols-[250px_1fr]">
  <figure className="mx-auto w-full max-w-[250px]">
   <div className="rounded-t-[999px] border border-gold/50 p-2"><div className="aspect-[4/5] overflow-hidden rounded-t-[999px] border border-white/10 bg-coal"><Photo cls="h-full w-full"/></div></div>
   <figcaption className="mt-4 text-center"><p className="font-serif text-2xl italic">{P.name}</p>
    <ul className="mt-2 flex flex-wrap justify-center gap-1.5">{P.identity.split(' | ').map(t=><li key={t} className="border border-gold/30 px-2 py-0.5 font-mono text-[10px] text-gold">{t}</li>)}</ul></figcaption>
  </figure>
  <div>
   <blockquote className="relative pt-6 font-serif text-fluid-lg italic leading-snug"><span aria-hidden className="absolute -top-2 left-0 font-serif text-7xl leading-none text-gold/40">“</span>{P.aboutLead}</blockquote>
   <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">{P.passages.map((p,k)=><div key={p.k} className="border-t border-gold/30 pt-3"><p className="font-mono text-[10px] tracking-[.25em] text-gold">{RN[k+1]} · {p.k.toUpperCase()}</p><p className="mt-2 text-sm leading-7 text-white/80">{p.t}</p></div>)}</div>
  </div></div></Sheet>)

/* ---------- IV Skills ---------- */
const SocialRow=({labels})=><ul className="flex flex-wrap gap-2">{socials.filter(s=>s.url).map(s=>{const I=s.icon;return <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" aria-label={`${s.label}: ${s.value}`} title={s.value} className="flex h-11 min-w-11 items-center justify-center gap-2 border border-white/20 px-3 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"><I className="h-4 w-4"/>{labels&&<span className="font-mono text-[11px]">{s.label}</span>}</a></li>})}</ul>
const SI=[Layout,Server,Database,Wrench,Megaphone,Film]
const STY=['border-4 border-double border-gold/30','border border-dashed border-blue/50','rounded-t-[3rem] border border-gold/30','border-2 border-white/20','rounded-br-[3rem] border border-blue/40','border-4 border-double border-blue/30']
const LOGO={'HTML5':'html5','CSS3':'css3','JavaScript':'javascript','React.js':'react','Bootstrap':'bootstrap','Tailwind CSS':'tailwindcss','Node.js':'nodedotjs','Express.js':'express','MongoDB':'mongodb','Git':'git','GitHub':'github','Vite':'vite','Postman':'postman'}
const Logo=({n})=>{const[ok,setOk]=useState(true);return <span className="grid h-6 w-6 shrink-0 place-items-center">{LOGO[n]&&ok?<img src={`https://cdn.simpleicons.org/${LOGO[n]}/C6FF3D`} alt="" loading="lazy" width="20" height="20" onError={()=>setOk(false)}/>:<i aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold/70"/>}</span>}
const Skills=()=>(
 <Sheet i={4} title="Skills & Expertise"><p className="max-w-xl text-sm leading-7 text-white/75">Six disciplines working as one: the tools I build with, and the craft that carries each project from first idea to final delivery.</p>
  <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  {skills.map((s,k)=>{const I=SI[k];return(
   <article key={s.n} className={`relative overflow-hidden bg-black/20 p-5 ${STY[k]}`}>
    <span aria-hidden className="absolute right-3 top-0 font-serif text-7xl text-white/5">{s.n}</span>
    <I className={`mb-3 h-6 w-6 ${k%2?'text-blue':'text-gold'}`} aria-hidden="true"/>
    <p className="font-mono text-[10px] tracking-widest text-mute">Plate {s.n}</p><h3 className="font-serif text-2xl leading-tight">{s.title}</h3>
    <ul className="mt-4 grid gap-2">{s.items.map(t=><li key={t} className="flex items-center gap-2 border border-white/10 bg-white/[.03] px-2.5 py-2 text-[13px] transition-colors hover:border-gold/60"><Logo n={t}/>{t}</li>)}</ul>
   </article>)})}</div></Sheet>)

// EDIT WEB PROJECTS HERE (left column). Put screenshots in public/projects/.
const gh='https://github.com/RohailAhmedMarwat/'
const projects=[
 {id:'ecommerce',title:'E-Commerce Website',description:'A shoe store with separate logins for buyers and sellers.',thumbnail:'/projects/ecommerce.jpg',liveUrl:'https://e-commerce-zeta-peach.vercel.app/login',githubUrl:gh+'E-commerce'},
 {id:'school',title:'School System',description:'A website for FG Piffers School, Abbottabad, with admissions, academics, gallery and e-library sections.',thumbnail:'/projects/school.jpg',liveUrl:'https://school-frontend-pi-rouge.vercel.app/',githubUrl:gh+'School-Frontend'},
 {id:'netflix',title:'Netflix Clone',description:'A movie browser with popular, top rated and upcoming lists, plus search.',thumbnail:'/projects/netflix.jpg',liveUrl:'https://net-flix-iota.vercel.app/',githubUrl:gh+'NetFlix'},
 {id:'qlab',title:'QLab',description:'A digital agency website presenting services and project categories.',thumbnail:'/projects/qlab.jpg',liveUrl:'https://q-lab.vercel.app/',githubUrl:gh+'QLab'},
 {id:'rps',title:'Rock Paper Scissors',description:'A browser version of the classic game.',thumbnail:'/projects/rps.svg',liveUrl:'https://rock-paper-scissors-iota-swart.vercel.app/',githubUrl:gh+'rock-paper-scissors'}]

// EDIT VIDEOS HERE (right column). Update the view counts here as they grow.
const asOf='30 December 2026'
const yt='https://www.youtube.com/watch?v='
const videos=[
 {title:'12 Websites for Remote Jobs in Pakistan | Earn in Dollars (2027)',views:'19K',thumbnail:'/videos/video-1.jpg',url:yt+'t-ePvivKNmw'},
 {title:'Software Engineer Salary in Pakistan 2027 | Systems vs Devsinc vs NetSol vs Arbisoft',views:'9K',thumbnail:'/videos/video-2.jpg',url:yt+'7gIBT7_W1K4'},
 {title:'Which Tech Career Should Freshers Choose in Pakistan 2027? (Real Data)',views:'21K',thumbnail:'/videos/video-3.jpg',url:yt+'bP-QF2fBS2o'},
 {title:'Ethical Hacking Roadmap 2027 for Pakistani Students | Zero to Job (FREE Resources)',views:'18K',thumbnail:'/videos/video-4.jpg',url:yt+'t_FsKZZ18aQ'}]

const PULSE='@keyframes pulse-ring{0%{box-shadow:0 0 0 0 #D9B66B99}70%,100%{box-shadow:0 0 0 16px #D9B66B00}}.play{animation:pulse-ring 2.4s ease-out infinite}'
const link='inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-medium transition-colors'
const solid=`${link} border-gold bg-gold text-ink hover:bg-white`
const line=`${link} border-gold/60 bg-ink/80 text-gold hover:bg-gold hover:text-ink`
const Out=({href,cls,label,children})=><a href={href} target="_blank" rel="noreferrer" aria-label={label} className={cls}>{children}</a>

const Web=({p})=>(
 <article className="border border-white/15 bg-black/30 p-3">
  <div className="group relative aspect-video overflow-hidden bg-coal">
   <img src={p.thumbnail} alt={`Screenshot of ${p.title}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"/>
   <div className="[@media(hover:none)]:opacity-100 absolute inset-0 flex flex-wrap content-center items-center justify-center gap-3 bg-ink/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
    <Out href={p.liveUrl} cls={solid} label={`Visit ${p.title}`}><ExternalLink className="h-4 w-4"/>Visit website</Out>
    <Out href={p.githubUrl} cls={line} label={`${p.title} code on GitHub`}><Github className="h-4 w-4"/>GitHub</Out>
   </div>
  </div>
  <h4 className="mt-3 font-serif text-2xl leading-tight">{p.title}</h4>
  <p className="mt-1 text-sm leading-6 text-white/75">{p.description}</p>
 </article>)

const Video=({v})=>(
 <article className="border border-white/15 bg-black/30 p-3">
  <Out href={v.url} label={`Watch on YouTube: ${v.title}, ${v.views} views`} cls="group relative block aspect-video overflow-hidden bg-coal">
   <img src={v.thumbnail} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=`https://img.youtube.com/vi/${v.url.split('v=')[1]}/hqdefault.jpg`}} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-50 group-focus-visible:brightness-50"/>
   <span className="absolute inset-0 grid place-items-center">
    <span className="flex flex-col items-center gap-2">
     <span className="play grid h-14 w-14 place-items-center rounded-full bg-gold text-ink"><Play className="ml-1 h-6 w-6 fill-current"/></span>
     <span className="[@media(hover:none)]:opacity-100 bg-ink/90 px-3 py-1 text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Watch on YouTube</span>
    </span></span>
  </Out>
  <p className="mt-3 inline-flex items-center gap-2 bg-gold px-3 py-1 text-ink"><Eye className="h-4 w-4"/><strong className="font-serif text-2xl leading-none">{v.views}</strong><span className="text-sm">views</span></p>
  <h4 className="mt-2 text-sm leading-6">{v.title}</h4>
 </article>)

const Column=({title,note,children})=>(
 <div className="min-w-0"><h3 className="border-b border-gold/40 pb-2 font-serif text-3xl">{title}</h3>
  <p className="mt-2 min-h-12 text-sm leading-6 text-mute">{note}</p><div className="mt-3 grid gap-5">{children}</div></div>)

function ProjectColumns(){return(
 <div className="grid gap-10 md:grid-cols-2 md:gap-8"><style>{PULSE}</style>
  <Column title="Web projects" note="Hover over a project to open the website or its code.">{projects.map(p=><Web key={p.id} p={p}/>)}</Column>
  <Column title="Video editing" note={`Videos I edited for Sir Affaq Khan's channel, Code with Affaq. View counts as of ${asOf}.`}>{videos.map(v=><Video key={v.url} v={v}/>)}</Column>
 </div>)}

/* ---------- V Projects ---------- */
const Projects=()=><Sheet i={5} title="Projects"><ProjectColumns/></Sheet>

/* ---------- VI Experience ---------- */
const Experience=()=>{const[ok,setOk]=useState(true);return(
 <Sheet i={6} title="Experience"><div className="grid gap-6 md:grid-cols-[220px_1fr]">
  <aside className="h-fit border-4 border-double border-gold/30 p-4 text-center">
   <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border border-gold/40 bg-coal p-1">
    {ok?<img src={exp.image} alt={`${exp.org} channel`} loading="lazy" onError={()=>setOk(false)} className="h-full w-full rounded-full object-cover object-[50%_30%]"/>:<Youtube aria-hidden className="m-auto mt-8 h-10 w-10 text-gold"/>}</div>
   <h3 className="mt-3 font-serif text-2xl">{exp.org}</h3><p className="mt-1 font-mono text-[10px] text-mute">YouTube channel of {exp.owner} · {exp.handle}</p><p className="mt-3 text-left text-[13px] leading-6 text-white/75">{exp.about}</p>
   <div className="mt-4"><Btn href={exp.channelUrl}><Youtube className="h-4 w-4"/>Visit channel</Btn></div>
  </aside>
  <div>
   <div className="flex flex-wrap items-center gap-3"><span className="inline-flex items-center gap-2 border border-gold/40 px-3 py-1 font-mono text-[11px] text-gold"><i className="h-2 w-2 rounded-full bg-gold"/>{exp.status}</span><span className="font-mono text-[11px] text-mute">{exp.duration}</span></div>
   <p className="mt-4 text-sm leading-7 text-white/80">{exp.summary}</p>
   <div className="mt-5 space-y-5">{exp.roles.map((r,k)=><article key={r.t} className="border-l-2 border-gold/60 pl-4"><p className="font-mono text-[10px] tracking-widest text-mute">Role {RN[k+1]}</p><h3 className="font-serif text-2xl">{r.t}</h3>
    <ul className="mt-1 space-y-1 text-sm leading-6 text-white/75">{r.points.map(p=><li key={p} className="flex gap-2"><span aria-hidden className="text-[8px] leading-6 text-gold">◆</span>{p}</li>)}</ul></article>)}</div>
   <ul className="mt-5 flex flex-wrap gap-2">{exp.tags.map(t=><li key={t} className="border border-white/15 px-2 py-1 font-mono text-[11px]">{t}</li>)}</ul>
  </div></div></Sheet>)}

/* ---------- VII Services ---------- */
const Services=()=>(
 <Sheet i={7} title="Services"><p className="max-w-xl text-sm leading-7 text-white/75">Eight services across web development, digital strategy and video, each shaped around your goals.</p>
  <ol className="mt-6 grid gap-5 md:grid-cols-2">
  {services.map((s,k)=>{const I=s.icon;return(
   <li key={s.t} className="relative border border-white/15 bg-black/20 p-5"><span aria-hidden className="absolute right-4 top-2 font-serif text-5xl text-white/5">{RN[k+1]}</span>
    <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold"><I className="h-5 w-5" aria-hidden="true"/></span><h3 className="font-serif text-xl leading-tight">{s.t}</h3></div>
    <p className="mt-3 text-sm leading-6 text-white/75">{s.d}</p>
    <ul className="mt-3 flex flex-wrap gap-1.5">{s.p.map(t=><li key={t} className="border border-white/15 px-2 py-0.5 font-mono text-[10px] text-mute">{t}</li>)}</ul></li>)})}
 </ol></Sheet>)

/* ---------- VIII Process ---------- */
const Process=()=>{const[a,setA]=useState(0);return(
 <Sheet i={8} title="Process"><ol className="flex flex-col border-x-8 border-dashed border-white/15 md:flex-row md:border-x-0 md:border-y-8">
  {process.map((s,k)=><li key={s.t} className="flex-1"><button onClick={()=>setA(k)} onMouseEnter={()=>setA(k)} aria-pressed={a===k} className={`h-full min-h-11 w-full border border-white/10 p-4 text-left transition-colors ${a===k?'bg-gold/10 text-gold':'hover:bg-white/5'}`}>
   <span className="font-mono text-xs">0{k+1}</span><span className="block font-serif text-2xl">{s.t}</span></button></li>)}
 </ol><p className="mt-6 max-w-md font-serif text-2xl italic" aria-live="polite">{process[a].d}</p></Sheet>)}

/* ---------- IX Contact ---------- */
const E={name:v=>v.trim()?'':'Please enter your name.',email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'Please enter a valid email address.',subject:v=>v.trim()?'':'Please add a subject.',message:v=>v.trim().length>=10?'':'Please write at least 10 characters.'}
const Contact=()=>{
 const[v,setV]=useState({name:'',email:'',subject:'',message:''}),[err,setErr]=useState({}),[st,setSt]=useState('idle')
 const submit=async e=>{e.preventDefault();const er=Object.fromEntries(Object.keys(E).map(k=>[k,E[k](v[k])]));setErr(er);if(Object.values(er).some(Boolean))return
  setSt('loading');try{await sendMessage(v);setSt('success')}catch(x){setSt(x instanceof NotConnected?'unconnected':'error')}}
 const msg={loading:'Sending...',success:'Message sent. Thank you.',unconnected:'The form is not connected to a mail service yet, so nothing was sent. Please use the email, WhatsApp or LinkedIn links beside this form.',error:'Something went wrong. Please try again.'}[st]
 return(
 <Sheet i={9} title={P.contactHeading}><div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
  <div className="relative border border-white/15 bg-paper p-6 pt-14">
   <div aria-hidden className="absolute inset-x-0 top-0 h-10 bg-white/5" style={{clipPath:'polygon(0 0,100% 0,50% 100%)'}}/>
   <p className="font-serif text-xl italic">{P.contactSub}</p>
   <ul className="mt-5">{socials.filter(s=>s.url).map(s=>{const I=s.icon;return <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 border-b border-dotted border-white/20 text-sm hover:text-gold"><I className="h-4 w-4 shrink-0 text-gold"/><span className="font-mono text-[10px] tracking-widest text-mute">{s.label}</span><span className="ml-auto min-w-0 truncate">{s.value}</span></a></li>})}</ul>
  </div>
  <form onSubmit={submit} noValidate className="grid gap-4 border border-white/15 bg-black/20 p-5">
   {Object.keys(E).map(k=>{const p={id:'f-'+k,value:v[k],onChange:e=>setV({...v,[k]:e.target.value}),onBlur:()=>setErr(x=>({...x,[k]:E[k](v[k])})),'aria-invalid':!!err[k],'aria-describedby':err[k]?'e-'+k:undefined,autoComplete:k==='name'||k==='email'?k:'off',className:'mt-1 min-h-11 w-full border border-white/20 bg-transparent px-3 py-2 text-sm focus:border-gold'}
    return <div key={k}><label htmlFor={'f-'+k} className="font-mono text-[11px] capitalize tracking-widest text-mute">{k}</label>
     {k==='message'?<textarea rows={5} {...p}/>:<input type={k==='email'?'email':'text'} {...p}/>}
     {err[k]&&<p id={'e-'+k} role="alert" className="mt-1 text-xs text-red-300">{err[k]}</p>}</div>})}
   <div aria-live="polite" className="min-h-5 text-sm text-white/80">{msg}</div>
   <div><Btn type="submit" disabled={st==='loading'}>Send message</Btn></div>
  </form></div></Sheet>)}

/* ---------- X Colophon ---------- */
const Colophon=({go})=>(
 <Sheet i={10} title="Colophon"><p className="font-serif text-3xl">{P.name}</p><p className="mt-1 font-mono text-[11px] text-mute">{P.identity}</p>
  <p className="mt-8 font-serif text-2xl italic text-gold/90">{P.closing}</p>
  <p className="mt-6 font-mono text-[11px] text-mute">© {new Date().getFullYear()} {P.name}</p>
  <div className="mt-6"><SocialRow labels/></div><div className="mt-8"><Btn onClick={()=>go(0)}>Close the Portfolio</Btn></div></Sheet>)

export const PAGES=[Cover,Title,Contents,About,Skills,Projects,Experience,Services,Process,Contact,Colophon]
