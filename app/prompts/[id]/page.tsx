import { Suspense } from "react";
import ViewPrompt from "./ViewPrompt";

type Props = {
  params: Promise<{ id: string }>;
};

export default function View({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading prompt...</p>}>
      <ViewPrompt params={params} />
    </Suspense>
  );
}