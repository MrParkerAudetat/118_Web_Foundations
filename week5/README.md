# Week 5 - DOM Interaction & Events

## Monday: Button Text Change

- Select an HTML element with `document.querySelector()`
- Listen for a click event with `addEventListener()`
- Update the page with `textContent`

## Wednesday: Input Validation

- Read input value with `.value`
- Trim whitespace with `.trim()`
- Validate the input is not empty
- Display different feedback for valid and invalid input

## Features Added

- A selector button that chooses a random section that has a 1-second delay between the button being pushed and the section b eing chosen.
- Input field that validates user name
- If input is invalid (user not typing in a name), an error message displaying "No name has been entered" will show up.
- If input is valid, the user gets a personalized greeting.

## AI Assistance

I used week 8's work to implement these features because I was working backwards. I used AI guidance for logic patterns but wrote the code myself. I came up with the `greeting` ID and error message "No name has been entered."

## Instructor Feedback

### Quality Work

- The section picker updates its status after a delay, and the name input gives distinct feedback for blank and valid entries.
- Trimming the name before checking it handles whitespace-only input, and the README explains what the input validation does.

### Suggested Improvements

- Add the required 2–3 sentence reflection about how connecting JavaScript to the page changed your understanding of websites.
- The A4 assignment required an additional function, but [week_4_script.js](../week4/week_4_script.js) contained only `getRoundStatus`. Check off each refinement requirement before submitting future work.
- In `home.html`, use a `section` or `div` for the interaction panel instead of nesting a second `<main>`, and move the footer inside the document body before its closing tags.
