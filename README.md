# Neo Labs Official Website

A premium, futuristic software vendorship company website featuring cutting-edge design, smooth animations, and the Vibe_Coding.core sub-brand section.

## 🎨 Branding

### Neo Labs (Main Brand)
- **Colors**: Clean white background + gradient blues (#0055FF → #00C8FF)
- **Style**: Minimal, premium, futuristic aesthetic
- **Logo**: Blue gradient geometric design

### Vibe_Coding.core (Sub-brand)
- **Colors**: Deep charcoal background (#1E1E26) + Purple accents (#8A5CFF)
- **Style**: Developer-centric, AI-focused, dark futuristic UI
- **Logo**: Purple speech bubble with code brackets

## 🌐 Site Structure

### Main Pages (Neo Labs)
1. **Home** - Hero with 3D animations, service highlights, client spotlight, Vibe_Coding teaser
2. **Services** - Core, Extended, and Advanced services with feature cards
3. **Projects** - Portfolio grid with case studies and metrics
4. **Partnerships** - Partner logos and ecosystem overview
5. **Calculator** - Interactive cost estimator with multi-step flow
6. **About** - Company mission, values, timeline, team
7. **Contact** - Contact form with office hours and map

### Vibe_Coding.core Pages
1. **Landing** - Hero with animated logo, features, stats
2. **How It Works** - 4-step workflow explanation with diagrams
3. **Access System** - Multiple access paths, backend structure
4. **Pricing** - Course access, bootcamp bundle, scholarships
5. **Admin Portal** - User management dashboard (internal use)
6. **App Sync** - Technical documentation on sync system

## ✨ Features

- **Smooth Animations** - Using Motion (Framer Motion) for all transitions
- **3D Effects** - Floating elements, morphing shapes, parallax scrolling
- **Responsive Design** - Mobile-first approach with adaptive layouts
- **Glassmorphism** - Navigation bar with blur effects
- **Interactive Elements** - Hover states, micro-interactions
- **Dual Branding** - Seamless switching between Neo Labs and Vibe_Coding themes
- **Payment Integration** - Flutterwave/Paystack placeholders
- **Admin Dashboard** - Full user management interface

## 🛠️ Technologies

- **React** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Motion (Framer Motion)** for animations
- **Lucide React** for icons
- **Unsplash** for placeholder images

## 📱 Navigation Structure

```
Home
Services
Projects
Partnerships
Calculator
Vibe_Coding.core
  ├── Landing
  ├── How It Works
  ├── Access System
  ├── Pricing & Scholarship
  ├── Admin Portal (hidden)
  └── App Sync
About
Contact
```

## 🎯 Key Components

- `Navigation.tsx` - Sticky glassmorphism navbar with theme detection
- `Footer.tsx` - Responsive footer with theme switching
- All page components in `/pages` directory
- Vibe_Coding pages in `/pages/vibe-coding` directory

## 🚀 Getting Started

The application is ready to run. All routes are configured and components are built with responsive design patterns.

## 📝 Notes

- Logo images are imported from Figma assets
- Payment integration is stubbed (Flutterwave/Paystack)
- Admin portal is accessible at `/vibe-coding/admin`
- All animations are optimized for performance
- Typography follows Tailwind v4 best practices

## Vibe Coding commerce env

Create `.env` with:

- `VITE_API_BASE_URL` backend API URL
- `VITE_PAYSTACK_PUBLIC_KEY` Paystack public key

Payment success on `/vibe-coding/pricing` calls backend `POST /commerce/create-access-code` and shows: `Check your email for your vibe_coding.core access code`.
