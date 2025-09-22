"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, User, Plus, TrendingUp, Star, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

// Mock data for trending prompts
const trendingPrompts = [
  {
    id: 1,
    title: "Creative Writing Assistant",
    description: "Generate compelling stories and narratives with this versatile writing prompt",
    category: "Writing",
    likes: 234,
    author: "Sarah Chen",
    tags: ["creative", "storytelling", "fiction"],
  },
  {
    id: 2,
    title: "Code Review Expert",
    description: "Comprehensive code analysis and improvement suggestions for any programming language",
    category: "Development",
    likes: 189,
    author: "Alex Kumar",
    tags: ["coding", "review", "optimization"],
  },
  {
    id: 3,
    title: "Marketing Copy Generator",
    description: "Create persuasive marketing content that converts visitors into customers",
    category: "Marketing",
    likes: 156,
    author: "Emma Rodriguez",
    tags: ["marketing", "copywriting", "conversion"],
  },
  {
    id: 4,
    title: "Data Analysis Helper",
    description: "Transform raw data into actionable insights with structured analysis prompts",
    category: "Analytics",
    likes: 142,
    author: "David Park",
    tags: ["data", "analysis", "insights"],
  },
]

const categories = ["All", "Writing", "Development", "Marketing", "Analytics", "Design", "Business"]

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b border-border/50 glass-effect sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-primary animate-float">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  PromptBank
                </span>
              </Link>
              <div className="hidden md:flex items-center space-x-6">
                <Link
                  href="/"
                  className="text-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Home
                </Link>
                <Link
                  href="/explore"
                  className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Explore
                </Link>
                <Link
                  href="/bank"
                  className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Your Bank
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
                <Search className="h-4 w-4" />
              </Button>
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <Link href="/submit">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:scale-105 transition-all duration-200 hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Submit
                    </Button>
                  </Link>
                  <Link href="/profile">
                    <Button variant="ghost" size="sm" className="hover:scale-110 transition-transform duration-200">
                      <User className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link href="/login">
                    <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform duration-200">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="hover:scale-105 transition-all duration-200 animate-pulse-glow">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className={`flex items-center justify-center mb-6 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}>
            <Badge
              variant="secondary"
              className="px-4 py-2 glass-effect hover:scale-105 transition-transform duration-200"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              10,000+ Prompts Available
            </Badge>
          </div>
          <h1
            className={`text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance ${isLoaded ? "animate-fade-in-up stagger-1" : "opacity-0"}`}
          >
            Discover the Perfect
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
              {" "}
              AI Prompt
            </span>
          </h1>
          <p
            className={`text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto ${isLoaded ? "animate-fade-in-up stagger-2" : "opacity-0"}`}
          >
            Browse, like, and save high-quality AI prompts from our curated collection. Find exactly what you need to
            unlock AI's potential.
          </p>
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${isLoaded ? "animate-fade-in-up stagger-3" : "opacity-0"}`}
          >
            <Link href="/explore">
              <Button
                size="lg"
                className="px-8 hover:scale-105 transition-all duration-300 bg-gradient-to-r from-primary to-secondary hover:shadow-lg"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Explore Prompts
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/submit">
              <Button
                variant="outline"
                size="lg"
                className="px-8 glass-effect hover:scale-105 transition-all duration-300 bg-transparent"
              >
                Submit Your Prompt
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Prompts Carousel */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-muted/30 via-muted/20 to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className={isLoaded ? "animate-slide-in-left" : "opacity-0"}>
              <h2 className="text-3xl font-bold text-foreground mb-2">Trending This Week</h2>
              <p className="text-muted-foreground">Most liked prompts by the community</p>
            </div>
            <Button
              variant="outline"
              className="glass-effect hover:scale-105 transition-all duration-200 bg-transparent"
            >
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingPrompts.map((prompt, index) => (
              <Card
                key={prompt.id}
                className={`group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 cursor-pointer hover:scale-105 hover:-translate-y-2 glass-effect ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary" className="text-xs hover:scale-110 transition-transform duration-200">
                      {prompt.category}
                    </Badge>
                    <div className="flex items-center space-x-1 text-muted-foreground group-hover:text-red-500 transition-colors duration-300">
                      <Heart className="h-4 w-4 group-hover:scale-125 transition-transform duration-200" />
                      <span className="text-sm">{prompt.likes}</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                    {prompt.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{prompt.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {prompt.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">by {prompt.author}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 group-hover:scale-125 transition-transform duration-200" />
                      <span className="text-xs text-muted-foreground">4.8</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find prompts tailored to your specific needs across different domains
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={`px-6 hover:scale-105 transition-all duration-300 ${category === "All" ? "bg-gradient-to-r from-primary to-secondary animate-pulse-glow" : "glass-effect hover:bg-secondary hover:text-secondary-foreground"} ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Unlock AI's Potential?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of creators using PromptBank to enhance their AI workflows
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="px-8 bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Start Free Trial
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="px-8 glass-effect hover:scale-105 transition-all duration-300 bg-transparent"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8 glass-effect">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">PromptBank</h3>
              <p className="text-muted-foreground text-sm">The ultimate destination for high-quality AI prompts</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/explore" className="hover:text-primary">
                    Explore
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-primary">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/submit" className="hover:text-primary">
                    Submit
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-primary">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-primary">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-primary">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-primary">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 PromptBank. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
