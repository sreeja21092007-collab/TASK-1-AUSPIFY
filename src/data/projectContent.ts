import studentJavaRaw from '../../StudentManagementSystem/Student.java?raw';
import systemJavaRaw from '../../StudentManagementSystem/StudentManagementSystem.java?raw';
import readmeRaw from '../../StudentManagementSystem/README.md?raw';

export interface ProjectFile {
  id: 'student' | 'system' | 'readme';
  path: string;
  name: string;
  language: 'java' | 'markdown';
  summary: string;
  content: string;
}

export const PROJECT_FILES: ProjectFile[] = [
  {
    id: 'student',
    path: 'StudentManagementSystem/Student.java',
    name: 'Student.java',
    language: 'java',
    summary: 'Encapsulated model class holding id, name, and marks with validation, getters, and formatted output.',
    content: studentJavaRaw,
  },
  {
    id: 'system',
    path: 'StudentManagementSystem/StudentManagementSystem.java',
    name: 'StudentManagementSystem.java',
    language: 'java',
    summary: 'Console application managing ArrayList<Student> with menu loop, Scanner line parsing, and search traversal.',
    content: systemJavaRaw,
  },
  {
    id: 'readme',
    path: 'StudentManagementSystem/README.md',
    name: 'README.md',
    language: 'markdown',
    summary: 'GitHub-ready documentation covering features, compilation commands, sample output, and OOP concepts.',
    content: readmeRaw,
  },
];

export const TASK_BRIEF_IMAGE = '/assets/aistudio/Screenshot_2026-12-30_183153_69a0cf74.png';

export const COMMAND_STEPS = [
  {
    step: '01',
    title: 'Verify Java 17 Installation',
    command: 'java -version && javac -version',
    note: 'Confirms both the Java runtime and compiler (JDK 17 or newer) are available on your PATH.',
  },
  {
    step: '02',
    title: 'Open the Project Folder',
    command: 'cd StudentManagementSystem',
    note: 'Moves into the directory containing Student.java, StudentManagementSystem.java, and README.md.',
  },
  {
    step: '03',
    title: 'Compile Both Java Files',
    command: 'javac Student.java StudentManagementSystem.java',
    note: 'Generates Student.class and StudentManagementSystem.class with zero warnings or external JARs.',
  },
  {
    step: '04',
    title: 'Launch the Console Application',
    command: 'java StudentManagementSystem',
    note: 'Starts main(), displays the interactive menu, and keeps running until you choose option 4 (Exit).',
  },
];

export const SAMPLE_OUTPUT_SECTIONS = [
  {
    id: 'add',
    title: 'Add Student (Valid & Duplicate ID)',
    output: `========================================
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

Enter your choice: 1

--- Add New Student ---
Enter Student ID (positive integer): 101
Error: Student ID 101 already exists. Please use a unique ID.`,
  },
  {
    id: 'view',
    title: 'View All Students (Empty & Populated)',
    output: `Enter your choice: 2

--- All Student Records ---
No student records found. Please add a student first.

Enter your choice: 2

--- All Student Records ---
+----------+----------------------------+----------+
| ID       | Name                       |    Marks |
+----------+----------------------------+----------+
| 101      | Aarav Sharma               |    92.50 |
| 102      | Priya Nair                 |    88.00 |
+----------+----------------------------+----------+
Total Students: 2`,
  },
  {
    id: 'search',
    title: 'Search Student by ID (Found & Not Found)',
    output: `Enter your choice: 3

--- Search Student by ID ---
Enter Student ID to search: 102

Student Found:
----------------------------------------
Student ID : 102
Name       : Priya Nair
Marks      : 88.00 / 100.00
----------------------------------------

Enter your choice: 3

--- Search Student by ID ---
Enter Student ID to search: 999
Student not found.`,
  },
  {
    id: 'exit',
    title: 'Invalid Input Handling & Exit',
    output: `Enter your choice: 9
Error: Invalid choice. Please enter a number between 1 and 4.

Enter your choice: 4

Thank you for using the Student Management System. Goodbye!`,
  },
];

export const INTERNSHIP_DESCRIPTION = `Student Management System — Auspify Java Internship (Task 1)

I developed a console-based Student Management System using Core Java (Java 17), Object-Oriented Programming principles, and the ArrayList collection. The application is organized into two modular classes: Student, which encapsulates each record's ID, name, and marks behind private fields, validated construction, and public getters; and StudentManagementSystem, which manages the interactive menu loop, in-memory storage, tabular reporting, and ID-based searching.

To ensure reliability during real-world console use, every input is read as a complete line through Scanner.nextLine() and parsed inside try/catch blocks. This eliminates common Scanner newline-skipping issues and prevents crashes on invalid types. The program enforces positive unique student IDs, rejects empty or numeric-only names, keeps marks within 0 to 100, and displays clean tabular output using System.out.printf(). The finished project compiles and runs directly on standard JDK 17 with zero external dependencies.`;

export const OOP_CONCEPTS = [
  {
    title: 'Encapsulation (Data Hiding)',
    location: 'Student.java — private fields & public getters',
    explanation:
      'The attributes id, name, and marks are declared private inside Student so external code cannot modify them into invalid states (such as negative marks or blank names). Read access is exposed cleanly through getId(), getName(), and getMarks().',
  },
  {
    title: 'Constructors & Invariant Enforcement',
    location: 'Student.java — public Student(int id, String name, double marks)',
    explanation:
      'The parameterized constructor initializes every Student object in one step and defensively verifies positive ID, non-empty name, and marks between 0 and 100 before storing them.',
  },
  {
    title: 'Abstraction & Modularity',
    location: 'StudentManagementSystem.java — helper methods',
    explanation:
      'Repetitive input validation and search logic are extracted into focused methods (readPositiveInt, readValidName, readValidMarks, findStudentById). High-level features like addStudent() and searchStudent() stay short and readable.',
  },
  {
    title: 'Polymorphism (Method Overriding)',
    location: 'Student.java — @Override public String toString()',
    explanation:
      'Student overrides Object.toString() to return a neatly aligned multi-line record summary. When System.out.println(foundStudent) runs during search, Java automatically invokes the overridden method.',
  },
  {
    title: 'Collections Framework (ArrayList)',
    location: 'StudentManagementSystem.java — ArrayList<Student>',
    explanation:
      'Instead of a fixed-size array, records are stored in an ArrayList<Student> that grows dynamically as students are added and supports simple enhanced for-loop traversal for viewing and searching by ID.',
  },
];

export const VIVA_SCRIPT = `Good morning/afternoon. For Task 1 of my Auspify Java Internship, I built a console-based Student Management System using Java 17, Object-Oriented Programming, and ArrayList.

I split the project into two classes for clean separation of concerns. Student.java acts as the data model with private fields for id, name, and marks, a parameterized constructor with validation, public getter methods, and formatted output using printf and an overridden toString method. StudentManagementSystem.java handles the menu-driven console interface and stores Student objects inside an ArrayList so the list can grow dynamically without a fixed limit.

When adding a student, the program validates that the ID is a positive integer, traverses the ArrayList to reject duplicate IDs, ensures the name is not empty or numeric-only, and checks that marks are between 0 and 100. I read all console input using nextLine and parse numbers inside try/catch blocks so invalid text never crashes the app or causes Scanner newline-skipping bugs. Finally, View All Students prints an aligned table with the total count, Search by ID finds and displays the matching record or prints "Student not found", and Exit closes the scanner cleanly.`;

export const VIVA_QA = [
  {
    question: 'Why did you use ArrayList instead of a regular array?',
    answer:
      'A regular array has a fixed size declared up front. ArrayList resizes automatically as students are added and provides clean methods like add(), isEmpty(), and size(), which makes dynamic record storage much simpler.',
  },
  {
    question: 'How did you prevent Scanner input-skipping bugs?',
    answer:
      'Mixing nextInt() or nextDouble() with nextLine() leaves a trailing newline in the buffer, causing the next name prompt to be skipped. I read every input with scanner.nextLine() and convert numbers using Integer.parseInt() or Double.parseDouble() inside try/catch blocks.',
  },
  {
    question: 'How do you prevent duplicate student IDs?',
    answer:
      'Before asking for name and marks in addStudent(), I call findStudentById(id), which loops through the ArrayList and compares student.getId() == id. If a match exists, it prints an error and stops the insert.',
  },
  {
    question: 'Why are the fields inside Student marked private?',
    answer:
      'Marking them private implements encapsulation. External classes cannot directly set marks to 150 or id to -1; they must go through the constructor and read values through getter methods.',
  },
  {
    question: 'What is the time complexity of Search Student by ID?',
    answer:
      'Linear search over an ArrayList takes O(n) time in the worst case because it inspects each Student object once until the matching ID is found.',
  },
  {
    question: 'What happens to the data after the program exits?',
    answer:
      'Because this task stores records strictly in memory using ArrayList without a database or file I/O, records exist only for the current session and reset when the application restarts.',
  },
];
