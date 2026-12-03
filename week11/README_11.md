# Assignment 11: State Management

## Monday (Iteration 1)

### I created a website that keeps track of assignments completed. I created 4 constants and one let function that sets the completed assignments at 0. There are 3 buttons/functions that the user will use to add, subtract, or reset the assignment(s). I also added an "if" statement under the subtractAssignment function that prevents the user from having negative assignments completed.

## AI Assistance (Monday and Tuesday)

### No AI was used to help with this part of the assignment.

## Thursday

### On Thursday I added a storage key constant that allows the data to be stored so when the user leaves the site, they can easily come back and pick up right where they left off. I also added another function, this along side the localStorage variable also helps the data to be stored.

## AI Assistance (Thursday)

### I did have AI help me with this part of the assignment. It helped me add the feature to save the data onto the website. I did use what was given to me essentially outside of a function name that I changed (saveCount -> saveAssignments).

## Instructor Feedback

### Quality Work

- The counter updates for add, subtract, and reset, and the subtract action correctly prevents the count from going below zero. Browser checks confirmed these behaviors.
- The second iteration restores the saved count after a reload and shows the completion alert when the count reaches 16; the browser checks found no console errors.
- Your Monday/Thursday notes explain the state and persistence changes, and you disclose what AI helped with and the function name you changed.

### Suggested Improvements

- I see that you did not include the CSS file requested in the submission requirements; neither HTML file currently links a stylesheet. I did not count this against you for functionality, but it is something to address for completeness.
- In `addAssignment()`, `saveAssignments()` is called directly and again by `renderCount()`. Keeping the save in one place would avoid the duplicate write.
