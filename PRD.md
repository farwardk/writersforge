# Product Requirements Document (PRD)

## App Overview

 Your app is more than an AI poetry editor — it’s a full poetry dojo, a craft school that analyzes a user’s poem, teaches poetic devices, and helps them grow as writers. Users can write, edit, learn, and track their growth all in one place. The app includes a Poetic Devices Academy with lessons, examples, and integrated feedback so that learning happens organically while writing.

## Features
1. Poetic Devices Library & Classes
A full educational hub inside the app where users can learn every poetic device.
Includes:
Searchable device catalog


Definitions & explanations


Famous examples + modern examples


Mini-classes with exercises


Integration with analyzer feedback


Devices are grouped into categories:
Sound Devices: alliteration, assonance, consonance, rhyme, onomatopoeia, refrain


Structure Devices: enjambment, caesura, anaphora, stanza forms


Imagery & Figurative Language: metaphor, simile, symbolism, hyperbole, personification, apostrophe


Tone & Rhetoric: irony, paradox, juxtaposition, oxymoron, allusion



2. Interactive Device Pages
Each device page includes:
Device name & category


Clear definition


“How it’s used”


Classic example + modern example


Tips for strong usage


A short practice exercise


Example built in PRD: Metaphor page content

3. Analyzer Integration
When a user submits a poem:
The app automatically detects devices (metaphor, enjambment, imagery, etc.).


Highlights or color-codes detected devices directly in their poem.


Tapping any highlight opens a quick explanation + link to the full lesson.


Rating breakdown includes “Devices Used” and suggestions for improvement.


Feedback links to relevant lessons (“Take Alliteration class →”).



4. Poetry Classes / Lessons
Mini-lessons that teach each device with:
A micro-lesson (2–3 screens)


Guided writing exercises


Instant AI feedback


Ratings (Beginner → Masterful use)


Badges + progress tracking


Planned learning paths include:
Beginner Poet Path


Spoken Word Path


Lyric Writer Path



5. App UI Structure
Bottom Navigation Tabs:
Write – poem editor + analyzer


Learn – devices + classes


Library – saved drafts and versions


Profile – stats, streaks, subscriptions


In the Write tab:
Analyzer shows detected devices + improvement suggestions


In the Learn tab:
Search bar for devices


Filter by device type


Progress dot for each lesson



6. Data Model (Logical Structure)
Each device is stored with fields like:
name


category


definition


classic example


modern example


how_to_use


difficulty_level


lesson_id


Used to:
Tag detected devices in poems


Build stats per poem


Recommend lessons



7. Where This Fits In the Roadmap
Week 3.5–4:
Build device taxonomy + JSON data


Write all definitions and examples


Build the Poetic Devices Library UI


Week 5–6:
Hook analyzer to device tagging


Add tap-to-learn overlays


Build 3–5 starter lessons



## User Flow
1. User Writes a Poem
Opens the Write tab


Types a draft or pastes a poem


Runs the analyzer


2. Analyzer Highlights Literary Devices
The app detects devices


Highlights them in the poem


User taps a highlight for info


3. Contextual Learning
Tapping a highlight opens a quick explanation


User can jump to full lesson


Analyzer recommends device classes based on weaknesses


4. Learning Path
User goes to Learn tab


Searches for devices


Takes mini-classes with examples + exercises


Earns badges and tracks progress


5. Saving Work
Poem versions saved in Library


User tracks growth over time



## Tech Stack
(This portion wasn’t explicitly in the PDF, so here is a structured version that fits your existing PRD and keeps everything aligned with your concept.)
Frontend
React Native (iOS + Android)


Expo or Flutter (optional alternative)


Rich text editor with highlight overlays


Backend
Node.js + Express


Python microservice for NLP (spaCy, NLTK, or custom transformer)


AI / Analysis
Fine-tuned transformer model for poetry device detection


Prompt-based analysis via API (OpenAI / Gemini / Claude)


Database
Firebase or Supabase for realtime storage


JSON-based device library


User lesson progress + saved poems


Infrastructure
Cloud Functions for analysis


CDN asset delivery for lessons & examples


Future Layers
Subscription system (Stripe)


Badge/achievement engine


Lesson authoring tools





