import { Badge } from "@/components/ui/badge"

const techStack = [
  { name: "Python", category: "Language" },
  { name: "Streamlit", category: "Framework" },
  { name: "TF-IDF & Cosine Similarity", category: "Retrieval" },
  { name: "LLaMA-3.1-8B-Instant", category: "LLM" },
  { name: "Groq API", category: "Inference" },
  { name: "PDF & PPT Processing", category: "Data" },
  { name: "RAG Architecture", category: "Pattern" },
]

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Tech Stack</h2>
          <p className="text-muted-foreground">The technologies powering this intelligent academic assistant.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="group flex flex-col items-center gap-2 p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {tech.name}
              </span>
              <Badge variant="secondary" className="text-xs">
                {tech.category}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
