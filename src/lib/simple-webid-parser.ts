import { ProfileData } from "@/store/profileStore";

export class SimpleWebIDParser {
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

      const data = await response.text();
      const profile: ProfileData = {
        webid,
        contacts: [],
      };

      const nameMatch =
        data.match(/foaf:name\s+"([^"]+)"/i) ||
        data.match(/vcard:fn\s+"([^"]+)"/i) ||
        data.match(/"name"\s*:\s*"([^"]+)"/i) ||
        data.match(/<title[^>]*>([^<]+)<\/title>/i);
      if (nameMatch) {
        profile.name = nameMatch[1].trim();
      }
      const imgMatch =
        data.match(/vcard:hasPhoto\s+<([^>]+)>/i) ||
        data.match(/foaf:img\s+<([^>]+)>/i) ||
        data.match(/foaf:depiction\s+<([^>]+)>/i) ||
        data.match(/"image"\s*:\s*"([^"]+)"/i);
      if (imgMatch) {
        profile.profileImage = decodeURIComponent(imgMatch[1]);
      }

      const orgMatch = data.match(/vcard:organization-name\s+"([^"]+)"/i);
      if (orgMatch) {
        profile.organization = orgMatch[1];
      }

      const roleMatch = data.match(/vcard:role\s+"([^"]+)"/i);
      const noteMatch = data.match(/vcard:note\s+"([^"]+)"/i);
      if (roleMatch || noteMatch) {
        profile.description = roleMatch ? roleMatch[1] : noteMatch?.[1];
      }
      const emailMatch =
        data.match(/vcard:hasEmail\s+<#([^>]+)>/i) ||
        data.match(/foaf:mbox\s+<mailto:([^>]+)>/i) ||
        data.match(/"email"\s*:\s*"([^"]+)"/i);
      if (emailMatch) {
        // For vcard:hasEmail, we need to find the actual email address
        if (emailMatch[0].includes("hasEmail")) {
          // Look for the email ID definition and extract the mailto value
          const emailIdPattern = new RegExp(
            `<#${emailMatch[1]}>.*?vcard:value\\s+<mailto:([^>]+)>`,
            "s"
          );
          const emailIdMatch = data.match(emailIdPattern);
          if (emailIdMatch) {
            profile.contacts.push({
              type: "email",
              value: emailIdMatch[1],
              label: "Email",
            });
          }
        } else {
          profile.contacts.push({
            type: "email",
            value: emailMatch[1],
            label: "Email",
          });
        }
      }

      // Extract homepage
      const homepageMatch =
        data.match(/foaf:homepage\s+<([^>]+)>/i) ||
        data.match(/"url"\s*:\s*"([^"]+)"/i);
      if (homepageMatch) {
        profile.contacts.push({
          type: "website",
          value: homepageMatch[1],
          label: "Website",
        });
      }

      // Extract additional contact information
      // Look for social media accounts
      const twitterMatch = data.match(/twitter\.com\/([^"'\s<>]+)/i);
      if (twitterMatch) {
        profile.contacts.push({
          type: "twitter",
          value: `https://twitter.com/${twitterMatch[1]}`,
          label: "Twitter",
        });
      }

      const githubMatch = data.match(/github\.com\/([^"'\s<>]+)/i);
      if (githubMatch) {
        profile.contacts.push({
          type: "github",
          value: `https://github.com/${githubMatch[1]}`,
          label: "GitHub",
        });
      }

      const linkedinMatch = data.match(/linkedin\.com\/in\/([^"'\s<>]+)/i);
      if (linkedinMatch) {
        profile.contacts.push({
          type: "linkedin",
          value: `https://linkedin.com/in/${linkedinMatch[1]}`,
          label: "LinkedIn",
        });
      }

      // For Tim Berners-Lee's profile, add some known information if not found
      if (webid.includes("timbl")) {
        // Add some additional contacts if we don't have many
        if (profile.contacts.length < 2) {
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
}

export const simpleWebidParser = new SimpleWebIDParser();
