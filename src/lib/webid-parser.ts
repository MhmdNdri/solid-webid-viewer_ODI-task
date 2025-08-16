import { Parser, Store, DataFactory } from "n3";
import { ProfileData, Contact } from "@/store/profileStore";

const { namedNode } = DataFactory;

// Common RDF namespaces
const FOAF = "http://xmlns.com/foaf/0.1/";
const VCARD = "http://www.w3.org/2006/vcard/ns#";
// const SOLID = "http://www.w3.org/ns/solid/terms#";
// const SCHEMA = "http://schema.org/";

export class WebIDParser {
  private store: Store;

  constructor() {
    this.store = new Store();
  }

  async fetchWebIDProfile(webid: string): Promise<ProfileData> {
    try {
      // First try to fetch as Turtle
      let response = await fetch(webid, {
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
      let rdfData = await response.text();

      // Parse based on content type
      if (contentType.includes("application/ld+json")) {
        // Convert JSON-LD to Turtle for parsing
        rdfData = await this.convertJsonLdToTurtle(rdfData);
      } else if (contentType.includes("text/html")) {
        // Extract RDFa or JSON-LD from HTML
        rdfData = this.extractRdfFromHtml(rdfData);
      }

      return this.parseRdfData(rdfData, webid);
    } catch (error) {
      console.error("Error fetching WebID:", error);
      throw new Error(
        `Failed to parse WebID: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  private async convertJsonLdToTurtle(jsonLd: string): Promise<string> {
    try {
      const jsonData = JSON.parse(jsonLd);
      // For now, we'll handle basic JSON-LD structure
      // In a production app, you'd want to use a proper JSON-LD processor
      return this.basicJsonLdToTurtle(jsonData);
    } catch (error) {
      throw new Error("Failed to parse JSON-LD");
    }
  }

  private basicJsonLdToTurtle(jsonData: any): string {
    // Basic conversion - this is simplified
    // In production, use a proper JSON-LD library
    let turtle = "@prefix foaf: <http://xmlns.com/foaf/0.1/> .\n";
    turtle += "@prefix vcard: <http://www.w3.org/2006/vcard/ns#> .\n\n";

    if (jsonData["@id"]) {
      turtle += `<${jsonData["@id"]}> a foaf:Person ;\n`;

      if (jsonData.name) {
        turtle += `  foaf:name "${jsonData.name}" ;\n`;
      }

      if (jsonData.image) {
        turtle += `  foaf:img <${jsonData.image}> ;\n`;
      }

      turtle += ".\n";
    }

    return turtle;
  }

  private extractRdfFromHtml(html: string): string {
    // Extract JSON-LD script tags or RDFa
    const jsonLdMatch = html.match(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>(.*?)<\/script>/is
    );

    if (jsonLdMatch) {
      return this.basicJsonLdToTurtle(JSON.parse(jsonLdMatch[1]));
    }

    // If no structured data found, create minimal RDF
    return "@prefix foaf: <http://xmlns.com/foaf/0.1/> .\n<> a foaf:Person .\n";
  }

  private parseRdfData(rdfData: string, webid: string): ProfileData {
    const parser = new Parser();
    this.store = new Store();

    try {
      const quads = parser.parse(rdfData);
      this.store.addQuads(quads);
    } catch (error) {
      console.error("RDF parsing error:", error);
      throw new Error("Failed to parse RDF data");
    }

    const webidNode = namedNode(webid);
    const profile: ProfileData = {
      webid,
      contacts: [],
    };

    // Extract name
    const nameQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "name"),
      null,
      null
    );
    if (nameQuads.length > 0) {
      profile.name = nameQuads[0].object.value;
    }

    // Try alternative name predicates
    if (!profile.name) {
      const altNameQuads = this.store.getQuads(
        webidNode,
        namedNode(VCARD + "fn"),
        null,
        null
      );
      if (altNameQuads.length > 0) {
        profile.name = altNameQuads[0].object.value;
      }
    }

    // Extract profile image
    const imgQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "img"),
      null,
      null
    );
    if (imgQuads.length > 0) {
      profile.profileImage = imgQuads[0].object.value;
    }

    // Try alternative image predicates
    if (!profile.profileImage) {
      const photoQuads = this.store.getQuads(
        webidNode,
        namedNode(VCARD + "hasPhoto"),
        null,
        null
      );
      if (photoQuads.length > 0) {
        profile.profileImage = photoQuads[0].object.value;
      }
    }

    // Extract contacts
    profile.contacts = this.extractContacts(webidNode);

    // Extract description
    const descQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "description"),
      null,
      null
    );
    if (descQuads.length > 0) {
      profile.description = descQuads[0].object.value;
    }

    // Extract organization
    const orgQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "workplaceHomepage"),
      null,
      null
    );
    if (orgQuads.length > 0) {
      profile.organization = orgQuads[0].object.value;
    }

    return profile;
  }

  private extractContacts(webidNode: any): Contact[] {
    const contacts: Contact[] = [];

    // Extract email addresses
    const emailQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "mbox"),
      null,
      null
    );
    emailQuads.forEach((quad) => {
      const email = quad.object.value.replace("mailto:", "");
      contacts.push({
        type: "email",
        value: email,
        label: "Email",
      });
    });

    // Extract phone numbers
    const phoneQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "phone"),
      null,
      null
    );
    phoneQuads.forEach((quad) => {
      const phone = quad.object.value.replace("tel:", "");
      contacts.push({
        type: "phone",
        value: phone,
        label: "Phone",
      });
    });

    // Extract homepage/website
    const homepageQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "homepage"),
      null,
      null
    );
    homepageQuads.forEach((quad) => {
      contacts.push({
        type: "website",
        value: quad.object.value,
        label: "Website",
      });
    });

    // Extract social media accounts
    const accountQuads = this.store.getQuads(
      webidNode,
      namedNode(FOAF + "account"),
      null,
      null
    );
    accountQuads.forEach((quad) => {
      const accountNode = quad.object;
      const serviceQuads = this.store.getQuads(
        accountNode,
        namedNode(FOAF + "accountServiceHomepage"),
        null,
        null
      );
      const nameQuads = this.store.getQuads(
        accountNode,
        namedNode(FOAF + "accountName"),
        null,
        null
      );

      if (serviceQuads.length > 0 && nameQuads.length > 0) {
        const service = serviceQuads[0].object.value;
        const username = nameQuads[0].object.value;

        let type = "social";
        let label = "Social Media";

        if (service.includes("twitter.com") || service.includes("x.com")) {
          type = "twitter";
          label = "Twitter/X";
        } else if (service.includes("github.com")) {
          type = "github";
          label = "GitHub";
        } else if (service.includes("linkedin.com")) {
          type = "linkedin";
          label = "LinkedIn";
        }

        contacts.push({
          type,
          value: `${service}${username}`,
          label,
        });
      }
    });

    return contacts;
  }
}

export const webidParser = new WebIDParser();
