import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Our old site looked fine but didn't convert. After the redesign, inquiries doubled in two weeks.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Jessica",
    role: "",
  },
  {
    text: "The new site actually feels alive — bookings went up almost instantly.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Marcus",
    role: "",
  },
  {
    text: "They turned a static brochure into a living brand experience. It's not just design — it's strategy.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Hannah",
    role: "",
  },
  {
    text: "Clients keep complimenting the site. But more importantly, they're reaching out because of it.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "Ethan",
    role: "",
  },
  {
    text: "They turned our vision into something tangible — and it performs better than we imagined.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Lina",
    role: "",
  },
  {
    text: "Working with the team was effortless. The site now feels like an extension of our brand.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Amelia",
    role: "",
  },
  {
    text: "From day one, they understood our aesthetic. Every detail feels intentional and human.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Oliver",
    role: "",
  },
  {
    text: "It's not just a website — it's a full experience. We saw results within weeks.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Sofia",
    role: "",
  },
  {
    text: "Our new site captures who we are perfectly — elegant, simple, and built to perform.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Lucas",
    role: "",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  return (
    <section className="bg-background my-20 relative">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border py-1 px-4 rounded-lg">Testimonials</div>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5 text-center">
            We Could Tell You What We Do. But They'll Do It Better.
          </h2>
          <p className="text-center mt-5 opacity-75">
            Real words from the people who trusted us to design, build, and elevate their online presence.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={40} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={50} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={45} />
        </div>
      </div>
    </section>
  );
};
