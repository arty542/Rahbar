# Rahbar

Rahbar is a mobile-first student guidance platform designed to reduce confusion, anxiety, and preventable mistakes faced by Pakistani university students, especially during transition periods like university entry, course registration, fee submission, and exam preparation.

## Problem

We help first-year undergraduate students at Pakistani universities who feel lost and overwhelmed navigating academic and administrative processes by providing a trusted, university-specific mobile guidance platform, so they can transition into university life with confidence and avoid preventable academic missteps.

This is backed by survey data (n = 71): 69% of students felt lost at university entry, 85.9% want career/internship guidance, 84.5% prefer a mobile-first experience, and 97.2% would use or consider using Rahbar.

## Features

**Browse-first home screen** organized into 8 categories:
- Academic Life
- Career & Internships
- Campus & Admin
- Policies & Rules
- Mental Health & Wellbeing
- Societies & Extracurriculars
- Hostel & Accommodation
- Financial Aid & Fees

**Utility tools:**
- GPA Calculator (semester and cumulative GPA estimation)
- Course Registration checklist
- Fee Portal (fee breakdown, deadlines, aid prompts)
- TA Directory (search by name/course, office hours)
- Exam Schedule (personalized exam cards, hall/seat details)
- Societies & Clubs (events, join guidance)

**Other:**
- Bilingual support (English and Urdu, with RTL handling)
- Light and dark theme
- Onboarding that captures university, year, program, and first-generation context
- Search with recent searches and trending topics

## Tech Stack

- React Native (Expo) with Expo Router
- Local persistence for onboarding and preferences
- Centralized theme tokens and bilingual copy

## Getting Started

### Prerequisites

- Node.js
- Expo Go app (for testing on a physical device) or an emulator

### Installation

```bash
git clone https://github.com/<your-username>/rahbar.git
cd rahbar
npm install
```

### Running the project

```bash
npx expo start
```

Scan the QR code with the Expo Go app, or run on an emulator.

## Project Background

Rahbar was developed as a Human-Computer Interaction (HCI) project, involving survey-based research (71 respondents), persona development, and iterative design based on the needs of Pakistani university students. The full project report includes research synthesis, wireframes, a heuristic evaluation, and a startup readiness assessment.

## Roadmap

- Content freshness markers and source attribution
- Moderated peer contribution workflow
- Beta rollout with a single university cohort
- Expansion of university-specific content packs

## Team

- Ifra Abdul Rauf (BSCS23074) — UX analysis, problem framing, experience strategy
- Sara Noor (BSCS23162) — Product implementation, feature design, report integration
- Saleha Abid (BSCS23204) — Research, synthesis, documentation support