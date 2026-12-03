# Week 14 - UX & Refinement

## Frictions AI Identified
- Long, vague heading text made the feature unclear.
- Generic button labels ("Submit" instead of "Submit Name")
- Cramped spacing made the form feel crowded
- Initial status message didn't clearly set expectations 
- No visual emphasis (such as bolding) when a section was chosen


## Frictions I identified 
- Mobile header text cut off on more narrow screens (more specifically "questions" header)
- Scrolling on mobile devices takes a bit long (although I did not change that but will in the future by adding a collaspible cards feature to reduce scrolling).


## Improvements Made
1. **Clearer button labels:** For example, I changed "Submit" to "Submit Name" to make the button more clear and specific to this project.
2. **Better heading:** I shortened and simplified the header 1 for quicker understanding
3. **Initial feedback:** Changed status message to "Button not clicked yet" to set clear expectations
4. **Visual emphasis:** Made the chosen section name bold using `<strong>` tags so it popped out more.
5. **Added spacing:** Created the `.panel` CSS class with padding, margins, and styled form elements to make the page look much cleaner.
6. **Mobile responsiveness:** 
   - Stacked nav links vertically on narrow screens
   - Reduced the font size of the header.
   - Set input font to 16px for better accessibility
   - Adjusted nav spacing for phone-sized widths


## AI Assistance
I worked with AI to identify friction points in my project and get CSS suggestions. All changes made were applied by me. The logic and improvements are my own. It also helped me format this README.


## Side Note
Only home.html, script.js, and styles.css got updated. The other pages will get updated at a later point but before the final submission date.


## Instructor Feedback

### Quality Work
- You identified usability issues in the heading, button label, status message, and mobile navigation, then documented the changes and their intended benefit.
- The responsive CSS stacks the navigation and reduces the heading size on narrow screens; at a 390px viewport, the Questions heading fit and the navigation was vertical.
- The delayed section chooser and name feedback still work; browser checks confirmed both name outcomes and the chosen-section emphasis.

### Suggested Improvements
- Correct the main-content landmarks: `questions.html` has a closing `</main>` without an opening one, while `home.html` opens a second `<main>` inside the first. Use one `<main>` per page and keep the footer inside the body.
- You noted that scrolling on mobile still feels long. Consider a small navigation or content adjustment in a future refinement, while keeping the page easy to scan.
