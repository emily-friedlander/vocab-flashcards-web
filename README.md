# Vocab Flashcards

A personal vocabulary app: add words, get AI-assisted definitions, and review them as flashcards. It installs to your phone's home screen as a Progressive Web App (PWA).

## Features

- **Add words** with a term, definition and optional example
- **Generate with AI:** Claude drafts the definition and example, which you can edit before saving
- **Flashcard review:** shuffled cards that flip on tap
- **Track progress:** mark words "Still learning" or "Known"; known words are hidden unless you choose to review them
- **Delete words** you no longer need
- **Installable** on your home screen

## Tech stack

- React and React Router
- Vite
- vite-plugin-pwa
- Oxlint

This repository contains the **front end only**. It needs a separate backend API for storing words and generating definitions.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

Start the backend (`vocab-flashcards-api`) first. The app asks for its password (`APP_PASSWORD`) and remembers it on your device.

## Configuration

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:3000` |

Vite reads this at build time, so set it in your hosting provider before building.

## API the app expects

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/words` | List words |
| `POST` | `/words` | Add a word |
| `PATCH` | `/words/:id` | Update a word's status |
| `DELETE` | `/words/:id` | Delete a word |
| `POST` | `/define` | Generate a definition and example for a term |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |
