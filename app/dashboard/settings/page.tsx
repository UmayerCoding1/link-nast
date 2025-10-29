"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Save, LogOut, Trash2, Bell, Lock, User } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    name: "John Doe",
    email: "john@example.com",
    username: "johndoe",
    bio: "Creator | Designer | Developer",
    notifications: true,
    emailUpdates: false,
    publicProfile: true,
  })

  const handleSave = () => {
    // Mock save
    alert("Settings saved!")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Profile Settings */}
        <Card className="p-6 mb-6 border-border/50 bg-card/50 backdrop-blur">
          <div className="flex items-center gap-4 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Profile Information</h3>
          </div>

          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="transition-smooth"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <Input
                  value={settings.username}
                  onChange={(e) => setSettings({ ...settings, username: e.target.value })}
                  className="transition-smooth"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="transition-smooth"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <Input
                value={settings.bio}
                onChange={(e) => setSettings({ ...settings, bio: e.target.value })}
                className="transition-smooth"
              />
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-6 mb-6 border-border/50 bg-card/50 backdrop-blur">
          <div className="flex items-center gap-4 mb-6">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Notifications</h3>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3 p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-smooth cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                className="rounded"
              />
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Get notified about new clicks and engagement</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-smooth cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailUpdates}
                onChange={(e) => setSettings({ ...settings, emailUpdates: e.target.checked })}
                className="rounded"
              />
              <div>
                <p className="font-medium">Email Updates</p>
                <p className="text-sm text-muted-foreground">Receive weekly analytics reports</p>
              </div>
            </label>
          </div>
        </Card>

        {/* Privacy Settings */}
        <Card className="p-6 mb-6 border-border/50 bg-card/50 backdrop-blur">
          <div className="flex items-center gap-4 mb-6">
            <Lock className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Privacy & Security</h3>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3 p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-smooth cursor-pointer">
              <input
                type="checkbox"
                checked={settings.publicProfile}
                onChange={(e) => setSettings({ ...settings, publicProfile: e.target.checked })}
                className="rounded"
              />
              <div>
                <p className="font-medium">Public Profile</p>
                <p className="text-sm text-muted-foreground">Allow others to see your profile</p>
              </div>
            </label>

            <Button variant="outline" className="w-full transition-smooth bg-transparent">
              Change Password
            </Button>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 border-destructive/50 bg-destructive/5 backdrop-blur">
          <h3 className="font-semibold text-lg mb-6 text-destructive">Danger Zone</h3>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full transition-smooth text-destructive hover:text-destructive bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
            <Button
              variant="outline"
              className="w-full transition-smooth text-destructive hover:text-destructive bg-transparent"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Account
            </Button>
          </div>
        </Card>

        {/* Save Button */}
        <div className="mt-8 flex justify-end">
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-smooth"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
