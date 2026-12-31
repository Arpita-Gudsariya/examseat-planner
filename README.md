# ExamSeat Planner

A web app that creates exam seating so that students of the same branch do not sit side by side or directly behind each other.

**Live Demo:** https://arpita-gudsariya.github.io/examseat-planner/

## Screenshot
![ExamSeat Planner](screenshotpng.png)

## Problem
Making exam seating plans by hand takes time, and students of the same branch can easily end up next to each other. This app creates a plan in one click.

## Features
- Seating for CSE, ECE and ME students
- Multiple rooms
- CSV upload
- Search a student's seat
- Print the seating plan

## Tech Stack
HTML, CSS, JavaScript

## How to Use
1. Enter rooms, rows and columns.
2. Enter student counts or upload a CSV file.
3. Click **Generate**.
4. Search a roll number or print the plan.

## CSV Format
    rollno,branch
    CS101,CSE
    EC101,ECE
    ME101,ME

## How It Works
For each seat, the app skips the branches sitting on the left and in front. From the remaining branches, it picks the one with the most students left.

## Project Structure
- `index.html` - page structure
- `style.css` - design and print layout
- `script.js` - seating logic, search and CSV reading

## Limitations
- Supports only three branches
- Some seats may stay empty when one branch has many more students

## Future Improvements
- Add more branches
- Swap seats using drag and drop
- Download the plan as a file

## Author
**Arpita Gudsariya**
GitHub: [@Arpita-Gudsariya](https://github.com/Arpita-Gudsariya)





