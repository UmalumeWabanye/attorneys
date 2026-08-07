import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

config({ path: ".env.local" });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is missing from .env.local");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const officeJohannesburg = await prisma.offices.upsert({
    where: { slug: "johannesburg" },
    update: {
      name: "Johannesburg Office",
      email: "jhb@oppermanattorneys.co.za",
      phone: "+27 11 000 0000",
      address_line1: "Sandton City Office Park",
      city: "Johannesburg",
      province: "Gauteng",
      country: "South Africa",
      is_active: true,
    },
    create: {
      slug: "johannesburg",
      name: "Johannesburg Office",
      email: "jhb@oppermanattorneys.co.za",
      phone: "+27 11 000 0000",
      address_line1: "Sandton City Office Park",
      city: "Johannesburg",
      province: "Gauteng",
      country: "South Africa",
      is_active: true,
    },
  });

  const officeCapeTown = await prisma.offices.upsert({
    where: { slug: "cape-town" },
    update: {
      name: "Cape Town Office",
      email: "cpt@oppermanattorneys.co.za",
      phone: "+27 21 000 0000",
      address_line1: "Foreshore Business District",
      city: "Cape Town",
      province: "Western Cape",
      country: "South Africa",
      is_active: true,
    },
    create: {
      slug: "cape-town",
      name: "Cape Town Office",
      email: "cpt@oppermanattorneys.co.za",
      phone: "+27 21 000 0000",
      address_line1: "Foreshore Business District",
      city: "Cape Town",
      province: "Western Cape",
      country: "South Africa",
      is_active: true,
    },
  });

  const commercialLaw = await prisma.practice_areas.upsert({
    where: { slug: "commercial-law" },
    update: {
      name: "Commercial Law",
      summary: "Business structuring, contracts, and disputes.",
      is_active: true,
      display_order: 1,
    },
    create: {
      slug: "commercial-law",
      name: "Commercial Law",
      summary: "Business structuring, contracts, and disputes.",
      is_active: true,
      display_order: 1,
    },
  });

  const familyLaw = await prisma.practice_areas.upsert({
    where: { slug: "family-law" },
    update: {
      name: "Family Law",
      summary: "Divorce, parenting plans, and maintenance matters.",
      is_active: true,
      display_order: 2,
    },
    create: {
      slug: "family-law",
      name: "Family Law",
      summary: "Divorce, parenting plans, and maintenance matters.",
      is_active: true,
      display_order: 2,
    },
  });

  const adminUser = await prisma.users.upsert({
    where: { email: "admin@oppermanattorneys.co.za" },
    update: {
      full_name: "Site Administrator",
      role: "admin",
      is_active: true,
    },
    create: {
      email: "admin@oppermanattorneys.co.za",
      full_name: "Site Administrator",
      role: "admin",
      is_active: true,
    },
  });

  const attorneyOne = await prisma.attorneys.upsert({
    where: { slug: "wa-opperman" },
    update: {
      full_name: "W.A. Opperman",
      title: "Director",
      email: "wa@oppermanattorneys.co.za",
      phone: "+27 11 000 0101",
      bio: "Lead attorney with deep experience in litigation and commercial matters.",
      office_id: officeJohannesburg.id,
      is_active: true,
      display_order: 1,
    },
    create: {
      slug: "wa-opperman",
      full_name: "W.A. Opperman",
      title: "Director",
      email: "wa@oppermanattorneys.co.za",
      phone: "+27 11 000 0101",
      bio: "Lead attorney with deep experience in litigation and commercial matters.",
      office_id: officeJohannesburg.id,
      is_active: true,
      display_order: 1,
    },
  });

  const attorneyTwo = await prisma.attorneys.upsert({
    where: { slug: "senior-associate" },
    update: {
      full_name: "Senior Associate",
      title: "Senior Associate",
      email: "associate@oppermanattorneys.co.za",
      phone: "+27 21 000 0102",
      bio: "Focused on family law and dispute resolution.",
      office_id: officeCapeTown.id,
      is_active: true,
      display_order: 2,
    },
    create: {
      slug: "senior-associate",
      full_name: "Senior Associate",
      title: "Senior Associate",
      email: "associate@oppermanattorneys.co.za",
      phone: "+27 21 000 0102",
      bio: "Focused on family law and dispute resolution.",
      office_id: officeCapeTown.id,
      is_active: true,
      display_order: 2,
    },
  });

  await prisma.attorney_practice_areas.upsert({
    where: {
      attorney_id_practice_area_id: {
        attorney_id: attorneyOne.id,
        practice_area_id: commercialLaw.id,
      },
    },
    update: {},
    create: {
      attorney_id: attorneyOne.id,
      practice_area_id: commercialLaw.id,
    },
  });

  await prisma.attorney_practice_areas.upsert({
    where: {
      attorney_id_practice_area_id: {
        attorney_id: attorneyTwo.id,
        practice_area_id: familyLaw.id,
      },
    },
    update: {},
    create: {
      attorney_id: attorneyTwo.id,
      practice_area_id: familyLaw.id,
    },
  });

  await prisma.settings.upsert({
    where: { key: "site_name" },
    update: { value: "W.A. Opperman Attorneys", description: "Primary website title" },
    create: {
      key: "site_name",
      value: "W.A. Opperman Attorneys",
      description: "Primary website title",
    },
  });

  await prisma.settings.upsert({
    where: { key: "default_contact_email" },
    update: { value: "info@oppermanattorneys.co.za", description: "Default inbound contact email" },
    create: {
      key: "default_contact_email",
      value: "info@oppermanattorneys.co.za",
      description: "Default inbound contact email",
    },
  });

  await prisma.faqs.upsert({
    where: { id: "faq-consultation" },
    update: {
      question: "How do I book an initial consultation?",
      answer: "Use the contact form or call any branch office and our team will arrange a consultation.",
      category: "General",
      is_active: true,
      display_order: 1,
    },
    create: {
      id: "faq-consultation",
      question: "How do I book an initial consultation?",
      answer: "Use the contact form or call any branch office and our team will arrange a consultation.",
      category: "General",
      is_active: true,
      display_order: 1,
    },
  });

  await prisma.testimonials.upsert({
    where: { id: "testimonial-client-1" },
    update: {
      client_name: "Client A",
      client_title: "Business Owner",
      quote: "Professional, responsive, and practical legal support.",
      rating: 5,
      is_featured: true,
      display_order: 1,
    },
    create: {
      id: "testimonial-client-1",
      client_name: "Client A",
      client_title: "Business Owner",
      quote: "Professional, responsive, and practical legal support.",
      rating: 5,
      is_featured: true,
      display_order: 1,
    },
  });

  await prisma.newsletter.upsert({
    where: { email: "subscriber@example.com" },
    update: {
      full_name: "Sample Subscriber",
      is_subscribed: true,
    },
    create: {
      email: "subscriber@example.com",
      full_name: "Sample Subscriber",
      is_subscribed: true,
    },
  });

  await prisma.blog_posts.upsert({
    where: { slug: "welcome-to-our-legal-insights" },
    update: {
      title: "Welcome to Our Legal Insights",
      excerpt: "A quick introduction to what we publish and why it matters.",
      content: "This is a starter post created during initial data seeding.",
      published: true,
      published_at: new Date(),
      author_id: adminUser.id,
    },
    create: {
      slug: "welcome-to-our-legal-insights",
      title: "Welcome to Our Legal Insights",
      excerpt: "A quick introduction to what we publish and why it matters.",
      content: "This is a starter post created during initial data seeding.",
      published: true,
      published_at: new Date(),
      author_id: adminUser.id,
    },
  });

  await prisma.enquiries.upsert({
    where: { id: "sample-enquiry-1" },
    update: {
      full_name: "Sample Enquiry",
      email: "enquiry@example.com",
      phone: "+27 82 000 0000",
      subject: "General Legal Advice",
      message: "Please contact me to discuss legal representation.",
      practice_area: "Commercial Law",
      preferred_time: "Afternoon",
      status: "NEW",
      source: "website",
      assigned_to_id: adminUser.id,
    },
    create: {
      id: "sample-enquiry-1",
      full_name: "Sample Enquiry",
      email: "enquiry@example.com",
      phone: "+27 82 000 0000",
      subject: "General Legal Advice",
      message: "Please contact me to discuss legal representation.",
      practice_area: "Commercial Law",
      preferred_time: "Afternoon",
      status: "NEW",
      source: "website",
      assigned_to_id: adminUser.id,
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
