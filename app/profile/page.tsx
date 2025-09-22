"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Settings, Heart, Upload, Crown, ArrowLeft, Camera, Mail, Calendar, MapPin, Trophy } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    bio: "AI enthusiast and prompt engineer. Love creating innovative prompts for creative workflows.",
    location: "San Francisco, CA",
    website: "https://alexjohnson.dev",
    joinDate: "March 2024",
  })

  const stats = {
    promptsCreated: 47,
    totalLikes: 1284,
    followers: 892,
    following: 156,
  }

  const achievements = [
    { name: "First Prompt", icon: Upload, color: "bg-blue-500" },
    { name: "100 Likes", icon: Heart, color: "bg-red-500" },
    { name: "Top Creator", icon: Crown, color: "bg-yellow-500" },
    { name: "Community Favorite", icon: Trophy, color: "bg-purple-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
              <span className="text-slate-600 hover:text-slate-900 transition-colors duration-200">
                Back to PromptBank
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg animate-glow">
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-slate-900">Profile</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Profile Header */}
        <Card className="backdrop-blur-xl bg-white/80 border-white/20 shadow-2xl shadow-indigo-500/10 mb-8 animate-slide-up">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="relative group">
                <Avatar className="w-24 h-24 ring-4 ring-white shadow-xl">
                  <AvatarImage src="/professional-headshot.png" />
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-2xl font-bold">
                    AJ
                  </AvatarFallback>
                </Avatar>
                <button className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{profile.name}</h1>
                    <p className="text-slate-600 mb-3">{profile.bio}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {profile.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {profile.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {profile.joinDate}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    className="bg-white/50 border-slate-200 hover:bg-white/70 transition-all duration-300"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {isEditing ? "Cancel" : "Edit Profile"}
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/70 transition-all duration-300">
                    <div className="text-2xl font-bold text-slate-900">{stats.promptsCreated}</div>
                    <div className="text-sm text-slate-600">Prompts</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/70 transition-all duration-300">
                    <div className="text-2xl font-bold text-slate-900">{stats.totalLikes}</div>
                    <div className="text-sm text-slate-600">Likes</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/70 transition-all duration-300">
                    <div className="text-2xl font-bold text-slate-900">{stats.followers}</div>
                    <div className="text-sm text-slate-600">Followers</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/70 transition-all duration-300">
                    <div className="text-2xl font-bold text-slate-900">{stats.following}</div>
                    <div className="text-sm text-slate-600">Following</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="backdrop-blur-xl bg-white/80 border-white/20 shadow-2xl shadow-purple-500/10 mb-8 animate-slide-up-delayed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement.name}
                  className="flex flex-col items-center p-4 bg-white/50 rounded-xl backdrop-blur-sm hover:bg-white/70 transition-all duration-300 hover:scale-105 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`p-3 ${achievement.color} rounded-full mb-2 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-slate-700 text-center">{achievement.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="prompts" className="animate-slide-up-delayed-2">
          <TabsList className="grid w-full grid-cols-3 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="prompts" className="data-[state=active]:bg-white/80">
              My Prompts
            </TabsTrigger>
            <TabsTrigger value="liked" className="data-[state=active]:bg-white/80">
              Liked
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-white/80">
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prompts" className="mt-6">
            <Card className="backdrop-blur-xl bg-white/80 border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle>Your Prompts</CardTitle>
                <CardDescription>Prompts you've created and shared</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-slate-500">
                  <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No prompts created yet</p>
                  <Link href="/submit">
                    <Button className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                      Create Your First Prompt
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="liked" className="mt-6">
            <Card className="backdrop-blur-xl bg-white/80 border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle>Liked Prompts</CardTitle>
                <CardDescription>Prompts you've liked and saved</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-slate-500">
                  <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No liked prompts yet</p>
                  <Link href="/explore">
                    <Button variant="outline" className="mt-4 bg-transparent">
                      Explore Prompts
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card className="backdrop-blur-xl bg-white/80 border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Update your profile information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                        className="bg-white/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        value={profile.bio}
                        onChange={(e) => setProfile((prev) => ({ ...prev, bio: e.target.value }))}
                        className="bg-white/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => setProfile((prev) => ({ ...prev, location: e.target.value }))}
                        className="bg-white/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={profile.website}
                        onChange={(e) => setProfile((prev) => ({ ...prev, website: e.target.value }))}
                        className="bg-white/50"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setIsEditing(false)}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                      >
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                      <span className="text-slate-700">Email Notifications</span>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                      <span className="text-slate-700">Privacy Settings</span>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                      <span className="text-slate-700">Account Security</span>
                      <Button variant="outline" size="sm">
                        Update
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
