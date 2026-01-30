"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/#book" },
  ]

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's an anchor link on the same page, scroll smoothly
    if (href.startsWith("/#") || href.startsWith("#")) {
       const targetId = href.split("#")[1]
       if (pathname === "/" || pathname === "") {
           e.preventDefault()
           document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
           setIsMobileMenuOpen(false)
       } else {
           // Let default behavior handle navigation to home + anchor
           setIsMobileMenuOpen(false)
       }
    } else {
        setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-sm border-b border-border/50 py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container flex items-center">
        <Link href="/" className="flex items-center gap-2 group mr-8">
           <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-serif font-bold text-lg group-hover:bg-accent transition-colors">
            T
          </div>
          <span className={cn("text-xl font-serif font-bold tracking-tight transition-colors", isScrolled ? "text-primary" : "text-primary/90")}>
            True Health
          </span>
        </Link>
        
        {/* Desktop Nav - Moved next to logo */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium mr-auto">
          {navLinks.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href) && item.href !== "/" && !item.href.includes("#")
            
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={cn(
                  "relative px-4 py-2 rounded-full font-montserrat font-medium transition-all duration-300",
                  isActive 
                    ? "bg-primary/10 text-primary font-semibold" 
                    : "text-foreground/80 hover:text-primary hover:bg-white/50",
                  !isActive && !isScrolled && "text-foreground/90 hover:bg-white/10"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button 
            onClick={() => {
                if (window.location.pathname !== "/") {
                    window.location.href = "/#book"
                } else {
                    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
                }
            }}
            className="btn-primary-gradient rounded-full h-10 px-6 text-xs shadow-lg shadow-primary/20"
          >
            Book Appointment
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-primary ml-auto"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b shadow-lg md:hidden animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((item) => {
               const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href) && item.href !== "/" && !item.href.includes("#")
               return (
                <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={cn(
                    "text-lg font-montserrat font-medium hover:text-primary px-4 py-2 rounded-xl transition-colors",
                    isActive ? "bg-primary/10 text-primary font-semibold" : "text-foreground"
                    )}
                >
                    {item.name}
                </Link>
               )
            })}
            
            <Button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (window.location.pathname !== "/") {
                    window.location.href = "/#book"
                } else {
                    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full btn-primary-gradient rounded-full h-12 text-sm shadow-lg shadow-primary/20"
            >
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
