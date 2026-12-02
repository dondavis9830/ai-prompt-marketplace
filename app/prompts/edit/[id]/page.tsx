import PromptForm from "@/app/components/PromptForm";
import { connectionDB } from "@/Lib/db";
import Prompt from "@/Models/prompt";
import { connection } from "next/server";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Edit({ params }: Props) {
  const { id } = await params;
  await connection()
  await connectionDB();
  const prompt = await Prompt.findById(id);
  console.log(prompt);
  
  return (
    <div>
      <PromptForm
        mode="edit"
        promptId={id}
        initialPrompt={{
          title: prompt.title,
          description: prompt.description,
          promptText: prompt.promptText,
          category: prompt.category,
          tags: prompt.tags,
          author: prompt.author,
        }}
      />
    </div>
  );
}
