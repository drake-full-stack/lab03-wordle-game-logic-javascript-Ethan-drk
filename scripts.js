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
        //checkGuess(guess, );
        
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

// TODO: Implement checkGuess function (the hardest part!)
// function checkGuess(guess, tiles) {
//     // Your code here!
//     // Remember: handle duplicate letters correctly
//     // Return the result array
// }