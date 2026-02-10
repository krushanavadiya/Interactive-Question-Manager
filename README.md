# 📂 Interactive Question Manager

A React-based application designed to help students and developers organize their study topics and interview questions in a hierarchical, drag-and-drop enabled structure.

## 🚀 Features

- **Infinite Nesting:** Create Subjects -> Topics -> Sub-topics -> Questions with no depth limit.
- **CRUD Operations:**
  - ✅ **Create:** Add new Subjects, Topics, and Questions.
  - ✏️ **Read/Update:** Rename any folder or file inline.
  - 🗑️ **Delete:** Remove items with a confirmation check.
- **Drag & Drop:** Reorder topics and questions easily using `@hello-pangea/dnd`.
- **Dynamic UI:**
  - Clean, wide-layout interface (1200px fixed width).
  - Visual cues for folder depth and item counts (e.g., `(5)` items).
  - "Fixed Layout" system ensures the interface never shrinks or shifts.
- **Dark/Light Mode Ready:** Built with clean CSS variables and professionally styled components.

## 🛠️ Tech Stack

- **Frontend:** React.js (Hooks: `useState`, Custom Hooks)
- **State Management:** Custom Tree Traversal Hook (`use-traverse-tree`)
- **Icons:** Lucide React
- **Drag & Drop:** @hello-pangea/dnd
- **Styling:** CSS3 (Flexbox, CSS Variables)

## 🛠️ How to Run
1. Clone the repo: `git clone https://github.com/krushanavadiya/Interactive-Question-Manager.git`
2. Install: `npm install`
3. Start: `npm start`

