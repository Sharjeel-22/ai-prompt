"use client"

import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Search, Grid, List, Star, User, Plus, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data for all prompts
const allPrompts = [
  {
    id: 1,
    title: "Creative Writing Assistant",
    description:
      "Generate compelling stories and narratives with this versatile writing prompt that helps you craft engaging fiction, develop characters, and build immersive worlds.",
    category: "Writing",
    likes: 234,
    author: "Sarah Chen",
    tags: ["creative", "storytelling", "fiction"],
    rating: 4.8,
    premium: false,
  },
  {
    id: 2,
    title: "Code Review Expert",
    description:
      "Comprehensive code analysis and improvement suggestions for any programming language. Perfect for identifying bugs, optimizing performance, and following best practices.",
    category: "Development",
    likes: 189,
    author: "Alex Kumar",
    tags: ["coding", "review", "optimization"],
    rating: 4.9,
    premium: true,
  },
  {
    id: 3,
    title: "Marketing Copy Generator",
    description:
      "Create persuasive marketing content that converts visitors into customers. Includes email campaigns, social media posts, and landing page copy.",
    category: "Marketing",
    likes: 156,
    author: "Emma Rodriguez",
    tags: ["marketing", "copywriting", "conversion"],
    rating: 4.7,
    premium: false,
  },
  {
    id: 4,
    title: "Data Analysis Helper",
    description:
      "Transform raw data into actionable insights with structured analysis prompts. Perfect for business intelligence and decision making.",
    category: "Analytics",
    likes: 142,
    author: "David Park",
    tags: ["data", "analysis", "insights"],
    rating: 4.6,
    premium: true,
  },
  {
    id: 5,
    title: "UI/UX Design Consultant",
    description:
      "Get expert design feedback and suggestions for improving user interfaces and user experiences across web and mobile applications.",
    category: "Design",
    likes: 198,
    author: "Lisa Wang",
    tags: ["design", "ui", "ux", "feedback"],
    rating: 4.8,
    premium: false,
  },
  {
    id: 6,
    title: "Business Strategy Advisor",
    description:
      "Strategic business planning and decision-making support for startups and established companies looking to grow and optimize operations.",
    category: "Business",
    likes: 167,
    author: "Michael Brown",
    tags: ["strategy", "business", "planning"],
    rating: 4.5,
    premium: true,
  },
  {
    id: 7,
    title: "Social Media Content Creator",
    description:
      "Generate engaging social media posts, captions, and content strategies for various platforms including Instagram, Twitter, and LinkedIn.",
    category: "Marketing",
    likes: 223,
    author: "Jessica Taylor",
    tags: ["social", "content", "engagement"],
    rating: 4.7,
    premium: false,
  },
  {
    id: 8,
    title: "Technical Documentation Writer",
    description:
      "Create clear, comprehensive technical documentation for software projects, APIs, and development processes that teams can easily follow.",
    category: "Development",
    likes: 134,
    author: "Robert Kim",
    tags: ["documentation", "technical", "writing"],
    rating: 4.6,
    premium: false,
  },
]

const categories = ["All", "Writing", "Development", "Marketing", "Analytics", "Design", "Business"]
const sortOptions = [
  { value: "popular", label: "Most Popular" },
  { value: "recent", label: "Most Recent" },
  { value: "rating", label: "Highest Rated" },
  { value: "alphabetical", label: "A-Z" },
]

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [likedPrompts, setLikedPrompts] = useState<number[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    const handleResizeObserverError = (e: ErrorEvent) => {
      if (e.message === "ResizeObserver loop completed with undelivered notifications.") {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
    }

    window.addEventListener("error", handleResizeObserverError)

    return () => {
      window.removeEventListener("error", handleResizeObserverError)
    }
  }, [])

  const filteredAndSortedPrompts = useMemo(() => {
    const filtered = allPrompts.filter((prompt) => {
      const matchesSearch =
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory = selectedCategory === "All" || prompt.category === selectedCategory

      return matchesSearch && matchesCategory
    })

    // Sort prompts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.likes - a.likes
        case "rating":
          return b.rating - a.rating
        case "alphabetical":
          return a.title.localeCompare(b.title)
        case "recent":
        default:
          return b.id - a.id
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, sortBy])

  const toggleLike = (promptId: number) => {
    setLikedPrompts((prev) => (prev.includes(promptId) ? prev.filter((id) => id !== promptId) : [...prev, promptId]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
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
                  className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Home
                </Link>
                <Link
                  href="/explore"
                  className="text-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className={`flex items-center justify-between mb-8 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Explore Prompts</h1>
            <p className="text-muted-foreground">Discover {allPrompts.length} high-quality AI prompts</p>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm" className="hover:scale-105 transition-all duration-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className={`space-y-4 mb-8 ${isLoaded ? "animate-fade-in-up stagger-1" : "opacity-0"}`}>
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search prompts, tags, or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base glass-effect hover:shadow-lg transition-all duration-300 focus:scale-[1.02]"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={`transition-all duration-300 ${selectedCategory === category ? "bg-gradient-to-r from-primary to-secondary animate-pulse-glow" : "glass-effect hover:bg-secondary hover:text-secondary-foreground"} ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Sort Dropdown */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40 glass-effect transition-transform duration-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-effect">
                  {sortOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="hover:bg-secondary hover:text-secondary-foreground"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-border rounded-md glass-effect">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none transition-transform duration-200"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none transition-transform duration-200"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className={`mb-6 ${isLoaded ? "animate-fade-in-up stagger-2" : "opacity-0"}`}>
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedPrompts.length} of {allPrompts.length} prompts
            {searchQuery && ` for "${searchQuery}"`}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Prompts Grid/List */}
        {filteredAndSortedPrompts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50 animate-pulse" />
              <h3 className="text-lg font-medium mb-2">No prompts found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
              }}
              className="transition-all duration-200 glass-effect"
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredAndSortedPrompts.map((prompt, index) => (
              <Card
                key={prompt.id}
                className={`group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 cursor-pointer glass-effect ${
                  viewMode === "list" ? "flex" : ""
                } ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                style={{
                  animationDelay: `${0.1 * (index % 6)}s`,
                  transform: "translateZ(0)", // Force hardware acceleration without scale transforms
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateZ(0) translateY(-8px) scale(1.02)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateZ(0) translateY(0) scale(1)"
                }}
              >
                <CardContent className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <div className={viewMode === "list" ? "flex items-start gap-6" : ""}>
                    <div className={viewMode === "list" ? "flex-1" : ""}>
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs transition-transform duration-200">
                            {prompt.category}
                          </Badge>
                          {prompt.premium && (
                            <Badge
                              variant="default"
                              className="text-xs bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-50 animate-pulse"
                            >
                              Premium
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleLike(prompt.id)
                          }}
                          className="p-1 transition-transform duration-200"
                        >
                          <Heart
                            className={`h-4 w-4 transition-all duration-300 ${
                              likedPrompts.includes(prompt.id)
                                ? "fill-red-500 text-red-500 scale-125"
                                : "text-muted-foreground hover:text-red-500"
                            }`}
                          />
                          <span className="ml-1 text-sm">{prompt.likes}</span>
                        </Button>
                      </div>

                      {/* Content */}
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                        {prompt.title}
                      </h3>
                      <p
                        className={`text-sm text-muted-foreground mb-4 ${
                          viewMode === "grid" ? "line-clamp-2" : "line-clamp-1"
                        }`}
                      >
                        {prompt.description}
                      </p>

                      {/* Tags */}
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

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">by {prompt.author}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 transition-transform duration-200" />
                          <span className="text-xs text-muted-foreground">{prompt.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
