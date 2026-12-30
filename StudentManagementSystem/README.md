# Student Management System

A beginner-friendly, console-based **Student Management System** built with **Java 17**, **Core Java**, **Object-Oriented Programming (OOP)**, and **`ArrayList`** for **Auspify Java Internship – Task 1**.

## Project Overview

This application lets users manage student records directly from the command line without any database, external libraries, or graphical interface. Records are stored dynamically in memory using Java's `ArrayList<Student>` collection and validated on every input to prevent crashes.

## Features

- **Add Student** — Captures student ID, name, and marks with full input validation and duplicate ID prevention.
- **View All Students** — Displays all stored records in an aligned tabular format along with the total student count. Shows a clear message when no records exist.
- **Search Student by ID** — Traverses the `ArrayList` to locate a student by unique ID and prints formatted details or `"Student not found."`.
- **Exit Application** — Closes the scanner safely and exits gracefully with a confirmation message.

## Input Validation

- Student ID must be a positive integer (`> 0`).
- Duplicate student IDs are rejected automatically.
- Student name cannot be empty, contain only numbers, or omit letters.
- Marks must be a finite numeric value between `0` and `100` inclusive.
- Invalid menu choices and non-numeric inputs are handled safely without crashing.
- Uses `scanner.nextLine()` with parsing (`Integer.parseInt` / `Double.parseDouble`) to eliminate `Scanner` newline-skipping issues.

## Project Structure

```text
StudentManagementSystem/
├── Student.java
├── StudentManagementSystem.java
└── README.md
```

## Prerequisites

- **Java Development Kit (JDK) 17** or later installed and added to `PATH`.
- Verify installation:
  ```bash
  java -version
  javac -version
  ```

## How to Compile and Run

1. Navigate into the project directory:
   ```bash
   cd StudentManagementSystem
   ```

2. Compile both Java source files:
   ```bash
   javac Student.java StudentManagementSystem.java
   ```

3. Run the application:
   ```bash
   java StudentManagementSystem
   ```

## Sample Console Output

```text
========================================
        STUDENT MANAGEMENT SYSTEM
========================================
1. Add Student
2. View All Students
3. Search Student by ID
4. Exit
========================================
Enter your choice: 1

--- Add New Student ---
Enter Student ID (positive integer): 101
Enter Student Name: Aarav Sharma
Enter Student Marks (0 - 100): 92.5

Success: Student 'Aarav Sharma' (ID: 101) added successfully.

Enter your choice: 2

--- All Student Records ---
+----------+----------------------------+----------+
| ID       | Name                       |    Marks |
+----------+----------------------------+----------+
| 101      | Aarav Sharma               |    92.50 |
+----------+----------------------------+----------+
Total Students: 1
```

## OOP Concepts Demonstrated

- **Encapsulation** — `id`, `name`, and `marks` are declared `private` inside `Student` and accessed only through public getters.
- **Abstraction** — Input reading, validation, and list lookup logic are separated into focused helper methods (`readPositiveInt`, `readValidName`, `readValidMarks`, `findStudentById`).
- **Modularity** — Responsibilities are split cleanly between the data model (`Student.java`) and console controller (`StudentManagementSystem.java`).
- **Collections Framework** — Dynamic in-memory record management using `ArrayList<Student>`.

## Limitations & Possible Enhancements

Because records live in memory inside an `ArrayList`, data is cleared when the application closes. Future enhancements could include updating or deleting student records, sorting by marks, and saving records to a CSV file.

## Author

Built for **Auspify Java Internship – Task 1 (Easy)**.
