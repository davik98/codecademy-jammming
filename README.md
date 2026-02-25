# 🎬 Jammming – React TMDB Watchlist App

## 📌 Project Overview

**Jammming** is a React web application that allows users to search
for movies using the TMDB API and create a personalized watchlist.

Originally inspired by a Spotify playlist project, this application was
adapted to use the The Movie Database (TMDB) API due to API access
constraints. The core learning objectives remain the same: API
integration, state management, user interaction, and deployment.

The application demonstrates how to build a dynamic React app that
interacts with an external REST API and manages user-generated content.

------------------------------------------------------------------------

## 🌐 API Used

This project integrates with:

The Movie Database (TMDB) API  
https://developer.themoviedb.org

Main endpoints used:

-   GET /search/movie – Search movies by title  
-   GET /movie/{movie_id} – Retrieve detailed movie information  
-   GET /genre/movie/list – Retrieve movie genres

------------------------------------------------------------------------

## 🚀 Live Demo

Todo

------------------------------------------------------------------------

## 🛠 Technologies Used

-   React (Vite)
-   JavaScript (ES6+)
-   React Router
-   Axios
-   TMDB REST API
-   CSS / Tailwind
-   Git & GitHub
-   Vercel / Netlify (Todo)

------------------------------------------------------------------------

## ✨ Features

### 🔎 Movie Search

-   Search movies by title
-   Display results including:
    -   Poster
    -   Title
    -   Release date
    -   Average rating

### 📄 Movie Details Page

-   Detailed movie information:
    -   Overview
    -   Genres
    -   Runtime
    -   Rating
    -   Main cast (optional enhancement)

### 🎥 Custom Watchlist

-   Add movies to a personal watchlist
-   Prevent duplicate additions
-   Remove movies from watchlist
-   Rename the watchlist dynamically

### 📤 Export Watchlist

-   Export watchlist as a downloadable JSON file
-   Automatically reset the watchlist after export

### 💾 Optional Enhancements

-   Save watchlist to localStorage
-   Genre filtering
-   Pagination
-   Loading states & error handling
-   Responsive design

------------------------------------------------------------------------

## 🧠 Learning Objectives

Through this project, I developed:

-   Strong understanding of React component architecture
-   State management and unidirectional data flow
-   Handling asynchronous API requests
-   Working with external REST APIs
-   Managing environment variables securely
-   Deploying a production-ready React application

------------------------------------------------------------------------

## 🔐 Environment Variables

To run this project locally, create a `.env` file in the root directory:

VITE_TMDB_API_KEY=your_api_key_here

You can get your API key from: https://developer.themoviedb.org

------------------------------------------------------------------------

## 🧪 Testing & Debugging

The following functionalities were manually tested:

-   Movie search returns correct results
-   Add/remove movies from watchlist
-   Prevent duplicate entries
-   Rename watchlist
-   Export JSON file
-   API error handling
-   Responsive behavior

------------------------------------------------------------------------

## 📦 Installation & Setup

1.  Clone the repository: git clone
    https://github.com/davik98/codecademy-jammming

2.  Navigate to the project folder: cd codecademy-jammming

3.  Install dependencies: npm install

4.  Start development server: npm run dev

------------------------------------------------------------------------

## 🚀 Deployment

TODO

------------------------------------------------------------------------

## 🔮 Future Improvements

-   User authentication system
-   Save watchlist to TMDB account via authenticated requests
-   Dark mode toggle
-   Advanced filtering (by rating, year, genre)
-   Infinite scrolling
-   Unit testing with Jest & React Testing Library
-   Improved UI animations

------------------------------------------------------------------------

## 🎓 Conclusion

Jammming successfully replicates the core objectives of a Spotify
playlist project while adapting the functionality to a movie database
context.

It demonstrates API integration, state management, user interaction
handling, and production deployment — all essential skills for modern
frontend development.

------------------------------------------------------------------------

## 📎 Author

Your Name  
GitHub: https://github.com/davik98
