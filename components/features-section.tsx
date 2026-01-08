import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Zap, User, Cpu } from "lucide-react"

const features = [
  {
    icon: Database,
    title: "Offline Knowledge Retrieval",
    description:
      "Uses TF-IDF and cosine similarity to retrieve relevant context from PDFs, PPTs, and profile documents.",
  },
  {
    icon: Zap,
    title: "LLaMA-3.1 via Groq",
    description:
      "Integrates the LLaMA-3.1-8B-Instant model using Groq's free API for fast and accurate response generation.",
  },
  {
    icon: User,
    title: "Profile-Aware Responses",
    description: "Personal queries like 'Who is Waseeq?' are answered using a dedicated profile knowledge source.",
  },
  {
    icon: Cpu,
    title: "Low Resource Friendly",
    description: "Designed to run on low-RAM systems (4GB) with offline-first retrieval logic.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Key Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built with efficiency and accessibility in mind, this chatbot delivers powerful AI capabilities without
            heavy resource requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
