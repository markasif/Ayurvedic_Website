"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  service: {
    title: string
    description: string
    details: string[]
    image?: string
    id?: string
  } | null
  onBook: (treatment: string) => void
}

export default function ServiceModal({ isOpen, onClose, service, onBook }: ServiceModalProps) {
  if (!isOpen || !service) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col md:flex-row max-h-[85vh] md:max-h-[600px]"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors text-primary"
              >
                <X size={20} />
              </button>

              {/* Image Section (Left/Top) */}
              <div className="relative w-full md:w-2/5 h-48 md:h-auto shrink-0 bg-secondary/20">
                <Image
                  src={service.image || "/images/service-image.webp"} 
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/10" />
                <div className="absolute bottom-4 left-4 text-white md:hidden">
                    <h2 className="text-2xl font-serif font-bold">{service.title}</h2>
                </div>
              </div>

              {/* Content Section (Right/Bottom) */}
              <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto">
                <div className="hidden md:block mb-6">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
                        {service.title}
                    </h2>
                    <div className="h-1 w-20 bg-accent rounded-full" />
                </div>

                <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {service.description}
                    </p>

                    <div className="bg-secondary/10 rounded-2xl p-6">
                        <h4 className="font-serif font-bold text-primary mb-4 flex items-center gap-2">
                            <CheckCircle2 size={18} className="text-accent" />
                            Key Benefits & Inclusions
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-3">
                            {service.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

              </div>
              
              {/* Sticky Footer */}
              <div className="p-6 md:p-8 pt-4 md:pt-6 bg-white border-t border-secondary/20 mt-auto shrink-0 z-20">
                <Button 
                    onClick={() => onBook(service.id || service.title.toLowerCase())}
                    size="lg" 
                    className="w-full btn-primary-gradient rounded-full h-12 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform text-base"
                >
                    Book This Therapy
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
