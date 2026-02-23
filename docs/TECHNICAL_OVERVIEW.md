# STORY VERSE - Technical Overview

STORY VERSE is a Next.js 15 application designed to provide interactive, AI-driven storytelling experiences for children. It integrates Firebase for data persistence and Google Genkit for generative AI capabilities.

## Architecture & Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Backend**: [Firebase](https://firebase.google.com/) (Firestore, Authentication)
- **AI Orchestration**: [Google Genkit](https://firebase.google.com/docs/genkit)
- **Models**:
  - **Gemini 1.5 Flash**: Story logic, text generation, and recommendations.
  - **Veo 3.0**: Cinematic video generation from story prompts.

## Key Features

### 1. AI Story Generation
The app utilizes a custom Genkit flow (`generateStory`) to create structured story objects based on user input.
- **Inputs**: Age, language, plot themes, moral lessons, and visual style.
- **Output**: A 3-5 paragraph story, a creative title, and an optimized image prompt.

### 2. AI Video Generation
Leveraging the `veo-3.0-generate-preview` model, the app can transform text descriptions into animated videos.
- **Mechanism**: The `generateVideo` flow polls the Veo operation until completion and returns the video as a base64 Data URI.

### 3. Personalized Recommendations
The `personalizedStoryRecommendations` flow analyzes user data (age, preferences, reading level) to suggest stories with calculated "Suitability Scores."

### 4. Character Customization
A built-in studio allowing children to customize an SVG-based avatar ("Create Your Hero"). Choices are saved to Firestore to maintain the child's identity across the app.

## Data Structure (Firestore)

- `/users/{userId}`: Stores user profile and age metadata.
- `/users/{userId}/userStories`: Saves generated stories for the user's personal library.
- `/stories`: A global collection of curated interactive adventures.
- `/users/{userId}/characterCustomizations`: Persists the state of the user's customized hero.

## Developer Workflow

- **Local Development**: `npm run dev`
- **Genkit UI**: `npm run genkit:dev`
- **Deployment**: Configured for Firebase App Hosting via `apphosting.yaml`.
