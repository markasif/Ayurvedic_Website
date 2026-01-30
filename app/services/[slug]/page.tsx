import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

// This would typically come from a database or CMS based on the slug
const serviceData: Record<string, { title: string; description: string; benefits: string[] }> = {
    "panchakarma": {
        title: "Panchakarma",
        description: "Panchakarma is the ultimate mind-body healing experience for detoxifying the body, strengthening the immune system, and restoring balance and well-being. It is recommended on a seasonal basis, as well as when an individual feels out of balance or is experiencing illness.",
        benefits: ["Eliminates toxins", "Boosts immune system", "Restores balance", "Improves clarity and energy"]
    },
    "naturopathy": {
        title: "Naturopathy",
        description: "Naturopathy finds the cause of the disease rather than just treating symptoms. It uses natural elements to boost the vital force of the body.",
        benefits: ["Drugless therapy", "Holistic approach", "Lifestyle correction", "Preventive care"]
    }
    // Add others...
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  // In a real app we'd await params/searchParams in newer Next.js versions or use hooks
  // For static export or simple demo, this suffices pending proper data fetching.
  const slug = params.slug; 
  const service = serviceData[slug] || {
      title: "Service Not Found",
      description: "The service you requested could not be found.",
      benefits: []
  };

  return (
    <div className="container py-16 px-4 md:px-6">
        <Link href="/services" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">{service.title}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    {service.description}
                </p>
                
                {service.benefits.length > 0 && (
                    <div className="space-y-4">
                        <h3 className="text-2xl font-serif font-semibold">Key Benefits</h3>
                        <ul className="space-y-3">
                            {service.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-accent" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            
            <div className="bg-secondary/20 p-8 rounded-xl h-fit sticky top-24">
                <h3 className="text-2xl font-serif font-bold mb-4">Interested in this treatment?</h3>
                <p className="text-muted-foreground mb-6">
                    Book a consultation with our experts to understand if this therapy is right for you.
                </p>
                <Link href="/contact">
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                        Inquire Now
                    </Button>
                </Link>
            </div>
        </div>
    </div>
  )
}
