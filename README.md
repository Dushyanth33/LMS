## LearnHub-style LMS

This is a simple Learning Management System (LMS) web app inspired by **LearnHub - Master New Skills, Transform Your Career** (`https://learningmanagementwebsit.lovable.app/courses`).

It is implemented as a static front-end project using plain **HTML, CSS, and JavaScript**, so you can open it directly in a browser or later connect it to any backend (Node.js, Django, Spring, etc.).

### Features

- Landing page with hero section and call-to-action.
- Courses listing page with category filters and search.
- Course detail view with syllabus and instructor info.
- Minimal "auth" UI shells (Login, Register) for extension.
- Responsive and modern design.

### Getting Started

1. Open the project folder.
2. Launch `index.html` in your browser:
   - Double-click `index.html`, or
   - Serve with a simple HTTP server (recommended):

   ```bash
   # Python 3
   python -m http.server 5173

   # or Node (if installed)
   npx serve .
   ```

3. Open `http://localhost:5173` in your browser.

### Customization

- Update courses in `app.js` (`COURSES` array).
- Adjust colors, spacing, and typography in `styles.css`.
- Wire up real authentication and APIs by replacing mock logic in `app.js`.

### Structure

- `index.html` – Single-page shell, global layout, and navigation.
- `styles.css` – All visual styling, responsive layout.
- `app.js` – Data, navigation, and rendering logic.

