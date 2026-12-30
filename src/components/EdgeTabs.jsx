import {LABELS,RN} from '../chapters'
export default function EdgeTabs({i,go}){return(
<nav aria-label="Chapters" className="fixed inset-x-0 bottom-0 z-30 flex h-14 overflow-x-auto border-t border-gold/30 bg-ink/95 md:absolute md:inset-auto md:left-full md:top-8 md:h-auto md:w-10 md:flex-col md:gap-1 md:overflow-visible md:border-0 md:bg-transparent">
{LABELS.slice(1).map((l,k)=>{const n=k+1;return <button key={n} onClick={()=>go(n)} aria-label={l} title={l} aria-current={i===n?'page':undefined}
 className={`min-h-11 min-w-11 flex-1 font-mono text-[11px] transition-transform md:rounded-r-md md:border md:border-l-0 md:border-gold/30 md:bg-paper md:hover:translate-x-1 ${i===n?'text-gold md:translate-x-1 md:bg-gold md:text-ink':'text-mute'}`}>{RN[n]}</button>})}
</nav>)}
