"use client";
import { IPrompt } from "@/Models/prompt";
import Link from "next/link";

interface PromptCardProps {
  prompt: IPrompt[];
  onRefresh:any
}

export default function PromptCard({ prompt,onRefresh }: PromptCardProps) {
  const handleFavourite = async (id: any) => {
    console.log(id);
    const currentPrompt = prompt.find((item: any) => item._id === id);
    console.log(currentPrompt);
    try {
      const res = await fetch(`/api/prompts/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          favorite: !currentPrompt?.favorite,
        }),
      });
      const data = await res.json();
      console.log(data);
      
      
      
    } catch (err) {
      console.log(err);
    }
  };

  const deletePrompt = async (id: any) => {
    console.log(id);
    try {
      const res = await fetch(`api/prompts/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      console.log(data);
      await onRefresh()
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 font-serif">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Explore Prompts
          </h1>
          <p className="mt-2 text-gray-500">
            Discover, manage and organize your favorite AI prompts.
          </p>
        </div>

        {/* Prompt Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {prompt.map((item: any) => (
            <div
              key={item._id}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
            >
              {/* Category and Favorite */}
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  {item.category}
                </span>

                {item.favorite ? (
                  <button
                    onClick={() => handleFavourite(item._id)}
                    type="button"
                    aria-label="Add to favorites"
                    className="rounded-full p-2 transition bg-pink-50 text-red-500"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
                      />
                    </svg>
                  </button>
                ) : (
                  <button
                    onClick={() => handleFavourite(item._id)}
                    type="button"
                    aria-label="Add to favorites"
                    className="rounded-full bg-gray-50 p-2 text-gray-400 transition"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
                      />
                    </svg>
                  </button>
                )}
              </div>

              {/* Title */}
              <h2 className="mb-2 text-xl font-bold text-gray-900 transition group-hover:text-indigo-600">
                {item.title}
              </h2>

              {/* Author */}
              <p className="mb-4 text-sm text-gray-400">
                Created by{" "}
                <span className="font-medium text-gray-600">{item.author}</span>
              </p>

              {/* Description */}
              <p className="mb-4 line-clamp-2 text-sm leading-6 text-gray-500">
                {item.description}
              </p>

              {/* Prompt Text */}
              <div className="mb-5 rounded-xl bg-slate-50 p-4">
                <p className="line-clamp-3 text-sm leading-6 text-gray-600">
                  {item.promptText}
                </p>
              </div>

              {/* Tags */}
              <div className="mb-6 flex flex-wrap gap-2">
                {item.tags?.map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-500"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-auto flex flex-wrap gap-2 border-t border-gray-100 pt-5">
                <Link
                  href={`/prompts/${item._id}`}
                  className="flex-1 rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  View
                </Link>

                <Link
                  href={`/prompts/edit/${item._id}`}
                  type="button"
                  className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() => deletePrompt(item._id)}
                  className="rounded-lg border border-red-100 px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {prompt.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-white py-20 text-center">
            <div className="mb-4 text-5xl">✨</div>
            <h2 className="text-xl font-semibold text-gray-800">
              No prompts yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Start creating your first AI prompt!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
