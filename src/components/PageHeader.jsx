import {motion} from 'framer-motion'; import Visual from './Visual'; import HeroBackdrop,{heroImages} from './HeroBackdrop'; import Wave from './Wave'
export default function PageHeader({title,sub,cat,img='factory',overlay}){
 return <section className="relative overflow-hidden bg-maroon text-white">
 <HeroBackdrop images={[heroImages[img]]} overlay={overlay}/>
 <div className="wrap relative grid items-center gap-6 pb-20 pt-12 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-16"><div>
 <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="text-4xl font-bold md:text-6xl">{title}</motion.h1>
 <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.15,duration:.6}} className="mt-3 max-w-xl text-lg text-white/85">{sub}</motion.p></div>
 {cat&&<div className="hidden rounded-[2rem] bg-white/10 p-2 ring-1 ring-white/30 backdrop-blur md:block"><Visual cat={cat} className="h-52 rounded-[1.6rem]"/></div>}</div>
 <Wave className="absolute bottom-0 left-0 text-cream"/></section>}
