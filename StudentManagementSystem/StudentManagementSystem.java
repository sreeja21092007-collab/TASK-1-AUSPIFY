import java.util.ArrayList;
import java.util.Scanner;

/**
 * Console-based Student Management System using Core Java, OOP, and ArrayList.
 * Auspify Java Internship - Task 1
 */
public class StudentManagementSystem {

    // Stores all student records dynamically in memory
    private final ArrayList<Student> students;

    // Single shared Scanner reading full lines to prevent input-skipping bugs
    private final Scanner scanner;

    // Reusable border matching table column widths: ID (8), Name (26), Marks (8)
    private static final String TABLE_BORDER = "+----------+----------------------------+----------+";

    /**
     * Initializes the in-memory student list and console input scanner.
     */
    public StudentManagementSystem() {
        this.students = new ArrayList<>();
        this.scanner = new Scanner(System.in);
    }

    /**
     * Displays the main console menu.
     */
    public void displayMenu() {
        System.out.println();
        System.out.println("========================================");
        System.out.println("        STUDENT MANAGEMENT SYSTEM");
        System.out.println("========================================");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search Student by ID");
        System.out.println("4. Exit");
        System.out.println("========================================");
        System.out.print("Enter your choice: ");
    }

    /**
     * Prompts for student details, validates inputs, prevents duplicate IDs,
     * and adds the new Student object to the ArrayList.
     */
    public void addStudent() {
        System.out.println();
        System.out.println("--- Add New Student ---");

        Integer id = readPositiveInt("Enter Student ID (positive integer): ");
        if (id == null) {
            return;
        }

        // Reject duplicate student IDs before asking for name and marks
        if (findStudentById(id) != null) {
            System.out.printf("Error: Student ID %d already exists. Please use a unique ID.%n", id);
            return;
        }

        String name = readValidName("Enter Student Name: ");
        if (name == null) {
            return;
        }

        Double marks = readValidMarks("Enter Student Marks (0 - 100): ");
        if (marks == null) {
            return;
        }

        Student student = new Student(id, name, marks);
        students.add(student);

        System.out.println();
        System.out.printf("Success: Student '%s' (ID: %d) added successfully.%n",
                student.getName(), student.getId());
    }

    /**
     * Displays all student records in an aligned table along with the total count.
     */
    public void viewStudents() {
        System.out.println();
        System.out.println("--- All Student Records ---");

        if (students.isEmpty()) {
            System.out.println("No student records found. Please add a student first.");
            return;
        }

        System.out.println(TABLE_BORDER);
        System.out.printf("| %-8s | %-26s | %8s |%n", "ID", "Name", "Marks");
        System.out.println(TABLE_BORDER);

        for (Student student : students) {
            student.displayRow();
        }

        System.out.println(TABLE_BORDER);
        System.out.printf("Total Students: %d%n", students.size());
    }

    /**
     * Searches for a student by unique ID using ArrayList traversal.
     */
    public void searchStudent() {
        System.out.println();
        System.out.println("--- Search Student by ID ---");

        Integer searchId = readPositiveInt("Enter Student ID to search: ");
        if (searchId == null) {
            return;
        }

        Student foundStudent = findStudentById(searchId);

        if (foundStudent != null) {
            System.out.println();
            System.out.println("Student Found:");
            System.out.println("----------------------------------------");
            System.out.println(foundStudent);
            System.out.println("----------------------------------------");
        } else {
            System.out.println("Student not found.");
        }
    }

    /**
     * Traverses the ArrayList to find a student matching the given ID.
     *
     * @param id Student ID to locate
     * @return Matching Student object, or null if not found
     */
    private Student findStudentById(int id) {
        for (Student student : students) {
            if (student.getId() == id) {
                return student;
            }
        }
        return null;
    }

    /**
     * Safely reads the next console line, returning null if input stream ends.
     */
    private String readLine() {
        if (!scanner.hasNextLine()) {
            return null;
        }
        return scanner.nextLine();
    }

    /**
     * Reads and validates a positive integer value using nextLine() + parsing.
     */
    private Integer readPositiveInt(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = readLine();
            if (input == null) {
                return null;
            }

            try {
                int value = Integer.parseInt(input.trim());
                if (value <= 0) {
                    System.out.println("Error: Please enter a positive integer greater than 0.");
                    continue;
                }
                return value;
            } catch (NumberFormatException e) {
                System.out.println("Error: Invalid number format. Please enter a whole number.");
            }
        }
    }

    /**
     * Reads and validates a non-empty student name that is not solely numeric.
     */
    private String readValidName(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = readLine();
            if (input == null) {
                return null;
            }

            String trimmed = input.trim();

            if (trimmed.isEmpty()) {
                System.out.println("Error: Student name cannot be empty. Please try again.");
                continue;
            }

            if (trimmed.matches("[0-9\\s.+-]+")) {
                System.out.println("Error: Student name cannot contain only numbers. Please try again.");
                continue;
            }

            if (!trimmed.matches(".*[A-Za-z].*")) {
                System.out.println("Error: Student name must contain at least one letter. Please try again.");
                continue;
            }

            return trimmed;
        }
    }

    /**
     * Reads and validates marks strictly between 0 and 100 inclusive.
     */
    private Double readValidMarks(String prompt) {
        while (true) {
            System.out.print(prompt);
            String input = readLine();
            if (input == null) {
                return null;
            }

            try {
                double marks = Double.parseDouble(input.trim());
                if (!Double.isFinite(marks) || marks < 0.0 || marks > 100.0) {
                    System.out.println("Error: Marks must be a valid number between 0 and 100.");
                    continue;
                }
                return marks;
            } catch (NumberFormatException e) {
                System.out.println("Error: Invalid input. Please enter numeric marks between 0 and 100.");
            }
        }
    }

    /**
     * Reads a menu choice safely, returning -1 when input is non-numeric.
     */
    private Integer readMenuChoice() {
        String input = readLine();
        if (input == null) {
            return null;
        }

        try {
            return Integer.parseInt(input.trim());
        } catch (NumberFormatException e) {
            return -1;
        }
    }

    /**
     * Main application loop running until the user chooses Exit.
     */
    public void run() {
        boolean running = true;

        try {
            while (running) {
                displayMenu();
                Integer choice = readMenuChoice();

                if (choice == null) {
                    System.out.println();
                    System.out.println("Input stream closed. Exiting Student Management System.");
                    break;
                }

                switch (choice) {
                    case 1:
                        addStudent();
                        break;
                    case 2:
                        viewStudents();
                        break;
                    case 3:
                        searchStudent();
                        break;
                    case 4:
                        System.out.println();
                        System.out.println("Thank you for using the Student Management System. Goodbye!");
                        running = false;
                        break;
                    default:
                        System.out.println("Error: Invalid choice. Please enter a number between 1 and 4.");
                        break;
                }
            }
        } finally {
            scanner.close();
        }
    }

    /**
     * Entry point of the application.
     */
    public static void main(String[] args) {
        StudentManagementSystem system = new StudentManagementSystem();
        system.run();
    }
}
