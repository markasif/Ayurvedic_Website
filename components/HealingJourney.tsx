"use client"

import { Stethoscope, FileHeart, Flower2, Sparkles } from "lucide-react"

export default function HealingJourney() {
  const steps = [
    {
      icon: Stethoscope,
      title: "Consultation",
      description: "In-depth Nadi Pariksha diagnosis to understand your unique body constitution (Prakriti)."
    },
    {
      icon: FileHeart,
      title: "Custom Plan",
      description: "Our experts curate a personalized blend of Ayurvedic therapies, diet, and naturopathy."
    },
    {
      icon: Flower2,
      title: "Holistic Therapy",
      description: "Experience transformative healing through specialized treatments like Panchakarma."
    },
    {
      icon: Sparkles,
      title: "Rejuvenation",
      description: "Step back into the world with renewed energy, balance, and a sustainable wellness path."
    }
  ]

  return (
    <section className="pt-10 pb-20 md:pt-16 md:pb-32 bg-[#F9F7F2] relative overflow-hidden">
      
      {/* Background Decor */}
     
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-accent/5 rotate-12 rounded-full blur-3xl -z-10" />

      <div className="container px-4 md:px-6">
        <div className="mb-12 md:mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 text-accent font-semibold tracking-wide uppercase text-sm">
                <Sparkles size={16} />
                <span>Our Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">Your Healing Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
                We guide you through a structured path of restoration, from deep diagnosis to complete rejuvenation.
            </p>
        </div>

        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[48px] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent -z-10" />

            <div className="grid md:grid-cols-4 gap-12 relative">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center group">
                        
                        {/* Icon Wrapper */}
                        <div className="relative mb-8">
                             <div className="w-24 h-24 rounded-3xl bg-white border border-secondary shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center text-primary group-hover:scale-110 group-hover:border-primary/20 group-hover:shadow-xl transition-all duration-500 z-10 relative">
                                <step.icon className="w-10 h-10 transition-transform duration-500 group-hover:rotate-12" />
                             </div>
                             {/* Number Badge */}
                             <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-serif font-bold text-sm shadow-md border-2 border-white">
                                {index + 1}
                             </div>
                             {/* Mobile Connector */}
                             {index !== steps.length - 1 && (
                                <div className="md:hidden absolute top-24 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-primary/20" />
                             )}
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                            {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  )
}
