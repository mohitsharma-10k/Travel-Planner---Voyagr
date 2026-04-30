# Voyagr: Cinematic Travel Planner 🌍

Voyagr is a premium, India-first travel planning platform designed to make itinerary building intuitive, visual, and budget-friendly. It allows users to discover destinations, create day-by-day itineraries, and manage expenses dynamically.

## ✨ Features

- **Cinematic UI**: A sleek dark-mode aesthetic with smooth animations powered by Tailwind CSS and Framer Motion.
- **Debounced Smart Search**: Instantly filter through famous and underexplored destinations without performance lag.
- **Trip Creation Wizard**: A seamless multi-step form to guide you through selecting dates, travelers, and an ideal budget.
- **Dynamic Budget Cockpit**: Visual expense tracking using Recharts.
- **Real-Time Currency Conversion**: Instantly recalculate your entire trip budget into different currencies via live exchange rates.

## 🔌 Integrated APIs

This project is powered by four external APIs to provide rich, real-time data:
1. **Unsplash API**: Dynamically fetches high-quality, landscape photography for destinations.
2. **OpenWeatherMap API**: Provides live temperature data and weather forecasts for your planned stops.
3. **OpenTripMap API**: Fetches relevant points of interest and top attractions for the destination detail page.
4. **ExchangeRate-API**: Pulls live conversion rates to seamlessly switch your budget view between INR, USD, EUR, etc.

## 🛠️ Tech Stack

- **Frontend**: React (v19) via Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit (`react-redux`)
- **Routing**: React Router v7
- **Data Fetching**: Axios
- **Charts**: Recharts
- **Icons**: Lucide React

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mohitsharma-10k/Travel-Planner---Voyagr.git
   cd Travel-Planner---Voyagr
