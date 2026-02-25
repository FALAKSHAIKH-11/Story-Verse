# STORY VERSE

STORY VERSE is an interactive, AI-driven storytelling app designed to spark imagination and promote learning for children.

## Key Features

- **Interactive Story Library**: Explore a wide range of curated stories categorized by themes like "Explore & Imagine," "Making Friends," and "Facing Fears."
- **AI Story Generation**: Create custom adventures! Pick your own plot points, moral lessons, visual styles, and target age to generate a unique 3-5 paragraph story.
- **AI Video Generation**: Bring stories to life with short animated videos generated from text prompts using Google's Veo 3.0 model.
- **Character Customization**: Design your own hero! Use the Customizer to choose outfits and accessories that represent you in the story universe.
- **Personalized Recommendations**: Get tailored story suggestions based on the reader's age, preferences, and reading level using Gemini AI.
- **Personal Library**: Sign up to save your generated stories and build your own collection of magical adventures.
- **Multi-Language Support**: Generate and read stories in multiple languages, including English, Spanish, French, German, Italian, and Japanese.

## Getting Started

1.  **Run the App**: `npm run dev` and open `http://localhost:9002`.
2.  **Explore**: Start by browsing the home page categories.
3.  **Create**: Go to "Create Story" to let the AI write a brand new adventure for you.
4.  **Personalize**: Visit the character studio via your profile to customize your hero.

## Troubleshooting

### `auth/operation-not-allowed` Error
If you see this error when signing up or logging in, it means the Authentication providers are not yet enabled in your Firebase Project.
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > Authentication > Sign-in method**.
4. Click **Add new provider** and enable **Email/Password** and **Google**.

## Technical Documentation

Detailed technical information about the architecture, AI flows, and data structure can be found in `docs/TECHNICAL_OVERVIEW.md`.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & ShadCN UI
- **Backend & Auth**: Firebase (Firestore, Authentication)
- **AI**: Google Genkit (Gemini & Veo models)
