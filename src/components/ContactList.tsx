import { Contact } from "@/store/profileStore";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  Globe,
  Github,
  Twitter,
  Linkedin,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

interface ContactListProps {
  contacts: Contact[];
}

const ContactList = ({ contacts }: ContactListProps) => {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const getContactIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "email":
        return <Mail className="w-4 h-4" />;
      case "phone":
        return <Phone className="w-4 h-4" />;
      case "website":
        return <Globe className="w-4 h-4" />;
      case "github":
        return <Github className="w-4 h-4" />;
      case "twitter":
        return <Twitter className="w-4 h-4" />;
      case "linkedin":
        return <Linkedin className="w-4 h-4" />;
      default:
        return <ExternalLink className="w-4 h-4" />;
    }
  };

  const getContactHref = (contact: Contact) => {
    switch (contact.type.toLowerCase()) {
      case "email":
        return `mailto:${contact.value}`;
      case "phone":
        return `tel:${contact.value}`;
      case "website":
      case "github":
      case "twitter":
      case "linkedin":
      default:
        return contact.value.startsWith("http")
          ? contact.value
          : `https://${contact.value}`;
    }
  };

  const copyToClipboard = async (value: string, contactType: string) => {
    try {
      let textToCopy = value;

      // Clean up the value for copying
      if (contactType === "email" && value.startsWith("mailto:")) {
        textToCopy = value.replace("mailto:", "");
      } else if (contactType === "phone" && value.startsWith("tel:")) {
        textToCopy = value.replace("tel:", "");
      }

      await navigator.clipboard.writeText(textToCopy);
      setCopiedValue(textToCopy);

      // Reset after 2 seconds
      setTimeout(() => setCopiedValue(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const formatContactValue = (contact: Contact) => {
    let displayValue = contact.value;

    // Clean up display values
    if (contact.type === "email" && displayValue.startsWith("mailto:")) {
      displayValue = displayValue.replace("mailto:", "");
    } else if (contact.type === "phone" && displayValue.startsWith("tel:")) {
      displayValue = displayValue.replace("tel:", "");
    } else if (
      displayValue.startsWith("http://") ||
      displayValue.startsWith("https://")
    ) {
      // For URLs, show a cleaner version
      try {
        const url = new URL(displayValue);
        displayValue = url.hostname + url.pathname;
      } catch {
        // If URL parsing fails, keep original
      }
    }

    return displayValue;
  };

  if (contacts.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-white/60">No contact information available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {contacts.map((contact, index) => (
        <div
          key={index}
          className="group glass rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="text-white/80 group-hover:text-white transition-colors">
                {getContactIcon(contact.type)}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/60 font-medium">
                  {contact.label || contact.type}
                </p>
                <p className="text-white font-medium truncate">
                  {formatContactValue(contact)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-2">
              {/* Copy Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyToClipboard(contact.value, contact.type)}
              >
                {copiedValue === formatContactValue(contact) ? (
                  <Check className="w-3 h-3 text-green-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </Button>

              {/* External Link Button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                asChild
              >
                <a
                  href={getContactHref(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center"
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
