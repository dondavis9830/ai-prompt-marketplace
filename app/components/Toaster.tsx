import React from "react";
import { Toaster, toast } from "sonner";
// interface prop{
//     position:string
// }
export default function ToasterPage() {
  return (
    <div>
      <Toaster position="bottom-right" theme="system" duration={10} richColors />
    </div>
  );
}
