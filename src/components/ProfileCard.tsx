import { ProfileData } from "@/store/profileStore";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ContactList from "@/components/ContactList";
import { User, Globe, MapPin, Building } from "lucide-react";

interface ProfileCardProps {
  profile: ProfileData;
}

const ProfileCard = ({ profile }: ProfileCardProps) => {
  const getInitials = (name?: string) => {
    if (!name) return "UN";
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Profile Card */}
      <div className="lg:col-span-2">
        <Card className="overflow-hidden">
          <CardHeader className="text-center space-y-6 pb-8">
            {/* Profile Avatar */}
            <div className="flex justify-center">
              <Avatar className="w-32 h-32 ring-4 ring-white/20">
                <AvatarImage
                  src={profile.profileImage}
                  alt={profile.name || "Profile"}
                  className="object-cover"
                />
                <AvatarFallback className="text-2xl font-bold bg-white/10 text-white">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Name and Basic Info */}
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white">
                {profile.name || "Unknown User"}
              </h2>

              {profile.description && (
                <p className="text-white/80 text-lg max-w-md mx-auto">
                  {profile.description}
                </p>
              )}

              {/* WebID Display */}
              <div className="flex items-center justify-center space-x-2 text-white/60">
                <Globe className="w-4 h-4" />
                <span className="text-sm font-mono break-all">
                  {profile.webid}
                </span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Additional Info */}
            {(profile.organization || profile.location) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.organization && (
                  <div className="flex items-center space-x-3 p-4 rounded-xl glass">
                    <Building className="w-5 h-5 text-white/80" />
                    <div>
                      <p className="text-sm text-white/60">Organization</p>
                      <p className="text-white font-medium">
                        {profile.organization}
                      </p>
                    </div>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-center space-x-3 p-4 rounded-xl glass">
                    <MapPin className="w-5 h-5 text-white/80" />
                    <div>
                      <p className="text-sm text-white/60">Location</p>
                      <p className="text-white font-medium">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Contacts Section */}
            {profile.contacts.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Contact Information</span>
                </h3>
                <ContactList contacts={profile.contacts} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Profile Stats */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-white">Profile Stats</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/80">Contacts</span>
              <span className="text-white font-bold">
                {profile.contacts.length}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-white/80">Profile Image</span>
              <span className="text-white font-bold">
                {profile.profileImage ? "✓" : "✗"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-white/80">Description</span>
              <span className="text-white font-bold">
                {profile.description ? "✓" : "✗"}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* WebID Info */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-white">About WebID</h3>
          </CardHeader>
          <CardContent>
            <p className="text-white/80 text-sm leading-relaxed">
              A WebID is a unique identifier for a person or entity on the Solid
              web. It provides machine-readable information about the user while
              maintaining privacy and control over personal data.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfileCard;
