import Hero from "@/components/Hero"
import ServiceCard from "@/components/ServiceCard"
import TeamCarousel from "@/components/TeamCarousel"
import EnquiryForm from "@/components/EnquiryForm"
import RecommendedSection from "@/components/RecommendedSection"
import HealingJourney from "@/components/HealingJourney"
import { Sparkles, Sprout, Brain, Activity, Phone, Mail, MapPin } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <RecommendedSection />
      <HealingJourney />
      
      <section className="py-16 md:py-24" id="services">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">Holistic Services</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Comprehensive care integrating ancient Ayurveda with modern science.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              title="Panchakarma" 
              description="Detoxify and rejuvenate your body with our specialized five-fold Ayurvedic purification therapies."
              icon={Sprout}
              href="/services?treatment=panchakarma"
              image="/images/Fazlani-Authentic-Ayurveda-Panchakarma-Naturopathy-438-1024x683_11zon.jpg"
            />
            <ServiceCard 
              title="Psychological Counselling" 
              description="Expert guidance to support your mental health and emotional well-being through professional counselling."
              icon={Brain}
              href="/services?treatment=counselling"
              image="/images/images_11zon.jpg"
            />
            <ServiceCard 
              title="Naturopathy" 
              description="Drugless healing therapies using the five elements of nature to restore balance."
              icon={Sparkles}
              href="/services?treatment=naturopathy"
              image="/images/naturopathy-new_11zon.jpeg"
            />
            {/* Add more cards as needed or map from data */}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" id="team">
        <div className="container px-4 md:px-6">
          <div className="mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">Our Expert Team</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Dedicated professionals committed to your health and healing.
            </p>
          </div>
          <TeamCarousel />
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#F9F7F2] to-accent/5" id="book">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[45%] h-full bg-primary/5 -skew-x-12 translate-x-1/4 -z-10" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />

        <div className="container relative z-10 px-4 md:px-6">
          {/* Header Moved to Top - Standardized */}
          <div className="max-w-3xl mb-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
              Start Your Healing Journey
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl font-sans">
              Connect with us to schedule a personalized consultation. Our holistic experts are ready to guide you towards restored balance and vitality.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Content - Balanced Height */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 animate-in fade-in slide-in-from-left-6 duration-1000">
              <div className="grid sm:grid-cols-2 gap-4 h-full">
                <div className="group flex flex-col gap-4 p-6 rounded-3xl bg-white border border-secondary shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                  <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Call Us</h4>
                    <p className="text-primary text-base font-bold">+91 98765 43210</p>
                    <p className="text-muted-foreground text-[10px] uppercase tracking-wider font-medium mt-1">24/7 Helpline Available</p>
                  </div>
                </div>

                <div className="group flex flex-col gap-4 p-6 rounded-3xl bg-white border border-secondary shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                  <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Email Us</h4>
                    <p className="text-primary text-base font-bold">care@truehealth.com</p>
                    <p className="text-muted-foreground text-[10px] uppercase tracking-wider font-medium mt-1">Replies within 2 hours</p>
                  </div>
                </div>

                <div className="group flex flex-col gap-4 p-6 rounded-3xl bg-white border border-secondary shadow-sm transition-all hover:shadow-md hover:-translate-y-1 sm:col-span-2">
                  <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Our Location</h4>
                    <p className="text-primary text-base font-bold">123 Healing Path, Wellness Valley, Bangalore - 560001</p>
                    <p className="text-muted-foreground text-[10px] uppercase tracking-wider font-medium mt-1 italic">Open Monday - Saturday: 8am to 8pm</p>
                  </div>
                </div>

                <div className="sm:col-span-2 p-6 bg-accent/5 rounded-3xl border border-accent/10 flex items-center gap-6">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <Activity className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-accent mb-1">Health Pledge</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                      We are committed to providing authentic, chemical-free therapies that honor the sacred traditions of healing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-6 relative animate-in fade-in slide-in-from-right-6 duration-1000 delay-200">
               <div className="absolute -inset-4 bg-accent/5 rounded-[3rem] -z-10 blur-[60px]" />
               <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
