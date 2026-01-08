import { Github, Linkedin, Mail } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About the Developer</h2>

        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
          Muhammad Waseeq Khan is a computer science student working on AI-based academic tools. This project demonstrates my understanding
          of RAG systems, LLM integration, and practical AI deployment under limited hardware constraints.
        </p>

        <div className="flex items-center justify-center gap-6">
          <a
            href="#"
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2026 RAG Academic Chatbot. Built with passion for AI and education.
          </p>
        </div>
      </div>
    </section>
  )
}
