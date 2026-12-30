/**
 * Represents a single student record with encapsulated fields.
 * Auspify Java Internship - Task 1: Student Management System
 */
public class Student {

    // Private fields to enforce encapsulation (data hiding)
    private int id;
    private String name;
    private double marks;

    /**
     * Parameterized constructor to initialize a Student object.
     *
     * @param id    Unique positive integer student ID
     * @param name  Non-empty student name
     * @param marks Student marks in the range 0.0 to 100.0
     */
    public Student(int id, String name, double marks) {
        if (id <= 0) {
            throw new IllegalArgumentException("Student ID must be a positive integer.");
        }
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty.");
        }
        if (!Double.isFinite(marks) || marks < 0.0 || marks > 100.0) {
            throw new IllegalArgumentException("Marks must be between 0 and 100.");
        }

        this.id = id;
        this.name = name.trim();
        this.marks = marks;
    }

    // Getter methods provide controlled read-only access to private fields

    /**
     * Returns the student's unique ID.
     */
    public int getId() {
        return id;
    }

    /**
     * Returns the student's full name.
     */
    public String getName() {
        return name;
    }

    /**
     * Returns the student's marks (0 to 100).
     */
    public double getMarks() {
        return marks;
    }

    /**
     * Formats the name so long values never break table column alignment.
     */
    public String getDisplayName(int maxLength) {
        if (name.length() <= maxLength) {
            return name;
        }
        return name.substring(0, maxLength - 3) + "...";
    }

    /**
     * Prints this student's record as a formatted row for the console table.
     */
    public void displayRow() {
        System.out.printf("| %-8d | %-26s | %8.2f |%n", id, getDisplayName(26), marks);
    }

    /**
     * Returns properly formatted multi-line student details.
     */
    @Override
    public String toString() {
        return String.format(
            "Student ID : %d%nName       : %s%nMarks      : %.2f / 100.00",
            id, name, marks
        );
    }
}
