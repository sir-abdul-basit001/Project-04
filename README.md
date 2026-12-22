# CineScope

A vintage-inspired movie search app built for Interndom Frontend Development Internship, Task 04: Web App with Live API Data.

## Features

- Search movies by title using the OMDb API.
- View posters, ratings, release year, runtime, genre, plot, director, and cast.
- Loading spinner and error messages for failed searches.
- Save the last three searches in local storage.
- Responsive layout with animated movie cards and a vintage scrapbook theme.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API and async/await
- OMDb API
- Vite

## Project Structure

```text
Task-04-Live-API-App/
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup

1. Clone the repository and open the project folder.
2. Install dependencies with `npm install`.
3. Request a free API key at https://www.omdbapi.com/apikey.aspx.
4. Create a `.env` file in the project root and add your key:

```env
VITE_OMDB_API_KEY=your_api_key
```

5. Start the development server with `npm run dev`.
6. Open the local URL shown in the terminal.

Use only the API key in the environment variable, not the full API URL. Restart the development server after changing `.env`.

## Build

```bash
npm run build
npm run preview
```

## Environment Variables

Keep `.env` out of Git. Vite exposes `VITE_` variables in the browser bundle, so this setup does not keep the key private in a deployed app. A backend proxy is needed to keep the key server-side.

## Internship Task

This project demonstrates API integration, asynchronous JavaScript, loading states, error handling, local storage, and responsive design.

## Author

Abdul Basit
