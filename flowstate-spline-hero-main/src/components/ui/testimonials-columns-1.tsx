import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

interface TestimonialsColumnProps {
  testimonials: Testimonial[];
  duration?: number;
  className?: string;
}

export const TestimonialsColumn = ({
  testimonials,
  duration = 15,
  className,
}: TestimonialsColumnProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationDistance, setAnimationDistance] = useState(-2000);
  
  // 8x duplication for seamless infinite scroll with zero gaps
  const repeatedTestimonials = [
    ...testimonials, 
    ...testimonials, 
    ...testimonials, 
    ...testimonials, 
    ...testimonials,
    ...testimonials,
    ...testimonials,
    ...testimonials
  ];

  useEffect(() => {
    // Calculate the exact height of one set of testimonials for perfect loop
    if (containerRef.current) {
      const firstChild = containerRef.current.firstElementChild;
      if (firstChild) {
        // Get height of all cards in one set + gaps (24px per gap in space-y-6)
        const cardCount = testimonials.length;
        const singleSetHeight = firstChild.scrollHeight / 8; // Divide by 8 since we have 8x duplication
        const gapsHeight = (cardCount - 1) * 24; // space-y-6 = 24px gap
        const totalOneSetHeight = (singleSetHeight * cardCount) + gapsHeight;
        
        setAnimationDistance(-totalOneSetHeight);
      }
    }
  }, [testimonials.length]);
  
  return (
    <div className={cn("space-y-6 will-change-transform", className)}>
      <motion.div
        ref={containerRef}
        animate={{
          y: [0, animationDistance],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="space-y-6"
        style={{ willChange: 'transform' }}
      >
        {repeatedTestimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <p className="text-sm md:text-base text-foreground/80 mb-4">
              "{testimonial.text}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-sm">{testimonial.name}</p>
                {testimonial.role && (
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
