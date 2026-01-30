"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Star, ShieldCheck, HeartPulse, Sparkles, Sun, Wind } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
  const benefits = [
    { icon: <Sparkles size={14} />, text: "Stress Relief", color: "bg-blue-50 text-blue-600" },
    { icon: <Sun size={14} />, text: "Vitality", color: "bg-orange-50 text-orange-600" },
    { icon: <Wind size={14} />, text: "Inner Peace", color: "bg-green-50 text-green-600" },
    { icon: <HeartPulse size={14} />, text: "Balance", color: "bg-rose-50 text-rose-600" },
  ]

  return (
    <section className="relative w-full h-screen min-h-[650px] flex items-center pt-12 overflow-hidden bg-[#F9F7F2]">
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 -z-10" />
      <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      
      <div className="container relative z-10 px-4 md:px-6 h-full flex flex-col justify-center">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          
          {/* Left Content - More Balanced Scale */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-left-6 duration-1000">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold tracking-tight text-primary leading-[1.1]">
                Restore Balance <br />
                <span className="text-accent italic font-light">Revive Life</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-[520px] leading-relaxed font-sans">
                Experience the healing power of authentic Ayurveda combined with modern Naturopathy. 
                Your journey towards holistic wellness starts here.
              </p>
            </div>

            {/* Expertise Bar - Polished Scale */}
            <div className="flex flex-wrap items-center gap-x-12 gap-y-3 py-6 border-y border-primary/10 w-fit">
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary">3</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-montserrat font-bold mt-0.5">Doctors</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-primary/10" />
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary">4</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-montserrat font-bold mt-0.5">Therapists</span>
              </div>
              <div className="hidden sm:block w-px h-10 bg-primary/10" />
              <div className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-primary">1</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-montserrat font-bold mt-0.5">Specialist</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                size="lg" 
                onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary-gradient h-14 px-10 rounded-full text-xs font-montserrat font-bold uppercase tracking-wider shadow-lg shadow-primary/10 hover:shadow-xl transition-all"
              >
                Book Appointment
              </Button>
              <Link href="/services">
                <Button variant="outline" size="lg" className="h-14 px-10 rounded-full border-primary/20 text-primary hover:bg-secondary/10 hover:text-primary text-xs font-montserrat font-bold uppercase tracking-wider transition-all">
                  Explore Services
                </Button>
              </Link>
            </div>

            {/* Patients Trust - Compact but Clear */}
            <div className="flex items-center gap-5 pt-4 opacity-90">
              <div className="flex -space-x-2.5">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-secondary border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary shadow-sm">
                        P{i}
                    </div>
                 ))}
              </div>
              <div className="text-xs font-sans text-muted-foreground leading-tight">
                Trusted by <br />
                <span className="font-bold text-primary">500+ Happy Patients</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Subject (Expanded) */}
          <div className="lg:col-span-6 xl:col-span-5 relative flex items-center justify-center animate-in fade-in slide-in-from-right-6 duration-1000 delay-200">
            <div className="relative w-full max-w-[480px] xl:max-w-[540px] aspect-square flex items-center justify-center">
              
              {/* Main Image Subject - Larger Presence */}
              <div className="relative w-full h-full z-10">
                <div className="absolute inset-0 bg-[url('/images/woman-lotus-pose-park.webp')] bg-contain bg-no-repeat bg-center" />
              </div>

              {/* Benefit Bubbles Halo - Proportional to Bigger Image */}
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
                  className={`absolute z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-md border border-white/50 whitespace-nowrap ${
                    index === 0 ? "top-[10%] left-[15%]" : 
                    index === 1 ? "top-[15%] right-[5%]" :
                    index === 2 ? "top-[40%] -left-6" : "bottom-[25%] -right-2"
                  }`}
                >
                  <div className={`p-1 rounded-md ${benefit.color}`}>
                    {benefit.icon}
                  </div>
                  <span className="text-[10px] font-montserrat font-bold text-primary/80 uppercase tracking-widest">{benefit.text}</span>
                </motion.div>
              ))}

              {/* Decorative Accent Blob */}
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-[80px] -z-10 animate-blob" />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
