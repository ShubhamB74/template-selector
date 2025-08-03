/**
 * Defines the structure of a single skill.
 */
export interface Skill {
  name: string;
  level?: string; // e.g., "Intermediate", "Advanced"
}

/**
 * Defines the structure of a single service.
 */
export interface Service {
  title: string;
  description: string;
  icon?: string; // e.g., for an icon URL or name
}

/**
 * Defines the structure of a single project.
 */
export interface Project {
  title: string;
  image: string; // URL to project image
  description: string;
  link?: string; // URL to project
}

/**
 * Defines the structure of a single testimonial.
 */
export interface Testimonial {
  quote: string;
  clientName: string;
  clientTitle?: string;
  clientImage?: string; // URL to client image
}

/**
 * Defines the structure of a single blog entry.
 */
export interface BlogEntry {
  title: string;
  summary: string;
  link?: string; // URL to blog post
  image?: string; // URL to blog post image
}

/**
 * Defines the data for the Hero section.
 */
export interface HeroSectionData {
  name: string;
  title: string;
  tagline: string;
  profileImage: string; // URL to profile image
}

/**
 * Defines the data for the About Me section.
 */
export interface AboutMeData {
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    // Add more social links as needed
  };
}

/**
 * Defines the data for the Contact section.
 */
export interface ContactData {
  messageText: string;
  email: string;
  phone: string;
}

/**
 * The complete data structure for a user's portfolio.
 */
export interface ProfileData {
  id: string; // Unique ID for the portfolio
  templateId: string; // ID of the chosen template
  hero: HeroSectionData;
  aboutMe: AboutMeData;
  skills: Skill[];
  services: Service[];
  portfolio: Project[];
  testimonials: Testimonial[];
  blog?: BlogEntry[]; // Optional, as per requirements
  contact: ContactData;
  // Potentially add a footer text field here
}