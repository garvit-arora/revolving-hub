# Revolving Hub

A premium single-page application for Revolving Hub company, featuring a unique blackboard-style aesthetic with hand-drawn doodles and smooth GSAP animations.

## Tech Stack

- **Framework**: React (Vite)
- **Animations**: GSAP (GreenSock Animation Platform)
- **Smooth Scroll**: Lenis
- **Icons**: Lucide React
- **Styling**: Vanilla CSS with Blackboard Theme

## Design Philosophy

The project utilizes a "Blackboard" theme, characterized by:
- **Dark Backgrounds**: Textured dark surfaces simulating a slate blackboard.
- **Chalk Typography**: Hand-drawn style fonts (Architects Daughter & Patrick Hand).
- **Hand-drawn Doodles**: Randomly generated and animated SVG doodles.
- **Micro-interactions**: Subtle scale and opacity changes on hover and click.

## Features

- **Smooth Scrolling**: Implemented using Lenis for a premium feel.
- **Interactive Previews**: Startup showcases feature an animated "simulated site" overlay.
- **Custom Cursor**: A chalk-like trailing cursor that reacts to interactions.
- **Particle System**: Subtle chalk dust particles floating in the background.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## Deployment

### Vercel / Netlify

This project is ready for deployment on Vercel or Netlify.
1. Connect your repository.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Deploy!

## Custom Animations

Animations are located in individual components using GSAP:
- `Hero.jsx`: Entrance sequence for the title and subtitle.
- `Blog.jsx`: Scroll-triggered entrance for article cards.
- `Team.jsx`: Hover effects for profile cards.
- `StartupOverlay.jsx`: Modal transition for simulated site previews.
- `ChalkDust.jsx`: Canvas-based particle simulation for environmental atmosphere.
