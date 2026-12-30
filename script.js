// Variables

let currentCard = 0;
let showingAnswer = false; // becomes true when the answer needs to be shown
let flashcards = [];
let Mode = "field";

const makerinput = document.getElementById("makerinput");

const textEntry_Div = document.getElementById("textEntry_Div");
const fieldEntry_Div = document.getElementById("fieldEntry_Div");

const FieldRows = document.getElementById("FieldRowsDiv");

/*
    function that creates the flashcards variable from the text area

let flashcards = [
    ["What is 1+1?", "2"],
    ["Capital of France?", "Paris"],
    ["What color is the sky?", "Blue"]
];
*/
function changeMode(){  
    readFlashcard();

    if (textEntry_Div.style.display === "flex"){ // if Mode === "field"
        textEntry_Div.style.display = "none";
        fieldEntry_Div.style.display = "flex";
        Mode = "field";
        FieldRows.innerHTML = "";
        for (let [question, answer] of flashcards){
            AddField(question, answer);
        }
    } else {
        textEntry_Div.style.display = "flex";   // if Mode === "text"
        fieldEntry_Div.style.display = "none";
        Mode = "text";
        makerinput.value = FormatFlashcards();
    }   
}

function AddField(q = "", a = ""){
    const row = document.createElement("div");
    row.className = "row_Div";
    
    const question = document.createElement("input");
    question.type = "text";
    question.className = "style_input";
    question.placeholder = "question";

    const answer = document.createElement("input");
    answer.type = "text";
    answer.className = "style_input";
    answer.placeholder = "answer";

    const deleteRow = document.createElement("input");
    deleteRow.type = "button";
    deleteRow.value = "x";
    deleteRow.className = "deleteRowbtn";

    const br = document.createElement("br");

    row.appendChild(question);
    row.appendChild(answer);
    row.appendChild(deleteRow);


    FieldRows.appendChild(row);
    FieldRows.appendChild(br);

    deleteRow.addEventListener( "click", () => {
        row.remove();
        br.remove();
    })

    question.value = q;
    answer.value = a;
}

function FormatFlashcards(){ // turn [question, answer] -----> "question == answer"
    return flashcards.map(
        ([question, answer]) => `${question} == ${answer}`
    ).join(" ; ");
}

// if field : flashcard = fields values
// if text  : flashcard = textEntry value
function readFlashcard(){
    // If text Mode
    if (Mode === "text"){
        let input = makerinput.value;

        flashcards = input.split(";")
        .filter(card => card.includes("=="))
        .map(card => {
            let [question, answer] = card.split("==");
            return [question.trim(), answer.trim()];    
        });

        console.log(flashcards);

    }
    // If Field Mode
    else {
        const rows = FieldRows.querySelectorAll(".row_Div");
        flashcards = [];   // start empty

        for (let row of rows) {
            const inputs = row.querySelectorAll(".style_input");
            // inputs[0] is the question, inputs[1] is the answer
            let [question, answer] = [inputs[0].value, inputs[1].value];

            flashcards.push([question, answer]);
        }
        console.log(flashcards);
    }
}

function makeCard(){ // => submit button

    readFlashcard();

    // Reset the flashcard system
    currentCard = 0;
    showingAnswer = false;
    // Display the flashcards
    document.getElementById("output").style.display = "flex";
}

function nextCard() {

    if (flashcards.length === 0){
        document.getElementById("display").textContent =
            "ERROR : please enter questions first"
        return;
    }

    // Make sure currentCard points to an existing card
    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    if (showingAnswer == false) {
        // Show the question
        document.getElementById("display").textContent =
            flashcards[currentCard][0];

        showingAnswer = true;

    } else {
        // Show the answer
        document.getElementById("display").textContent =
            flashcards[currentCard][1];

        showingAnswer = false;
        currentCard++;

        // Go back to the beginning when all flashcards have been used
        if (currentCard >= flashcards.length) {
            currentCard = 0;
        }
    }
}

function closedisplay(){
    document.getElementById("output").style.display = "none";
}

function saveFlashcard() {
    // Retrieve the text entered in the HTML input
    readFlashcard();
    // --------------- My own code for Modes ---------------
    // original :let input = makerinput.value;
    
    let textToSave = FormatFlashcards();

    // Create a Blob object containing our text.
    // "text/plain" indicates that it is plain text.
    let blob = new Blob([textToSave], { type: "text/plain" });

    // Create a temporary URL that allows access to the Blob's content.
    let url = URL.createObjectURL(blob);

    // Create an HTML <a> element (a link) without displaying it on the page.
    let a = document.createElement("a");

    // Set the link destination to our Blob.
    a.href = url;

    // --------My own code for choosing the file name-------------
    let filename = prompt("Enter a name for the file to save");

    if (!filename) return;

    if (confirm("Confirm " + filename + ".txt ?")){
        alert("Confirmed : " + filename + ".txt saved in Downloads");
    } else {
        alert("Canceled successfully : no file saved");
        return; // stops the function
    }

    // Set the name of the file that will be downloaded.
    a.download = (filename + ".txt");

    // Simulate a click on the link to trigger the download.
    a.click();

    // Remove the temporary URL to free up the resources being used.
    URL.revokeObjectURL(url);
}

function importFlashcard() {

    // Retrieve the file selected by the user
    let file = document.getElementById("importFile").files[0];

    // Check whether a file has been selected
    if (!file) return;

    // Create a file reader
    let reader = new FileReader();
    
    // Define what happens when the file is read
    reader.onload = function() {

        // Put the file's content into makerinput
        if (Mode === "field") changeMode();
        makerinput.value = reader.result;

    };

    // Read the file's content as text
    reader.readAsText(file);
}
