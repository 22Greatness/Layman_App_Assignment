# Layman

**Business, tech & startups — made simple.**

Layman is a mobile news reader that rewrites headlines and summarizes articles in plain, everyday language. It uses AI to make complex tech and business news accessible to everyone.

## Features

- **AI-Rewritten Headlines** — Every headline is rewritten by Gemini AI into casual, conversational language (7–9 words max)
- **Story Cards** — Articles are summarized into 3 swipeable plain-language cards (28–35 words each)
- **Ask Layman Chat** — Tap "Ask Layman" on any article to chat with an AI that explains the story in simple terms
- **Smart Suggestions** — AI-generated question chips per article to help curiosity flow
- **Bookmark System** — Save articles to Supabase with one tap, access them from the Saved tab
- **Category Filtering** — Filter by All, Tech, Business, or Science
- **Search** — Search articles locally or via the NewsData.io API
- **Pull to Refresh** — Reload the feed with a swipe

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Platform | React Native (Expo SDK 54) |
| Auth | Supabase (email/password) |
| Database | Supabase (`saved_articles` table) |
| News API | NewsData.io (free tier) |
| AI | Google Gemini (free tier) |
| Navigation | React Navigation (Stack + Bottom Tabs) |
| Fonts | Playfair Display (headers) + DM Sans (body) |

## Architecture

MVVM (Model–View–ViewModel):

```
src/
├── models/          Data structures only
├── services/        API calls, no UI knowledge
├── viewmodels/      Business logic + state management
├── components/      Reusable UI pieces
├── screens/         Layout, binds to ViewModel
├── navigation/      Stack + Tab navigators
├── theme/           Colors, fonts, spacing tokens
└── config/          Environment variable loader
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the `.env` file and fill in your real API keys:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_actual_anon_key
NEWS_API_KEY=your_newsdata_io_key
AI_API_KEY=your_gemini_api_key
AI_MODEL=gemini-2.0-flash
```

### 3. Supabase table

Create the `saved_articles` table in your Supabase project:

```sql
CREATE TABLE saved_articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  article_url TEXT NOT NULL,
  headline TEXT NOT NULL,
  thumbnail_url TEXT,
  article_source TEXT DEFAULT '',
  category TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE saved_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own saved articles"
  ON saved_articles
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

### 4. Run

```bash
npx expo start
```

Scan the QR code with Expo Go on your phone.

## Screens

| Screen | Description |
|--------|-------------|
| Welcome | Gradient splash with animated logo, swipe-up gesture to proceed |
| Auth | Sign In / Sign Up tabs with Supabase email auth |
| Home | Featured carousel + category tabs + Today's Picks articles |
| Article Detail | AI summary cards + bookmark + share + "Ask Layman" |
| Chat | AI conversation about the article with suggestion chips |
| Saved | Bookmarked articles with search, opens to detail view |
| Profile | User info, settings toggles, sign out |

## Design

- Accent: `#E8722A` (warm orange)
- Background: `#FDF6EE` (cream)
- Primary text: `#2A1500` (deep brown)
- Cards: White with `#F0E0CC` borders
- Fonts: Playfair Display 700 (headers), DM Sans 400/500/700 (body)

## License

Private project.
