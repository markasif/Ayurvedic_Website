"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, ShieldCheck, Leaf, Sparkles, Sun, Wind, HeartPulse } from "lucide-react"
import { motion } from "framer-motion"

export default function AboutPage() {
  const benefits = [
    { icon: Sparkles, text: "20+ Years Legacy", color: "bg-blue-50 text-blue-600" },
    { icon: ShieldCheck, text: "Certified Experts", color: "bg-orange-50 text-orange-600" },
    { icon: Heart, text: "Compassionate Care", color: "bg-green-50 text-green-600" },
    { icon: Leaf, text: "Nature-Led", color: "bg-rose-50 text-rose-600" },
  ]

  return (
    <div className="flex flex-col min-h-screen pt-20">
      
      {/* Hero Section - Modern Zen Upgrade */}
      <section className="relative w-full py-12 pb-24 md:py-0 md:h-[70vh] md:min-h-[500px] flex items-center overflow-hidden bg-[#F9F7F2]">
        {/* Subtle Background Gradients */}
        <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 -z-10" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] -z-10" />
        
        <div className="container relative z-10 px-4 md:px-6 h-full flex flex-col justify-center">
          <div className="grid gap-8 md:gap-12 lg:grid-cols-2 items-center">
            
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6 animate-in fade-in slide-in-from-left-6 duration-1000">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-primary leading-tight">
                  Our <br />
                  <span className="text-accent italic font-light">Healing Story</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-[520px] leading-relaxed font-sans">
                  Founded on the principles of compassion and holistic healing, we have been serving the community for over two decades, restoring balance through nature.
                </p>
              </div>
            </div>

            {/* Right Visual Subject - Frameless Integration with Halo */}
            <div className="relative flex items-center justify-center animate-in fade-in slide-in-from-right-6 duration-1000 delay-200">
              <div className="relative w-full max-w-[500px] aspect-[4/3] flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('/images/about_image.webp')] bg-contain bg-no-repeat bg-center z-10" />
                
                {/* Benefit Bubbles Halo */}
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      y: [0, -8, 0],
                      x: [0, index % 2 === 0 ? 4 : -4, 0]
                    }}
                    transition={{ 
                      delay: 0.5 + (index * 0.1),
                      duration: 0.5,
                      y: { duration: 3 + index, repeat: Infinity, ease: "easeInOut" },
                      x: { duration: 4 + index, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className={`absolute z-20 flex items-center gap-1.5 md:gap-2 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-md border border-white/50 whitespace-nowrap ${
                      index === 0 ? "top-[0%] left-0 md:top-[5%] md:-left-12" : 
                      index === 1 ? "top-[8%] right-0 md:-right-16 md:top-[10%]" :
                      index === 2 ? "top-[55%] left-0 md:-left-20 md:top-[50%]" : "bottom-[15%] right-0 md:-right-20 md:bottom-[20%]"
                    }`}
                  >
                    <div className={`p-0.5 md:p-1 rounded-md ${benefit.color}`}>
                      <benefit.icon className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    </div>
                    <span className="text-[8px] md:text-[10px] font-montserrat font-bold text-primary/80 uppercase tracking-widest">{benefit.text}</span>
                  </motion.div>
                ))}

                {/* Accent Glow Bokeh */}
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-[80px] -z-10 animate-blob" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Philosophy Section - Premium Design */}
      <section className="py-24 container px-4 md:px-6 relative">
         <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
         
         <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <div className="space-y-8 order-2 lg:order-1">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/30 text-primary text-sm font-bold tracking-wide uppercase font-montserrat">
                        <Leaf size={14} className="text-accent" />
                        <span>Our Philosophy</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
                        Healing from <span className="text-accent italic">Within</span>
                    </h2>
                </div>

                <div className="relative pl-6 border-l-4 border-accent/30 space-y-4">
                    <p className="text-xl md:text-2xl font-serif text-muted-foreground/80 italic leading-relaxed">
                        "True wellness is a harmony between body, mind, and spirit. We don't just treat symptoms; we nurture the root of your vitality."
                    </p>
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg font-sans">
                   We combine the time-tested wisdom of <strong>Ayurveda</strong> with the gentle, restorative power of <strong>Naturopathy</strong> to create personalized healing journeys. Our approach is rooted in the belief that nature holds the cure, and our role is to guide you back to it.
                </p>

                {/* Core Values Grid */}
                <div className="grid grid-cols-2 gap-6 pt-4">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-orange-50 text-orange-600 shadow-sm">
                            <Sun size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-primary">Root Cause</h4>
                            <p className="text-sm text-muted-foreground">Focus on origins, not just effects.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                         <div className="p-3 rounded-xl bg-green-50 text-green-600 shadow-sm">
                            <Leaf size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-primary">Nature Led</h4>
                            <p className="text-sm text-muted-foreground">100% natural therapies & medicines.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Visual - Composition */}
            <div className="relative order-1 lg:order-2">
                 <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                      <div className="aspect-[4/5] bg-neutral-200 bg-[url('https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 hover:scale-105" />
                 </div>
                 
                 {/* Floating Element */}
                 <div className="absolute -bottom-10 -left-10 z-20 w-48 aspect-square rounded-[2rem] overflow-hidden shadow-xl border-4 border-white hidden md:block animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                      <div className="w-full h-full bg-neutral-200 bg-[url('https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center" />
                 </div>

                 {/* Decoration */}
                 <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl -z-10" />
                 <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            </div>
         </div>
      </section>

      {/* Mission & Vision - Redesigned Premium */}
      <section className="py-24 bg-[#F9F7F2] relative overflow-hidden">
         {/* Background Decor */}
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
         <div className="absolute -left-24 top-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
         <div className="absolute -right-24 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container px-4 md:px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Mission Card */}
                <div className="group relative bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-primary/5">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Heart className="w-24 h-24 text-accent rotate-12" />
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-[#F9F7F2] flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                        <HeartPulse className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-primary mb-4">Our Mission</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        To provide authentic, compassionate, and holistic healthcare that empowers individuals to reclaim their health and vitality through natural methods.
                    </p>
                    <div className="mt-6 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                        Read Our Story <span className="ml-2">→</span>
                    </div>
                </div>

                {/* Vision Card */}
                <div className="group relative bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-primary/5">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Sun className="w-24 h-24 text-accent rotate-12" />
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-[#F9F7F2] flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-primary mb-4">Our Vision</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        To be a global beacon of holistic healing, where ancient wisdom and modern science converge to create a healthier, happier world.
                    </p>
                    <div className="mt-6 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                        Join Our Community <span className="ml-2">→</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Team CTA */}
       <section className="py-20 container px-4 md:px-6 text-left space-y-8">
        <h2 className="text-4xl font-serif font-bold text-primary">Meet Our Healers</h2>
        <p className="text-muted-foreground max-w-2xl text-lg">
          Our team consists of highly qualified doctors, therapists, and support staff dedicated to your care.
        </p>
        <div className="pt-4">
            <Link href="/team">
                <Button variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:btn-primary-gradient font-montserrat">View Full Team Profiles</Button>
            </Link>
        </div>
      </section>
    </div>
  )
}
