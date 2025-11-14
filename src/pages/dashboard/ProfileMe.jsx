import React, { useState } from "react";
import {
  Camera,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Award,
  Link2,
  Settings,
  LogOut,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfileMe() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alexandra Morgan",
    title: "Senior Product Designer",
    location: "San Francisco, CA",
    bio: "Creative designer with 5+ years of experience in digital products and UX/UI design.",
    email: "alexandra.morgan@example.com",
    phone: "+1 (555) 123-4567",
    joinDate: "Joined January 2022",
    website: "www.alexandramorgan.com",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  });

  const [editData, setEditData] = useState(profile);

  const handleSave = () => {
    setProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profile);
    setIsEditing(false);
  };

  const stats = [
    { label: "Projects", value: "24" },
    { label: "Connections", value: "1.2K" },
    { label: "Achievements", value: "18" },
  ];

  const achievements = [
    {
      icon: "🏆",
      title: "Rising Star",
      description: "Top performer of the month",
    },
    {
      icon: "⭐",
      title: "Excellence",
      description: "Consistent quality delivery",
    },
    { icon: "🎯", title: "Goal Master", description: "100% quarterly targets" },
  ];

  const skills = [
    "UI/UX Design",
    "Figma",
    "React",
    "JavaScript",
    "Product Strategy",
    "Wireframing",
    "Prototyping",
    "User Research",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header Banner */}
      <div className="relative h-48 bg-gradient-to-r from-primary via-primary/80 to-primary/60">
        <div className="absolute inset-0 opacity-10 bg-black"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Card */}
        <div className="relative -mt-32 mb-8">
          <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
            <div className="px-6 sm:px-8 py-8">
              {/* Profile Header with Image */}
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end mb-8">
                {/* Avatar */}
                <div className="relative group">
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-32 h-32 rounded-xl object-cover border-4 border-card shadow-lg"
                  />
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full shadow-lg transition-all">
                      <Camera size={20} />
                    </button>
                  )}
                </div>

                {/* Profile Info */}
                <div className="flex-1 w-full">
                  {isEditing ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                        className="text-2xl font-bold bg-muted rounded-lg px-4 py-2 w-full text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <input
                        type="text"
                        value={editData.title}
                        onChange={(e) =>
                          setEditData({ ...editData, title: e.target.value })
                        }
                        className="text-lg text-primary font-semibold bg-muted rounded-lg px-4 py-2 w-full border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  ) : (
                    <div>
                      <h1 className="text-3xl font-bold text-foreground">
                        {profile.name}
                      </h1>
                      <p className="text-lg text-primary font-semibold mt-1">
                        {profile.title}
                      </p>
                    </div>
                  )}

                  {/* Location and Join Date */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      <span>{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-primary" />
                      <span>{profile.joinDate}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 w-full sm:w-auto">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <Save size={18} />
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex-1 sm:flex-none bg-secondary hover:bg-secondary/80 text-secondary-foreground px-6 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <X size={18} />
                      </button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={() => setIsEditing(true)}
                        className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Edit2 className="h-4 w-4" />
                        Edit Profile
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Bio Section */}
              <div className="mb-8 pb-8 border-b border-border">
                {isEditing ? (
                  <textarea
                    value={editData.bio}
                    onChange={(e) =>
                      setEditData({ ...editData, bio: e.target.value })
                    }
                    className="w-full bg-muted rounded-lg px-4 py-3 text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border"
                    rows="3"
                  />
                ) : (
                  <p className="text-foreground/80 leading-relaxed">
                    {profile.bio}
                  </p>
                )}
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-all cursor-pointer border border-border">
                  <Mail size={20} className="text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-semibold text-foreground">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-all cursor-pointer border border-border">
                  <Phone size={20} className="text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-semibold text-foreground">
                      {profile.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-all cursor-pointer border border-border">
                  <Link2 size={20} className="text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Website</p>
                    <p className="text-sm font-semibold text-foreground">
                      {profile.website}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-card rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-all border border-border"
            >
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="bg-card rounded-2xl shadow-md p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Briefcase size={24} className="text-primary" />
            Skills & Expertise
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-secondary/30 border border-secondary text-foreground rounded-full text-sm font-semibold hover:bg-secondary/50 transition-all cursor-pointer"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-card rounded-2xl shadow-md p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Award size={24} className="text-primary" />
            Achievements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className="bg-muted rounded-xl p-6 text-center hover:shadow-lg transition-all border border-border"
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h3 className="font-bold text-foreground mb-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <div className="flex justify-center mb-12">
          <button className="flex items-center gap-2 px-6 py-3 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg font-semibold transition-all">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
