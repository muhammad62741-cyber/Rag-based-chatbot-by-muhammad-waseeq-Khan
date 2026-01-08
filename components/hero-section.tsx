"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Brain, Sparkles } from "lucide-react"

export function HeroSection() {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">AI-Powered Academic Assistant</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              RAG-Based Academic Chatbot
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              An AI-powered chatbot built using Retrieval-Augmented Generation (RAG). It answers questions using
              university lecture materials (PDFs & PPTs) and personal profile data, leveraging offline retrieval and
              LLaMA-3.1 via Groq for intelligent response generation.
            </p>

            <Button
              size="lg"
              onClick={scrollToFeatures}
              className="group bg-primary text-primary-foreground hover:bg-primary/90"
            >
              View Features
              <ArrowDown className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Intelligent Q&A</h3>
                  <p className="text-sm text-muted-foreground">Powered by RAG</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-secondary/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">User Query</p>
                  <p className="text-foreground">{'"What is TF-IDF?"'}</p>
                </div>
                <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
                  <p className="text-sm text-primary mb-2">AI Response</p>
                  <p className="text-foreground text-sm">
                    TF-IDF (Term Frequency-Inverse Document Frequency) is a numerical statistic used to reflect the
                    importance of a word in a document...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
