'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
export default function Navbar(){
  const [open,setOpen]=useState(false)
  const links=[{href:'/',label:'Home'},{href:'/services',label:'Services'},{href:'/industries',label:'Industries'},{href:'/insights',label:'Insights'},{href:'/careers',label:'Careers'},{href:'/about',label:'About'},{href:'/contact',label:'Contact'}]
  return(<header className='sticky top-0 z-50 backdrop-blur bg-slate-900/80 border-b border-white/10'>
    <div className='container h-16 flex items-center justify-between'>
      <Link href='/' className='text-white font-semibold'>INTRESMART GROUP</Link>
      <nav className='hidden md:flex items-center'>{links.map(l=><Link key={l.href} href={l.href} className='text-slate-200/90 hover:text-white text-sm md:text-[15px] font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition'>{l.label}</Link>)}
        <Link href='/contact' className='ml-2 inline-flex items-center rounded-xl border border-teal-500/50 px-4 py-2 text-teal-300 hover:bg-teal-500/10'>Talk to an engineer</Link>
      </nav>
      <button className='md:hidden p-2 text-white' onClick={()=>setOpen(!open)} aria-label='Toggle menu'>{open?<X/>:<Menu/>}</button>
    </div>
    {open&&<div className='md:hidden border-t border-white/10 px-4 pb-4'>{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className='block text-slate-200/90 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition'>{l.label}</Link>)}</div>}
  </header>)
}
