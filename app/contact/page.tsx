'use client'
import { useState } from 'react'
import Section from '@/components/Section'
export default function Page(){
  const [status,setStatus]=useState<string|null>(null)
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const fd=new FormData(e.currentTarget)
    const id=process.env.NEXT_PUBLIC_FORMSPREE_ID
    if(!id){ setStatus('Set NEXT_PUBLIC_FORMSPREE_ID to enable the form.'); return; }
    const res=await fetch(`https://formspree.io/f/${id}`,{ method:'POST', headers:{'Accept':'application/json'}, body:fd })
    setStatus(res.ok?'Thank you! We will reply within 24 hours.':'Something went wrong. Please email us.')
    if(res.ok) (e.target as HTMLFormElement).reset()
  }
  return(<Section title="Let’s Build What Matters" kicker="Contact">
    <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 card p-6 not-prose">
      <div className="flex flex-col gap-2"><label className="text-sm text-slate-300">Name</label><input name="name" required className="bg-slate-800/70 border border-white/10 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500" placeholder="Your name"/></div>
      <div className="flex flex-col gap-2"><label className="text-sm text-slate-300">Email</label><input type="email" name="email" required className="bg-slate-800/70 border border-white/10 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500" placeholder="you@company.com"/></div>
      <div className="md:col-span-2 flex flex-col gap-2"><label className="text-sm text-slate-300">What are you building?</label><textarea name="message" rows={6} required className="bg-slate-800/70 border border-white/10 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500" placeholder="Short context — goals, timeline, constraints"/></div>
      <div className="md:col-span-2 flex items-center justify-between">
        <div className="flex gap-2 flex-wrap"><span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-600/10 text-teal-300 ring-1 ring-teal-600/30">Discovery Sprint</span><span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-600/10 text-teal-300 ring-1 ring-teal-600/30">HMI/ADAS Audit</span><span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-600/10 text-teal-300 ring-1 ring-teal-600/30">Edge AI Pilot</span></div>
        <button className="btn btn-primary" type="submit">Send Request</button>
      </div>
      {status && <p className="md:col-span-2 text-sm text-slate-300">{status}</p>}
    </form>
  </Section>)
}
