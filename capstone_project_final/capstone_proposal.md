# 118 Web Foundations Capstone Project Proposal

## Project name: Weather Dashboard

## Selected project track: 
Web Application.

## One-sentence description: 
Program that tracks weather across different cities.

## Intended user or audience: 
Users in those areas that want to check the weather 

## Core purpose: 
Check the weather in the local area and other saved cities.

## Required pages/views/sections:

1. Home/Dashboard - main weather display for selected city with current conditions and ~~7-day~~ 5-day forecast

2. City list/Favorites panel - quick access to saved/favorite cities

3. Search/Add cities - search bar to add new cities to track

## Required features:

1. Real API integration (OpenWeather) for current weather and ~~7-day~~ 5-day forecast

2. Search for cities and display current weather plus ~~7-day~~ 5-day forecast

3. Add/remove cities from favorites list with localStorage persistence

4. Responsive design that works on both mobile devices and desktop 

## Optional/stretch features:

1. Dark mode toggle.

2. Temperature unit toggle (°F/°C).

3. Weather icons/images for conditions.

4. Recently searched cities list.

5. Status messages when adding/removing favorites ("Adding city to favorites...", "Removing city from favorites...").

6. Ability to use the enter or tab key.

7. Humidity.

8. Wind speed.

## Features for Future Iterations:

1. Real time weather tracking.

2. Weather by hour.

3. Geolocation.

4. Weather alerts.

5. 7-day forecast (requires payment information to access full 7-day week API)

## HTML structure plan: 

* Header with logo

* search bar to add new cities

* main content area showing current weather for selected city with current conditions (temperature, humidity, ~~wind speed~~, etc.)
* ~~7-day~~ 5-day forecast cards below.

* sidebar or section displaying favorite cities as clickable cards to switch between them. 

* footer with API attribution forecast for the week.

## CSS styling/layout plan: 

* Two-column layout on desktop (main weather + favorites sidebar), stacked single column on mobile. 

* White and black color scheme with the option to switch to dark mode. 

* Responsive breakpoints at 768px (tablet) and 480px (mobile) to match device used.

* Flexbox for arranging weather details and buttons, CSS Grid for forecast cards. 

* Smooth transitions and hover effects on interactive elements. 

## JavaScript interaction plan: 

* Event listeners for city search

* Switch between cities. 

* Add/remove favorite cities. 

* Fetch API calls to OpenWeather with async/await for current weather and 7-day forecast. 

* DOM manipulation to render weather cards and update display. 

* State management tracking current city, list of cities, and weather data. 

* localStorage functions to save and load favorites and recently searched cities.

## Form/input plan: 

* City search input with text validation (minimum 2 characters, not empty).

* Submit on button click or Enter key (the enter key is an optional/stretch feature so it might not make it into the final submission). 

* If input is invalid, display a validation error.

## Data/state plan: 

* Global app state object tracking: current selected city, array of all tracked cities, current weather data from API, 7-day forecast array, favorite cities array, recently searched cities array. LocalStorage keys for favorites and recent searches. (Temperature unit preference (F/C) may be added if a temperature toggle feature is implemented in the final submission)

## Performance/security/UX refinement plan: 

* Loading spinner or message during API fetch. 

* Clear error messages for failures (city not found, network errors). 

* Basic input validation (check city name is not empty, is text only). 

* Validate API responses before rendering to handle bad data. 

* Empty state messaging when no cities added. 

* Simple styling to make the app easy to read and use.

Simulated login disclosure, if used: N/A - No login/authentication used

## Week 16 build priorities:

1. OpenWeather API integration working - fetch current weather and 7-day forecast successfully

2. Display weather on page with ability to search and switch between multiple cities

3. localStorage saving and loading of favorites and recently searched cities

## Week 17 presentation readiness priorities:

1. All features polished and bug-free with proper error handling for API failures and invalid input

2. Responsive design fully tested on mobile, tablet, and desktop. Dark mode toggle working if implemented.

3. Cross-browser testing complete, README documentation written, presentation demo script ready

## What I should be able to explain:

- How to fetch data from an external API (OpenWeather) and handle the response

- Using async/await to handle asynchronous code

- Updating the webpage dynamically by manipulating the DOM (changing HTML/CSS with JavaScript)

- Storing data (favorite cities for example) in localStorage so the data stays there even when the user closes or reopens the application.

- Making a responsive design that works on mobile and desktop using CSS media queries

- Handling errors when the API fails or the user enters invalid input

- How to organize state/data in my application

## Instructor Feedback