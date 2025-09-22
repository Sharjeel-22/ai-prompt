"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Plus, X, Upload, Eye, Send, Sparkles, Star } from "lucide-react"
import Link from "next/link"

const categories = ["Writing", "Development", "Marketing", "Analytics", "Design", "Business"]

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    prompt: "",
    tags: [] as string[],
    isPremium: false,
    allowCommercialUse: true,
  })
  const [newTag, setNewTag] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim()) && formData.tags.length < 5) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }))
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Submitting prompt:", formData)
    setIsSubmitting(false)

    // Reset form or redirect
    alert("Prompt submitted successfully! It will be reviewed and published soon.")
  }

  const isFormValid = formData.title && formData.description && formData.category && formData.prompt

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
                  className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-105"
                >
                  Your Bank
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/explore">
                <Button
                  variant="outline"
                  size="sm"
                  className="hover:scale-105 transition-all duration-200 glass-effect bg-transparent"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Explore
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className={`text-center mb-8 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Submit Your Prompt</h1>
          <p className="text-muted-foreground">
            Share your AI prompt with the community and help others unlock AI's potential
          </p>
        </div>

        {/* Guidelines Card */}
        <Card
          className={`mb-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 glass-effect hover:shadow-xl transition-all duration-300 ${isLoaded ? "animate-fade-in-up stagger-1" : "opacity-0"}`}
        >
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-secondary" />
              Submission Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Ensure your prompt is original and provides clear value to users</p>
            <p>• Include detailed descriptions and relevant tags for better discoverability</p>
            <p>• Test your prompt thoroughly before submission</p>
            <p>• Follow our community guidelines and respect intellectual property</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card
              className={`glass-effect hover:shadow-xl transition-all duration-300 ${isLoaded ? "animate-fade-in-up stagger-2" : "opacity-0"}`}
            >
              <CardHeader>
                <CardTitle>Prompt Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Title */}
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      placeholder="Enter a descriptive title for your prompt"
                      value={formData.title}
                      onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                      required
                      className="glass-effect hover:shadow-lg transition-all duration-300 focus:scale-[1.02]"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what your prompt does and how it helps users"
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      required
                      className="glass-effect hover:shadow-lg transition-all duration-300 focus:scale-[1.02]"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger className="glass-effect hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent className="glass-effect">
                        {categories.map((category) => (
                          <SelectItem
                            key={category}
                            value={category}
                            className="hover:bg-secondary hover:text-secondary-foreground"
                          >
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Prompt Content */}
                  <div className="space-y-2">
                    <Label htmlFor="prompt">Prompt Content *</Label>
                    <Textarea
                      id="prompt"
                      placeholder="Enter your complete prompt here..."
                      value={formData.prompt}
                      onChange={(e) => setFormData((prev) => ({ ...prev, prompt: e.target.value }))}
                      rows={8}
                      required
                      className="glass-effect hover:shadow-lg transition-all duration-300 focus:scale-[1.02]"
                    />
                    <p className="text-xs text-muted-foreground">{formData.prompt.length} characters</p>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <Label>Tags (up to 5)</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a tag"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                        disabled={formData.tags.length >= 5}
                        className="glass-effect hover:shadow-lg transition-all duration-300 focus:scale-[1.02]"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleAddTag}
                        disabled={!newTag.trim() || formData.tags.length >= 5}
                        className="hover:scale-105 transition-all duration-200 glass-effect hover:bg-secondary hover:text-secondary-foreground"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.tags.map((tag, index) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className={`flex items-center gap-1 hover:scale-110 transition-transform duration-200 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}
                            style={{ animationDelay: `${0.1 * index}s` }}
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              className="ml-1 hover:text-destructive transition-colors duration-200"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Options */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="premium"
                        checked={formData.isPremium}
                        onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isPremium: !!checked }))}
                        className="hover:scale-110 transition-transform duration-200"
                      />
                      <Label htmlFor="premium" className="text-sm">
                        Mark as Premium (requires subscription to access)
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="commercial"
                        checked={formData.allowCommercialUse}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({ ...prev, allowCommercialUse: !!checked }))
                        }
                        className="hover:scale-110 transition-transform duration-200"
                      />
                      <Label htmlFor="commercial" className="text-sm">
                        Allow commercial use
                      </Label>
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowPreview(!showPreview)}
                      disabled={!isFormValid}
                      className="hover:scale-105 transition-all duration-200 glass-effect hover:bg-secondary hover:text-secondary-foreground"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {showPreview ? "Hide Preview" : "Preview"}
                    </Button>
                    <Button
                      type="submit"
                      disabled={!isFormValid || isSubmitting}
                      className="flex-1 hover:scale-105 transition-all duration-300 bg-gradient-to-r from-primary to-secondary hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Upload className="h-4 w-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Submit Prompt
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tips Card */}
            <Card
              className={`glass-effect hover:shadow-xl transition-all duration-300 ${isLoaded ? "animate-fade-in-up stagger-3" : "opacity-0"}`}
            >
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Tips for Success
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="hover:scale-105 transition-transform duration-200 p-2 rounded glass-effect">
                  <h4 className="font-medium text-foreground mb-1">Clear Title</h4>
                  <p>Use descriptive titles that explain what your prompt does</p>
                </div>
                <div className="hover:scale-105 transition-transform duration-200 p-2 rounded glass-effect">
                  <h4 className="font-medium text-foreground mb-1">Detailed Description</h4>
                  <p>Explain the use case and expected outcomes</p>
                </div>
                <div className="hover:scale-105 transition-transform duration-200 p-2 rounded glass-effect">
                  <h4 className="font-medium text-foreground mb-1">Relevant Tags</h4>
                  <p>Add tags that help users discover your prompt</p>
                </div>
                <div className="hover:scale-105 transition-transform duration-200 p-2 rounded glass-effect">
                  <h4 className="font-medium text-foreground mb-1">Test First</h4>
                  <p>Make sure your prompt works as expected</p>
                </div>
              </CardContent>
            </Card>

            {/* Preview Card */}
            {showPreview && isFormValid && (
              <Card
                className={`glass-effect hover:shadow-xl transition-all duration-500 ${showPreview ? "animate-fade-in-up" : ""}`}
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Eye className="h-5 w-5 text-secondary" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <Badge variant="secondary" className="text-xs hover:scale-110 transition-transform duration-200">
                        {formData.category}
                      </Badge>
                      {formData.isPremium && (
                        <Badge
                          variant="default"
                          className="text-xs bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-50 animate-pulse"
                        >
                          Premium
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-semibold text-foreground">{formData.title}</h3>
                    <p className="text-sm text-muted-foreground">{formData.description}</p>

                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {formData.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="text-xs text-muted-foreground">by You • Just now</div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
