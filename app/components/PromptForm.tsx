"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export interface prompt {
  title: string;
  description: string;
  promptText: string;
  category: string;
  tags: string[];
  author: string;
}

interface promptFormProps {
  mode?: "create" | "edit";
  promptId?: String;
  initialPrompt?: prompt;
}

export default function PromptForm({
  mode = "create",
  promptId,
  initialPrompt,
}: promptFormProps) {
  const [formData, setFormData] = useState({
    title: initialPrompt?.title || "",
    description: initialPrompt?.description || "",
    promptText: initialPrompt?.promptText || "",
    category: initialPrompt?.category || "",
    tags: initialPrompt?.tags || [],
    author: initialPrompt?.author || "",
  });

  // router used for routing
  const router=useRouter();

  const handleSubmit = async () => {
    const url =
      mode === "create" ? "/api/prompts" : `/api/prompts/${promptId}`;
    const method = mode === "create" ? "POST" : `PUT`;
    try {
      console.log(formData);
      const res = await fetch(url, { method, body: JSON.stringify(formData) });
      const data = await res.json();
      console.log(data);

      // added toast for alert

      toast.success('Your Prompt Successfully Compleated.');
      setTimeout(()=>{
        router.push("/prompts")
      },2500)

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <main className="min-h-screen bg-[#dceaff] px-4 py-6 sm:px-6 sm:py-10">
        <section className="mx-auto w-full max-w-3xl rounded-2xl border border-blue-100 bg-white px-5 py-7 shadow-[0_12px_24px_rgba(30,64,115,0.16)] sm:px-10 sm:py-9 lg:px-14">
          <header className="mb-6">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.28em] text-blue-500">
              {mode === "create" ? "Add Prompt" : "Edit Prompt"}
            </p>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-950">
              {mode === "create" ? "Create Prompt" : "Edit Your Prompt"}
            </h1>
            <p className="mt-1 font-serif text-sm text-slate-500">
              Build a reusable AI prompt and tag it with a category so your
              teammates can find it easily.
            </p>
          </header>

          <form className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="title"
                  className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
                >
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  value={formData.title}
                  placeholder="Prompt title"
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full rounded-full border border-blue-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                  Use a short, descriptive title so prompts are easy to scan.
                </p>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full rounded-full border border-blue-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  <option>Marketing</option>
                  <option>Writing</option>
                  <option>Productivity</option>
                  <option>Engineering</option>
                  <option>Research</option>
                </select>
                <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                  Pick the tool or use case that best describes this prompt.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                rows={3}
                placeholder="Short summary of the prompt"
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full resize-y rounded-xl border border-blue-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                Describe what this prompt achieves and when to use it.
              </p>
            </div>

            <div>
              <label
                htmlFor="prompt"
                className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
              >
                Prompt text
              </label>
              <textarea
                id="promptText"
                name="promptText"
                value={formData.promptText}
                rows={6}
                placeholder="Write the prompt text here"
                onChange={(e) =>
                  setFormData({ ...formData, promptText: e.target.value })
                }
                className="w-full resize-y rounded-xl border border-blue-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                Paste the full AI prompt here, including any instructions or
                context.
              </p>
              <div className="mt-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] leading-4 text-slate-600">
                Example: “Create a social media post for a SaaS launch with a
                friendly tone, three benefits, and a call to action.”
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tags"
                  className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
                >
                  Tags (comma separated)
                </label>
                <input
                  id="tags"
                  name="tags"
                  value={formData.tags.join(", ")}
                  placeholder="e.g. marketing, ai, productivity"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tags: e.target.value
                        .split(",")
                        .map((item) => item.trim()),
                    })
                  }
                  className="w-full rounded-full border border-blue-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                  Add related keywords to improve search and filtering.
                </p>
              </div>

              <div>
                <label
                  htmlFor="author"
                  className="mb-1.5 block font-serif text-xs font-semibold text-slate-800"
                >
                  Author
                </label>
                <input
                  id="author"
                  name="author"
                  value={formData.author}
                  placeholder="author name"
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  className="w-full rounded-full border border-blue-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                  Enter the creator name or team responsible for this prompt.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-sm font-semibold text-slate-900">
                  Publish your AI prompt
                </p>
                <p className="font-serif text-xs text-slate-500">
                  Share the prompt with your collection so it can be searched
                  and edited later.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-[#14275d] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#1e3677] focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                {mode === "create" ? "Add Prompt" : "Edit Prompt"}
              </button>
            </div>
          </form>
        </section>
      </main>{" "}
    </div>
  );
}
