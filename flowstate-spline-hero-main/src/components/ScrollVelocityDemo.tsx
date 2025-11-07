import React from "react";
import { ScrollVelocity } from "@/components/ui/scroll-velocity";

const images = [
  {
    title: "Chatbot",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995247/ChatGPT_Image_Oct_9_2025_04_36_14_PM_lig4wq.png",
  },
  {
    title: "Dashboard",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995251/ChatGPT_Image_Oct_9_2025_03_59_47_PM_meyuav.png",
  },
  {
    title: "Lead Conversion Machine",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995252/ChatGPT_Image_Oct_9_2025_04_49_10_PM_e4x90q.png",
  },
  {
    title: "Custom Motion & Design",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995253/ChatGPT_Image_Oct_9_2025_05_23_28_PM_fkavzi.png",
  },
  {
    title: "Locally Built",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759997237/ChatGPT_Image_Oct_9_2025_06_07_01_PM_vloe1x.png",
  },
  {
    title: "Chatbot 2",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995247/ChatGPT_Image_Oct_9_2025_04_36_14_PM_lig4wq.png",
  },
  {
    title: "Dashboard 2",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995251/ChatGPT_Image_Oct_9_2025_03_59_47_PM_meyuav.png",
  },
  {
    title: "Lead Conversion Machine 2",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995252/ChatGPT_Image_Oct_9_2025_04_49_10_PM_e4x90q.png",
  },
  {
    title: "Custom Motion & Design 2",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759995253/ChatGPT_Image_Oct_9_2025_05_23_28_PM_fkavzi.png",
  },
  {
    title: "Locally Built 2",
    thumbnail: "https://res.cloudinary.com/deo7bp5jp/image/upload/v1759997237/ChatGPT_Image_Oct_9_2025_06_07_01_PM_vloe1x.png",
  },
];

const velocity = [1.5, -1.5];

export const ScrollVelocityDemo = React.memo(() => {
  return (
    <div className="w-full">
      <div className="flex flex-col space-y-5 py-10">
        {velocity.map((v, index) => (
          <ScrollVelocity key={index} velocity={v}>
            {images.map(({ title, thumbnail }) => (
              <div
                key={title}
                className="relative h-[6rem] w-[9rem] md:h-[8rem] md:w-[12rem] xl:h-[12rem] xl:w-[18rem]"
              >
                <img
                  src={thumbnail}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </ScrollVelocity>
        ))}
        <ScrollVelocity velocity={1.25}>Chatbot - Dashboard -  Lead Conversion Machine - Custom Motion & Design - Locally Built</ScrollVelocity>
      </div>
    </div>
  );
});
