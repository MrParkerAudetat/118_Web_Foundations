// ===== DOM SELECTORS =====
const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginMessage = document.querySelector("#loginMessage");
const chooseSection = document.querySelector("#chooseSection");
// ... etc.
const status = document.querySelector("#status");
const sections = ["Pets", "Hobbies and Interests", "Questions", "Future"];
const nameInput = document.querySelector("#nameInput");
const submitName = document.querySelector("#submitName");
const greeting = document.querySelector("#greeting");

function displayChosenSection(section) {
    status.innerHTML = "<strong>" + section + "</strong>.";
}

function randomSection() {
    const randomIndex = Math.floor(Math.random() * sections.length);
    return sections[randomIndex];
}

/// Starts the delay for choosing a section and updates status text.
function startDelay() {
    // Display update: show a section is being chosen.
    status.textContent = "Choosing section...";
    
    setTimeout(function () {
        const chosen = randomSection();
        // instead of using "const chosen = sections[Math.floor(Math.random() * sections.length)];" directly, I created a function up above called randomSection() to do that same role instead.
        // Display update: show chosen section.
        displayChosenSection(chosen);
        // instead of using status.innerHTML directly. I instead chose to use the displayChosenSection function to make it more clear.
    }, 1000);
}

function displayGreeting(name) {
    greeting.replaceChildren();

    if (!name) {
        greeting.textContent = "No name has been entered. Please enter your name.";
        return;
    }

greeting.append("Welcome, ");
const nameBold = document.createElement("strong");
nameBold.textContent = name;
greeting.append(nameBold, "!");

}

// There was a getGreetingMessage function here, but I removed it because since it was no longer needed due to displayGreeting now handling both cases directly instead of one handling the other.

function nameSubmission() {
    const name = nameInput.value.trim();
    // Display update: show a greeting or prompt based on the entered name.
    displayGreeting(name);
    // Removed the if/else statement and replaced it with a single call to displayGreeting.
}

// Event handlers: connect button clicks to the code that responds to them.
if (chooseSection) {
    chooseSection.addEventListener("click", startDelay);
}

if (submitName) {
    submitName.addEventListener("click", nameSubmission);
}
// The body that was originally here got moved into the nameSubmission function for better organization and clarity.

// Demo credentials for login (for testing purposes).
const demoUser = {
    username: "student",
    password: "practice"
};

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const enteredUsername = usernameInput.value.trim();
        const enteredPassword = passwordInput.value.trim();

        // Check for empty fields FIRST
        if (enteredUsername === "" || enteredPassword === "") {
            loginMessage.textContent = "Both fields are required.";
            return;  // ← EXIT HERE if empty!
        }

        // Then check credentials
        if (enteredUsername === demoUser.username && enteredPassword === demoUser.password) {
            loginMessage.textContent = "Login successful!";
        } else {
            loginMessage.textContent = "Invalid username or password.";
        }
    });
}
// Removed redundant login check outside the event listener.