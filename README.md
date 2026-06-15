# ITSHOWTIME - Intelligent Movie Discovery & Booking Platform

## Overview

ITSHOWTIME is a next-generation intelligent movie discovery and booking notification platform built for the Indian market. Unlike traditional booking platforms, ITSHOWTIME focuses on intelligent movie discovery, personalized location-based recommendations, and instant booking alerts.

## 🎬 Key Features

- **Intelligent Movie Discovery** - AI-powered recommendations
- **Location-Based Trending** - Discover what's trending near you
- **Smart Booking Alerts** - Get instant notifications before tickets sell out
- **Theater-Specific Tracking** - Know which theaters have highest demand
- **Premium Booking Experience** - Seamless seat selection and payment
- **Admin Dashboard** - Complete content and analytics management

## 🛠 Tech Stack

- Next.js 14, React 18, TypeScript
- TailwindCSS, Framer Motion
- Zustand, Radix UI
- QR Code generation, Date utilities

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 📁 Project Structure

```
src/
├── app/              # Next.js app directory
├── components/       # Reusable UI components
├── pages/           # Page components
├── store/           # Zustand state management
├── types/           # TypeScript definitions
├── utils/           # Helper functions
└── styles/          # Global styles
```

## 📱 Features

### Homepage
- Cinematic hero section with movie background
- Horizontal movie carousel with autoplay
- Location-based trending movies section
- Responsive design for all devices

### Movie Details
- Immersive poster and trailer preview
- Cast and crew information
- Release countdown timer
- Format options (IMAX, Dolby, 3D, 2D)
- Nearby theaters list

### Notification System
- Premium modal for notification registration
- City, theater, screen selection
- Simulated WhatsApp notifications
- Email delivery simulation

### Booking Flow
- Theater and timing selection
- Interactive seat layout
- Seat locking mechanism
- Countdown timer (5 minutes)

### Payment Demo
- Simulated Razorpay payment flow
- Multiple payment methods
- Processing animation

### Ticket Delivery
- QR code generation
- Booking confirmation
- Email and WhatsApp delivery simulation

### User Dashboard
- Notification subscriptions
- Booking history
- Saved movies
- Profile settings

### Admin Dashboard
- Movie management
- Booking control
- Analytics and metrics
- Notification triggering

## 🎨 Design Philosophy

- Premium cinematic experience
- Glassmorphism effects
- Smooth animations
- Dark theme with accent colors
- Production-ready animations
- Mobile-first responsive design

## 📊 Demo Data

Includes realistic Indian movie data:
- Interstellar Re-release
- Coolie
- Kantara Chapter 1
- War 2
- Kalki 2898 AD
- Pushpa 3

Theaters:
- PVR Orion Mall, Bengaluru
- INOX Garuda Mall
- Cinepolis Nexus Shantiniketan
- PVR Vega City
