# Web Foundations Week 12 - Performance & Efficiency

## Summary
I (with the help of AI) built a pet filter for the pets page that demonstrates performance optimization through debouncing. The filter searches pets by name (Cooper or Cali), displays a run counter to show how many times filtering executes, and uses debounce to reduce unnecessary work when typing quickly.


## What I Did
- I modified `pets.html` to have a search input box and wrapped pet sections.

- I created filter logic in `script.js` that searches pets and shows/hides sections based on search term.

- I added a run counter that increments each time the filter runs (to show repeated work).

- I implemented debounce optimization using `setTimeout()` and `clearTimeout()` to have a 300ms delay after typing stops before filtering.

- Not apart of this assignment but I came up with the idea to add a Clear Search button that empties the search box and resets the filter.

- Used null-safety checks to prevent errors on pages without filter elements


## AI Assistance
- Guided me step-by-step to understand the assignment goal (observe repeated work, then optimize).

- Helped me choose between dropdown vs search box. I ended up choosing search box since it was more inline to what I was supposed to do for this week's assignment.

- Pointed out the missing `<script>` tag in pets.html and missing `pets` array definition.

- Explained the debounce pattern and how `clearTimeout` prevents unnecessary filtering.

- Suggested improving the button from "Filter" to "Clear Search" for better UX design.

## Instructor Feedback



