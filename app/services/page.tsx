"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Droplets, Sun, Brain, Flower2, Baby, Activity, Microscope, Moon, Sparkles, Wind, HeartPulse } from "lucide-react"
import { motion } from "framer-motion"

const services = [
  {
    id: "counselling",
    icon: Brain,
    title: "Psychological Counselling",
    description: "Expert guidance to support mental health, emotional balance, and clarity through professional therapeutic sessions.",
    details: ["Stress Management", "Anxiety & Depression", "Mindfulness Training", "Behavioral Therapy"],
    image: "/images/images_11zon.jpg"
  },
  {
    id: "postnatal",
    icon: Baby,
    title: "Postnatal Care",
    description: "Specialized recovery and wellness support for new mothers, focusing on physical healing and emotional strength.",
    details: ["Traditional Recovery", "Lactation Support", "Strength Exercises", "Newborn Care Guidance"],
    image: "/images/PostnatalCare.jpg"
  },
  {
    id: "panchakarma",
    icon: Droplets,
    title: "Ayurveda Panchakarma",
    description: "A deep detoxification and purification process using five classic Ayurvedic treatments to restore systemic balance.",
    details: ["Vamana & Virechana", "Basti (Enema Therapy)", "Nasya (Nasal Admin)", "Raktamokshana"],
    image: "/images/Fazlani-Authentic-Ayurveda-Panchakarma-Naturopathy-438-1024x683_11zon.jpg"
  },
  {
    id: "skin",
    icon: Flower2,
    title: "Ayurvedic Cosmetology",
    description: "Natural beauty treatments using herbal products and techniques to enhance skin health and natural radiance.",
    details: ["Anti-Aging Facials", "Herbal Hair Care", "Skin Rejuvenation", "Detox Masks"],
    image: "/images/Best-Ayurvedic-Cosmetic-Treatment_11zon.webp"
  },
  {
    id: "yoga",
    icon: Sun,
    title: "Yoga Therapy",
    description: "Personalized therapeutic yoga sessions designed to address specific health conditions and improve flexibility.",
    details: ["Posture Correction", "Breathing Techniques", "Pain Management", "Mobility Drills"],
    image: "/images/yogaServie.webp"
  },
  {
    id: "meditation",
    icon: Moon,
    title: "Meditation Programs",
    description: "Guided meditation and breathing workshops to cultivate inner peace, focus, and reduced mental stress.",
    details: ["Guided Visualization", "Chakra Meditation", "Deep Relaxation", "Focus Techniques"],
    image: "/images/woman-lotus-pose-park.webp"
  },
  {
    id: "zumba",
    icon: Activity,
    title: "Zumba Fitness Sessions",
    description: "High-energy dance fitness classes that combine rhythmic movements with cardiovascular exercise for total health.",
    details: ["Fat Burning", "Stamina Building", "Mood Enhancement", "Social Fitness"],
    image: "/images/benefits-of-zumba_11zon.webp"
  },
  {
    id: "lab",
    icon: Microscope,
    title: "Medical Lab Services",
    description: "Comprehensive diagnostic testing and pathology services to support accurate diagnosis and treatment progress.",
    details: ["Blood Analysis", "Hormonal Panels", "Wellness Screening", "Diagnostic Scans"],
    image: "/images/Lab Services - shutterstock_233221729-LoRes_11zon.jpg"
  },
  {
    id: "naturopathy",
    icon: Leaf,
    title: "Naturopathy Treatment",
    description: "Drugless healing through the five elements of nature, focusing on boosting the body's innate healing ability.",
    details: ["Hydrotherapy", "Mud Therapy", "Fasting & Diet", "Color Therapy"],
    image: "/images/naturopathy-new_11zon.jpeg"
  }
]

import { useState } from "react"
import ServiceModal from "@/components/ServiceModal"
import { useRouter } from "next/navigation"

export default function ServicesPage() {
  const router = useRouter()
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)
  
  const handleBook = (treatmentId: string) => {
    setSelectedService(null)
    // Navigate to home section with pre-fill
    router.push(`/?treatment=${treatmentId}#book`)
    
    // Also try to scroll if already on client (though router push with hash usually works)
    setTimeout(() => {
        document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })
    }, 500)
  }

  const benefits = [
    { icon: Sparkles, text: "Personalized Focus", color: "bg-blue-50 text-blue-600" },
    { icon: Microscope, text: "Modern Lab", color: "bg-orange-50 text-orange-600" },
    { icon: HeartPulse, text: "Holistic Recovery", color: "bg-green-50 text-green-600" },
    { icon: Activity, text: "Professional Care", color: "bg-rose-50 text-rose-600" },
  ]
  
  return (
    <div className="flex flex-col min-h-screen pt-20">
      
      {/* Service Hero - Modern Zen Upgrade */}
      <section className="relative w-full h-[60vh] min-h-[450px] flex items-center overflow-hidden bg-[#F9F7F2]">
        {/* Subtle Background Gradients */}
        <div className="absolute top-0 left-0 w-[40%] h-full bg-primary/5 skew-x-12 -translate-x-1/4 -z-10" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 blur-[120px] -z-10" />
        
        <div className="container relative z-10 px-4 md:px-6 h-full flex flex-col justify-center">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6 animate-in fade-in slide-in-from-left-6 duration-1000">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-primary leading-tight">
                  Expertise & <br />
                  <span className="text-accent italic font-light">Treatment</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-[520px] leading-relaxed font-sans">
                  A comprehensive range of traditional Ayurvedic and Naturopathic treatments curated for your total well-being.
                </p>
              </div>
            </div>

            {/* Right Visual Subject - Frameless Integration with Halo */}
            <div className="relative flex items-center justify-center animate-in fade-in slide-in-from-right-6 duration-1000 delay-200">
               <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('/images/service-image.webp')] bg-contain bg-no-repeat bg-center z-10" />
                  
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
                        index === 0 ? "top-[0%] left-0 md:top-[0%] md:-left-16" : 
                        index === 1 ? "top-[5%] right-0 md:top-[5%] md:-right-20" :
                        index === 2 ? "top-[50%] left-0 md:top-[45%] md:-left-24" : "bottom-[10%] right-0 md:bottom-[10%] md:-right-24"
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

      {/* Service List */}
      <section className="py-20 container px-4 md:px-6">
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
                <div key={index} className="group relative flex flex-col h-full rounded-3xl border-0 bg-white shadow-lg shadow-gray-100 hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2">
                    {/* Card Image Area */}
                    <div className="relative h-48 w-full overflow-hidden bg-secondary/10">
                        {/* Use same image for all for now, utilizing the bg-image class style or Image component */}
                        {/* Since Next Image requires configured host or local, we use a div with bg for placeholder behavior or the generic image */}
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                             style={{ backgroundImage: `url('${service.image}')` }}
                        />
                        <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors duration-500" />
                        
                        {/* Floating Icon */}
                        <div className="absolute bottom-4 left-4 h-12 w-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-primary shadow-lg border border-white/50">
                            <service.icon size={24} />
                        </div>
                    </div>

                    <div className="flex flex-col flex-grow p-6 pt-8">
                        <h3 className="text-xl font-serif font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors">{service.title}</h3>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow line-clamp-3">
                            {service.description}
                        </p>
                        
                        <div className="mt-auto">
                            <Button 
                                variant="outline" 
                                className="w-full rounded-full border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 group-hover:shadow-md"
                                onClick={() => setSelectedService(service)}
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            ))}
         </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-left">
         <div className="container px-4 md:px-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Unsure which treatment is right?</h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mb-8">
                Consult with our expert doctors to get a personalized treatment plan tailored to your constitution (Prakriti).
            </p>
            <Link href="/contact">
                <Button size="lg" className="btn-primary-gradient border-none hover:shadow-xl rounded-full px-8 font-montserrat uppercase tracking-wide">
                    Get Expert Advice
                </Button>
            </Link>
         </div>
      </section>

      <ServiceModal 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        service={selectedService}
        onBook={handleBook}
      />
    </div>
  )
}
