import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const products = [
  {
    id: "act-gs",
    name: "Act-GS",
    category: "Gastrointestinal",
    composition: "Saccharomyces boulardii 250 mg + Fructo oligosaccharides 100 mg",
    form: "Sachet",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Act-GS.jpg-xeievGssKDvObhdU2zhTJeVIa82i5D.jpeg",
    description: "The FULL Stabilizer of the Gastric Floor - Complete gastrointestinal health solution",
    indications: [
      "Antibiotic Associated Diarrhea (AAD)",
      "Inflammatory Bowel Diseases",
      "Food Poisoning",
      "Convalescence",
      "Dyspepsia",
      "Long Term Medication",
      "Long duration of being bed ridden",
    ],
    benefits: [
      "Extends rapid regression of intestinal dyspepsia symptoms",
      "Improves intestinal microbiota composition",
      "Compatible with medical agents of IBD/Infection therapy",
      "Extends high level of safety",
      "Decreases clinical activity of IBD",
    ],
  },
  {
    id: "act-g",
    name: "Act-G",
    category: "Gastrointestinal",
    composition: "Lactobacillus Acidophilus, Lactobacillus Rhamnosus, Bifidobacterium Longum & Saccharomyces Boulardii",
    form: "Capsule/Sachet",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Act-G.jpg-dmTF2hKpoIib9WYn3wBbLAZbkSBuor.jpeg",
    description: "The Right Mix of Prebiotics & Probiotics - Restore Gut Health & Prevent Diarrhea",
    indications: [
      "Bacterial & Viral Diarrhea",
      "Lactose Intolerance",
      "Antibiotic Associated Diarrhea",
      "Traveler's Diarrhea",
      "GI Dysbiosis",
      "Colic/Regurgitation",
    ],
    benefits: [
      "Stimulate the growth of beneficial organisms within the gastrointestinal tract",
      "Enhance the nonspecific immune phagocytic activity of circulating blood granulocytes",
      "Improve lactose digestion by reducing in intolerance symptoms",
      "Selectively promote the growth of healthy intestinal bacteria",
      "Inhibit the growth of pathogenic bacteria and stimulate intestinal peristalsis",
    ],
  },
  {
    id: "clo-md",
    name: "CLO-MD",
    category: "Mental Health",
    composition: "Clonazepam 0.25 mg / 0.5 mg",
    form: "Mouth Dissolving Tablets",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Clo-MD.jpg-E7HW0SYeNThvu1h4WTSfHUafT9lI56.jpeg",
    description: "Effectively Control Anxiety & Phobia - Controls Anxiety, Brings Normalcy",
    indications: [
      "Anxiety",
      "Phobia",
      "Restless Leg Syndrome",
      "Chronic Fatigue Syndrome",
      "Insomnia",
      "Panic Attack",
      "Seizures",
      "Schizophrenia",
    ],
    benefits: [
      "A long-acting and high-potency benzodiazepine",
      "Works as a GABA-A receptor agonist",
      "Produces calming effects on the brain by decreasing the excitability of neurons",
      "Also has serotonergic activity by increasing serotonin synthesis",
      "Treats patients with panic and seizure disorders",
      "Treats mania, restless leg syndrome, insomnia, tardive dyskinesia, and REM sleep behavior disorder",
    ],
  },
  {
    id: "cycus",
    name: "Cycus",
    category: "Pediatric Supplements",
    composition: "Calcium Carbonate 250 mg + Magnesium Hydroxide 75 mg + Vitamin D3 200 I.U. + Zinc 2 mg",
    form: "Suspension",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cycus%20Susp..jpg-KHdSHW3kUsVlN7TN0MoBT0iAjvaz4R.jpeg",
    description: "The Bone Building Calcium Therapy - Well Accepted Calcium For Children",
    indications: ["Growth", "Fractures", "Rickets", "Osteopenia", "Muscle cramps", "Convalescence"],
    benefits: [
      "Prevents and treats calcium deficiencies",
      "Treats low blood calcium levels in people who do not get enough calcium from their diets",
      "When bind to other minerals provide aid in their removal from the body",
      "Growth promoter & tissue developer",
      "Helpful in bone forming & mineralization",
      "Supports in bone formation and maintenance",
      "Accelerates calcium absorption",
      "Improves bone matrix",
      "Strengthens cartilages & improves muscle mass",
    ],
  },
  {
    id: "clopram",
    name: "Clopram",
    category: "Mental Health",
    composition: "Clonazepam 0.5 mg + Escitalopram Oxalate 10 mg",
    form: "Tablets",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Clopram.jpg-slsOq1ZzLd60cIVTwBMc4dwoAe9l6k.jpeg",
    description: "The Dependable Treatment With Better Clinical Results - The Potent Combo For Desired Relief",
    indications: [
      "Major Depressive Disorder",
      "Generalized Anxiety Disorder",
      "Obsessive-compulsive Disorder",
      "Epilepsy",
      "Panic Disorders",
      "Anxiety Disorders",
      "Post Traumatic Stress Disorder",
      "Tonic And Clonic Seizures",
    ],
    benefits: [
      "A Selective Serotonin Reuptake Inhibitor (SSRI)",
      "Offers quick onset of anti-depressant action",
      "Offers potent antidepressant with non-sedating property",
      "Effectively treats emotional & painful physical symptoms of depression",
      "Has lesser anti-cholinergic side effects & cardiovascular complications",
      "Safe in elderly patients",
      "Extends rapid stabilization of panic symptoms",
      "Facilitates early improvement of panic/anxiety/obsessive symptoms",
    ],
  },
  {
    id: "cetra",
    name: "Cetra",
    category: "Allergy & Respiratory",
    composition: "Cetirizine 10 mg",
    form: "Tablets",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cetra.jpg-9NWrZhmWvPpKj0YsUULyRXrDFDmaof.jpeg",
    description: "Potent & Long-acting Antihistaminic Agent - Keeps Life At Comfort... in Allergy",
    indications: ["Itching", "Runny nose", "Pruritus", "Hay fever", "Watery eyes", "Urticaria"],
    benefits: [
      "Potent antihistaminic & anti-inflammatory agent",
      "Produces more consistent & greater inhibitory effects on histamine induced wheal, flare & itch than Desloratadine",
      "Suppresses the formation of oedema, flare & pruritus",
      "Highly effective for the symptomatic relief of pruritus",
      "Effectively reduces number & size of hives in patients affected with chronic idiopathic urticaria",
      "Improves the quality of life of patients & brings normalcy in allergic conditions",
    ],
  },
  {
    id: "l-cetra",
    name: "L-Cetra",
    category: "Allergy & Respiratory",
    composition: "Levocetirizine HCl 5 mg",
    form: "Tablets",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/L-Cetra.jpg-yeABQQrSgCeOsk2nL1RJoLjECDAnaE.jpeg",
    description: "The Alert Anti-Allergic - The Potent & Safe Anti-allergic",
    indications: [
      "Seasonal allergic rhinitis",
      "Chronic idiopathic urticaria",
      "Contact dermatitis",
      "Ocular symptoms",
      "Atopic eczema",
      "Urticaria dermographism",
    ],
    benefits: [
      "Offers selective H1 receptor antagonistic action",
      "Ensures rapid absorption from GIT",
      "Does not cross blood brain barrier",
      "Induces decongestant action with anti-inflammatory property",
      "Well tolerated with better patient compliance",
      "Better absorption, Better bioavailability, Superior therapeutic profile",
      "Less sedating than cetirizine",
      "The non sedating L-Cetra does not disturb day to day working",
    ],
  },
  {
    id: "caldee",
    name: "Caldee",
    category: "Bone Health",
    composition: "Calcitriol 0.25 mcg + Calcium Carbonate 1250 mg + Zinc Sulphate 7.5 mg",
    form: "Tablets",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Caldee.jpg-BsfxN0nG1C0L2Of1sW13rq1kLfTeFz.jpeg",
    description: "A Fortified Calcium With Ready Supporters - For Mechanical Rigidity & Load-bearing Strength of Bones",
    indications: [
      "Fractures & Cramps",
      "Osteoporosis & Osteopenia",
      "Osteomalacia",
      "Bone Degeneration",
      "Arthritis",
      "Diabetes (Reduces risk of osteoporosis)",
    ],
    benefits: [
      "Provides maximum calcium absorption",
      "Offers better bioavailability",
      "Maintains Calcium Balance",
      "Improves Skeletal Muscle Strength",
      "Promotes better absorption of calcium",
      "Ensures effective re-mineralization of bones",
      "Re-establishes Vitamin D Levels",
      "Stimulates Mineralization of Unmineralized Bone Matrix",
      "Vital minerals to build healthy bones",
      "Essential for producing bone matrix & reduces bone loss",
    ],
  },
  {
    id: "cetra-vs",
    name: "Cetra-VS",
    category: "Respiratory",
    composition: "Ambroxol 15 mg + Terbutaline 1.25 mg + Guaiphenesin 50 mg + Menthol",
    form: "Syrup",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Cetra-VS.jpg-1TpAr9aQJZHirXwVMAMqec5ftSZATS.jpeg",
    description: "The Time Tested Cough Formula - The Trust Worthy Choice",
    indications: [
      "Productive Cough",
      "Cough in TB Patients",
      "Asthmatic Cough",
      "Episodic Asthma",
      "Chronic Bronchitis",
    ],
    benefits: [
      "Offers effective nasal decongestion",
      "Promotes expectoration",
      "Provides mucolytic & mucokinetic action",
      "Offers expectoration, relieves congestion",
      "A trusted bronchodilator",
      "Ensures easy breathing",
      "Offers soothing effect",
      "Clears allergic reaction",
    ],
  },
  {
    id: "nimsa-p",
    name: "Nimsa-P",
    category: "Analgesic & Antipyretic",
    composition: "Nimesulide 100 mg + Paracetamol 325 mg",
    form: "Tablets",
    image: "/images/Nimsa%20%26%20P.jpg",
    description: "Rapidly relieves pain, inflammation & fever",
    indications: [
      "Controlling Fever",
      "Sports Injuries",
      "Osteoarthritis",
      "ENT Disorders",
      "Dental Surgery",
      "Post Operative Trauma",
    ],
    benefits: [
      "Effective and well tolerated",
      "Potent analgesic action",
      "Helps reduce inflammation",
    ],
  },
  {
    id: "protrol-nano-shot",
    name: "Protrol Nano Shot",
    category: "Bone Health",
    composition: "Cholecalciferol 60000 I.U.",
    form: "Syrup",
    image: "/images/Protrol%20Nano%20Shot.jpg",
    description: "A restorative supplement for stronger bones & better health",
    indications: [
      "Osteopenia",
      "Steroid-induced Osteoporosis",
      "Prophylaxis of Osteoporotic Fracture",
      "Post-menopausal Osteoporosis",
      "Severe Hypocalcemia in Renal Impairment",
      "Hormone Replacement Therapy",
    ],
    benefits: [
      "Re-establishes vitamin D levels",
      "Enhances calcium absorption & re-uptake",
      "Maintains calcium balance",
      "Reduces parathormone levels",
      "Improves skeletal muscle strength",
    ],
  },
  {
    id: "phygest-500",
    name: "Phygest-500",
    category: "Gynecology",
    composition: "Hydroxy Progesterone 500 mg",
    form: "Injection",
    image: "/images/Phygest-500.jpg",
    description: "For a healthy pregnancy outcome",
    indications: [
      "Habitual & Threatened Abortion",
      "Pre-term Delivery",
      "Low Birth Weight Babies",
      "Luteal Phase Defect",
    ],
    benefits: [
      "Reduces frequency of uterine contractions",
      "Improves endometrial thickness & implantation receptivity",
      "Enhances growth of lactating glands during pregnancy",
    ],
  },
  {
    id: "pelvi-asf-kit",
    name: "Pelvi Asf-Kit",
    category: "Gynecology",
    composition: "Azithromycin 1 g (1 tab) + Secnidazole 1 g (2 tabs) + Fluconazole 150 mg (1 tab)",
    form: "Kit (Tablets)",
    image: "/images/Pelvi%20ASF-Kit.jpg",
    description: "A single step for multiple problems in a single patient",
    indications: [
      "Bacterial Vaginitis",
      "Anaerobic Infections",
      "Trichomoniasis Vaginitis",
      "Chlamydial Vaginitis",
      "Candida/Yeast Infection",
      "Vulvitis",
      "Chronic Vulvovaginal Candidiasis",
    ],
    benefits: [
      "Offers convenience of therapy",
      "Controls abnormal discharge & discomfort",
      "Eradicates pain, inflammation, itching & irritation",
    ],
  },
  {
    id: "proplus",
    name: "ProPlus",
    category: "Nutrition",
    composition: "Protein supplement with vitamins & minerals (with DHA)",
    form: "Powder/Supplement",
    image: "/images/ProPlus.jpg",
    description: "A complete growth formula — the right protein supplement",
    indications: [
      "General Debility",
      "Growing Age",
      "Immune Defence",
      "Convalescence",
      "Pregnancy & Lactation",
      "Lowering High Blood Pressure",
    ],
    benefits: [
      "Offers protein & essential amino acids for growth & support",
      "Provides quick source of energy & restores vitality",
      "Fortified with essential minerals and antioxidants",
    ],
  },
  {
    id: "rubizox",
    name: "Rubizox",
    category: "Analgesic & Antipyretic",
    composition: "Diclofenac 50 mg + Paracetamol 325 mg + Chlorzoxazone 250 mg",
    form: "Tablets",
    image: "/images/Rubizox.jpg",
    description: "Powerful trio for anti-inflammatory, analgesic & skeletal muscle relaxation",
    indications: [
      "Spondylitis",
      "Arthritis",
      "Post Surgical Pain",
      "Orthopaedic Pain",
      "Sprains & Strains",
      "Sports Injuries",
      "Low Back Pain",
      "Muscle Aches",
      "Dental Pain",
    ],
    benefits: [
      "Effective for acute and chronic painful inflammatory conditions",
      "Relaxes tight muscles and relieves cramping & stiffness",
      "Safe and well tolerable",
    ],
  },
  {
    id: "tacid-dsr",
    name: "Tacid-DSR",
    category: "Gastrointestinal",
    composition: "Pantoprazole 40 mg + Domperidone 30 mg (SR)",
    form: "Capsule",
    image: "/images/Tacid-DSR.jpg",
    description: "Complete assurance of strong relief in GERD and acid peptic disorders",
    indications: [
      "Acid Reflux",
      "GERD",
      "Drug Induced Gastritis",
      "Heart Burn",
      "NSAID Associated Ulcers",
      "Reflux Oesophagitis",
      "Dyspepsia",
      "Nausea & Vomiting",
      "Peptic Ulcer",
    ],
    benefits: [
      "Rapid onset with 24-hour acid suppression",
      "Improves GI emptying rate (SR)",
      "Excellent patient compliance",
    ],
  },
  {
    id: "rhymens",
    name: "Rhymens",
    category: "Gynecology",
    composition: "Ayurvedic uterine tonic with Ashoka, Lodhra, Ashwagandha and others",
    form: "Syrup/Tonic",
    image: "/images/Rhymens.jpg",
    description: "A complete ayurvedic uterine tonic — restores natural rhythm of menstruation",
    indications: [
      "Irregular Menstruation",
      "Hypermenorrhoea (long term)",
      "Unexplained Infertility",
      "Polycystic Ovarian Syndrome (PCOS)",
    ],
    benefits: [
      "Free from adversities of synthetic hormones",
      "Safe on long-term usage",
      "Helps her feel better than well",
    ],
  },
]

const categories = [
  "All",
  "Gastrointestinal",
  "Mental Health",
  "Allergy & Respiratory",
  "Pediatric Supplements",
  "Bone Health",
  "Respiratory",
  "Analgesic & Antipyretic",
  "Gynecology",
  "Nutrition",
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Products</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive pharmaceutical solutions across multiple therapeutic areas, backed by rigorous research and
              quality assurance.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl text-primary">{product.name}</CardTitle>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <CardDescription className="text-sm font-medium text-muted-foreground">
                    {product.composition}
                  </CardDescription>
                  <p className="text-sm text-foreground/80 mt-2">{product.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-2">Form:</h4>
                      <Badge variant="outline">{product.form}</Badge>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-2">Key Indications:</h4>
                      <div className="flex flex-wrap gap-1">
                        {product.indications.slice(0, 3).map((indication, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {indication}
                          </Badge>
                        ))}
                        {product.indications.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{product.indications.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <Button className="w-full" asChild>
                        <Link href="/contact">Request Information</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Need More Information?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our pharmaceutical experts are ready to provide detailed product information, dosage guidelines, and answer
            any questions you may have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Our Team</Link>
            </Button>
            <Button variant="outline" size="lg">
              Download Product Catalog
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
