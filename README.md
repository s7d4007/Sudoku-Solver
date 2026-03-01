# Sudoku Solver

A modern, interactive web-based Sudoku solver with a beautiful dark/light mode theme and real-time solving capabilities.

## Features

✨ **Modern Interface**

- Clean, professional design with smooth animations
- Responsive layout that fits perfectly on any screen without scrolling
- Beautiful gradient backgrounds and shadow effects

🌙 **Dark/Light Mode**

- Toggle between dark and light themes with an elegant switch button
- Automatically saves your theme preference using localStorage
- Complete dark mode styling for all UI elements

⚡ **Interactive Grid**

- Large, easy-to-read 9x9 Sudoku grid
- Input numbers directly or use up/down arrow keys for quick number entry
- Real-time visual feedback with hover and focus states
- User-inputted numbers are greyed out after solving to distinguish them from auto-filled numbers

🧩 **Smart Solver**

- Automatic Sudoku puzzle solving using backtracking algorithm
- Validates all Sudoku rules (rows, columns, 3x3 blocks)
- Clear distinction between user inputs and solved numbers with different styling

📱 **Responsive Design**

- Works seamlessly on desktop, tablet, and mobile devices
- Everything fits on a single page without scrolling
- Adaptive grid sizes for smaller screens

📚 **Integrated Guide**

- On-screen rules and usage instructions
- Clear explanation of how to use the solver
- Sudoku rules reference card

## How to Use

1. **Enter Numbers**: Fill in the Sudoku grid with numbers 1-9. Leave empty cells blank.
2. **Quick Input**: Use arrow keys (↑↓) to quickly change numbers in each cell.
3. **Solve**: Click the "Solve" button to automatically solve the puzzle.
4. **Clear**: Click "Clear Board" to reset all entries.
5. **Theme**: Toggle between dark and light modes using the switch button in the header.

## Technology Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Advanced styling with dark mode support, animations, and responsive design
- **JavaScript**: Core logic for Sudoku solving algorithm and interactive features

## File Structure

```
├── index.html          Main HTML file with page structure
├── sudoku.js           Sudoku puzzle logic and solver algorithm
├── analytics.js        Theme management and page analytics
├── style.css           Complete styling with dark/light mode support
└── README.md           This file
```

## Algorithm

The Sudoku solver uses a **backtracking algorithm**:

1. Find the first empty cell in the grid
2. Try each number from 1-9 in that cell
3. Check if the number is valid (doesn't violate Sudoku rules)
4. If valid, move to the next empty cell and repeat
5. If invalid, backtrack and try the next number
6. If all numbers fail, backtrack to the previous cell

The algorithm efficiently solves any valid Sudoku puzzle.

## Sudoku Rules

- Each row must contain the numbers 1-9 without repetition.
- Each column must contain the numbers 1-9 without repetition.
- Each 3x3 box must contain the numbers 1-9 without repetition.

## Styling Details

- **Light Mode**: Clean white interface with purple accents
- **Dark Mode**: Dark background with blue accents for reduced eye strain
- **Input Cells**: Color-coded to show user inputs vs. solved numbers
- **Animations**: Smooth fade-in effect on page load with staggered timing

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)

## Performance

The solver handles all standard 9x9 Sudoku puzzles efficiently. Complex puzzles solve in milliseconds using the optimized backtracking algorithm.

## Future Enhancements

- Difficulty levels (Easy, Medium, Hard)
- Hint system for users
- Puzzle generation algorithm
- Score and time tracking
- Multiple language support
- Puzzle sharing functionality

## License

This project is open source and available for personal and educational use.

---

Built with ❤️ for Sudoku enthusiasts
