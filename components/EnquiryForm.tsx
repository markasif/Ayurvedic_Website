"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Leaf } from "lucide-react"

function EnquiryFormContent() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const searchParams = useSearchParams()
  const [selectedTreatment, setSelectedTreatment] = useState("")

  useEffect(() => {
    const treatment = searchParams.get("treatment")
    if (treatment) {
        const normalized = treatment.toLowerCase()
        if (normalized.includes("pancha")) setSelectedTreatment("panchakarma")
        else if (normalized.includes("counsel")) setSelectedTreatment("counselling")
        else if (normalized.includes("spine")) setSelectedTreatment("spine")
        else if (normalized.includes("skin") || normalized.includes("beauty")) setSelectedTreatment("skin")
        else if (normalized.includes("stress") || normalized.includes("meditation")) setSelectedTreatment("stress") // Map meditation to stress
        else if (normalized.includes("weight") || normalized.includes("zumba")) setSelectedTreatment("weight") // Map zumba to weight
        else if (normalized.includes("postnatal")) setSelectedTreatment("postnatal")
        else if (normalized.includes("naturopathy")) setSelectedTreatment("naturopathy")
        else if (normalized.includes("yoga")) setSelectedTreatment("yoga")
        else if (normalized.includes("lab")) setSelectedTreatment("lab")
        else setSelectedTreatment("panchakarma")
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    
    const formData = new FormData(e.currentTarget);
    const data = {
        name: formData.get("name"),
        contact: formData.get("contact"),
        treatment: selectedTreatment || formData.get("treatment"), 
        message: formData.get("message")
    }
    
    const whatsappNumber = "919876543210";
    const text = `Hello True Health,\n\nI would like to book an appointment.\n\n*Name:* ${data.name}\n*Contact:* ${data.contact}\n*Treatment:* ${data.treatment}\n*Message:* ${data.message}`;
    
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    await new Promise(resolve => setTimeout(resolve, 1000))
    window.open(url, '_blank');
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-border space-y-4 animate-in fade-in zoom-in duration-500 shadow-xl">
        <div className="relative">
             <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-75" />
             <div className="relative bg-white p-4 rounded-full shadow-lg text-primary">
                 <Leaf className="w-8 h-8 animate-bounce" />
             </div>
        </div>
        <h3 className="text-2xl font-serif font-bold text-primary">Message Sent!</h3>
        <p className="text-center text-muted-foreground">
          Thank you for reaching out. We will connect with you shortly on your path to wellness.
        </p>
        <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4 rounded-full">
          Send Another
        </Button>
      </div>
    )
  }

  return (
    <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden" id="enquiry-form">
      
      <div className="mb-6">
        <h3 className="text-2xl font-serif font-bold text-primary mb-2">Begin Your Journey</h3>
        <p className="text-muted-foreground text-sm font-sans">Fill out the form below to book a consultation.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative group">
            <Input 
              id="name" 
              name="name"
              required 
              placeholder=" " 
              className="peer h-12 rounded-xl bg-secondary/5 border-gray-100 focus:border-primary focus:ring-1 focus:ring-primary/20 pt-2" 
            />
            <label htmlFor="name" 
                className="absolute left-3 top-3 z-10 origin-[0] -translate-y-2.5 scale-75 transform text-sm text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-primary pointer-events-none font-montserrat font-medium"
            >
                Full Name
            </label>
          </div>
          <div className="relative group">
            <Input 
              id="contact" 
              name="contact"
              required 
              placeholder=" " 
              className="peer h-12 rounded-xl bg-secondary/5 border-gray-100 focus:border-primary focus:ring-1 focus:ring-primary/20 pt-2" 
            />
            <label htmlFor="contact" 
                 className="absolute left-3 top-3 z-10 origin-[0] -translate-y-2.5 scale-75 transform text-sm text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-2.5 peer-focus:scale-75 peer-focus:text-primary pointer-events-none font-montserrat font-medium"
            >
                Contact Number
            </label>
          </div>
        </div>

        <div className="relative">
            {/* Controlled Select to handle pre-fill */}
             <Select name="treatment" value={selectedTreatment} onValueChange={setSelectedTreatment}>
                <SelectTrigger className="h-12 rounded-xl bg-secondary/5 border-gray-100 font-montserrat font-medium text-sm">
                    <SelectValue placeholder="Select Treatment Category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel className="font-montserrat font-semibold text-xs uppercase tracking-wider text-muted-foreground">Clinical Treatments</SelectLabel>
                        <SelectItem value="panchakarma">Panchakarma Detox</SelectItem>
                        <SelectItem value="spine">Spine & Joint Care</SelectItem>
                        <SelectItem value="skin">Skin & Cosmetology</SelectItem>
                        <SelectItem value="counselling">Psychological Counselling</SelectItem>
                        <SelectItem value="postnatal">Postnatal Care</SelectItem>
                        <SelectItem value="naturopathy">Naturopathy</SelectItem>
                        <SelectItem value="lab">Medical Lab Services</SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                        <SelectLabel className="font-montserrat font-semibold text-xs uppercase tracking-wider text-muted-foreground">Wellness & Rejuvenation</SelectLabel>
                        <SelectItem value="stress">Stress Management</SelectItem>
                        <SelectItem value="weight">Weight Management</SelectItem>
                        <SelectItem value="beauty">Beauty Therapies</SelectItem>
                        <SelectItem value="yoga">Yoga Therapy</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>

        <div className="relative group">
             <Textarea 
                id="message" 
                name="message"
                placeholder=" " 
                className="peer min-h-[120px] rounded-xl bg-secondary/5 border-gray-100 focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none pt-6" 
             />
             <label htmlFor="message" 
                  className="absolute left-3 top-3 z-10 origin-[0] -translate-y-2 scale-75 transform text-sm text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-2 peer-focus:scale-75 peer-focus:text-primary pointer-events-none font-montserrat font-medium"
              >
                  Describe your health concern...
              </label>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-12 btn-primary-gradient rounded-full text-base font-semibold shadow-lg shadow-primary/20 font-montserrat uppercase tracking-wide">
          {loading ? (
             <>
               <Loader2 className="mr-2 h-4 w-4 animate-spin" />
               Processing...
             </>
          ) : (
             "Book My Appointment"
          )}
        </Button>
      </form>
    </div>
  )
}

export default function EnquiryForm() {
    return (
        <Suspense fallback={<div className="p-8 bg-white h-96 rounded-3xl animate-pulse" />}>
            <EnquiryFormContent />
        </Suspense>
    )
}
