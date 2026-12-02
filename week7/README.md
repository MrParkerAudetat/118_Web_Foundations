# Web Foundations Week 7 - Structured Behavior

## Refactors:
I did not do any refactoring because I really did not see the need to do any because I felt like it was clear enough and it did it's intended purpose. Also, I felt like if I did any refactoring, I would have done it just for the sake of change instead of actually improving the clarity of anything.

## AI Assistance
AI helped me go through the steps one-by-one and explain what I am doing. It did suggest code but none of it was used. I asked AI whether my code needed refactoring, and it agreed that I didn't need to change anything. It suggested ideas for if I wanted to change anything, but I did not use them as mentioned before.

## Instructor Feedback

### Quality Work
- The existing section picker and name validation still work; browser checks confirmed both name outcomes and the delayed section update without console errors.
- Your README clearly states why you chose not to refactor and discloses the AI guidance you received.
- Your reasoning is thoughtful: changing code only for the sake of change would not improve clarity. No deduction is made for choosing to keep working code as it is.

### Suggested Improvements
- In a future reflection, connect this reasoning directly to what you learned about readability and what evidence would tell you that refactoring is worthwhile.
- Keep using clear, named functions when a change would improve organization or make responsibilities easier to follow.

### Optional Refactoring Suggestions
These are ideas for future practice, not changes required for this submission:
- Move the random section selection into a small `getRandomSection()` function so that choosing a section is separate from displaying it.
- Replace the inline submit callback with a named `handleNameSubmit()` function to make the name-checking and greeting behavior easier to find.
- Keep `startDelay()` focused on the click flow: show the temporary status, wait, then display the selected section.