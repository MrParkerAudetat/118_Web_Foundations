# 2026 Fall Semester Web Foundations Development Capstone Project - Weather Dashboard
## OpenWeather API Key Setup

In order for this app to properly work, you need your own OpenWeather API key for this app to work.

1. Create a free account at `https://openweathermap.org` and generate your `API key`.
2. In the `capstone_project_final` folder, create a file named `config.js`.
3. Put this line in the file: `const API_key = "YOUR_KEY_HERE";` (Replace the placeholder with your generated API key)
4. Open `index.html` in a browser of your choice.

Disclaimer: Do not commit or share your `config.js` file. Even though `.gitignore` helps keep the API key out of the repository, the API key may still be visible to users who inspect the page because this app uses browser-based JavaScript.

## Reflection:
For the Week 16 build, I chose OpenWeather's free 5-day forecast option instead of the planned 7-day forecast because it was simpler to implement within the time available. I tested searches for Madison, Dodgeville, and London and confirmed that the weather and five-day forecast appeared. I also tested adding, reopening, and removing favorites after refreshing the page, and verified that the Dark Mode and Refresh buttons worked. For a future update, I would add a °F/°C selector that defaults to the user's preferred unit based on their locale while still letting them switch.

## AI Assistance

AI helped me understand and implement features I had not used before, including dark mode, API requests, rendering weather data, and managing favorites with `localStorage`. It also suggested adding an API-key disclaimer. I reviewed and adapted the suggestions to fit my code and project priorities, including changing the forecast from seven days to five. I tested the search, forecast, favorites persistence and removal, dark mode, and refresh behavior in the browser. AI also suggested styling ideas, which I adapted; I left some styling and stretch features for future work.

## Instructor Feedback

### Quality Work

- The browser-verified primary path now loads live Madison weather and a five-day forecast, shows clear API errors, and works without horizontal overflow at a narrow viewport.
- Favorites now add, reopen, and remove cities with localStorage persistence, and the dark-mode and refresh controls both work.
- The dashboard has clear section structure, a responsive grid, named functions, and separated API, rendering, and favorites logic. The README also gives a practical status report and an honest explanation of scope changes.

### Suggested Improvements

- Add the required 3-5 sentence Week 16 reflection: name the key build decision, the evidence that the project worked, or any blocker that remains.

    * Reflection has been added.

- Update the Tuesday status report so it does not say the dark-mode and refresh controls were hidden; the current browser version restores and tests both controls.

    * I removed the status reports in this resubmission because they were mainly just used to remind me of where I was at, I just forgot to add a reflection and remove the status reports.

- Your local `config.js` setup follows the README instructions, and the file is not included in the repository. As a helpful safeguard, add `capstone_project_final/config.js` to `.gitignore` before committing so it cannot be added accidentally. A `.env` file is not necessary for this front-end project but could be used instead of the `config.js` file.

    * `config.js` has been properly added to `.gitignore`. I did not think of using a `.env` file while working on this but that is good to know for the future.


- Expand the AI disclosure slightly to explain what you accepted or changed and how you tested that result. The README already identifies meaningful AI assistance; this will make the explanation more complete.

    * AI assistance disclosure is expanded and more clear.
