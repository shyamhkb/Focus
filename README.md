# FocusFuel

A modern productivity web app designed to help users stay focused using a distraction-free Pomodoro-style timer, task management, and simple analytics.

---

##  Features

*  **Smart Timer (Pomodoro)**

  * 25-minute focus sessions (1500 seconds)
  * Start / Pause functionality
  * Auto-complete task when timer ends

*  **Task Management**

  * Add tasks dynamically
  * Start focus session for any task
  * Auto-remove completed tasks

*  **Analytics Dashboard**

  * Tracks completed tasks
  * Calculates total focus time

*  **Interactive UI**

  * Smooth animations using Framer Motion
  * Cursor glow effect
  * Responsive and modern design

---

##  Tech Stack

* **React (Hooks)**
* **Framer Motion** – animations
* **Recharts** – analytics visualization (ready to expand)
* **Tailwind CSS** – styling

---

##  Project Structure

```
src/
 ├── App.js        # Main application logic
 ├── components/   # (optional future components)
 └── assets/       # (if you add images/audio)
```

---

##  Installation & Setup
    npm create-vite

##  Select project Name

##  Select React

##  Select JavaScript

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

> If `npm run dev` doesn’t work, ensure you're using Vite or add scripts in `package.json`.

---

##  How It Works

1. Click **Get Started**
2. Add your tasks
3. Click **Start Focus** on a task
4. Timer runs for 25 minutes
5. On completion:

   * Task is removed
   * Session is logged
   * Analytics updated

---

##  Analytics Logic

* Each completed session stores:

  * Task name
  * Duration (1500 sec)
  * Date

* Metrics:

  * `Total Tasks Completed`
  * `Total Focus Time (minutes)`

---

##  Future Improvements

*  Notification sounds / alerts
*  Mobile optimization
*  Detailed charts using Recharts
*  Local storage / database integration
*  Distraction blocker mode

---

##  Known Issues

* Timer resets only per task (no break sessions yet)
* No persistent storage (data lost on refresh)

---

##  License
This project is open-source and free to use.
