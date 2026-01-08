import { ArrowRight } from "lucide-react"

const steps = [
  { label: "User Query", color: "bg-primary" },
  { label: "TF-IDF Retrieval", color: "bg-secondary" },
  { label: "Context Selection", color: "bg-secondary" },
  { label: "LLaMA-3.1 (Groq)", color: "bg-primary" },
  { label: "Final Answer", color: "bg-primary" },
]

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">System Architecture</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Lecture PDFs, PPTs, and profile data are chunked and vectorized locally using TF-IDF. The most relevant
            chunks are selected using cosine similarity and passed to LLaMA-3.1 via Groq for answer generation.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 overflow-x-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2 md:gap-4">
                <div
                  className={`px-4 py-3 rounded-lg ${step.color} ${step.color === "bg-primary" ? "text-primary-foreground" : "text-secondary-foreground"} font-medium text-sm whitespace-nowrap`}
                >
                  {step.label}
                </div>
                {index < steps.length - 1 && <ArrowRight className="w-5 h-5 text-muted-foreground hidden md:block" />}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-secondary/30 rounded-xl p-6 font-mono text-sm">
            <code className="text-muted-foreground">
              <span className="text-primary">User Query</span> →{" "}
              <span className="text-foreground">TF-IDF Retrieval</span> →{" "}
              <span className="text-foreground">Context Selection</span> →{" "}
              <span className="text-primary">LLaMA-3.1 (Groq)</span> →{" "}
              <span className="text-primary">Final Answer</span>
            </code>
          </div>
        </div>
      </div>
    </section>
  )
}
