// @ts-nocheck
import { useState, useRef } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/lib/auth-context";
import { useReferrer } from "@/hooks/useReferrer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Edit3,
  Save,
  X,
  Shield,
  Hash,
  Sparkles,
  Camera,
  Upload,
  UserCheck,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { data: referrer } = useReferrer();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
  });

  const updateMutation = useMutation({
    mutationFn: async (data: { full_name: string; phone: string }) => {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: data.full_name,
          phone: data.phone,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user?.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast({
        title: "Profile updated!",
        description: "Your profile has been successfully updated.",
      });
      setIsEditing(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}/avatar.${fileExt}`;

      // Upload image to storage
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("avatars").getPublicUrl(fileName);

      // Update profile with avatar URL
      const { error: updateError } = await supabase
        .from("profiles")
        .update({
          avatar_url: `${publicUrl}?t=${Date.now()}`,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (updateError) throw updateError;

      queryClient.invalidateQueries({ queryKey: ["profile"] });

      toast({ 
        description: "Your profile picture has been updated.",
      });
    } catch (error: any) {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = () => {
    setFormData({
      full_name: profile?.full_name || "",
      phone: profile?.phone || "",
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      full_name: profile?.full_name || "",
      phone: profile?.phone || "",
    });
  };

  const handleSave = () => {
    updateMutation.mutate(formData);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-4 max-w-lg mx-auto lg:max-w-none animate-fade-in">
        {/* Profile Header */}
        <div className="relative bg-gradient-to-br from-[#003eb3] via-[#008cff] to-[#003eb3] rounded-3xl p-5 overflow-hidden shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            {/* Avatar with upload */}
            <div className="relative group">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center border-2 border-primary-foreground/30 shadow-lg overflow-hidden">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-3xl md:text-4xl font-bold font-display">
                    {profile?.full_name?.charAt(0)?.toUpperCase() ||
                      profile?.email?.charAt(0)?.toUpperCase() ||
                      "U"}
                  </span>
                )}
              </div>
              {/* Upload overlay */}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                {uploading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Camera className="w-6 h-6 text-white" />
                )}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="text-center md:text-left flex-1">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                <Sparkles className="w-4 h-4 text-accent animate-pulse" />
                <span className="text-lg font-medium text-primary-foreground/80">
                  Member Profile
                </span>
              </div>
              <h1 className="font-display text-xl md:text-2xl lg:text-3xl font-bold">
                {profile?.full_name || "Update Your Name"}
              </h1>
              <p className="text-primary-foreground/80 mt-1 text-lg md:text-base">
                {profile?.email}
              </p>
              <p className="text-primary-foreground/60 text-xs mt-1">
                Tap on photo to change profile picture
              </p>
            </div>
            <div className="w-full md:w-auto">
              {!isEditing ? (
                <Button
                  onClick={handleEdit}
                  variant="glass"
                  className="gap-2 w-full md:w-auto"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2 w-full md:w-auto">
                  <Button
                    onClick={handleCancel}
                    variant="glass"
                    className="gap-2 flex-1 md:flex-none"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    variant="hero"
                    className="gap-2 flex-1 md:flex-none"
                    disabled={updateMutation.isPending}
                  >
                    <Save className="w-4 h-4" />
                    {updateMutation.isPending ? "Saving..." : "Save"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Personal Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="font-display flex items-center gap-2 text-lg">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6 pt-0 md:pt-0">
              <div className="space-y-2">
                <Label
                  htmlFor="full_name"
                  className="text-xs md:text-lg font-medium text-muted-foreground"
                >
                  Full Name
                </Label>
                {isEditing ? (
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="h-11 md:h-12"
                  />
                ) : (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                    <User className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                    <span className="font-medium text-lg md:text-base">
                      {profile?.full_name || "Not set"}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="text-xs md:text-lg font-medium text-muted-foreground"
                >
                  Phone Number
                </Label>
                {isEditing ? (
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Enter your phone number"
                    className="h-11 md:h-12"
                  />
                ) : (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                    <span className="font-medium text-lg md:text-base">
                      {profile?.phone || "Not set"}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs md:text-lg font-medium text-muted-foreground">
                  Email Address
                </Label>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <span className="font-medium text-lg md:text-base truncate flex-1">
                    {profile?.email}
                  </span>
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <p className="text-[10px] md:text-xs text-muted-foreground">
                  Email cannot be changed
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="font-display flex items-center gap-2 text-lg">
                <Shield className="w-5 h-5 text-primary" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6 pt-0 md:pt-0">
              <div className="space-y-2">
                <Label className="text-xs md:text-lg font-medium text-muted-foreground">
                  Referral Code
                </Label>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
                  <Hash className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  <span className="font-mono font-bold text-primary text-base md:text-lg">
                    {profile?.username}
                  </span>
                </div>
                <p className="text-[10px] md:text-xs text-muted-foreground">
                  Share this code to earn referral bonuses
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs md:text-lg font-medium text-muted-foreground">
                  Member Since
                </Label>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <Calendar className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <span className="font-medium text-lg md:text-base">
                    {profile?.created_at
                      ? new Date(profile.created_at).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )
                      : "N/A"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs md:text-lg font-medium text-muted-foreground">
                  Last Updated
                </Label>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <Calendar className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <span className="font-medium text-lg md:text-base">
                    {profile?.updated_at
                      ? new Date(profile.updated_at).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )
                      : "N/A"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs md:text-lg font-medium text-muted-foreground">
                  Referred By
                </Label>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-accent/10 border border-accent/20">
                  <UserCheck className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  <span className="font-medium text-foreground text-lg md:text-base">
                    {referrer
                      ? referrer.full_name || referrer.email
                      : "Direct Registration"}
                  </span>
                </div>
              </div>
              <div>
                <button
                  onClick={handleSignOut}
                  className="flex gap-2 items-center justify-end bg-red-500 p-3 rounded-lg text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                >
                  Logout <LogOut className="w-5 h-5" />
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
