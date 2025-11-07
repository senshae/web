import React from "react";
import { TextShimmer } from "@/components/ui/text-shimmer";

export const TextShimmerDemo = React.memo(() => {
  return (
    <div className="flex flex-col justify-center items-center py-20 text-center">
      <TextShimmer className="text-7xl font-bold leading-tight" duration={1}>
        Built to Engage.
      </TextShimmer>
      <TextShimmer className="text-7xl font-bold leading-tight" duration={1}>
        Designed to Convert
      </TextShimmer>
    </div>
  );
});
