"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const treatments = [
    {
        title: "Shirodhara",
        description: "A profound relaxation therapy involving the gentle pouring of warm herbal oil over the forehead.",
        image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1000&auto=format&fit=crop",
        tags: ["Stress Relief", "Insomnia"]
    },
    {
        title: "Abhyanga",
        description: "Full body therapeutic massage with warm medicated oils to improve circulation and vitality.",
        image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1000&auto=format&fit=crop",
        tags: ["Circulation", "Detox"]
    },
    {
        title: "Yoga Therapy",
        description: "Personalized yoga sessions designed to address specific health concerns and improve flexibility.",
        image: "/images/yogaServie.webp",
        tags: ["Flexibility", "Mindfulness"]
    }
]

export default function RecommendedSection() {
    return (
        <section className="py-20 md:py-32 bg-background relative overflow-hidden">
             {/* Decor */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-white/40 rounded-full blur-3xl -z-10" />

            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="space-y-4 max-w-2xl">
                        <div className="inline-flex items-center gap-2 text-accent font-semibold tracking-wide uppercase text-sm">
                            <Sparkles size={16} />
                            <span>Holistic Healing</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">Recommended Treatments</h2>
                        <p className="text-muted-foreground text-lg">Curated therapies designed to restore your natural balance and vitality.</p>
                    </div>
                    <Link href="/services">
                        <Button variant="outline" className="font-montserrat font-medium border-primary text-primary hover:btn-primary-gradient rounded-full px-6 group">
                            View All Services
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {treatments.map((item, idx) => (
                        <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 border border-gray-100">
                            <div className="aspect-[4/3] relative overflow-hidden">
                                <div className="absolute inset-0 bg-neutral-200 bg-[url('https://images.unsplash.com/photo-1544367563-121955379632?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                                     style={{ backgroundImage: `url(${item.image})` }} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                                <div className="absolute bottom-4 left-4 flex gap-2">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="p-6 space-y-4">
                                <h3 className="text-2xl font-serif font-bold text-primary group-hover:text-accent transition-colors">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                                <div className="pt-4 flex items-center text-primary font-medium text-sm group/btn cursor-pointer">
                                    Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
