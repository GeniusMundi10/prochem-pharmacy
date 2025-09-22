"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  Users,
  MessageSquare,
  Send,
  Globe,
  FileText,
  Truck,
  HeadphonesIcon,
} from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "",
    products: [] as string[],
    message: "",
    newsletter: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We'll get back to you within 24 hours.")
  }

  const handleProductChange = (product: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        products: [...prev.products, product],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p !== product),
      }))
    }
  }

  const products = [
    "Act-GS (Gastrointestinal)",
    "Act-G (Probiotics)",
    "CLO-MD (Mental Health)",
    "Cycus (Pediatric Calcium)",
    "Clopram (Depression)",
    "Cetra (Allergy Relief)",
    "L-Cetra (Antihistamine)",
    "Caldee (Bone Health)",
    "Cetra-VS (Cough Syrup)",
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Contact PROCHEM</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Get in touch with our pharmaceutical experts for product inquiries, partnership opportunities, or any
              questions about our medicines and services.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Phone Support</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-foreground">9350103672</p>
                  <p className="text-muted-foreground">Sales & General Inquiries</p>
                  <p className="text-lg font-semibold text-foreground">9350103672</p>
                  <p className="text-muted-foreground">Technical Support</p>
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground mt-4">
                    <Clock className="h-4 w-4" />
                    <span>Mon-Fri: 9:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Email Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-foreground">prochembios@gmail.com</p>
                  <p className="text-muted-foreground">General Information</p>
                  <p className="text-lg font-semibold text-foreground">prochembios@gmail.com</p>
                  <p className="text-muted-foreground">Sales & Partnerships</p>
                  <p className="text-lg font-semibold text-foreground">prochembios@gmail.com</p>
                  <p className="text-muted-foreground">Technical Support</p>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Office Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-foreground">PROCHEM Headquarters</p>
                  <p className="text-muted-foreground">S-0002/37, Sector -3, Rohini Markland CSC-10</p>
                  <p className="text-muted-foreground">North West Delhi, Delhi</p>
                  <p className="text-muted-foreground">110085, India</p>
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground mt-4">
                    <Building2 className="h-4 w-4" />
                    <span>Manufacturing & R&D Facility</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our team will get back to you within 24 hours. For urgent inquiries, please
                call us directly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inquiryType">Type of Inquiry *</Label>
                  <Select
                    value={formData.inquiryType}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, inquiryType: value }))}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product-info">Product Information</SelectItem>
                      <SelectItem value="pricing">Pricing & Quotation</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                      <SelectItem value="distribution">Distribution Inquiry</SelectItem>
                      <SelectItem value="technical">Technical Support</SelectItem>
                      <SelectItem value="regulatory">Regulatory Information</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Products of Interest (Select all that apply)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {products.map((product) => (
                      <div key={product} className="flex items-center space-x-2">
                        <Checkbox
                          id={product}
                          checked={formData.products.includes(product)}
                          onCheckedChange={(checked) => handleProductChange(product, checked as boolean)}
                        />
                        <Label htmlFor={product} className="text-sm">
                          {product}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Please provide details about your inquiry, including quantities, delivery requirements, or any specific questions..."
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletter}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, newsletter: checked as boolean }))}
                  />
                  <Label htmlFor="newsletter" className="text-sm">
                    Subscribe to our newsletter for product updates and industry insights
                  </Label>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Why Contact PROCHEM?</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Expert Consultation</h4>
                      <p className="text-muted-foreground text-sm">
                        Our pharmaceutical experts provide personalized guidance for your specific needs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <FileText className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Detailed Documentation</h4>
                      <p className="text-muted-foreground text-sm">
                        Complete product information, regulatory documents, and technical specifications.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Truck className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Flexible Distribution</h4>
                      <p className="text-muted-foreground text-sm">
                        Customized distribution solutions to meet your market requirements.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <HeadphonesIcon className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">Ongoing Support</h4>
                      <p className="text-muted-foreground text-sm">
                        Continuous technical and commercial support throughout our partnership.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <MessageSquare className="h-8 w-8 mb-2" />
                  <CardTitle>Quick Response Guarantee</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-primary-foreground/80">
                    We respond to all inquiries within 24 hours during business days. For urgent matters, please call
                    our direct line for immediate assistance.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Globe className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Global Reach</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    PROCHEM serves healthcare providers and distributors across 25+ countries. Contact us to discuss
                    opportunities in your region.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours & Additional Info */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Clock className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Business Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-semibold">10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <p className="text-muted-foreground">Emergency support available 24/7 for existing partners</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Building2 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Manufacturing:</span> WHO-GMP Certified
                  </p>
                  <p>
                    <span className="font-semibold">R&D Center:</span> State-of-the-art laboratory
                  </p>
                  <p>
                    <span className="font-semibold">Quality Control:</span> Advanced testing facility
                  </p>
                  <p>
                    <span className="font-semibold">Warehouse:</span> Temperature-controlled storage
                  </p>
                  <div className="pt-2 border-t border-border">
                    <p className="text-muted-foreground">Facility tours available by appointment</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>✓ Product Monographs</p>
                  <p>✓ Regulatory Certificates</p>
                  <p>✓ Quality Assurance Documents</p>
                  <p>✓ Safety Data Sheets</p>
                  <p>✓ Clinical Study Reports</p>
                  <div className="pt-2 border-t border-border">
                    <p className="text-muted-foreground">All documents available upon request</p>
                  </div>
                </div>
              </CardContent>
            </Card>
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
                <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                  About Us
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
