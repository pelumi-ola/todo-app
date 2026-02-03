## 📝 Exercise: Build a Todo App using JavaScript DOM

### 🎯 Goal

Create a simple **Todo List application** using **HTML, CSS, and JavaScript (DOM only)**.
No frameworks. No backend. Everything happens in the browser.

---

## 📌 Features to Implement

### 1️⃣ Basic Structure

Create an HTML page that contains:

* An input field to type a task
* A button **“Add Task”**
* An empty list (`ul` or `div`) where tasks will be displayed

---

### 2️⃣ Add a New Task

When the user:

* Types a task in the input
* Clicks **Add Task**

👉 You must:

* Create a new DOM element for the task
* Display the task text in the list
* Clear the input after adding

⚠️ If the input is empty:

* Show an alert or error message
* Do not add the task

---

### 3️⃣ Task Item Structure

Each task must contain:

* The task text
* A **“Done”** button
* A **“Delete”** button

(Each task should be inside its own container: `li` or `div`)

---

### 4️⃣ Mark Task as Done

When the user clicks **Done**:

* Toggle the task status between **done / not done**
* Visually indicate completion (example: line-through text or different color)

💡 Hint:
Use `classList.add()`, `classList.remove()`, or `classList.toggle()`

---

### 5️⃣ Delete a Task

When the user clicks **Delete**:

* Remove the task element from the DOM completely

💡 Hint:
Use `remove()` or `parentElement.remove()`

---

### 6️⃣ Use Event Listeners Correctly

You must use:

* `addEventListener`
* DOM selectors (`getElementById`, `querySelector`, etc.)
* DOM creation methods (`createElement`, `appendChild`)

❌ Do NOT use inline HTML events like `onclick=""`

---

### 7️⃣ (Bonus) Keyboard Support

* Allow adding a task by pressing **Enter** inside the input field

---

### 8️⃣ (Bonus) Counter

* Display the number of total tasks
* Update the counter when tasks are added or deleted

---

## 📚 Concepts Practiced

By finishing this exercise, you practice:

* DOM selection
* DOM creation & removal
* Event handling
* Class manipulation
* Basic UI logic

---

## 🧠 Extra Challenge (Optional)

* Add a **filter**: All / Done / Pending
* Save tasks in `localStorage`
* Add an edit button to modify a task


