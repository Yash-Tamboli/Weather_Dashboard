# React Weather Dashboard

A responsive weather dashboard built with React and Vite that provides real-time weather information and interactive 5-day forecasts using the OpenWeather API.

## Live Demo

[View Weather Dashboard](https://weather-dashboard-gold-delta.vercel.app/)

## Features

- Real-time weather search by city name.
- Interactive 5-day weather forecast modal.
- Celsius and Fahrenheit temperature unit toggle.
- Responsive and user-friendly interface.
- Loading indicators and error state management.
- Dynamic weather data fetched from the OpenWeather API.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| OpenWeather API | Weather and forecast data |
| Vercel | Deployment |

## Getting Started

### Prerequisites

- Node.js
- npm
- OpenWeather API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Yash-Tamboli/Weather_Dashboard.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Weather_Dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env.local` file in the root directory:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

You can obtain an API key from [OpenWeather](https://openweathermap.org/api).

Do not commit your `.env.local` file to version control. Note that Vite client-side environment variables are exposed to the browser.

### Run Locally

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Usage

1. Enter a city name to retrieve current weather information.
2. View the available weather details.
3. Switch between Celsius and Fahrenheit.
4. Open the forecast modal to explore the upcoming 5-day forecast.

## Deployment

The application is deployed on Vercel.

[Visit Live Application](https://weather-dashboard-gold-delta.vercel.app/)

## Contributing

Contributions, bug reports, and feature suggestions are welcome. Feel free to open an issue or submit a pull request.

## Author

**Yash Tamboli**

[GitHub Profile](https://github.com/Yash-Tamboli)
