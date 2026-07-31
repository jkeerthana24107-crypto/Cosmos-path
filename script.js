// SELECTING ELEMENTS

const heading = document.getElementById("mainHeading");

const description = document.getElementById("description");

const nameInput = document.getElementById("nameInput");

const updateBtn = document.getElementById("updateBtn");

const darkModeBtn = document.getElementById("darkModeBtn");

const blueThemeBtn = document.getElementById("blueThemeBtn");

const increaseFontBtn = document.getElementById("increaseFontBtn");

const decreaseFontBtn = document.getElementById("decreaseFontBtn");

const hideImageBtn = document.getElementById("hideImageBtn");

const resetBtn = document.getElementById("resetBtn");

const profileImage = document.getElementById("profileImage");


// FONT SIZE TRACKER

let currentFontSize = 40;


// UPDATE HEADING

updateBtn.addEventListener("click", function(){

    const userText = nameInput.value;

    if(userText === ""){

        alert("Please enter some text");

        return;
    }

    heading.innerHTML = userText;

    nameInput.value = "";
});


// DARK MODE

let darkMode = false;

darkModeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    darkMode = !darkMode;
});


// BLUE THEME

blueThemeBtn.addEventListener("click", function(){

    document.body.classList.toggle("blue-theme");
});


// INCREASE FONT SIZE

increaseFontBtn.addEventListener("click", function(){

    currentFontSize += 5;

    heading.style.fontSize = currentFontSize + "px";
});


// DECREASE FONT SIZE

decreaseFontBtn.addEventListener("click", function(){

    currentFontSize -= 5;

    heading.style.fontSize = currentFontSize + "px";
});


// HIDE/SHOW IMAGE

let imageVisible = true;

hideImageBtn.addEventListener("click", function(){

    if(imageVisible){

        profileImage.style.display = "none";

        imageVisible = false;
    }

    else{

        profileImage.style.display = "block";

        imageVisible = true;
    }
});


// RESET PAGE

resetBtn.addEventListener("click", function(){

    heading.innerHTML = "Welcome Developer";

    heading.style.fontSize = "40px";

    currentFontSize = 40;

    document.body.classList.remove("dark-mode");

    document.body.classList.remove("blue-theme");

    profileImage.style.display = "block";

    imageVisible = true;
});