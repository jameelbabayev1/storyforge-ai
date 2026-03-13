# StoryForge AI — Product Roadmap & Vision

## Current MVP (Weeks 1–4)

### Week 1 — Core Writing Experience
- [x] Next.js 14 + TypeScript project setup
- [x] Writer Studio with TipTap rich text editor
- [x] AI Writing Assistant (Continue Story, Plot Idea, Character)
- [x] Story Generator — 5-chapter outline engine
- [x] Claude API streaming integration

### Week 2 — Immersive Reader
- [x] Three.js 3D scene engine (Forest, Rain, Space, Night City, Horror, Ocean, Desert)
- [x] Howler.js ambient sound engine
- [x] Cinematic word-by-word text reveal animation
- [x] Scene selector + volume controls
- [x] Fullscreen immersive mode toggle

### Week 3 — Marketplace
- [x] Story marketplace with filters and search
- [x] Story cards with genre, rating, price
- [x] Stripe checkout integration
- [x] Purchase unlocking flow

### Week 4 — AI Style Training (ML Layer)
- [x] Writing sample upload (.txt files)
- [x] AI style analysis via Claude
- [x] Style profile storage (tone, pacing, vocabulary richness)
- [x] pgvector embeddings for style similarity matching
- [x] Writer adaptation ML engine (learns from accepted/rejected AI suggestions)
- [x] Recommendation engine based on reading behavior signals

---

## Phase 2 — Growth Features (Months 2–3)

### AI Style Memory & RLHF Loop
- Track every AI interaction (inserted vs. rejected)
- Compute writer acceptance rate per style variant
- Auto-adjust prompt style based on feedback history
- Rating widget after every AI generation (1-5 stars)
- Weekly style report: "Your AI is now 74% aligned with your voice"

### Collaborative Writing
- Multi-author stories with real-time co-editing (Supabase Realtime)
- AI mediator that blends two writers' styles
- Forking stories (like GitHub branches for narratives)

### Audio Generation
- ElevenLabs integration: generate narration audio per chapter
- Character voices trained on descriptions
- Full audiobook export

### Advanced Immersive Scenes
- Custom scene editor (mix rain + forest + horror)
- Dynamic lighting that responds to emotional tone of text
- Beat detection: music tempo matches action scenes vs. slow scenes

---

## Phase 3 — The Netflix Vision (Months 4–6)

### StoryForge Cinema: AI Stories + Video (The Big Leap)

This is the product-defining feature that positions StoryForge AI as:
**"Netflix meets Midjourney meets Claude"**

#### How it works:
1. Writer publishes a story on StoryForge
2. They opt in to "Cinema Mode"
3. StoryForge AI automatically:
   - Extracts key scenes from each chapter
   - Generates visual prompts via Claude
   - Creates scene images via Stable Diffusion / DALL-E / Runway
   - Generates short cinematic video clips (3–8 seconds) per paragraph via Runway Gen-3 or Kling AI
   - Adds ambient sound + generated voice narration
   - Assembles into a Netflix-style episode experience

#### Technical Stack for Cinema Mode:
- **Scene extraction**: Claude parses story → identifies key visual moments
- **Image generation**: Replicate API (Stable Diffusion XL, FLUX)
- **Video generation**: Runway ML Gen-3 API or Luma Dream Machine
- **Voice narration**: ElevenLabs Turbo v2.5
- **Video assembly**: FFmpeg serverless (AWS Lambda or Remotion)
- **Streaming delivery**: Cloudflare Stream or Mux

#### Collaboration Opportunities:
- **Runway ML** — video generation API partnership
- **ElevenLabs** — voice narration integration
- **Replicate** — image generation pipeline
- **Mux** — video streaming infrastructure
- **Anthropic** — featured in Claude use case showcase

---

## Fundraising Pitch — Why Investors Should Care

### The Market
- Global eBook market: $18.1B (2024), growing 4.6% annually
- AI creative tools market: $2.3B → $21.4B by 2030
- Netflix spent $17B on content in 2024 — but 99% of stories never get produced
- 50M+ active writers online — underserved by existing tools

### The Moat
1. **Data flywheel**: Every AI interaction improves the personalization model
2. **Style profiles**: Unique, proprietary writing DNA per user — impossible to port
3. **Content library**: Published stories become training data with consent
4. **Creator lock-in**: Writers build their "AI voice" on StoryForge — switching cost is high

### The Vision (Series A Pitch)
> StoryForge AI is building the infrastructure layer for AI-native storytelling.
> We are to narrative what Spotify was to music and Netflix was to video.
> Every story has an audience. We make every story immersive, discoverable, and monetizable.

### Revenue Model
1. **Creator subscriptions**: $19/mo (Pro) · $49/mo (Studio) — AI credits + style training
2. **Marketplace commission**: 15% on story sales
3. **Sound pack sales**: $4.99–$14.99 per pack
4. **Cinema Mode**: $29/mo add-on when released
5. **Enterprise/Education**: School writing programs, $5–20/student/mo

### Comparable Exits / Comps
- Wattpad acquired by Naver for **$600M** (2021) — but no AI
- NovelAI raised **$20M** — but no marketplace or immersive reader
- Sudowrite at **$10M ARR** — but no reader experience at all
- StoryForge = Wattpad + Sudowrite + Calm + Netflix, powered by Claude

### Ask (Seed Round)
- **$2.5M Seed** to:
  - Build Cinema Mode MVP (video generation pipeline)
  - Hire 2 ML engineers for recommendation + adaptation engine
  - Marketing: target top 50k Wattpad/Sudowrite writers
  - Goal: 10k paying creators at $29/mo avg = $3.5M ARR within 18 months

---

## Next Steps to Raise
1. Launch beta with 500 writers — collect testimonials + data
2. Publish a Medium/Substack piece: "We let AI write in our exact voice — here's what happened"
3. Apply to YC W26 and a16z cultural AI cohort
4. Demo at London Tech Week, StoryForge Cinema preview
5. Build waitlist for Cinema Mode — target 10k signups before launch
