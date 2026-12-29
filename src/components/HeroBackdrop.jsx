import {useEffect,useState} from 'react'; import {motion,AnimatePresence,useReducedMotion} from 'framer-motion'
import factory from '../assets/images/factory-line.jpg'; import rolls from '../assets/images/tissue-rolls.jpg'; import floor from '../assets/images/factory-floor.jpg'
export const heroImages={factory,rolls,floor}
const dots=Array.from({length:16},(_,i)=>({l:(i*37+11)%100,s:6+(i*7)%20,d:9+(i*3)%8,delay:(i*1.3)%9}))
const Sheet=({className,delay=0})=><motion.svg viewBox="0 0 120 120" className={`absolute ${className}`} animate={{y:[0,-30,0],rotate:[0,18,-8,0]}} transition={{repeat:Infinity,duration:12,delay,ease:'easeInOut'}}>
 <path d="M10 30 C40 5 70 55 110 20 L100 95 C70 120 40 70 5 100Z" fill="#fff" fillOpacity=".14" stroke="#fff" strokeOpacity=".35"/></motion.svg>
// Animated photo background: Ken-Burns zoom, crossfade (when several images), light sweep, drifting bubbles and tissue sheets.
export default function HeroBackdrop({images=[factory],interval=7000,overlay='from-maroon/55 via-maroon/30 to-maroon/10'}){
 const [i,setI]=useState(0); const reduce=useReducedMotion()
 useEffect(()=>{if(images.length<2||reduce)return;const t=setInterval(()=>setI(x=>(x+1)%images.length),interval);return()=>clearInterval(t)},[images.length,interval,reduce])
 return <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
 <AnimatePresence>
 <motion.img key={i} src={images[i%images.length]} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{opacity:0,scale:1.05}} animate={{opacity:1,scale:reduce?1.05:1.2,x:reduce?0:(i%2?-24:24)}} exit={{opacity:0}} transition={{opacity:{duration:1.2},scale:{duration:interval/1000+2,ease:'linear'},x:{duration:interval/1000+2,ease:'linear'}}}/>
 </AnimatePresence>
 <div className={`absolute inset-0 bg-gradient-to-r ${overlay}`}/><div className="absolute inset-0 bg-gradient-to-t from-maroon/30 to-transparent"/>
 <motion.div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-red/20 blur-3xl" animate={{scale:[1,1.25,1],opacity:[.3,.5,.3]}} transition={{repeat:Infinity,duration:9}}/>
 <motion.div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" animate={{scale:[1.2,1,1.2]}} transition={{repeat:Infinity,duration:11}}/>
 <span className="sweep"/>
 {!reduce&&<>{dots.map((d,k)=><motion.span key={k} className="absolute bottom-0 rounded-full bg-white/40 blur-[1px]" style={{left:`${d.l}%`,width:d.s,height:d.s}} animate={{y:[0,-620],opacity:[0,.7,0]}} transition={{repeat:Infinity,duration:d.d,delay:d.delay,ease:'easeOut'}}/>)}
 <Sheet className="left-[6%] top-[18%] h-24 w-24"/><Sheet className="right-[10%] top-[10%] h-32 w-32" delay={3}/><Sheet className="left-[45%] bottom-[22%] h-20 w-20" delay={6}/></>}
 </div>}
