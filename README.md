# WritersForge 🖋️

**Poetry Writing & Analysis Platform**

A social poetry platform with AI-powered poetic device detection, built for writers to craft, analyze, and share their work.

![WritersForge Logo](./public/logo.png)

---

## Features

✨ **Smart Poetry Editor** - Write with real-time auto-save  
🔍 **Poetic Device Analyzer** - Detects metaphors, similes, alliteration, and more  
📚 **Learn Section** - Master 45+ poetic devices with examples  
👥 **Social Network** - Follow poets, like & save poems  
🎨 **Dark Academia Theme** - Beautiful dark/light modes  
♿ **Accessibility** - Dyslexia-friendly font option  
📱 **Mobile-First** - Fully responsive design  

---

## Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM v7
- **Styling**: Vanilla CSS with CSS Variables
- **Storage**: LocalStorage (migrating to Firebase/Supabase)
- **Deployment**: Vercel
- **Testing**: Vitest + React Testing Library

---

## Live Demo

🚀 **Production**: [writersforge.vercel.app](https://writersforge.vercel.app) *(deploy to get URL)*

---

## Local Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/writersforge.git
cd writersforge

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
writersforge/
├── public/              # Static assets (logo, etc)
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Editor.jsx         # Poetry editor with analyzer
│   │   ├── Analyzer.jsx       # Poetic device analyzer panel
│   │   ├── Learn.jsx          # Learning section
│   │   └── Layout.jsx         # App shell with navigation
│   ├── contexts/        # React Context providers
│   │   ├── AuthContext.jsx    # Authentication state
│   │   └── DataContext.jsx    # User/poem data management
│   ├── hooks/           # Custom React hooks
│   │   └── usePoeticAnalysis.js  # AI device detection logic
│   ├── data/            # Static data
│   │   ├── poeticDevices.json    # 45+ device definitions
│   │   └── genres.json           # Poetry genres
│   ├── pages/           # Route components
│   │   ├── Home.jsx              # Feed page
│   │   ├── EditorPage.jsx        # Write/edit poems
│   │   ├── LearnPage.jsx         # Educational content
│   │   └── Auth/                 # Login/signup/setup
│   ├── index.css        # Global styles + responsive design
│   └── main.jsx         # App entry point
├── dist/                # Production build output
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## Key Features Explained

### 🔍 Poetic Device Analyzer
- Real-time detection of 7+ devices (metaphor, simile, hyperbole, etc.)
- Click any device to highlight matches in your poem
- "Learn More" deep links to educational content

### 📝 Social Feed
- Follow other poets
- Like and save favorite poems
- Explore public poetry from the community

### 📚 Learn Section
- 45+ poetic devices with definitions
- Classic and modern examples
- Full poem excerpts with highlighted techniques

### ⚡ Mobile-Responsive
- Touch-friendly UI (44px tap targets)
- Adaptive header (hides search/username on mobile)
- Optimized for phones, tablets, and desktop

---

## Deployment

This app is deployed on **Vercel**:

1. Push to GitHub
2. Import to Vercel
3. Auto-deploy on every commit

See [Vercel Deployment Guide](./docs/vercel_deployment_guide.md) for detailed instructions.

---

## Roadmap

- [ ] **Database Migration** - Move from localStorage to Firebase/Supabase
- [ ] **Payment Integration** - Stripe for premium subscriptions ($4.99/month)
- [ ] **Advanced Analyzer** - Detect 40+ additional devices
- [ ] **PDF Export** - Download poems as PDFs (premium feature)
- [ ] **Collaborative Writing** - Real-time co-authoring
- [ ] **Mobile Apps** - iOS & Android (React Native)

---

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License - feel free to use this project as inspiration or learning material!

---

## Contact

**Developer**: farwa  
**Project**: [WritersForge](https://github.com/YOUR_USERNAME/writersforge)  
**Demo**: [Live Site](https://writersforge.vercel.app)

---

## Acknowledgments

- Poetic device definitions inspired by classical poetry education
- Dark Academia aesthetic inspired by literary traditions
- Icons: Emoji (native browser support)
- Fonts: Google Fonts (Merriweather, Inter)

---

**Built with ❤️ for poets, by poets**
