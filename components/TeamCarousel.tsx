import { Card, CardContent } from "@/components/ui/card"
import { User2 } from "lucide-react"

// Temporary placeholder data until we have real images
const team = [
  {
    name: "Dr. Anjali Sharma",
    role: "Chief Ayurvedic Physician",
    specialty: "Panchakarma Specialist",
  },
  {
    name: "Dr. Rajesh Kumar",
    role: "Naturopathy Expert",
    specialty: "Lifestyle Disorders",
  },
  {
    name: "Ms. Priya Singh",
    role: "Clinical Psychologist",
    specialty: "Mental Wellness",
  },
   {
    name: "Dr. Vikram Das",
    role: "Senior Therapist",
    specialty: "Physiotherapy",
  },
]

export default function TeamCarousel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {team.map((member, index) => (
        <Card key={index} className="overflow-hidden border-none shadow-none hover:shadow-lg transition-shadow">
          <CardContent className="p-0 text-center">
            <div className="aspect-square bg-secondary/50 flex items-center justify-center mb-4 rounded-full w-32 h-32 mx-auto mt-6">
              <User2 className="h-16 w-16 text-muted-foreground" />
            </div>
            <div className="p-4 pt-0 space-y-1">
              <h3 className="font-serif font-bold text-lg text-primary">{member.name}</h3>
              <p className="text-sm font-medium text-accent">{member.role}</p>
              <p className="text-xs text-muted-foreground">{member.specialty}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
