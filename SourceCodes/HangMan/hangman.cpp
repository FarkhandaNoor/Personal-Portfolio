
#include <iostream>
#include <string>
#include <vector>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include <algorithm>

using namespace std;

// Structure to store a word and its category
struct Word {
    string name;
    string category;
};

// Word lists for each difficulty
vector<Word> easyWords = {
    {"apple", "Fruits"},
    {"banana", "Fruits"},
    {"chair", "Household Items"},
    {"tiger", "Animals"},
    {"grape", "Fruits"},
    {"bread", "Food"}
};

vector<Word> mediumWords = {
    {"computer", "Technology"},
    {"elephant", "Animals"},
    {"hospital", "Places"},
    {"keyboard", "Technology"},
    {"sandwich", "Food"},
    {"mountain", "Nature"}
};

vector<Word> hardWords = {
    {"programming", "Technology"},
    {"university", "Education"},
    {"architecture", "Buildings"},
    {"astronomy", "Science"},
    {"environment", "Nature"},
    {"development", "Technology"}
};

// Select a random word based on difficulty
Word selectWord(int difficulty) {

    vector<Word>* words;

    if (difficulty == 1)
        words = &easyWords;
    else if (difficulty == 2)
        words = &mediumWords;
    else
        words = &hardWords;

    return (*words)[rand() % words->size()];
}

// Display the hangman figure
void displayHangman(int wrongGuesses) {

    string stages[] = {
        " +---+\n"
        " |   |\n"
        "     |\n"
        "     |\n"
        "     |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        "     |\n"
        "     |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        " |   |\n"
        "     |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        "/|   |\n"
        "     |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        "/|\\  |\n"
        "     |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        "/|\\  |\n"
        "/    |\n"
        "=========\n",

        " +---+\n"
        " |   |\n"
        " O   |\n"
        "/|\\  |\n"
        "/ \\  |\n"
        "=========\n"
    };

    cout << "\n" << stages[wrongGuesses] << endl;
}

// Display guessed letters and hidden word
void displayWord(string word, vector<char> guessed) {

    cout << "Word: ";

    for (char letter : word) {

        if (find(guessed.begin(), guessed.end(), letter)
            != guessed.end()) {
            cout << letter << " ";
        }
        else {
            cout << "_ ";
        }
    }

    cout << endl;
}

// Check if the player has won
bool hasWon(string word, vector<char> guessed) {

    for (char letter : word) {

        if (find(guessed.begin(), guessed.end(), letter)
            == guessed.end()) {
            return false;
        }
    }

    return true;
}

// Main game function
void playGame() {

    int difficulty;
    int maxAttempts;

    cout << "\n========== HANGMAN GAME ==========\n";
    cout << "Select Difficulty:\n";
    cout << "1. Easy   (6 wrong guesses allowed)\n";
    cout << "2. Medium (6 wrong guesses allowed)\n";
    cout << "3. Hard   (6 wrong guesses allowed)\n";

    cout << "Enter your choice: ";

    while (!(cin >> difficulty) ||
           difficulty < 1 || difficulty > 3) {

        cout << "Invalid choice! Enter 1, 2 or 3: ";

        cin.clear();
        cin.ignore(10000, '\n');
    }

    // Choose the word
    Word selected = selectWord(difficulty);

    string word = selected.name;
    string category = selected.category;

    maxAttempts = 6;
    int wrongGuesses = 0;

    vector<char> guessed;

    cout << "\nGame started!\n";
    cout << "Category: " << category << endl;
    cout << "Guess the hidden word, one letter at a time.\n";

    while (wrongGuesses < maxAttempts) {

        displayHangman(wrongGuesses);
        displayWord(word, guessed);

        cout << "Wrong guesses remaining: "
             << maxAttempts - wrongGuesses << endl;

        cout << "Enter a letter: ";

        char guess;
        cin >> guess;

        // Validate alphabetic input
        if (!isalpha(static_cast<unsigned char>(guess))) {
            cout << "Invalid input! Please enter a letter.\n";
            continue;
        }

        guess = static_cast<char>(
            tolower(static_cast<unsigned char>(guess))
        );

        // Check repeated guesses
        if (find(guessed.begin(), guessed.end(), guess)
            != guessed.end()) {

            cout << "You already guessed this letter!\n";
            continue;
        }

        guessed.push_back(guess);

        // Check the guess
        if (word.find(guess) != string::npos) {
            cout << "Correct guess!\n";
        }
        else {
            cout << "Wrong guess!\n";
            wrongGuesses++;
        }

        // Check winning condition
        if (hasWon(word, guessed)) {

            displayHangman(wrongGuesses);
            displayWord(word, guessed);

            cout << "\nCONGRATULATIONS! YOU WON!\n";
            cout << "You guessed the word correctly!\n";

            return;
        }
    }

    // Display final hangman and losing message
    displayHangman(maxAttempts);

    cout << "\nGAME OVER! YOU LOST!\n";
    cout << "The correct word was: " << word << endl;
}

// Main function
int main() {

    srand(static_cast<unsigned int>(time(0)));

    char playAgain;

    do {

        playGame();

        cout << "\nWould you like to play again? (Y/N): ";
        cin >> playAgain;

        playAgain = static_cast<char>(
            toupper(static_cast<unsigned char>(playAgain))
        );

        while (playAgain != 'Y' && playAgain != 'N') {

            cout << "Invalid choice! Enter Y or N: ";
            cin >> playAgain;

            playAgain = static_cast<char>(
                toupper(static_cast<unsigned char>(playAgain))
            );
        }

    } while (playAgain == 'Y');

    cout << "\nThank you for playing Hangman!\n";

    return 0;
}
