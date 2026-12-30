import {useState,useEffect,useCallback} from 'react'
export const IDS=['cover','title','contents','about','skills','projects','experience','services','process','contact','colophon']
const parse=()=>{const [,id,sub]=location.hash.split('/');return {i:Math.max(0,IDS.indexOf(id)),sub}}
// Hash routing: #/projects, #/projects/<id>. No server rewrites needed on Vercel or Netlify.
export default function useFolio(){
 const [s,set]=useState(()=>({...parse(),dir:1}))
 useEffect(()=>{const f=()=>set(p=>{const n=parse();return {...n,dir:n.i>=p.i?1:-1}});addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 const go=useCallback((i,sub)=>{i=Math.min(IDS.length-1,Math.max(0,i));location.hash='/'+IDS[i]+(sub?'/'+sub:'')},[])
 return {...s,go}
}
