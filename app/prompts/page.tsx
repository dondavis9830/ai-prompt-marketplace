'use client'
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import PromptCard from "../components/PromptCard";

const platforms = [
  "All",
  "ChatGPT",
  "Midjourney",
  "Claude",
  "Gemini",
  "Copilot",
  "Other",
];

export default function Prompts() {
  const [prompt,setPrompt]=useState([])
  // console.log(prompt);
  
  const [activePlatform, setActivePlatform] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");

  const getAllPrompts=async()=>{
    try{
      const res=await axios.get('/api/prompts')
      console.log(res.data.allPrompts);
      setPrompt(res.data.allPrompts)
    }catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{getAllPrompts()},[])
  return (
     <main className="min-h-screen bg-[#f4f7ff] p-6 md:p-8">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 rounded-[40px] border border-blue-100 bg-linear-to-r from-white via-[#f5f9ff] to-[#d9e9ff] px-8 py-12 md:px-17.5 md:py-14.5 shadow-lg shadow-blue-100/40">

        <div>
          <p className="mb-3 text-sm font-serif tracking-[4px] text-blue-700">
            PROMPT LIBRARY
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight text-black md:text-5xl">
            Find your next great prompt.
          </h1>

          <p className="mt-4 font-serif text-lg text-slate-600 md:text-xl">
            Explore reusable prompts for ChatGPT, Midjourney, Claude, and more.
          </p>
        </div>

        <Link href={'/prompts/add'} className="shrink-0 rounded-full bg-[#192958] px-8 py-4 font-serif text-lg font-bold text-white shadow-lg transition hover:bg-[#263c78]">
          + Add prompt
        </Link>

      </section>


      {/* Search and Filter Section */}
      <section className="mt-12 rounded-[30px] border border-blue-100 bg-white/80 p-6 shadow-md shadow-blue-100/60">

        {/* Search and Category */}
        <div className="flex flex-col gap-4 md:flex-row">

          <input
            type="text"
            placeholder="Search prompts, tags, or keywords"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-15 flex-1 rounded-[20px] border border-slate-200 bg-[#f8fafc] px-5 font-serif text-lg text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-15 w-full cursor-pointer rounded-[20px] border border-slate-200 bg-[#f8fafc] px-5 font-serif text-lg text-slate-900 outline-none focus:border-blue-300 md:w-[320px]"
          >
            <option>All categories</option>
            <option>Development</option>
            <option>Design</option>
            <option>Marketing</option>
            <option>Writing</option>
            <option>Business</option>
            <option>Education</option>
          </select>

        </div>

        {/* Platform Filters */}
        <div className="mt-5 flex flex-wrap gap-3">

          {platforms.map((item) => (
            <button
              key={item}
              onClick={() => setActivePlatform(item)}
              className={`rounded-full border px-5 py-2 font-serif text-base transition-all duration-200 ${
                activePlatform === item
                  ? "border-[#192958] bg-[#192958] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#192958] hover:text-[#192958]"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

      </section>
      <section>
        <PromptCard 
        prompt={prompt} 
        onRefresh={getAllPrompts}/>
      </section>
    </main>
  )
}

