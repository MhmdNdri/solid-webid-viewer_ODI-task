import { ProfileData } from "@/store/profileStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ContactList from "@/components/ContactList";
import {
  User,
  Globe,
  MapPin,
  Building,
  Calendar,
  FileText,
  Languages,
  Users,
  Mail,
} from "lucide-react";

interface ComprehensiveProfileCardProps {
  profile: ProfileData;
}

const ComprehensiveProfileCard = ({
  profile,
}: ComprehensiveProfileCardProps) => {
  const getInitials = (name?: string) => {
    if (!name) return "UN";
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toLocaleDateString();
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card className="overflow-hidden">
          <CardHeader className="text-center space-y-6 pb-8">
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

            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white">
                {profile.name || "Unknown User"}
              </h2>

              {profile.description && (
                <p className="text-white/80 text-lg max-w-md mx-auto">
                  {profile.description}
                </p>
              )}

              <div className="flex items-center justify-center space-x-2 text-white/60">
                <Globe className="w-4 h-4" />
                <span className="text-sm font-mono break-all">
                  {profile.webid}
                </span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {(profile.workInfo?.organization ||
              profile.workInfo?.role ||
              profile.workInfo?.workplace) && (
              <Card className="bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Building className="w-5 h-5" />
                    <span>Work Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {profile.workInfo?.organization && (
                    <div>
                      <p className="text-sm text-white/60">Organization</p>
                      <p className="text-white font-medium">
                        {profile.workInfo.organization}
                      </p>
                    </div>
                  )}
                  {profile.workInfo?.role && (
                    <div>
                      <p className="text-sm text-white/60">Role</p>
                      <p className="text-white font-medium">
                        {profile.workInfo.role}
                      </p>
                    </div>
                  )}
                  {profile.workInfo?.workplace && (
                    <div>
                      <p className="text-sm text-white/60">Workplace</p>
                      <a
                        href={profile.workInfo.workplace}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/80 hover:text-white underline"
                      >
                        {profile.workInfo.workplace}
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {(profile.personalInfo?.birthday ||
              profile.personalInfo?.location ||
              profile.personalInfo?.note) && (
              <Card className="bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <User className="w-5 h-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {profile.personalInfo?.birthday && (
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-white/80" />
                      <div>
                        <p className="text-sm text-white/60">Birthday</p>
                        <p className="text-white font-medium">
                          {formatDate(profile.personalInfo.birthday)}
                        </p>
                      </div>
                    </div>
                  )}
                  {profile.personalInfo?.location && (
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-white/80" />
                      <div>
                        <p className="text-sm text-white/60">Location</p>
                        <p className="text-white font-medium">
                          {profile.personalInfo.location}
                        </p>
                      </div>
                    </div>
                  )}
                  {profile.personalInfo?.note && (
                    <div className="flex items-start space-x-3">
                      <FileText className="w-4 h-4 text-white/80 mt-1" />
                      <div>
                        <p className="text-sm text-white/60">Note</p>
                        <p className="text-white/80 text-sm leading-relaxed">
                          {profile.personalInfo.note}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {profile.personalInfo?.interests &&
              profile.personalInfo.interests.length > 0 && (
                <Card className="bg-white/5">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <Users className="w-5 h-5" />
                      <span>Interests</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.personalInfo.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm text-white"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

            {/* All Contacts */}
            {profile.contacts.length > 0 && (
              <Card className="bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Mail className="w-5 h-5" />
                    <span>Contact Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ContactList contacts={profile.contacts} />
                </CardContent>
              </Card>
            )}

            {/* Languages - moved to the end */}
            {profile.languages && profile.languages.length > 0 && (
              <Card className="bg-white/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Languages className="w-5 h-5" />
                    <span>Languages</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map((lang, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/10 rounded-full text-sm text-white"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-white">
              Profile Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/80">Total Contacts</span>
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
              <span className="text-white/80">Organization</span>
              <span className="text-white font-bold">
                {profile.workInfo?.organization ? "✓" : "✗"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-white/80">Birthday</span>
              <span className="text-white font-bold">
                {profile.personalInfo?.birthday ? "✓" : "✗"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-white/80">Languages</span>
              <span className="text-white font-bold">
                {profile.languages?.length || 0}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* WebID Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-white">
              About WebID
            </CardTitle>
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

export default ComprehensiveProfileCard;
