import { Navigation } from "@/components/navigation"
import { HeroCarousel } from "@/components/hero-carousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Award, Users, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <HeroCarousel />

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Leading Pharmaceutical Excellence</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              PROCHEM is committed to providing high-quality pharmaceutical solutions that improve lives and promote
              better health outcomes for patients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Quality Assurance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  All our products meet the highest international quality standards and undergo rigorous testing
                  procedures.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Proven Efficacy</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our medicines are backed by extensive research and clinical trials to ensure optimal therapeutic
                  outcomes.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Patient-Centered</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We prioritize patient safety and well-being in every aspect of our pharmaceutical development and
                  manufacturing.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Product Range</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive pharmaceutical solutions across multiple therapeutic areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Gastrointestinal</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Advanced digestive health solutions including probiotics and gut health supplements.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Mental Health</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Effective treatments for anxiety, depression, and related mental health conditions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Allergy & Respiratory</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Comprehensive antihistamines and respiratory care solutions for all ages.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Nutritional Supplements</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Essential vitamins and minerals for optimal health and development.</CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Partner with Us?</h2>
          <p className="text-lg mb-8 opacity-90">
            Contact our team to discuss your pharmaceutical needs and get personalized solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Request Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">PROCHEM</h3>
              <p className="text-muted-foreground">
                Leading pharmaceutical company committed to improving global health outcomes.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
                <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Product Categories</h4>
              <div className="space-y-2">
                <p className="text-muted-foreground">Gastrointestinal</p>
                <p className="text-muted-foreground">Mental Health</p>
                <p className="text-muted-foreground">Allergy Care</p>
                <p className="text-muted-foreground">Supplements</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Contact Info</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>9350103672</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>prochembios@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>S-0002/37, Sector -3, Rohini Markland CSC-10, North West Delhi, Delhi 110085, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 PROCHEM. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
