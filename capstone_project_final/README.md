# 2026 Fall Semester Web Foundations Development Capstone Project - Weather Dashboard

## Sunday Status Report

I was unable to get the favorites section done as well as the dark mode, settings, and refresh weather buttons functioning. I plan on getting those finished up before my presentation on Thursday. I also changed the forecast from `7` to `5` days because seven days was much more complicated to do than 5 days was.

## Tuesday Status Report

Favorites now work and the unfinished buttons (dark mode, settings, and refresh weather), have been hidden by commenting out the lines of code that created the buttons.

## OpenWeather API Key Setup

You NEED your OWN OpenWeather API key for this app to work for you.

1. Create a free account at https://openweathermap.org and generate your API key.
2. Once generated, copy the API key.
3. In the `capstone_project_final` folder, create a file named `config.js`.
4. Put this line in it: `const API_key = "YOUR_KEY_HERE";`
5. Open `index.html` in a browser.

## AI Assistance

AI helped guide me through the project and explain how to implement some of the features that I did not use much such as API and dark mode. It also helped me identify any bugs and fixed some of them (tho I changed the code).

## Instructor Feedback

### Quality Work

- The browser-verified primary path now loads live Madison weather and a five-day forecast, shows clear API errors, and works without horizontal overflow at a narrow viewport.
- Favorites now add, reopen, and remove cities with localStorage persistence, and the dark-mode and refresh controls both work.
- The dashboard has clear section structure, a responsive grid, named functions, and separated API, rendering, and favorites logic. The README also gives a practical status report and an honest explanation of scope changes.

### Suggested Improvements

- Add the required 3-5 sentence Week 16 reflection: name the key build decision, the evidence that the project worked, or any blocker that remains.
- Update the Tuesday status report so it does not say the dark-mode and refresh controls were hidden; the current browser version restores and tests both controls.
- Your local `config.js` setup follows the README instructions, and the file is not included in the repository. As a helpful safeguard, add `capstone_project_final/config.js` to `.gitignore` before committing so it cannot be added accidentally. A `.env` file is not necessary for this front-end project but could be used instead of the `config.js` file.
- Expand the AI disclosure slightly to explain what you accepted or changed and how you tested that result. The README already identifies meaningful AI assistance; this will make the explanation more complete.
