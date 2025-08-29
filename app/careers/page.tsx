import Section from '@/components/Section'
export default function Page(){return(<Section title="Careers" kicker="Join us">
  <div className="space-y-4 not-prose">
    <p className="text-slate-300 max-w-3xl">We build lean, autonomous teams that own outcomes end-to-end. If you care about impact, clarity and craft — you’ll fit in.</p>
    <div className="grid md:grid-cols-3 gap-4">
      {[{title:'Senior Product Designer (Fintech)',points:['Discovery & UX flows','Design systems','Figma, prototyping']},{title:'Senior Embedded Engineer (Automotive)',points:['C/C++, RTOS','ISO 26262 awareness','CAN/LIN, BSP']},{title:'ML Engineer — Edge AI (Defense)',points:['Real-time CV','ONNX/TensorRT','Latency tuning']}].map(r=>(
        <div key={r.title} className="card p-5"><h3 className="text-white font-semibold">{r.title}</h3><ul className="mt-3 space-y-2 text-slate-300">{r.points.map((p:string)=>(<li key={p} className="flex gap-2"><div className="w-1.5 h-1.5 mt-2 rounded-full bg-teal-400"/>{p}</li>))}</ul></div>
      ))}
    </div>
    <div className="card p-5"><h4 className="text-white font-semibold">How to apply</h4><p className="text-slate-300 mt-2">Send a short note with links via the <a className="link" href="/contact">Contact</a> page.</p></div>
  </div>
</Section>)}
