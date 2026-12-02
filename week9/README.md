# Web Foundations Week 9 - Modular Thinking

## Summary

This week focused on organizing JavaScript by responsibility. The personal dashboard's script uses named functions to separate random section selection, greeting display, and event handling while keeping the existing behavior in one file.

## What I Practiced

- `displayGreeting(name)` shows a prompt for an empty name or a welcome message with the entered name in bold.

* Was removed since it was no longer needed.

- `nameSubmission()` reads and trims the input, then coordinates the greeting update.

- Event listeners that connect the buttons to their event handlers.

## AI Assistance

AI was used to help me with a step-by-step explanations of modular thinking. It also helped me with suggestions for separating responsibilities, and feedback while reorganizing the script.js file.

I implemented a majority of the comments inside of the file, made changes to the code, renamed functions, and came up with the idea to make the entered name bolded (even though it had nothing to do with this particular assignment, I wanted to add it anyway).

## Instructor Feedback

### Quality Work

- You separated section selection, display updates, greeting logic, and button handling into clearly named functions, meeting the assignment’s modular structure goal.
- The greeting still handles blank and entered names, and the delayed section chooser still works; browser checks confirmed both behaviors without console errors.
- Your README explains how AI supported your refactoring and identifies changes you made, including the bold-name improvement. The code comments also clarify why you removed the extra greeting-message function.

### Suggested Improvements

- In `home.html`, combine the two `<main>` elements into one main landmark and organize the panel within it.
