import EnquiryForm from "@/components/EnquiryForm"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container py-16 px-4 md:px-6">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Contact Us</h1>
        <p className="text-muted-foreground text-lg">We are here to answer your queries and help you book your visit.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-semibold text-primary">Get in Touch</h2>
            
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-accent mt-1" />
              <div>
                <h3 className="font-medium text-lg">Address</h3>
                <p className="text-muted-foreground">
                  True Health Ayurvedic Hospital<br />
                  123 Wellness Lane, Green Valley,<br />
                  Kerala, India - 678901
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-accent" />
              <div>
                <h3 className="font-medium text-lg">Phone</h3>
                <p className="text-muted-foreground">+91 98765 43210</p>
              </div>
            </div>

             <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-accent" />
              <div>
                <h3 className="font-medium text-lg">Email</h3>
                <p className="text-muted-foreground">contact@truehealth.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="h-6 w-6 text-accent" />
              <div>
                <h3 className="font-medium text-lg">Working Hours</h3>
                <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full aspect-video bg-secondary/20 rounded-lg flex items-center justify-center border">
            <span className="text-muted-foreground">Google Maps Integration</span>
          </div>
        </div>

        {/* Form */}
        <div>
          <EnquiryForm />
        </div>
      </div>
    </div>
  )
}
