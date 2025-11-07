import { SplineSceneBasic } from "@/components/SplineSceneBasic";
import { HeroScrollDemo } from "@/components/HeroScrollDemo";
import { TypingAnimationDemo } from "@/components/TypingAnimationDemo";
import { TextRevealDemo } from "@/components/TextRevealDemo";
import { TextShimmerDemo } from "@/components/TextShimmerDemo";
import { ScrollVelocityDemo } from "@/components/ScrollVelocityDemo";
import { ProcessDemo } from "@/components/ProcessDemo";
import { TimelineDemo } from "@/components/TimelineDemo";
import { Testimonials } from "@/components/Testimonials";
import ProfileCard from "@/components/ProfileCard";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Black background for hero */}
      <div className="bg-black">
        <div className="p-4 md:p-8">
          <SplineSceneBasic />
        </div>
      </div>
      
      {/* Gradient fade section */}
      <div className="h-[400px] bg-gradient-to-b from-black via-neutral-900 to-white" />
      
      {/* White section with scroll animation */}
      <div className="bg-white min-h-screen pb-20">
        <HeroScrollDemo />
        <div className="-mt-32">
          <TypingAnimationDemo />
        </div>
        <div className="-mt-40">
          <TextRevealDemo />
        </div>
        <div className="-mt-32">
          <TextShimmerDemo />
        </div>
      </div>
      
      {/* Timeline section */}
      <TimelineDemo />
      
      {/* Testimonials section */}
      <Testimonials />
      
      {/* Profile Cards section */}
      <div className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
            {/* Shae Hogan Card */}
            <ProfileCard
              name="Shae Hogan"
              title="Director Of Client Partnerships"
              handle="Shae_Kyal"
              status="Online"
              contactText="Contact Me"
              avatarUrl="https://res.cloudinary.com/dlwmjtfjd/image/upload/v1757726487/059925e6-02e5-4c79-be20-d182badfdde5_rxoic1.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log('Shae Hogan contact clicked')}
            />
            
            {/* Hayden Landers Card */}
            <ProfileCard
              name="Hayden Landers"
              title="Head Of Marketing"
              handle="HaydenLanders"
              status="Online"
              contactText="Contact Me"
              avatarUrl="https://res.cloudinary.com/dlwmjtfjd/image/upload/v1757730166/ab980376-d13a-4894-bfff-41b63bee5d52_1_mf9r85.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log('Hayden Landers contact clicked')}
            />
          </div>
        </div>
      </div>
      
      {/* Process section with sticky cards */}
      <div className="relative mt-16">
        <ProcessDemo />
      </div>
      
      {/* Scrolling text banner */}
      <div className="mt-8">
        <ScrollVelocityDemo />
      </div>
    </div>
  );
};

export default Index;
