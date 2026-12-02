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

//===== DIALOGS =====
const detsbtnCooper = document.querySelector("#detsbtnCooper");
const detsbtnCali = document.querySelector("#detsbtnCali");

const cooperDialog = document.querySelector("#cooperDialog");
const caliDialog = document.querySelector("#caliDialog");

const cooperClose = document.querySelector("#cooperClose");
const caliClose = document.querySelector("#caliClose");

detsbtnCooper.addEventListener("click", function() {
    cooperDialog.showModal();
});

detsbtnCali.addEventListener("click", function() {
    caliDialog.showModal();
});
cooperClose.addEventListener("click", function() {
    cooperDialog.close();
});
caliClose.addEventListener("click", function() {
    caliDialog.close();
});

const cooperForm= document.querySelector("#cooperForm");
const caliForm = document.querySelector("#caliForm");

const cooperOutput = document.querySelector("#cooperOutput");
const caliOutput = document.querySelector("#caliOutput");

function displayCooperDetails(event) {
    event.preventDefault();

    const breed = document.querySelector("#cooperBreed").value.trim();
    const nickname = document.querySelector("#cooperNickname").value.trim();
    const age = document.querySelector("#cooperAge").value.trim();
    const gender = document.querySelector("#cooperGender").value.trim();
    const length = document.querySelector("#cooperLength").value.trim();
    const weight = document.querySelector("#cooperWeight").value.trim();
    const height = document.querySelector("#cooperHeight").value.trim();
    const color = document.querySelector("#cooperColor").value.trim();
    const favoriteActivity = document.querySelector("#cooperFavoriteActivity").value.trim();

    if (!breed || !nickname || !age || !gender || !length || !weight || !height || !color || !favoriteActivity) {
        cooperOutput.textContent = "Please fill in all fields.";
        return;
    }

    cooperOutput.textContent = 
`Breed: ${breed}
Nickname: ${nickname}
Age: ${age}
Gender: ${gender}
Length: ${length}
Weight: ${weight}
Height: ${height}
Color: ${color}
Favorite Activity: ${favoriteActivity}`;
}

function displayCaliDetails(event) {
    event.preventDefault();

    const breed = document.querySelector("#caliBreed").value.trim();
    const nickname = document.querySelector("#caliNickname").value.trim();
    const age = document.querySelector("#caliAge").value.trim();
    const gender = document.querySelector("#caliGender").value.trim();
    const length = document.querySelector("#caliLength").value.trim();
    const weight = document.querySelector("#caliWeight").value.trim();
    const height = document.querySelector("#caliHeight").value.trim();
    const color = document.querySelector("#caliColor").value.trim();
    const favoriteActivity = document.querySelector("#caliFavoriteActivity").value.trim();

    if (!breed || !nickname || !age || !gender || !length || !weight || !height || !color || !favoriteActivity) {
        caliOutput.textContent = "Please fill in all fields.";
        return;
    }

    caliOutput.textContent = 
`Breed: ${breed}
Nickname: ${nickname}
Age: ${age}
Gender: ${gender}
Length: ${length}
Weight: ${weight}
Height: ${height}
Color: ${color}
Favorite Activity: ${favoriteActivity}`;
}

cooperForm.addEventListener("submit", displayCooperDetails);
caliForm.addEventListener("submit", displayCaliDetails);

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


// Week 15 Tasks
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


// Week 12 Tasks
const searchPets = document.querySelector("#searchPets");
const filterStatus = document.querySelector("#filterStatus");
const cooperPet = document.querySelector("#cooper-pet");
const caliPet = document.querySelector("#cali-pet");
const dynamicDuoPet = document.querySelector("#dynamic-duo-pet");

const petSections = [cooperPet, caliPet, dynamicDuoPet];

let filterRunCount = 0;

const pets = [
    { id: "cooper-pet", name: "Cooper" },
    { id: "cali-pet", name: "Cali" },
];

function filterPets() {
    filterRunCount += 1;
    const searchTerm = searchPets.value.trim().toLowerCase();

    const matches = pets.filter(function (pet) {
        return pet.name.toLowerCase().includes(searchTerm);
    });

    cooperPet.style.display = matches.some (p => p.id === "cooper-pet") ? "block" : "none";
    caliPet.style.display = matches.some (p => p.id === "cali-pet") ? "block" : "none";

    const bothMatch = matches.length === 2;
    dynamicDuoPet.style.display = bothMatch ? "block" : "none";

    filterStatus.textContent = `Filter run count: ${filterRunCount} time(s). Showing ${matches.length} pet(s).`;
    }

// searchPets.addEventListener("input", filterPets); (This was apart of Monday's task. It is now being updated for Wednesday's task.)
let debounceTimer = null;
searchPets.addEventListener("input", function (){
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(filterPets, 300);
});

    const clearButton = document.querySelector("#clearButton");

    function clearFilter() {
        searchPets.value = "";
        filterPets();
    }

    if (clearButton) {
        clearButton.addEventListener("click", clearFilter);
    }

filterPets();

