// ===== GAME STATE VARIABLES =====
const TARGET_WORD = "WORDS";  // Our secret word for testing
let currentRow = 0;           // Which row we're filling (0-5)
let currentTile = 0;          // Which tile in the row (0-4)
let gameOver = false;         // Is the game finished?
let row; //to hold the object of the current row

// DOM element references (set up on page load)
let gameBoard, rows, debugOutput;

// ===== HELPER FUNCTIONS (PROVIDED) =====

// Debug/Testing Functions
function logDebug(message, type = 'info') {
    // Log to browser console
    console.log(message);
    
    // Also log to visual testing area
    if (!debugOutput) {
        debugOutput = document.getElementById('debug-output');
    }
    
    if (debugOutput) {
        const entry = document.createElement('div');
        entry.className = `debug-entry ${type}`;
        entry.innerHTML = `
            <span style="color: #666; font-size: 12px;">${new Date().toLocaleTimeString()}</span> - 
            ${message}
        `;
        
        // Add to top of debug output
        debugOutput.insertBefore(entry, debugOutput.firstChild);
        
        // Keep only last 20 entries for performance
        const entries = debugOutput.querySelectorAll('.debug-entry');
        if (entries.length > 20) {
            entries[entries.length - 1].remove();
        }
    }
}

function clearDebug() {
    const debugOutput = document.getElementById('debug-output');
    if (debugOutput) {
        debugOutput.innerHTML = '<p style="text-align: center; color: #999; font-style: italic;">Debug output cleared - ready for new messages...</p>';
    }
}

// Helper function to get current word being typed
function getCurrentWord() {
    const currentRowElement = rows[currentRow];
    const tiles = currentRowElement.querySelectorAll('.tile');
    let word = '';
    tiles.forEach(tile => word += tile.textContent);
    return word;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    gameBoard = document.querySelector('.game-board');
    rows = document.querySelectorAll('.row');
    debugOutput = document.getElementById('debug-output');
    
    logDebug("🎮 Game initialized successfully!", 'success');
    logDebug(`🎯 Target word: ${TARGET_WORD}`, 'info');
    logDebug("💡 Try typing letters, pressing Backspace, or Enter", 'info');
});

// ===== YOUR CHALLENGE: IMPLEMENT THESE FUNCTIONS =====

document.addEventListener("keydown", (event) => {
    let key = event.key.toUpperCase();
    if(gameOver === false){
        switch (key){
            case "ENTER":
                logDebug("Enter");
                submitGuess();
                break
            case "BACKSPACE":
                deleteLetter();
                break
            default:
                if (key.length === 1 && key.match(/[A-Z]/)){
                    
                    //found out about Regular expressions while I was googling how to stop users from entering things like / or >
                    // see here https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match 
                    addLetter(key)
                    
                }
                break
        }

    }
});

function addLetter(letter) {
    logDebug(`🎯 addLetter("${letter}") called`, 'info');
    
    if(currentTile >= 5)
    {
        logDebug("full");
        return
    }
    else
    {
        row = rows[currentRow].querySelectorAll('.tile');
        row[currentTile].textContent = letter;
        row[currentTile].classList.add('filled');
        currentTile ++;
        Word = getCurrentWord();
        logDebug(Word)
        return
    }
    
}





function deleteLetter() {
    logDebug(`🗑️ deleteLetter() called`, 'info');
    if (currentTile <= 0) {
    logDebug("empty");
    return;
}
    
    else
    {
        row = rows[currentRow].querySelectorAll('.tile');
        currentTile --;
        row[currentTile].textContent = "";
        row[currentTile].classList.remove('filled');
        Word = getCurrentWord();
        logDebug(Word)
        return
    }

}




// TODO: Implement submitGuess function
function submitGuess() {
    logDebug(`📝 submitGuess() called`, 'info');
    if (currentTile !== 5) {
    alert("Please enter 5 letters!");
    return; 
}
    else
    {
        row = rows[currentRow].querySelectorAll('.tile');
        let guess = getCurrentWord()
        logDebug("guess = " + guess)
        checkGuess(guess, TARGET_WORD);
        
        if (guess === TARGET_WORD)
        {
            gameOver = true
            setTimeout(alert('You win'),1000)
            logDebug("Won")
        }
        else if (currentRow >= 5)
        {
            gameOver = true
            setTimeout(alert('You Loose'),1000)
            logDebug('Lost')

        }
        else
        {
            logDebug("continuing")
        }
        currentRow ++;
        currentTile = 0;
    }
}


function checkGuess(guess, tiles) {
    logDebug(`🔍 Starting analysis for "${guess}"`, 'info');
    row = rows[currentRow].querySelectorAll('.tile');
    
    // TODO: Split TARGET_WORD and guess into arrays
    const target = tiles.split('');
    const guessArray = guess.split('');
    const result = ['absent', 'absent', 'absent', 'absent', 'absent'];
    //the null overwrite protection was not working becase these were being saved as strings so I had to google how to turn them into arrays
    //https://www.geeksforgeeks.org/javascript/string-to-array-in-javascript/ 
    
    // STEP 1: Find exact matches
    for (let i = 0; i < 5; i++) {
        if (target[i] === guessArray[i]) {
            result[i] = 'correct';
            // TODO: mark both target[i] and guessArray[i] as used (null)
            target[i] = null;
            guessArray[i] = null;
        }
    }
    logDebug(result);
    
    
    // STEP 2: Find wrong position matches  
    for (let i = 0; i < 5; i++) {
        if (guessArray[i] !== null) { 
            if (target.includes(guessArray[i]))
            // I tried to use the in keyword here for way too long until I found .includes()
            //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split 
            { 
                result[i] = 'present';
                index= target.indexOf(guessArray[i])
                target[index] = null;
            }
            // TODO: look for guessArray[i] in remaining target letters
            // TODO: if found, mark as 'present' and set target position to null
        }
    }
    for (let i = 0; i <= 5; i++)
    {
        switch (result[i])
        {
            case 'correct':
                row[i].classList.add('correct');
                break
            case 'present':
                row[i].classList.add('present'); 
                break
            case 'absent':
                row[i].classList.add('absent');
                break
        }

    }

    // TODO: Apply CSS classes to tiles -- we'll do this in the next step
    logDebug(result)
    return result;
}

