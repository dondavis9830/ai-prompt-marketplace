import { connectionDB } from "@/Lib/db";
import Prompt from "@/Models/prompt";
import { connection } from "next/server";

type props = {
  params: Promise<{ id: string }>;
};

export default async function ViewPrompt({ params }: props) {
  
  const { id } = await params;
  await connection()
  await connectionDB();
  const prompt = await Prompt.findById(id);
  console.log(prompt);

  if (!prompt) {
    return <div>Prompt not found</div>;
  }

  return (
    <main className="min-h-screen bg-[#dceaff] px-3 py-6 sm:px-6 sm:py-12">
      <section className="mx-auto max-w-2xl">
        

        <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_24px_rgba(30,64,115,0.16)]">
          {/* Header */}
          <div className="bg-linear-to-r from-[#14275d] to-[#3157a4] px-6 py-6 text-white sm:px-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
              Prompt Details
            </p>

            <h1 className="text-3xl font-bold">{prompt.title}</h1>

            <span className="mt-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs">
              {prompt.category}
            </span>
          </div>

          {/* Content */}
          <div className="space-y-2 px-6 py-6 sm:px-10">
            {/* Description */}
            <div>
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-800">
                Description
              </h2>

              <p className="text-sm leading-7 text-slate-600">
                {prompt.description}
              </p>
            </div>

            {/* Prompt Text */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  Prompt Text
                </h2>
              </div>

              <div className="whitespace-pre-wrap rounded-xl border border-blue-200 bg-[#f4f7ff] p-5 text-sm leading-7 text-slate-700">
                {prompt.promptText}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-800">
                Tags
              </h2>

              <div className="flex flex-wrap gap-2">
                {prompt.tags?.map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author */}
            <div className="border-t border-slate-100 pt-5">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-800">
                Author
              </h2>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14275d] text-lg font-bold text-white">
                  {prompt.author?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {prompt.author}
                  </p>
                  <p className="text-xs text-slate-500">Prompt Creator</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
