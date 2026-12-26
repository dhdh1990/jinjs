"use client";
import { useState, useEffect } from "react";
import { tasks, toggle } from "shared-jinjs";

export default function Home() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <main className="min-h-screen bg-[#f3f3ed] text-[#153e36] px-6 py-16">
    <section className="max-w-xl mx-auto">
      <header className="text-3xl font-black tracking-tight">jinjs<span className="text-orange-600">.</span></header>
      <div className="mt-16 rounded-3xl bg-[#153e36] p-8 text-white">
        <p className="tracking-widest text-xs text-lime-200">DAILY CHECKLIST</p>
        <h1 className="text-3xl font-bold my-6">今日の仕事</h1>
        <p aria-live="polite">{done.length} / {tasks.length} 完了</p>
        <div className="mt-3 rounded-full bg-white/20"><div className="rounded-full bg-lime-200 h-2 transition-all" style={{width: done.length/tasks.length*100+'%'}} /></div>
      </div>
      {tasks.map(task => <label key={task} className="flex gap-4 cursor-pointer bg-white rounded-2xl p-6 mt-3 hover:bg-lime-50">
        <input className="size-5 accent-emerald-800 peer" disabled={!ready} type="checkbox" checked={done.includes(task)} onChange={()=>setDone(prev=>toggle(prev, task))}/>
        <span className="peer-checked:line-through">{task}</span>
      </label>)}
    </section>
  </main>;
}
