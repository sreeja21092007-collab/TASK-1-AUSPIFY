export interface StudentRecord {
  id: number;
  name: string;
  marks: number;
}

export type ConsoleStep =
  | 'MENU'
  | 'ADD_ID'
  | 'ADD_NAME'
  | 'ADD_MARKS'
  | 'SEARCH_ID'
  | 'EXITED';

export interface ConsoleLine {
  id: number;
  kind: 'output' | 'input' | 'error' | 'success' | 'header';
  text: string;
}

export interface SearchTrace {
  targetId: number;
  visitedIndices: number[];
  foundIndex: number | null;
}

export interface ConsoleState {
  students: StudentRecord[];
  step: ConsoleStep;
  pendingId: number | null;
  pendingName: string | null;
  lines: ConsoleLine[];
  nextLineId: number;
  lastSearch: SearchTrace | null;
  lastAddedId: number | null;
}

const TABLE_BORDER = '+----------+----------------------------+----------+';

function formatDisplayName(name: string, maxLength = 26): string {
  if (name.length <= maxLength) {
    return name;
  }
  return name.slice(0, maxLength - 3) + '...';
}

function padRight(value: string, width: number): string {
  if (value.length >= width) {
    return value;
  }
  return value + ' '.repeat(width - value.length);
}

function padLeft(value: string, width: number): string {
  if (value.length >= width) {
    return value;
  }
  return ' '.repeat(width - value.length) + value;
}

function formatTableRow(student: StudentRecord): string {
  const idCell = padRight(String(student.id), 8);
  const nameCell = padRight(formatDisplayName(student.name, 26), 26);
  const marksCell = padLeft(student.marks.toFixed(2), 8);
  return `| ${idCell} | ${nameCell} | ${marksCell} |`;
}

function formatMenuLines(): Array<{ kind: ConsoleLine['kind']; text: string }> {
  return [
    { kind: 'output', text: '' },
    { kind: 'header', text: '========================================' },
    { kind: 'header', text: '        STUDENT MANAGEMENT SYSTEM' },
    { kind: 'header', text: '========================================' },
    { kind: 'output', text: '1. Add Student' },
    { kind: 'output', text: '2. View All Students' },
    { kind: 'output', text: '3. Search Student by ID' },
    { kind: 'output', text: '4. Exit' },
    { kind: 'header', text: '========================================' },
  ];
}

function parseStrictInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^[+-]?\d+$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < -2147483648 || value > 2147483647) {
    return null;
  }
  return value;
}

function parseStrictDouble(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return null;
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return null;
  }
  return value;
}

function appendLines(
  existing: ConsoleLine[],
  nextLineId: number,
  entries: Array<{ kind: ConsoleLine['kind']; text: string }>
): { lines: ConsoleLine[]; nextLineId: number } {
  const added: ConsoleLine[] = entries.map((entry, idx) => ({
    id: nextLineId + idx,
    kind: entry.kind,
    text: entry.text,
  }));
  return {
    lines: [...existing, ...added],
    nextLineId: nextLineId + entries.length,
  };
}

export function getPromptForStep(step: ConsoleStep): string {
  switch (step) {
    case 'MENU':
      return 'Enter your choice: ';
    case 'ADD_ID':
      return 'Enter Student ID (positive integer): ';
    case 'ADD_NAME':
      return 'Enter Student Name: ';
    case 'ADD_MARKS':
      return 'Enter Student Marks (0 - 100): ';
    case 'SEARCH_ID':
      return 'Enter Student ID to search: ';
    case 'EXITED':
      return 'Process exited. Restart session to run again.';
  }
}

export function createInitialConsoleState(initialStudents: StudentRecord[] = []): ConsoleState {
  const menu = formatMenuLines();
  const appended = appendLines([], 1, menu);
  return {
    students: initialStudents.map((s) => ({ ...s })),
    step: 'MENU',
    pendingId: null,
    pendingName: null,
    lines: appended.lines,
    nextLineId: appended.nextLineId,
    lastSearch: null,
    lastAddedId: null,
  };
}

export function submitConsoleInput(state: ConsoleState, rawInput: string): ConsoleState {
  if (state.step === 'EXITED') {
    return state;
  }

  const prompt = getPromptForStep(state.step);
  const out: Array<{ kind: ConsoleLine['kind']; text: string }> = [
    { kind: 'input', text: `${prompt}${rawInput}` },
  ];

  let students = state.students;
  let step: ConsoleStep = state.step;
  let pendingId = state.pendingId;
  let pendingName = state.pendingName;
  let lastSearch = state.lastSearch;
  let lastAddedId = state.lastAddedId;

  if (state.step === 'MENU') {
    const choice = parseStrictInt(rawInput);

    switch (choice) {
      case 1:
        out.push({ kind: 'output', text: '' });
        out.push({ kind: 'header', text: '--- Add New Student ---' });
        step = 'ADD_ID';
        lastSearch = null;
        break;
      case 2:
        out.push({ kind: 'output', text: '' });
        out.push({ kind: 'header', text: '--- All Student Records ---' });
        lastSearch = null;
        if (students.length === 0) {
          out.push({
            kind: 'output',
            text: 'No student records found. Please add a student first.',
          });
        } else {
          out.push({ kind: 'output', text: TABLE_BORDER });
          out.push({
            kind: 'output',
            text: `| ${padRight('ID', 8)} | ${padRight('Name', 26)} | ${padLeft('Marks', 8)} |`,
          });
          out.push({ kind: 'output', text: TABLE_BORDER });
          for (const student of students) {
            out.push({ kind: 'output', text: formatTableRow(student) });
          }
          out.push({ kind: 'output', text: TABLE_BORDER });
          out.push({ kind: 'output', text: `Total Students: ${students.length}` });
        }
        out.push(...formatMenuLines());
        step = 'MENU';
        break;
      case 3:
        out.push({ kind: 'output', text: '' });
        out.push({ kind: 'header', text: '--- Search Student by ID ---' });
        step = 'SEARCH_ID';
        break;
      case 4:
        out.push({ kind: 'output', text: '' });
        out.push({
          kind: 'success',
          text: 'Thank you for using the Student Management System. Goodbye!',
        });
        step = 'EXITED';
        lastSearch = null;
        break;
      default:
        out.push({
          kind: 'error',
          text: 'Error: Invalid choice. Please enter a number between 1 and 4.',
        });
        out.push(...formatMenuLines());
        step = 'MENU';
        break;
    }
  } else if (state.step === 'ADD_ID') {
    const parsedId = parseStrictInt(rawInput);
    if (parsedId === null) {
      out.push({
        kind: 'error',
        text: 'Error: Invalid number format. Please enter a whole number.',
      });
    } else if (parsedId <= 0) {
      out.push({
        kind: 'error',
        text: 'Error: Please enter a positive integer greater than 0.',
      });
    } else {
      const duplicate = students.some((student) => student.id === parsedId);
      if (duplicate) {
        out.push({
          kind: 'error',
          text: `Error: Student ID ${parsedId} already exists. Please use a unique ID.`,
        });
        out.push(...formatMenuLines());
        step = 'MENU';
      } else {
        pendingId = parsedId;
        step = 'ADD_NAME';
      }
    }
  } else if (state.step === 'ADD_NAME') {
    const trimmed = rawInput.trim();
    if (trimmed.length === 0) {
      out.push({
        kind: 'error',
        text: 'Error: Student name cannot be empty. Please try again.',
      });
    } else if (/^[0-9\s.+-]+$/.test(trimmed)) {
      out.push({
        kind: 'error',
        text: 'Error: Student name cannot contain only numbers. Please try again.',
      });
    } else if (!/[A-Za-z]/.test(trimmed)) {
      out.push({
        kind: 'error',
        text: 'Error: Student name must contain at least one letter. Please try again.',
      });
    } else {
      pendingName = trimmed;
      step = 'ADD_MARKS';
    }
  } else if (state.step === 'ADD_MARKS') {
    const marks = parseStrictDouble(rawInput);
    if (marks === null) {
      out.push({
        kind: 'error',
        text: 'Error: Invalid input. Please enter numeric marks between 0 and 100.',
      });
    } else if (marks < 0 || marks > 100) {
      out.push({
        kind: 'error',
        text: 'Error: Marks must be a valid number between 0 and 100.',
      });
    } else if (pendingId !== null && pendingName !== null) {
      const newStudent: StudentRecord = {
        id: pendingId,
        name: pendingName,
        marks,
      };
      students = [...students, newStudent];
      lastAddedId = newStudent.id;
      out.push({ kind: 'output', text: '' });
      out.push({
        kind: 'success',
        text: `Success: Student '${newStudent.name}' (ID: ${newStudent.id}) added successfully.`,
      });
      pendingId = null;
      pendingName = null;
      out.push(...formatMenuLines());
      step = 'MENU';
    }
  } else if (state.step === 'SEARCH_ID') {
    const searchId = parseStrictInt(rawInput);
    if (searchId === null) {
      out.push({
        kind: 'error',
        text: 'Error: Invalid number format. Please enter a whole number.',
      });
    } else if (searchId <= 0) {
      out.push({
        kind: 'error',
        text: 'Error: Please enter a positive integer greater than 0.',
      });
    } else {
      const visitedIndices: number[] = [];
      let foundIndex: number | null = null;
      for (let i = 0; i < students.length; i++) {
        visitedIndices.push(i);
        if (students[i].id === searchId) {
          foundIndex = i;
          break;
        }
      }
      lastSearch = { targetId: searchId, visitedIndices, foundIndex };

      if (foundIndex !== null) {
        const s = students[foundIndex];
        out.push({ kind: 'output', text: '' });
        out.push({ kind: 'success', text: 'Student Found:' });
        out.push({ kind: 'output', text: '----------------------------------------' });
        out.push({ kind: 'output', text: `Student ID : ${s.id}` });
        out.push({ kind: 'output', text: `Name       : ${s.name}` });
        out.push({ kind: 'output', text: `Marks      : ${s.marks.toFixed(2)} / 100.00` });
        out.push({ kind: 'output', text: '----------------------------------------' });
      } else {
        out.push({ kind: 'error', text: 'Student not found.' });
      }

      out.push(...formatMenuLines());
      step = 'MENU';
    }
  }

  const appended = appendLines(state.lines, state.nextLineId, out);

  return {
    students,
    step,
    pendingId,
    pendingName,
    lines: appended.lines,
    nextLineId: appended.nextLineId,
    lastSearch,
    lastAddedId,
  };
}

export function runConsoleScript(
  inputs: string[],
  initialStudents: StudentRecord[] = []
): ConsoleState {
  let state = createInitialConsoleState(initialStudents);
  for (const input of inputs) {
    state = submitConsoleInput(state, input);
  }
  return state;
}
