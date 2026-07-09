# Voxflow

![App Preview](https://imgix.cosmicjs.com/520b8e80-7ba7-11f1-9ed1-e9ba15611567-autopilot-photo-1501386761578-eac5c94b800a-1783609399135.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

Voxflow is a vocal production platform that turns plain-language artistic intent — "make it warmer," "más agresiva," "more intimate" — into finished vocal takes. You describe the feeling; Voxflow gives you back a few variations to compare by ear and choose your favorite. This is the marketing and landing site, built with Next.js and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎤 **Dynamic homepage** driven entirely by your Cosmic content — hero copy, features, how-it-works steps, genres, and instruction examples
- ✨ **Features section** showcasing what makes Voxflow different
- 🔁 **How It Works** step-by-step walkthrough of the core creative loop
- 🎶 **Genres page** tuned for urban Latin styles with availability status
- 💬 **Instruction examples** showing plain-language input and what it produces
- 🎨 **Modern, responsive design** with a dark, studio-inspired aesthetic
- ⚡ **Fully server-rendered** for fast loads and great SEO

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a4fb7a867f2f6a3f8055f5d&clone_repository=6a4fb8ec67f2f6a3f8055fd1)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Voxflow is a vocal production platform that translates plain-language artistic intent — "make it warmer," "más agresiva," "more intimate" — into real audio engineering decisions, with zero technical jargon exposed to the user. It transforms an existing vocal performance (recorded or uploaded); it does not generate music from scratch, so it is not a Suno-style competitor. It competes in the space that comes after generation, where Kits.ai and Lalal.ai operate today.
>
> TARGET MARKET (specific, not generic "creators"): independent producers, singers, rappers, beatmakers, and small studios — initially tuned for urban Latin genres: Mexican rap, Latin trap, corridos urbanos, reggaetón, drill. Later phases expand to labels, dubbing studios, and audiobook creators.
>
> CORE PRODUCT LOOP: user gives a plain-language instruction → the system generates 2-3 variations, never a single result (this is a core pillar, not optional) → user compares them side by side and picks a favorite → past sessions are saved as grouped sets, not single files.
>
> DIFFERENTIATION (this is the actual moat, not the model quality): a conversational agent that interprets intent, an "artistic translation" layer that converts language into technical parameters, a job orchestration system, and a dual voice-conversion core that pairs a fast classically-trained engine with a newer zero-shot engine, chosen automatically by cost and quality. Competitors compete on model quality alone; Voxflow competes on the creative workflow around the model — exploring variations and comparing by ear instead of tweaking parameters.
>
> STAGE — BE ACCURATE, DO NOT OVERSTATE: this is an early-stage product with a working backend pipeline and a functional web/mobile front end for the core loop above. It does NOT yet have: a voice-model marketplace, user-trained custom voice models, a benchmarked comparison between its two audio engines, or enterprise/SaaS billing. Do not generate marketing copy, pricing pages, or agent behaviors that imply these exist — describe them as "coming soon" or omit them, don't invent details to fill gaps.
>
> STRICT CONSTRAINT: never use audio-engineering jargon anywhere in generated content (no "pitch," "index rate," "RVC," "GPU," "pipeline," etc.) — the brand voice is entirely plain, artistic language, never technical.
>
> Please build the landing site and any AI agent team around this description exactly — do not add invented tech stack details, unrelated third-party integrations (music streaming APIs, social platforms, etc.), or competitor names beyond Kits.ai/Lalal.ai unless I provide them."

### Code Generation Prompt

> Build a Next.js application for a website called "Voxflow vocal production". The content is managed in Cosmic CMS with the following object types: site-settings, features, how-it-steps, genres, instruction-examples. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with the Voxflow bucket

### Installation

```bash
bun install
```

Set your environment variables (these are provided automatically in the Cosmic dashboard):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all features, sorted by display order
const { objects: features } = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single site-settings singleton
const { object: settings } = await cosmic.objects
  .findOne({ type: 'site-settings', slug: 'site-settings' })
  .depth(1)
```

## Cosmic CMS Integration

This site reads from five object types:

- **site-settings** — brand name, tagline, hero copy, CTA label, accent color, logo
- **features** — product highlights with icons and images
- **how-it-steps** — ordered steps for the core creative loop
- **genres** — supported musical styles with availability
- **instruction-examples** — plain-language prompts and what they produce

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

**Vercel** (recommended):
1. Push to GitHub
2. Import the repo into Vercel
3. Add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY`
4. Deploy

**Netlify**: connect the repo and add the same environment variables in Site settings.

<!-- README_END -->