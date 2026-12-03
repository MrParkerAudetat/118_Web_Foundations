# Web Foundations Week 13 - Security & Reliability

## Summary

I continued working on my "pets" page from last week's assignment. I decided to add a details feature for the pets page using native HTML dialogs. Users can click the "Details" button next to each pet's name to open a form where they can enter and save pet information (breed, nickname, age, gender, length, weight, height, color, favorite activity). The information is displayed safely using `textContent` to prevent security vulnerabilities.

## AI Assistance

- Helped me step-by-step through building native `<dialog>` elements.
- Reminded me about the difference between `<form>` and button event handlers.
- Helped remind me why `textContent` is safer than `innerHTML` for displaying user input.
- Assisted with debugging selector ID mismatches that prevented the form submission from working.
- Provided CSS styling so that the "Details" button would be next to the pet names.

## What I did

- Came up with the idea to do a details form on my pets page.
- Decided to add gender, length, and nickname fields.
- Had the idea to have a seperate details box so that the feature stood out more instead of being "hidden" behind clicking the pet name, which the average user would probably not find on their own, or at least intentionally.

## Instructor Feedback

### Quality Work

- Cali's form gives useful feedback for missing fields and displays entered text safely with `textContent`.
- You explained your design choices and how AI supported your learning.

### Suggested Improvements

- Match Cooper's breed field ID to its JavaScript selector, and guard pet-specific listeners so the home page can initialize.
- This mismatch shows that you may need to do more interactive testing to ensure that all form fields and event listeners are correctly linked and functioning as expected.
- If AI helped you with the problems, I don't see where you corrected the issues from its potential suggestions.
- Suggested additional reflection: Add the required reliability note and reflection: explain what could go wrong, how your safeguards help, and how anticipating problems changed your approach.
