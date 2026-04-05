# Layman App — AI Context

## Project
Simplified news reader. Business, tech & startups.
All content must be in plain, everyday language.

## Stack
- Platform: React Native (Expo)
- Auth: Supabase email/password
- DB: Supabase (saved_articles table)
- News: NewsData.io free tier
- AI: Gemini free tier

## Architecture: MVVM
- Models: data structs only, no logic
- ViewModels: all business logic, state management
- Views: layout only, bind to ViewModel
- Services: API calls, no UI knowledge

## Design Rules
- Accent orange: #E8722A
- Background: #FDF6EE
- Primary text: #2A1500
- Font: Playfair Display (headers) + DM Sans (body)
- All API keys via env — NEVER hardcoded

## Headline Rules
- Max 48-52 chars (7-9 words)
- Casual conversational tone
- No formal news language

## Content Card Rules
- Exactly 28-35 words per card
- Exactly 6 lines of text
- Simple everyday language

## AI Chat Rules
- Max 1-2 sentence responses
- Always inject article context in system prompt
- Suggestion chips generated per article
