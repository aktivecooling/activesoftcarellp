import {Link} from 'react-router-dom'; import {motion,useScroll,useTransform} from 'framer-motion'; import {Feather,ShieldCheck,Droplets} from 'lucide-react'; import Visual from './Visual'; import HeroBackdrop,{heroImages} from './HeroBackdrop'; import Wave from './Wave'
const words='Little Sheets, Big Care.'.split(' ')
const chips=[[Feather,'Ultra Soft','-left-3 top-8',0],[ShieldCheck,'Hygienic Quality','-right-3 top-1/3',.8],[Droplets,'Highly Absorbent','left-6 -bottom-3',1.6]]
export default function Hero(){
 const {scrollY}=useScroll(); const y=useTransform(scrollY,[0,500],[0,-40])
 return <section className="relative overflow-hidden bg-maroon text-white">
 <HeroBackdrop images={[heroImages.factory,heroImages.rolls,heroImages.floor]}/>
 <div className="wrap relative grid items-center gap-12 pb-28 pt-14 md:grid-cols-2 md:pb-36 md:pt-24"><div>
 <motion.p initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} className="font-hand text-3xl text-gold">Softness in Every Fold</motion.p>
 <h1 className="mt-2 text-5xl font-bold leading-[1.05] md:text-7xl" aria-label="Little Sheets, Big Care.">{words.map((w,i)=><motion.span key={i} aria-hidden="true" className="mr-3 inline-block" initial={{opacity:0,y:40,rotate:4}} animate={{opacity:1,y:0,rotate:0}} transition={{delay:.15+i*.12,duration:.6}}>{w}</motion.span>)}</h1>
 <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}} className="mt-4 text-xl font-semibold md:text-2xl">Premium Tissue Products for Everyday Comfort.</motion.h2>
 <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.85}} className="mt-4 max-w-lg text-lg text-white/90">Experience the perfect combination of softness, strength, and hygiene with Aktivesoftcare LLP tissue products. Designed to bring comfort and care to every moment.</motion.p>
 <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1}} className="mt-8 flex flex-wrap gap-3"><Link to="/products" className="btn-red">Explore Our Products</Link><Link to="/about" className="btn border-2 border-white/60 text-white hover:bg-white hover:text-red">About Our Company</Link></motion.div></div>
 <motion.div style={{y}} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}} className="relative">
 <div className="rounded-[2.5rem] bg-white/10 p-3 shadow-2xl ring-1 ring-white/30 backdrop-blur"><Visual cat="hero" alt="Aktivesoftcare LLP tissue products" className="h-72 rounded-[2rem] md:h-[420px]"/></div>
 {chips.map(([I,t,pos,d])=><motion.div key={t} animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:4,delay:d}} className={`absolute ${pos} flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-maroon shadow-lg`}><I size={16} className="text-red"/>{t}</motion.div>)}</motion.div></div>
 <Wave className="absolute bottom-0 left-0 text-white"/></section>}
