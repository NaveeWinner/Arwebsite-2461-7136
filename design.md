# AR Vista Studio — Design System

## Brand
- Product: AR Vista Studio
- Tagline: Transform Static Print into 3D Magic

## Colors
- Background (Primary): Deep Navy `#050A18`
- Accent Gold: `#D4AF37`
- Accent Electric Blue: `#00A8FF`
- Glass Background: `rgba(255,255,255,0.05)`
- Glass Border: `rgba(255,255,255,0.1)`
- Card Dark: `#0A1628`
- Text Primary: `#FFFFFF`
- Text Muted: `rgba(255,255,255,0.6)`

## Typography
- Display: `Playfair Display` — hero headings
- Body: `Inter` — nav, body, cards, UI
- Sizes: 72px hero, 48px section, 32px card, 18px body

## Effects
- Glassmorphism: `backdrop-blur(20px)` + `rgba(255,255,255,0.05)` bg + `rgba(255,255,255,0.1)` border
- Gold Glow: `box-shadow: 0 0 30px rgba(212,175,55,0.3)`
- Blue Glow: `box-shadow: 0 0 30px rgba(0,168,255,0.3)`
- Gradient Text: gold-to-electric-blue

## Layout
- Asymmetric hero: text left, 3D phone right
- Sections full-width with deep navy bg
- Max width: 1280px, centered

## Motion (Framer Motion)
- Floating: `y: [0, -20, 0]`, duration 4s, infinite
- Scroll reveals: `opacity 0->1, y 40->0`, ease out
- Stagger children: 0.1s delay
