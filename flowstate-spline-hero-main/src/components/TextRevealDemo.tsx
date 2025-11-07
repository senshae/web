import React from "react";
import { TextRevealByWord } from "@/components/ui/text-reveal";

export const TextRevealDemo = React.memo(() => {
  return (
    <div className="w-full">
      <TextRevealByWord text="The internet got lazy. Pixel-perfect, lifeless, predictable. We got bored. So we built something different. Websites that think. That react. That sell. Flowstate websites don't wait for users — they move first." />
    </div>
  );
});
