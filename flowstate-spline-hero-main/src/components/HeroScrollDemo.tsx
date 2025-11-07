import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export const HeroScrollDemo = React.memo(() => {
  return (
    <div className="flex flex-col overflow-hidden pb-[200px] -mt-20">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Unleash the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Websites with Flowstate
              </span>
            </h1>
          </>
        }
      >
        <img
          src="https://res.cloudinary.com/deo7bp5jp/image/upload/v1759996579/Untitled_1400_x_720_px_1_jyqlgx.png"
          alt="Flowstate website showcase"
          height={720}
          width={1400}
          loading="lazy"
          decoding="async"
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
});
