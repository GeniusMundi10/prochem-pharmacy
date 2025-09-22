import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Award,
  Shield,
  Users,
  Target,
  Heart,
  Microscope,
  Building2,
  Globe,
  CheckCircle,
} from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">About PROCHEM</h1>
                <p className="text-xl text-muted-foreground">
                  Leading the future of pharmaceutical excellence through innovation, quality, and patient-centered
                  care.
                </p>
              </div>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Since our establishment, PROCHEM has been at the forefront of pharmaceutical innovation, developing
                high-quality medicines that improve lives and promote better health outcomes for patients worldwide. Our
                commitment to excellence drives everything we do.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">Partner With Us</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/products">View Products</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo.JPG-H3bI7FqSu2V22gfG4Dtcykll8k5dih.jpeg"
                  alt="PROCHEM Logo"
                  width={300}
                  height={300}
                  className="mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Driven by purpose, guided by values, and committed to making a positive impact on global health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary/20">
              <CardHeader className="text-center">
                <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  To develop, manufacture, and distribute high-quality pharmaceutical products that address critical
                  health needs, while maintaining the highest standards of safety, efficacy, and accessibility for
                  patients worldwide.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader className="text-center">
                <Heart className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base leading-relaxed">
                  To be a globally recognized pharmaceutical company that transforms healthcare through innovative
                  solutions, improving the quality of life for millions of people and setting new standards in
                  pharmaceutical excellence.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide our decisions and shape our company culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                <CardTitle className="text-lg">Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Uncompromising commitment to the highest quality standards in every product we develop and
                  manufacture.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Microscope className="h-10 w-10 text-primary mx-auto mb-3" />
                <CardTitle className="text-lg">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Continuous research and development to create breakthrough solutions for unmet medical needs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mx-auto mb-3" />
                <CardTitle className="text-lg">Patient-Centric</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Every decision we make is guided by what's best for patient safety, efficacy, and accessibility.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Award className="h-10 w-10 text-primary mx-auto mb-3" />
                <CardTitle className="text-lg">Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Striving for excellence in all aspects of our operations, from research to manufacturing to
                  distribution.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Highlights */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose PROCHEM</h2>
            <p className="text-lg text-muted-foreground">
              Decades of experience and innovation in pharmaceutical excellence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Comprehensive Product Portfolio</h3>
                  <p className="text-muted-foreground">
                    Wide range of therapeutic solutions covering gastrointestinal health, mental wellness, allergy care,
                    and nutritional supplements.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Advanced Manufacturing</h3>
                  <p className="text-muted-foreground">
                    State-of-the-art manufacturing facilities equipped with cutting-edge technology and stringent
                    quality control measures.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Regulatory Compliance</h3>
                  <p className="text-muted-foreground">
                    Full compliance with international pharmaceutical regulations and quality standards including
                    WHO-GMP guidelines.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Research & Development</h3>
                  <p className="text-muted-foreground">
                    Dedicated R&D team continuously working on innovative formulations and improved therapeutic
                    solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Global Reach</h3>
                  <p className="text-muted-foreground">
                    Expanding international presence with distribution networks serving healthcare providers worldwide.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center bg-primary text-primary-foreground">
                <CardHeader>
                  <Building2 className="h-8 w-8 mx-auto mb-2" />
                  <CardTitle className="text-2xl">15+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-primary-foreground/80">Years of Excellence</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center bg-accent text-accent-foreground">
                <CardHeader>
                  <Microscope className="h-8 w-8 mx-auto mb-2" />
                  <CardTitle className="text-2xl">50+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-accent-foreground/80">Product Formulations</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center bg-secondary text-secondary-foreground">
                <CardHeader>
                  <Globe className="h-8 w-8 mx-auto mb-2" />
                  <CardTitle className="text-2xl">25+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-secondary-foreground/80">Countries Served</CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center bg-muted text-muted-foreground">
                <CardHeader>
                  <Users className="h-8 w-8 mx-auto mb-2" />
                  <CardTitle className="text-2xl">100+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Healthcare Partners</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Therapeutic Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Therapeutic Focus Areas</h2>
            <p className="text-lg text-muted-foreground">Specialized expertise across key healthcare segments</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Gastrointestinal Health</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Advanced solutions for digestive health including probiotics, prebiotics, and gut microbiome
                  restoration.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    Act-GS
                  </Badge>
                  <Badge variant="outline" className="mr-2">
                    Act-G
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Mental Health & Neurology</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Effective treatments for anxiety, depression, and neurological conditions with proven clinical
                  outcomes.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    CLO-MD
                  </Badge>
                  <Badge variant="outline" className="mr-2">
                    Clopram
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Allergy & Respiratory Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Comprehensive antihistamines and respiratory solutions for allergic conditions and breathing
                  disorders.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    Cetra
                  </Badge>
                  <Badge variant="outline" className="mr-2">
                    L-Cetra
                  </Badge>
                  <Badge variant="outline" className="mr-2">
                    Cetra-VS
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Pediatric Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Specialized formulations designed for children's unique healthcare needs and developmental
                  requirements.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    Cycus
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Bone Health & Nutrition</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Essential calcium supplements and bone health solutions for optimal skeletal development and
                  maintenance.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    Caldee
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Research & Development</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Continuous innovation in pharmaceutical formulations with focus on improved bioavailability and
                  patient compliance.
                </CardDescription>
                <div className="space-y-1">
                  <Badge variant="outline" className="mr-2">
                    Pipeline Products
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Partner with PROCHEM</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in our mission to improve global health outcomes. Whether you're a healthcare provider, distributor,
            or research partner, we're committed to building lasting relationships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Start Partnership</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/products">Explore Products</Link>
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
                <Link href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
                <Link href="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                  Products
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
