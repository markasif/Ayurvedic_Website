import { LucideIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  image?: string // New optional prop
}

export default function ServiceCard({ title, description, icon: Icon, href, image }: ServiceCardProps) {
  return (
    <div className="group relative flex flex-col h-full overflow-hidden rounded-3xl border border-transparent bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      
      {/* Header / Image Area */}
      <div className="relative h-48 w-full overflow-hidden bg-secondary/10">
         {/* If image provided, show it. Else show a subtle pattern/gradient */}
         <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 ${image ? '' : 'bg-secondary/20'}`} 
              style={image ? { backgroundImage: `url('${image}')` } : {}} 
         />
         {!image && <div className="absolute inset-0 bg-primary/5 pattern-grid-lg opacity-20" />}
         
         {/* Overlay */}
         <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent group-hover:from-black/10 transition-colors" />

         {/* Icon Badge */}
         <div className="absolute bottom-4 left-6 h-14 w-14 rounded-2xl bg-white/90 backdrop-blur flex items-center justify-center text-primary shadow-lg border border-white/50 group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-7 w-7" />
         </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-grow p-6 pt-8">
        <h3 className="mb-3 font-serif text-2xl font-bold text-primary group-hover:text-accent transition-colors">{title}</h3>
        <p className="mb-6 flex-grow text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {description}
        </p>
        <div className="mt-auto">
             <Link 
                href={href} 
                className="inline-flex items-center text-sm font-bold text-primary transition-colors hover:text-accent group/link"
            >
                Learn More <span className="ml-2 transition-transform group-hover/link:translate-x-1">→</span>
            </Link>
        </div>
      </div>
    </div>
  )
}
