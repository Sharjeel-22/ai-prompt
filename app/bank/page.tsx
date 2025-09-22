"use client"

import React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Star, User, Plus, ArrowLeft, Bookmark, Download, Share2, Trash2 } from "lucide-react"
import Link from "next/link"

// Mock data for user's saved prompts
const savedPrompts = [
  {
    id: 1,
    title: "Creative Writing Assistant",
    description: "Generate compelling stories and narratives with this versatile writing prompt",
    category: "Writing",
    likes: 234,
    author: "Sarah Chen",
    tags: ["creative", "storytelling", "fiction"],
    rating: 4.8,
    savedAt: "2024-01-15",
    used: true,
  },
  {
    id: 3,
    title: "Marketing Copy Generator",
    description: "Create persuasive marketing content that converts visitors into customers",
    category: "Marketing",
    likes: 156,
    author: "Emma Rodriguez",
    tags: ["marketing", "copywriting", "conversion"],
    rating: 4.7,
    savedAt: "2024-01-12",
    used: false,
  },
  {
    id: 5,
    title: "UI/UX Design Consultant",
    description: "Get expert design feedback and suggestions for improving user interfaces",
    category: "Design",
    likes: 198,
    author: "Lisa Wang",
    tags: ["design", "ui", "ux", "feedback"],
    rating: 4.8,
    savedAt: "2024-01-10",
    used: true,
  },
]

// Mock data for user's liked prompts
const likedPrompts = [
  {
    id: 2,
    title: "Code Review Expert",
    description: "Comprehensive code analysis and improvement suggestions for any programming language",
    category: "Development",
    likes: 189,
    author: "Alex Kumar",
    tags: ["coding", "review", "optimization"],
    rating: 4.9,
    likedAt: "2024-01-14",
  },
  {
    id: 4,
    title: "Data Analysis Helper",
    description: "Transform raw data into actionable insights with structured analysis prompts",
    category: "Analytics",
    likes: 142,
    author: "David Park",
    tags: ["data", "analysis", "insights"],
    rating: 4.6,
    likedAt: "2024-01-11",
  },
  {
    id: 7,
    title: "Social Media Content Creator",
    description: "Generate engaging social media posts, captions, and content strategies",
    category: "Marketing",
    likes: 223,
    author: "Jessica Taylor",
    tags: ["social", "content", "engagement"],
    rating: 4.7,
    likedAt: "2024-01-09",
  },
]

export default function BankPage() {
  const [activeTab, setActiveTab] = useState("saved")
  const [isLoaded, setIsLoaded] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleRemoveFromSaved = (promptId: number) => {
    // In a real app, this would update the backend
    console.log("Removing prompt from saved:", promptId)
  }

  const handleUnlike = (promptId: number) => {
    // In a real app, this would update the backend
    console.log("Unliking prompt:", promptId)
  }

  const handleShare = (promptId: number) => {
    // In a real app, this would open a share dialog
    console.log("Sharing prompt:", promptId)
  }

  const handleDownload = (promptId: number) => {
    // In a real app, this would download the prompt
    console.log("Downloading prompt:", promptId)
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
                  className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Explore
                </Link>
                <Link
                  href="/bank"
                  className="text-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Your Prompt Bank</h1>
            <p className="text-muted-foreground">Manage your saved and liked prompts</p>
          </div>
          <Link href="/explore">
            <Button
              variant="outline"
              className="hover:scale-105 transition-all duration-200 glass-effect bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Explore
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { title: "Saved Prompts", value: savedPrompts.length, icon: Bookmark, color: "primary" },
            { title: "Liked Prompts", value: likedPrompts.length, icon: Heart, color: "red-500" },
            {
              title: "Used This Month",
              value: savedPrompts.filter((p) => p.used).length,
              icon: Star,
              color: "green-500",
            },
          ].map((stat, index) => (
            <Card
              key={stat.title}
              className={`glass-effect hover:shadow-xl hover:scale-105 transition-all duration-300 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`p-3 bg-${stat.color}/10 rounded-full animate-pulse`}>
                    {React.createElement(stat.icon, { className: `h-6 w-6 text-${stat.color}` })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList
            className={`grid w-full grid-cols-2 max-w-md glass-effect ${isLoaded ? "animate-fade-in-up stagger-3" : "opacity-0"}`}
          >
            <TabsTrigger
              value="saved"
              className="flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <Bookmark className="h-4 w-4" />
              Saved ({savedPrompts.length})
            </TabsTrigger>
            <TabsTrigger
              value="liked"
              className="flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <Heart className="h-4 w-4" />
              Liked ({likedPrompts.length})
            </TabsTrigger>
          </TabsList>

          {/* Saved Prompts Tab */}
          <TabsContent value="saved" className="space-y-6">
            {savedPrompts.length === 0 ? (
              <div className="text-center py-12">
                <Bookmark className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50 animate-pulse" />
                <h3 className="text-lg font-medium text-foreground mb-2">No saved prompts yet</h3>
                <p className="text-muted-foreground mb-4">Start exploring and save prompts to your bank</p>
                <Link href="/explore">
                  <Button className="hover:scale-105 transition-all duration-200 bg-gradient-to-r from-primary to-secondary">
                    Explore Prompts
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedPrompts.map((prompt, index) => (
                  <Card
                    key={prompt.id}
                    className={`group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 glass-effect ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="text-xs hover:scale-110 transition-transform duration-200"
                          >
                            {prompt.category}
                          </Badge>
                          {prompt.used && (
                            <Badge variant="outline" className="text-xs text-green-600 border-green-600 animate-pulse">
                              Used
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShare(prompt.id)}
                            className="p-1 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-125"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownload(prompt.id)}
                            className="p-1 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-125"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveFromSaved(prompt.id)}
                            className="p-1 opacity-0 group-hover:opacity-100 transition-all duration-300 text-red-500 hover:text-red-600 hover:scale-125"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                        {prompt.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{prompt.description}</p>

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
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>by {prompt.author}</span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 group-hover:scale-125 transition-transform duration-200" />
                            <span>{prompt.rating}</span>
                          </div>
                          <span>Saved {new Date(prompt.savedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Liked Prompts Tab */}
          <TabsContent value="liked" className="space-y-6">
            {likedPrompts.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50 animate-pulse" />
                <h3 className="text-lg font-medium text-foreground mb-2">No liked prompts yet</h3>
                <p className="text-muted-foreground mb-4">Like prompts to keep track of your favorites</p>
                <Link href="/explore">
                  <Button className="hover:scale-105 transition-all duration-200 bg-gradient-to-r from-primary to-secondary">
                    Explore Prompts
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {likedPrompts.map((prompt, index) => (
                  <Card
                    key={prompt.id}
                    className={`group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 glass-effect ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.1 * index}s` }}
                  >
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <Badge
                          variant="secondary"
                          className="text-xs hover:scale-110 transition-transform duration-200"
                        >
                          {prompt.category}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShare(prompt.id)}
                            className="p-1 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-125"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleUnlike(prompt.id)}
                            className="p-1 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-125"
                          >
                            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                          </Button>
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                        {prompt.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{prompt.description}</p>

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
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>by {prompt.author}</span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 group-hover:scale-125 transition-transform duration-200" />
                            <span>{prompt.rating}</span>
                          </div>
                          <span>Liked {new Date(prompt.likedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
