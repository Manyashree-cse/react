# Assignment: Student Marks Dashboard (React)

**Time:** 2 days from the moment you receive this.
**Tech:** React with Vite, plain JavaScript. No UI libraries (no Material UI, Bootstrap, Tailwind), no backend, no database.
**AI tools:** Allowed. See "Rules" below.

## Background

Teachers look at class marks in a table: who passed, who topped, who needs help. You will build a small page that does this from a data file. It is small on purpose. We want you to learn the core of React properly: **state, lists, and props**.

## Data

`students.json` is provided. It looks like this:

```json
{
  "passMarkPerSubject": 35,
  "maxMarksPerSubject": 100,
  "subjects": ["maths", "science", "english", "social"],
  "students": [
    { "id": 1, "name": "Meera Nair", "class": "8A",
      "marks": { "maths": 35, "science": 35, "english": 35, "social": 35 } }
  ]
}
```

Import it into your app. Don't copy the numbers into your code by hand.

## What to build

One page with the following.

### 1. Table
Columns: `#`, `Name`, `Class`, `Maths`, `Science`, `English`, `Social`, `Total`, `Percentage`, `Result`.
- `Total` = sum of the four subjects (out of 400).
- `Percentage` = total / 400 × 100, shown with 2 decimal places.
- `Result` = **Pass** only if the student scored **at least 35 in every subject**; otherwise **Fail**. A student with 34 in one subject is a fail, even with a high total.
- Fail rows are highlighted in a light red; pass rows in a light green.

### 2. Search
A text box that filters students by name **while typing**. It must ignore upper/lower case ("diya" finds "Diya Reddy").

### 3. Class filter
A dropdown with "All classes" plus each class in the data. **Build the list of classes from the data**, not by typing "8A, 8B…" into your code.

### 4. Sorting
A button that toggles the order: highest total first → lowest total first → original order. The label shows the current order.

### 5. Summary bar
Above the table, for the students **currently shown** (after search and class filter):
- Number of students shown
- Number passed / number failed
- Average total
- Topper's name and total

If no students match, show "No students found" instead of the table, and the summary should not crash or show `NaN`.

### 6. Add student
A form with: name, class (dropdown), and 4 marks.
- Name is required; marks must be numbers between 0 and 100. Show a clear error message otherwise.
- On submit, the new student appears in the table, the form clears, and the summary updates.
- New students get a unique `id`.

### 7. Delete
A "Delete" button in each row that removes that student.

## Technical requirements

- Search, filter, sort, and summary must all work **together** (e.g. class = 9B, searching "a", sorted high to low).
- Filtering and sorting must **not change the original data**. The original order must come back when you clear things.
- Split the code into at least 3 components (for example `App`, `StudentTable`, `AddStudentForm`). Pass data using **props**.
- The page must work with the browser console showing **no errors or warnings** (including "each child should have a unique key").
- A `README.md` that explains how to install and run it (`npm install`, `npm run dev`), with one screenshot.

## What to hand in

1. A **public GitHub repo** with your code and README.
2. Your commit history. Please commit **small and often** with real messages. One giant commit is a bad sign.
3. A file `LEARNING.md` (see Rules).

## Rules

- For every piece of code it writes, you must be able to explain what it does in plain words.
- **`LEARNING.md` is required.** Answer these in your own words, with a short code example where useful:
  1. What is `useState`, and why can't I just change a normal variable?
  2. What does `.map()` do, and why does each item need a `key`?
  3. What is the difference between `.filter()` and `.sort()`, and which one changes the original array?
  4. Why shouldn't I use `array.push()` on state? What do I do instead?
  5. What are props? Give an example from your code.
  6. One thing that confused you, and how you figured it out.
- **Ask us questions if you're stuck.** Asking is fine. A good question says what you tried and what you saw on screen or in the console.
- **Don't try to be perfect.** A working page that you fully understand is better than a fancy page you can't explain.

## What happens next

After you submit, there's a **30-minute call**. You will:
1. Walk us through your code in your own words.
2. Make one small change live.

Prepare to explain: where state lives, what happens when you type in the search box, how filter + sort + summary work together, and why the Add form copies the array rather than pushing to it.
