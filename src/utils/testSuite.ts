import { runConsoleScript, type StudentRecord } from './javaConsoleEngine';

export interface TestCaseSpec {
  id: string;
  number: string;
  title: string;
  inputs: string[];
  initialStudents?: StudentRecord[];
  expectedSummary: string;
  verify: (transcript: string, finalStudents: StudentRecord[], finalStep: string) => boolean;
}

export interface TestCaseResult {
  spec: TestCaseSpec;
  passed: boolean;
  transcript: string;
  finalCount: number;
}

const SAMPLE_TWO: StudentRecord[] = [
  { id: 101, name: 'Aarav Sharma', marks: 92.5 },
  { id: 102, name: 'Priya Nair', marks: 88.0 },
];

export const TEST_CASES: TestCaseSpec[] = [
  {
    id: 'add-valid',
    number: 'TC-01',
    title: 'Adding a valid student',
    inputs: ['1', '101', 'Aarav Sharma', '92.5'],
    expectedSummary: 'Student record is stored in ArrayList and success confirmation is printed.',
    verify: (transcript, students) =>
      students.length === 1 &&
      students[0].id === 101 &&
      students[0].name === 'Aarav Sharma' &&
      transcript.includes("Success: Student 'Aarav Sharma' (ID: 101) added successfully."),
  },
  {
    id: 'add-multiple',
    number: 'TC-02',
    title: 'Adding multiple students and viewing table',
    inputs: ['1', '101', 'Aarav Sharma', '92.5', '1', '102', 'Priya Nair', '88', '2'],
    expectedSummary: 'Both rows render in an aligned table with Total Students: 2.',
    verify: (transcript, students) =>
      students.length === 2 &&
      transcript.includes('| 101      | Aarav Sharma               |    92.50 |') &&
      transcript.includes('| 102      | Priya Nair                 |    88.00 |') &&
      transcript.includes('Total Students: 2'),
  },
  {
    id: 'duplicate-id',
    number: 'TC-03',
    title: 'Entering a duplicate student ID',
    initialStudents: [{ id: 101, name: 'Aarav Sharma', marks: 92.5 }],
    inputs: ['1', '101'],
    expectedSummary: 'Duplicate ID 101 is rejected before asking for name or marks.',
    verify: (transcript, students) =>
      students.length === 1 &&
      transcript.includes('Error: Student ID 101 already exists. Please use a unique ID.'),
  },
  {
    id: 'invalid-marks',
    number: 'TC-04',
    title: 'Entering invalid marks (out of range & non-numeric)',
    inputs: ['1', '103', 'Rohan Verma', '120', '-5', 'abc', '76.5'],
    expectedSummary: 'Rejects 120, -5, and abc without crashing; accepts 76.5 on retry.',
    verify: (transcript, students) =>
      students.length === 1 &&
      students[0].marks === 76.5 &&
      transcript.includes('Error: Marks must be a valid number between 0 and 100.') &&
      transcript.includes('Error: Invalid input. Please enter numeric marks between 0 and 100.') &&
      transcript.includes("Success: Student 'Rohan Verma' (ID: 103) added successfully."),
  },
  {
    id: 'invalid-name',
    number: 'TC-05',
    title: 'Entering empty or numeric-only student name',
    inputs: ['1', '104', '   ', '12345', 'Meera Joshi', '84'],
    expectedSummary: 'Rejects blank and numeric-only names, then stores Meera Joshi.',
    verify: (transcript, students) =>
      students.length === 1 &&
      students[0].name === 'Meera Joshi' &&
      transcript.includes('Error: Student name cannot be empty. Please try again.') &&
      transcript.includes('Error: Student name cannot contain only numbers. Please try again.'),
  },
  {
    id: 'invalid-menu',
    number: 'TC-06',
    title: 'Entering an invalid menu choice',
    inputs: ['9', 'xyz'],
    expectedSummary: 'Handles out-of-range and non-numeric menu input and redisplays menu.',
    verify: (transcript, students, finalStep) =>
      students.length === 0 &&
      finalStep === 'MENU' &&
      transcript.includes('Error: Invalid choice. Please enter a number between 1 and 4.'),
  },
  {
    id: 'view-empty',
    number: 'TC-07',
    title: 'Viewing an empty student list',
    inputs: ['2'],
    expectedSummary: 'Shows a clear empty-list message instead of printing an empty table.',
    verify: (transcript, students) =>
      students.length === 0 &&
      transcript.includes('No student records found. Please add a student first.'),
  },
  {
    id: 'search-existing',
    number: 'TC-08',
    title: 'Searching for an existing student',
    initialStudents: SAMPLE_TWO,
    inputs: ['3', '102'],
    expectedSummary: 'Finds ID 102 via ArrayList traversal and prints formatted details.',
    verify: (transcript) =>
      transcript.includes('Student Found:') &&
      transcript.includes('Student ID : 102') &&
      transcript.includes('Name       : Priya Nair') &&
      transcript.includes('Marks      : 88.00 / 100.00'),
  },
  {
    id: 'search-missing',
    number: 'TC-09',
    title: 'Searching for a nonexistent student',
    initialStudents: SAMPLE_TWO,
    inputs: ['3', '999'],
    expectedSummary: 'Reports "Student not found." cleanly and returns to the menu.',
    verify: (transcript, _students, finalStep) =>
      finalStep === 'MENU' && transcript.includes('Student not found.'),
  },
  {
    id: 'exit-app',
    number: 'TC-10',
    title: 'Exiting the application gracefully',
    inputs: ['4'],
    expectedSummary: 'Prints confirmation goodbye message and terminates loop.',
    verify: (transcript, _students, finalStep) =>
      finalStep === 'EXITED' &&
      transcript.includes('Thank you for using the Student Management System. Goodbye!'),
  },
];

export function executeAllTestCases(): TestCaseResult[] {
  return TEST_CASES.map((spec) => {
    const finalState = runConsoleScript(spec.inputs, spec.initialStudents ?? []);
    const transcript = finalState.lines.map((line) => line.text).join('\n');
    const passed = spec.verify(transcript, finalState.students, finalState.step);
    return {
      spec,
      passed,
      transcript,
      finalCount: finalState.students.length,
    };
  });
}
