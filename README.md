# StudiPlan.ai

[![Hackathon Badge](https://img.shields.io/badge/Hackathon-Blackbox%20x%20PNJ-blueviolet)](https://www.blackbox.ai/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-black?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-black?logo=tailwindcss)](https://tailwindcss.com/)

An intelligent study planning platform designed to help students and professionals craft effective learning roadmaps. This project is a submission for the **Blackbox x PNJ Hackathon**.

**Live Demo:** [**https://studi-plan-ai-1-0-y3rv.vercel.app/**](https://studi-plan-ai-1-0-y3rv.vercel.app/)

---

## 💡 Project Philosophy

### Why "StudiPlan.ai" not "StudyPlan.ai"?
The name "StudiPlan" is a creative blend. **"Studi"** is the Indonesian word for "Study". This not only gives the project a unique, memorable brand but also pays homage to its origin and developer's language.

### Why ".ai" if it doesn't use AI (yet)?
The ".ai" suffix represents the **vision and ambition** of the project, not its current (V1) implementation.

* **V1 (Current):** The app uses a deterministic, rule-based **"Smart Generator"** (in `/api/generate-plan`). It intelligently calculates dates, splits content, and provides tips based on pre-programmed rules. It's "intelligent," but not true "Artificial Intelligence."
* **V2 (The Vision):** The ".ai" signifies the future goal: to replace this static logic with a true **Large Language Model (LLM)**. The plan is to integrate an API (like the Blackbox API) to create truly dynamic and adaptive plans based on natural language prompts.

---

## 🚀 Key Features

-   **📚 Interactive Courses:** Structured, in-depth materials for Python, Golang, Java, and C++, complete with interactive quiz cards for self-assessment.
-   **🤖 Dynamic Plan Generator:** Select a subject, duration, and user type (Student/Professional). Our smart generator builds a detailed, day-by-day schedule with real-time dates.
-   **➕ Multi-Subject Aggregation:** Generate a 1-week Python plan, then add a 1-week Java plan. The app automatically chains them into one master schedule (e.g., Week 1: Python, Week 2: Java).
-   **✏️ Edit & Export:** The generated plan is fully interactive.
    -   Click the **Edit (pencil) icon** on any session to modify its title, time, methods, and tips.
    -   Click **Export PDF** to save a clean, text-based copy of your entire plan for offline use.
    -   Click **Reset Plan** to clear the board and start over.
-   **🔗 Full Integration:** Every session in the generated plan links directly to the corresponding material in the "Courses" section.
-   **📱 Fully Responsive:** Built mobile-first with Tailwind CSS and shadcn/ui.

---

## 📖 How to Use

1.  Navigate to the **Study Plan** page.
2.  Fill the form (e.g., Python, 1 Week, Student) and click **"Generate"**.
3.  (Optional) Select a new subject (e.g., Java) and click **"Add to Plan"**.
4.  The new plan will appear sequentially (e.g., as "Week 2 - Java").
5.  Click the **pencil icon (✏️)** on any session to edit it.
6.  Click **"Export PDF"** when you are ready to save your plan.

---

## 🛠️ Tech Stack

-   **Framework:** Next.js 14 (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **UI Components:** shadcn/ui
-   **Animation:** Framer Motion
-   **Syntax Highlighting:** `react-syntax-highlighter`
-   **PDF Generation:** `jsPDF`
-   **Icons:** `lucide-react`
-   **Backend:** Next.js API Routes (Serverless)
-   **Data:** Static local `.ts` files (No database required)

---

## 📦 Setup & Installation

This project **does not require any external API keys** or `.env` file to run.

### 1. Clone the Repository

```bash
git clone [https://github.com/RenBaelish/StudiPlanAI-1.0.git](https://github.com/RenBaelish/StudiPlanAI-1.0.git)
cd StudiPlanAI-1.0
```

### 2. Install Dependencies
This project uses `pnpm` as its package manager, which is recommended for Vercel deployment.
```bash
pnpm install
```

### 3. Run the Development Server

```bash
pnpm run dev
```
Open http://localhost:3000 to see the result.

---

## 🤖 Use of Blackbox.ai

This project heavily relied on the **Blackbox.ai VSCode Extension** as the primary AI assistant during development:

- **Code Generation:** Assisted in creating the initial boilerplate for React components (`.tsx`), such as `QuizCard`, `ContentRenderer`, and `EditStudyPlanModal`, along with their Tailwind styling.
- **Refactoring & Debugging:** Helped refactor API logic — for instance, when upgrading the plan generator to support `startDate` and `startWeek` for multi-subject aggregation. Also assisted in identifying and fixing complex TypeScript errors and compatibility issues between `html2canvas`, `jsPDF`, and Tailwind’s modern color functions.
- **Content Writing:** Supported the writing and structuring of large portions of the course material and quiz banks (especially for **Java** and **C++**), significantly speeding up the data-filling and documentation process.

---

## 👤 Author

**Raffi Rabbani Widyputra**

- GitHub: [@RenBaelish](https://github.com/RenBaelish)
- LinkedIn: [Raffi Rabbani Widyputra](https://www.linkedin.com/in/raffi-rabbani-widyputra-866483319)

