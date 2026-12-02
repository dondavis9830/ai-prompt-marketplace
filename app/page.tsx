'use client'
import { Button } from "flowbite-react";
import Image from "next/image";
import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({
  subsets: ['latin'], // required
  weight: '400',      // optional for variable fonts
});

export default function Home() {
  return (
    <div className="flex justify-evenly items-center min-h-screen bg-pink-100/50 font-serif">
      {/* left side */}
      <div className="p-6">
        <h1 className="px-3 py-1 bg-cyan-200 rounded-full w-50 text-center border-2 border-cyan-700 text-cyan-700 font-serif mb-3">AI Prompt Marketplace</h1>
        <div >
          <h1 className="text-5xl mb-2">Discover,create,and share</h1>
          <h1 className="text-5xl mb-2">powerfull AI prompts</h1>
          <p className="text-xl mb-2">
            Save prompt templates for ChatGPT, Midjourney, Claude, and more.
          </p>
          <h1 className="text-xl mb-3">
            Search by title, category, tags, and curate your favorite AI
            workflows.
          </h1>
        </div>
        <div className="flex gap-5">
          <Link href={'/prompts'} className="bg-sky-950 hover:bg-sky-700 text-white px-6 py-2 rounded-xl">Browse Prompts</Link>
          <h1 className="bg-sky-950 hover:bg-sky-700 text-white px-6 py-2 rounded-xl">Add Prompts</h1>
        </div>
      </div>
      {/* right side */}
      <div className="bg-sky-100 p-20 rounded-2xl">
        <div className="mb-3">
          <h1 className="bg-sky-950 hover:bg-blue-600 text-white rounded-full w-32 px-3 py-1 text-center">Prompt Status</h1>
        </div>
        <div className="flex justify-center items-center gap-8">
          <div className="bg-sky-400/50 p-5 rounded-2xl shadow-2xl">
            <h1 className="capitalized mb-4">prompts saved</h1>
            <h2 className="text-3xl">Create Your </h2>
            <h2 className="text-3xl">first prompt</h2>
          </div>
          <div className="bg-sky-400/50 p-5 rounded-2xl shadow-2xl">
            <h1 className="capitalized mb-4">Categorized ready</h1>
            <h2 className="text-3xl">AI copy,Art,</h2>
            <h2 className="text-3xl">Workflow</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
