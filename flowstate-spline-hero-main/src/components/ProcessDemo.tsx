import { ContainerScroll, CardSticky } from "@/components/ui/cards-stack"

const PROCESS_PHASES = [
  {
    id: "process-1",
    title: "Lead Conversion Machines",
    description:
      "Most websites today are digital graveyards — static, predictable, and forgettable. We build living experiences that pull people in, guide their attention, and drive decisions. Every animation, scroll interaction, and layout choice is engineered with one goal: conversion.",
  },
  {
    id: "process-2",
    title: "Dashboard",
    description:
      "See what matters. Every metric, motion, and moment crafted to drive smarter decisions — and faster growth.",
  },
  {
    id: "process-3",
    title: "Locally Built",
    description:
      "No timezone delays. No lost in translation. Real people, right here in Australia — building your site and delivering results in weeks, not months.",
  },
  {
    id: "process-4",
    title: "Chatbot Systems",
    description:
      "When a visitor lands, every second matters. Engage instantly and you're 5× more likely to close the sale. Respond within minutes and your leads become 21× more qualified. Blend AI with human touch and satisfaction climbs 61%. Yet across Australia, 67–71% of online inquiries go unanswered. That's two out of every three potential sales — gone.",
  },
  {
    id: "process-5",
    title: "Custom Motion & Design",
    description:
      "We combine design precision with kinetic storytelling. Every micro-interaction, transition, and reveal is crafted to feel human — guiding attention naturally toward what matters most. The result: interfaces that feel alive, brands that feel premium, and users who stay longer, click deeper, and convert faster.",
  },
]

export const ProcessDemo = () => {
  return (
    <div className="container min-h-svh place-content-center bg-stone-50 px-6 pb-20 text-stone-900 xl:px-12">
      <div className="grid md:grid-cols-2 md:gap-8 xl:gap-12">
        <div className="left-0 top-0 md:sticky md:h-svh md:py-12">
          <h2 className="mb-6 text-4xl font-bold tracking-tight">
            Your Website{" "}
            <span className="text-indigo-500">Your Way</span>
          </h2>
          <div className="max-w-prose space-y-4 text-sm">
            <p>
              Every project we build starts with intent — but no two brands have the same goals. That's why our <strong>process is flexible, fast, and built around choice.</strong>
            </p>
            <p>
              Whether you need a <strong>lead-conversion machine</strong>, a <strong>custom dashboard</strong>, <strong>intelligent chat automation</strong>, or <strong>cinematic motion design</strong>, you choose the elements that fit your vision — and we build them to perform.
            </p>
            <p>
              Every module, every animation, every interaction is engineered for one outcome: <strong>engagement that converts.</strong>
            </p>
          </div>
        </div>

        <ContainerScroll className="min-h-[400vh] space-y-8 py-12">
          {PROCESS_PHASES.map((phase, index) => (
            <CardSticky
              key={phase.id}
              index={index + 2}
              className="rounded-2xl border p-8 shadow-md backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="my-6 text-2xl font-bold tracking-tighter">
                  {phase.title}
                </h2>
                <h3 className="text-2xl font-bold text-indigo-500">
                  {String(index + 1).padStart(2, "0")}
                </h3>
              </div>
              <p className="text-foreground">{phase.description}</p>
            </CardSticky>
          ))}
        </ContainerScroll>
      </div>
    </div>
  )
}
