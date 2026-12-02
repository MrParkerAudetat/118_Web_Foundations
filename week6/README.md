# Web Foundations Week 6 - Debugging and Problem Solving

## Bugs Noticed

* HTML structure had two <main> areas in home.html. (AI)

* Footer was outside the body in home.html. (AI)

* hobbies_and_interests.html had an incorrect navigation label (FAQ) for href=questions.html. (Me)

* found an unused .hero styling in styles.css. decided to keep it after testing it out on the home page. (AI/Me)

* Home page implied cards were clickable when they were not. Changed wording so cards described pages. (AI/Me)

* Removed a stray backtick from Questions page title. (Me)

* Removed unnecessary Personal Life page and everything related to it. (Me)

* Replaced Personal Life card with Pets card which worked. (Me)

## AI Assistance
I had AI help me go through some of the debugging process. It helped me point out four bugs/quirks. Though 2 of them (the .hero style and clickable cards) I made the decision whether or not to adjust those features.

## Instructor Feedback

### Quality Work
- You identified several concrete issues across the site and distinguished your own findings from AI-assisted ones.
- The updated navigation labels and page copy are clearer. I verified the section picker and name feedback still work after the changes, with no browser console errors.

### Suggested Improvements
- The home page still has two nested `<main>` elements. Replace the interaction panel's second `<main>` with a `<section>` or `<div>`, then verify the page structure.
- Expand the debugging report for each issue: describe how you noticed it, the specific change you made, and how you confirmed the fix. The current list names issues and contributors but does not consistently document the investigation and verification A6 requires.
- Add the required 2–3 sentence reflection on how your problem-solving approach changed during the assignment.