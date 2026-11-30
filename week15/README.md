# Web Foundations Week 15 - Forms & Input Systems

## Summary
I (with the help of AI) built a simulated login form that demonstrates form submission, input validation, and user feedback. The form validates that username and password fields are filled, checks credentials against demo values (student for username and practice for password), and displays the appropriate success or error messages depending on the input(s).

## What I Did
- Created `login.html` with a login form containing username and password input fields
- Added form submission handler in `script.js` with `event.preventDefault()` to stop page reload
- Implemented input validation that checks for empty fields and shows appropriate error message
- Added credential verification against demo user object
- Wrapped event listeners in conditional checks to prevent errors on pages without certain elements (null safety)
- Added CSS styling to make login page match with the rest of my website.

## AI Assistance
- Provided step-by-step guidance to help me build the login form independently (instead of AI doing the coding for me):
- Suggested code structure for validation and credential checking
- Helped debug issues (missing script link, removed `required` attribute, null element errors)
- Debugged why the validation messages weren't showing and helped identify the root cause of the errors.

## Instructor Feedback



