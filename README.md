# Lithala Services — Corporate Website

Premium Next.js corporate website for **Lithala Services**, South Africa's trusted HSE, environmental, ISO management, and operational excellence consultancy.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework, SSG/SSR, routing, metadata |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Sanity CMS | Editable content (blog, team, testimonials) |
| React Hook Form + Zod | Form validation |
| Resend | Contact form emails |
| Google Analytics 4 | Page/event tracking |
| Vercel | Deployment |

---

## Project Structure

```
/app                        # Next.js App Router pages
  /about                    # About Us page
  /services                 # Services listing
  /services/[slug]          # Individual service pages (static)
  /training                 # Training courses listing
  /training/[slug]          # Individual course pages (static)
  /online-courses           # E-learning courses
  /blog                     # Blog listing
  /blog/[slug]              # Individual blog posts
  /contact                  # Contact page
  /api/contact              # Contact form API route
  layout.tsx                # Root layout (header, footer, GA4)
  page.tsx                  # Home page
  sitemap.ts                # Auto-generated sitemap.xml
  robots.ts                 # robots.txt

/components
  /ui                       # Button, Container primitives
  /animations               # FadeIn, StaggerContainer, StaggerItem
  /cards                    # ServiceCard, CourseCard, TestimonialCard, BlogCard
  /sections                 # Hero, Stats, ServicesOverview, WhyChooseUs,
  |                         # Industries, FeaturedCourses, Testimonials,
  |                         # BlogPreview, CTASection
  /forms                    # ContactForm (react-hook-form + Zod)
  /seo                      # JsonLd structured data components
  Header.tsx                # Sticky nav with dropdown + mobile menu
  Footer.tsx                # Full-width footer with all links

/lib
  data.ts                   # Static data: services, courses, testimonials, stats
  utils.ts                  # cn(), formatDate(), slugify()
  analytics.ts              # GA4 event tracking helpers
  seo.ts                    # generateMetadata() helper
  /sanity
    client.ts               # Sanity client + urlFor()
    queries.ts              # GROQ queries for blog, team, testimonials

/sanity
  /schemas                  # CMS schemas: post, testimonial, teamMember, clientLogo
  sanity.config.ts          # Sanity Studio config
```

---

## Local Development Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local` and fill in your real values:

```bash
# Google Analytics (get from analytics.google.com)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Google Search Console verification
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-token

# Sanity CMS (get from sanity.io/manage)
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your-sanity-api-token

# Resend email (get from resend.com)
RESEND_API_KEY=re_xxxxxxxxxx
CONTACT_EMAIL=info@lithala.com

# Production URL
NEXT_PUBLIC_SITE_URL=https://www.lithala.com
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm run start
```

---

## Sanity CMS Setup

### 1. Create a Sanity project

```bash
npx sanity@latest init --env .env.local
```

Or go to [sanity.io/manage](https://sanity.io/manage), create a project, and copy your **Project ID**.

### 2. Add the Sanity Studio route (optional)

To embed the CMS studio inside your Next.js app, create `/app/studio/[[...tool]]/page.tsx`:

```tsx
"use client";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

Then visit [http://localhost:3000/studio](http://localhost:3000/studio) to manage content.

### 3. Content types available

| Schema | Purpose |
|---|---|
| `post` | Blog articles |
| `testimonial` | Client testimonials |
| `teamMember` | About page team members |
| `clientLogo` | Client logo carousel |

---

## Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your domain (`lithala.com`)
3. Create an API key
4. Set `RESEND_API_KEY` in `.env.local`
5. Update `CONTACT_EMAIL` to your real inbox address
6. Update the `from` address in `app/api/contact/route.ts` to match your verified domain

---

## Google Analytics 4

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create a GA4 property for `lithala.com`
3. Copy the **Measurement ID** (starts with `G-`)
4. Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in `.env.local`

Events tracked automatically:
- Page views (GA4 default)
- Contact form submissions → `form_submit / Contact`
- Course enquiries → `course_enquiry / Training`
- Company profile downloads → `download / Company Profile`
- WhatsApp CTA clicks → `click / WhatsApp`
- Consultation requests → `click / Consultation`

---

## Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property for `https://www.lithala.com`
3. Choose **HTML tag** verification method, copy the verification token
4. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-token` in `.env.local`
5. Submit your sitemap: `https://www.lithala.com/sitemap.xml`

---

## Vercel Deployment

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: GitHub Integration (recommended)

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: Lithala Services website"
   git push origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Set all environment variables in the Vercel dashboard under **Settings → Environment Variables**
5. Deploy

### Required environment variables on Vercel

```
NEXT_PUBLIC_GA_ID
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
NEXT_PUBLIC_SANITY_PROJECT_ID
NEXT_PUBLIC_SANITY_DATASET
SANITY_API_TOKEN
RESEND_API_KEY
CONTACT_EMAIL
NEXT_PUBLIC_SITE_URL
```

### Custom domain

1. In Vercel dashboard → **Settings → Domains**
2. Add `lithala.com` and `www.lithala.com`
3. Update your DNS records as instructed by Vercel
4. SSL is provisioned automatically

---

## SEO Features Included

- ✅ Unique `<title>` and `<meta description>` per page
- ✅ Open Graph tags (Facebook, LinkedIn sharing)
- ✅ Twitter Card metadata
- ✅ Canonical URLs
- ✅ `sitemap.xml` — auto-generated from all static routes
- ✅ `robots.txt` — blocks `/api/` and `/studio/`
- ✅ JSON-LD structured data:
  - `Organization` + `LocalBusiness` (global)
  - `Course` (training course pages)
  - `Article` (blog posts)
  - `BreadcrumbList` (all pages)
- ✅ `<html lang="en-ZA">` for South African locale
- ✅ Semantic HTML throughout
- ✅ `next/image` for optimised images
- ✅ Google Search Console verification meta tag

---

## Content Updates

### Static content (services, courses)
Edit `/lib/data.ts` — all services and training courses are defined here with their slugs, descriptions, and benefits.

### Blog posts
Manage via Sanity Studio at `/studio`. Blog posts support rich text, categories, images, and SEO fields.

### Team members and testimonials
Also managed via Sanity Studio.

### Contact form recipient
Change `CONTACT_EMAIL` in `.env.local` (or Vercel env vars) to update where enquiries are sent.

---

## Company Profile PDF

Place your company profile PDF at:
```
/public/Lithala-Company-Profile.pdf
```

The download button in the CTA section and service pages will link to it automatically.

---

## Colours Reference

| Token | Hex | Usage |
|---|---|---|
| `navy-500` | `#0B3D91` | Primary brand, CTAs |
| `teal-600` | `#147B72` | Secondary, CTA buttons |
| `teal-700` | `#0d6e6b` | Hover states |
| `charcoal-800` | `#1a1a28` | Body text |
| `charcoal-50` | `#f0f0f6` | Section backgrounds |

Custom colours are defined in `app/globals.css` using Tailwind v4 `@theme` blocks.
