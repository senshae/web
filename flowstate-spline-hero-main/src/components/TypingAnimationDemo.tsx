import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { TypingAnimation } from "@/components/ui/typing-animation";

export const TypingAnimationDemo = React.memo(() => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="pt-10 pb-1">
      <TypingAnimation
        className="text-7xl font-bold text-black dark:text-white"
        text="The Digital Awakening"
        startAnimation={isInView}
      />
    </div>
  );
});
