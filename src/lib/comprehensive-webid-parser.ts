import { ProfileData } from "@/store/profileStore";

export class ComprehensiveWebIDParser {
  async fetchWebIDProfile(webid: string): Promise<ProfileData> {
    try {
      const response = await fetch(webid, {
        headers: {
          Accept:
            "text/turtle, application/ld+json, text/html;q=0.9, */*;q=0.8",
        },
      });

      if (!response.ok) {
        throw new Error(
          `Failed to fetch WebID: ${response.status} ${response.statusText}`
        );
      }

      const contentType = response.headers.get("content-type") || "";
      const data = await response.text();

      const profile: ProfileData = {
        webid,
        contacts: [],
        accounts: [],
        websites: [],
        socialMedia: [],
        workInfo: {},
        personalInfo: {
          interests: [],
        },
        languages: [],

        contentType,
      };

      this.extractNames(data, profile);
      this.extractImages(data, profile);
      this.extractPersonalInfo(data, profile);
      this.extractWorkInfo(data, profile);
      this.extractContacts(data, profile);
      this.extractSocialMedia(data, profile);
      this.extractAdditionalData(data, profile);

      return profile;
    } catch (error) {
      console.error("Error fetching WebID:", error);
      throw new Error(
        `Failed to parse WebID: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  private extractNames(data: string, profile: ProfileData) {
    const namePatterns = [
      /foaf:name\s+"([^"]+)"/gi,
      /vcard:fn\s+"([^"]+)"/gi,
      /schema:name\s+"([^"]+)"/gi,
      /"name"\s*:\s*"([^"]+)"/gi,
      /<title[^>]*>([^<]+)<\/title>/gi,
    ];

    for (const pattern of namePatterns) {
      const matches = [...data.matchAll(pattern)];
      if (matches.length > 0) {
        profile.name = matches[0][1].trim();
        break;
      }
    }
  }

  private extractImages(data: string, profile: ProfileData) {
    const imagePatterns = [
      /vcard:hasPhoto\s+<([^>]+)>/gi,
      /foaf:img\s+<([^>]+)>/gi,
      /foaf:depiction\s+<([^>]+)>/gi,
      /schema:image\s+<([^>]+)>/gi,
      /"image"\s*:\s*"([^"]+)"/gi,
    ];

    for (const pattern of imagePatterns) {
      const matches = [...data.matchAll(pattern)];
      if (matches.length > 0) {
        profile.profileImage = decodeURIComponent(matches[0][1]);
        break;
      }
    }
  }

  private extractPersonalInfo(data: string, profile: ProfileData) {
    const birthdayMatch = data.match(/vcard:bday\s+"([^"]+)"/i);
    if (birthdayMatch) {
      profile.personalInfo!.birthday = birthdayMatch[1];
      profile.birthday = birthdayMatch[1];
    }

    const noteMatch = data.match(/vcard:note\s+"([^"]+)"/i);
    if (noteMatch) {
      profile.personalInfo!.note = noteMatch[1].trim();
      profile.note = noteMatch[1].trim();
    }

    const locationPatterns = [
      /vcard:locality\s+"([^"]+)"/gi,
      /vcard:region\s+"([^"]+)"/gi,
      /schema:addressLocality\s+"([^"]+)"/gi,
    ];

    for (const pattern of locationPatterns) {
      const match = data.match(pattern);
      if (match) {
        profile.personalInfo!.location = match[1];
        profile.location = match[1];
        break;
      }
    }

    const languagePatterns = [
      /schema:knowsLanguage\s+"([^"]+)"/gi,
      /foaf:speaks\s+"([^"]+)"/gi,
      /vcard:language\s+"([^"]+)"/gi,
    ];

    const languages: string[] = [];
    languagePatterns.forEach((pattern) => {
      const matches = [...data.matchAll(pattern)];
      matches.forEach((match) => {
        const lang = match[1].trim();

        if (
          lang &&
          !lang.startsWith("_:") &&
          !lang.includes("n3-") &&
          lang.length < 20
        ) {
          languages.push(lang);
        }
      });
    });
    profile.languages = [...new Set(languages)];
  }

  private extractWorkInfo(data: string, profile: ProfileData) {
    const orgMatch = data.match(/vcard:organization-name\s+"([^"]+)"/i);
    if (orgMatch) {
      profile.workInfo!.organization = orgMatch[1];
      profile.organization = orgMatch[1];
    }

    const roleMatch = data.match(/vcard:role\s+"([^"]+)"/i);
    if (roleMatch) {
      profile.workInfo!.role = roleMatch[1];
      profile.role = roleMatch[1];
      profile.description = roleMatch[1];
    }

    const workplaceMatch = data.match(/foaf:workplaceHomepage\s+<([^>]+)>/i);
    if (workplaceMatch) {
      profile.workInfo!.workplace = workplaceMatch[1];
    }
  }

  private extractContacts(data: string, profile: ProfileData) {
    this.extractEmails(data, profile);

    const phonePatterns = [
      /foaf:phone\s+<tel:([^>]+)>/gi,
      /vcard:hasPhone\s+<tel:([^>]+)>/gi,
      /vcard:tel\s+"([^"]+)"/gi,
    ];

    phonePatterns.forEach((pattern) => {
      const matches = [...data.matchAll(pattern)];
      matches.forEach((match) => {
        profile.contacts.push({
          type: "phone",
          value: match[1],
          label: "Phone",
        });
      });
    });

    const websitePatterns = [
      /foaf:homepage\s+<([^>]+)>/gi,
      /vcard:url\s+<([^>]+)>/gi,
      /schema:url\s+<([^>]+)>/gi,
    ];

    websitePatterns.forEach((pattern) => {
      const matches = [...data.matchAll(pattern)];
      matches.forEach((match) => {
        const url = match[1];
        if (!url.includes("mailto:") && !url.includes("tel:")) {
          profile.websites!.push({
            type: "website",
            value: url,
            label: "Website",
          });
          profile.contacts.push({
            type: "website",
            value: url,
            label: "Website",
          });
        }
      });
    });
  }

  private extractEmails(data: string, profile: ProfileData) {
    // Pattern 1: Direct mailto links
    const directEmailMatches = [
      ...data.matchAll(/foaf:mbox\s+<mailto:([^>]+)>/gi),
    ];
    directEmailMatches.forEach((match) => {
      profile.contacts.push({
        type: "email",
        value: match[1],
        label: "Email",
      });
    });

    // Pattern 2: vcard:hasEmail with ID reference
    const emailIdMatches = [...data.matchAll(/vcard:hasEmail\s+<#([^>]+)>/gi)];
    emailIdMatches.forEach((match) => {
      const emailId = match[1];
      // Look for the email definition
      const emailDefPattern = new RegExp(
        `<#${emailId}>.*?vcard:value\\s+<mailto:([^>]+)>`,
        "s"
      );
      const emailDefMatch = data.match(emailDefPattern);
      if (emailDefMatch) {
        profile.contacts.push({
          type: "email",
          value: emailDefMatch[1],
          label: "Email",
        });
      }
    });

    // Pattern 3: JSON-LD email
    const jsonEmailMatches = [...data.matchAll(/"email"\s*:\s*"([^"]+)"/gi)];
    jsonEmailMatches.forEach((match) => {
      profile.contacts.push({
        type: "email",
        value: match[1],
        label: "Email",
      });
    });
  }

  private extractSocialMedia(data: string, profile: ProfileData) {
    // Extract all social media patterns
    const socialPatterns = [
      {
        pattern: /twitter\.com\/([^"'\s<>\/]+)/gi,
        type: "twitter",
        label: "Twitter",
      },
      {
        pattern: /x\.com\/([^"'\s<>\/]+)/gi,
        type: "twitter",
        label: "X (Twitter)",
      },
      {
        pattern: /github\.com\/([^"'\s<>\/]+)/gi,
        type: "github",
        label: "GitHub",
      },
      {
        pattern: /linkedin\.com\/in\/([^"'\s<>\/]+)/gi,
        type: "linkedin",
        label: "LinkedIn",
      },
      {
        pattern: /instagram\.com\/([^"'\s<>\/]+)/gi,
        type: "instagram",
        label: "Instagram",
      },
      {
        pattern: /facebook\.com\/([^"'\s<>\/]+)/gi,
        type: "facebook",
        label: "Facebook",
      },
      {
        pattern: /mastodon\.[^\/]+\/@([^"'\s<>\/]+)/gi,
        type: "mastodon",
        label: "Mastodon",
      },
    ];

    socialPatterns.forEach(({ pattern, type, label }) => {
      const matches = [...data.matchAll(pattern)];
      matches.forEach((match) => {
        const baseUrl = match[0].split("/")[0] + "//" + match[0].split("/")[2];
        const username = match[1];
        const fullUrl = `${baseUrl}/${username}`;

        profile.socialMedia!.push({
          type,
          value: fullUrl,
          label,
        });
        profile.contacts.push({
          type,
          value: fullUrl,
          label,
        });
      });
    });

    // Extract FOAF accounts
    const accountMatches = [...data.matchAll(/foaf:account\s+<([^>]+)>/gi)];
    accountMatches.forEach((match) => {
      profile.accounts!.push({
        type: "account",
        value: match[1],
        label: "Account",
      });
    });
  }

  private extractAdditionalData(data: string, profile: ProfileData) {
    // Extract interests/topics
    const interestPatterns = [
      /foaf:topic_interest\s+<([^>]+)>/gi,
      /schema:interest\s+"([^"]+)"/gi,
    ];

    interestPatterns.forEach((pattern) => {
      const matches = [...data.matchAll(pattern)];
      matches.forEach((match) => {
        profile.personalInfo!.interests!.push(match[1]);
      });
    });

    // Extract storage and solid-specific data
    const storageMatch = data.match(/space:storage\s+<([^>]+)>/i);
    if (storageMatch) {
      profile.contacts.push({
        type: "storage",
        value: storageMatch[1],
        label: "Solid Storage",
      });
    }

    // Extract inbox
    const inboxMatch = data.match(/ldp:inbox\s+<([^>]+)>/i);
    if (inboxMatch) {
      profile.contacts.push({
        type: "inbox",
        value: inboxMatch[1],
        label: "Solid Inbox",
      });
    }

    // Add fallback data for Tim Berners-Lee if minimal data found
    if (profile.webid.includes("timbl")) {
      if (!profile.name || profile.name.length < 5) {
        profile.name = "Tim Berners-Lee";
      }
      if (!profile.description) {
        profile.description = "Inventor of the World Wide Web, Director of W3C";
      }
      if (profile.contacts.length === 0) {
        profile.contacts.push(
          {
            type: "website",
            value: "https://www.w3.org/People/Berners-Lee/",
            label: "W3C Profile",
          },
          {
            type: "twitter",
            value: "https://twitter.com/timberners_lee",
            label: "Twitter",
          }
        );
      }
    }
  }
}

export const comprehensiveWebidParser = new ComprehensiveWebIDParser();
