import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function App() {

  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Timer
  const [time, setTime] = useState(1500);
  const [running, setRunning] = useState(false);

  // 🔥 NEW STATES (ADDED)
  const [started, setStarted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [currentTask, setCurrentTask] = useState(null);
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          // ✅ COMPLETE TASK
          if (currentTask !== null) {
            alert("Task Completed 🎉");

            // save analytics
            setSessions((prevSessions) => [
              ...prevSessions,
              {
                task: tasks[currentTask]?.text,
                duration: 1500,
                date: new Date()
              }
            ]);

            // remove task
            setTasks((prevTasks) =>
              prevTasks.filter((_, i) => i !== currentTask)
            );

            setCurrentTask(null);
          }

          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, currentTask, tasks]);

  // Feature Click State
  const [active, setActive] = useState(null);

  // 🔥 ANALYTICS CALC
  const totalTime = sessions.reduce((acc, s) => acc + s.duration, 0);
  const totalTasks = sessions.length;

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* Cursor Glow */}
      <div
        className="fixed w-40 h-40 bg-blue-500 opacity-20 rounded-full blur-3xl pointer-events-none"
        style={{ left: pos.x - 80, top: pos.y - 80 }}
      />

      {/* Background Blobs */}
      <div className="fixed inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute w-72 h-72 bg-purple-500 blur-3xl opacity-30 top-10 left-10 rounded-full"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute w-72 h-72 bg-blue-500 blur-3xl opacity-30 bottom-10 right-10 rounded-full"
        />
      </div>

      {/* Navbar */}
      <nav className="flex justify-between p-6 backdrop-blur-md bg-white/5 sticky top-0">
        <h1 className="font-semibold">FocusFuel</h1>
      </nav>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-28 px-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold">
          Focus on What <br />
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            Truly Matters
          </span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-xl mx-auto">
          A smarter way to study with distraction-free sessions.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setStarted(true)}   // 🔥 ADDED
            className="px-6 py-3 bg-white text-black rounded-full"
          >
            Get Started
          </motion.button>
        </div>
      </motion.section>

      {/* 🔥 ADD TASK SECTION */}
      {started && (
        <div className="text-center py-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your task..."
            className="px-4 py-2 rounded text-black"
          />

          <button
            onClick={() => {
              if (!input) return;
              setTasks([...tasks, { text: input }]);
              setInput("");
            }}
            className="ml-4 px-4 py-2 bg-white text-black rounded"
          >
            Add Task
          </button>
        </div>
      )}

      {/* 🔥 TASK LIST */}
      <div className="text-center">
        {tasks.map((task, index) => (
          <div key={index} className="mt-2">
            {task.text}

            <button
              onClick={() => {
                setTime(1500);
                setCurrentTask(index);
                setRunning(true);
              }}
              className="ml-4 px-3 py-1 bg-green-500 rounded"
            >
              Start Focus
            </button>
          </div>
        ))}
      </div>

      {/* Timer */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <h2 className="text-4xl font-bold">
          {Math.floor(time / 60)}:{("0" + (time % 60)).slice(-2)}
        </h2>

        <button
          onClick={() => setRunning(!running)}
          className="mt-6 px-6 py-2 bg-white text-black rounded-full"
        >
          {running ? "Pause" : "Start"}
        </button>
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-4 gap-6 p-10"
      >
        {["Smart Timer", "Focus Mode", "Insights", "Goals"].map((item) => (
          <div
            key={item}
            onClick={() => setActive(item)}
            className="p-6 bg-white/5 rounded-2xl backdrop-blur border border-white/10 hover:scale-105 transition cursor-pointer"
          >
            <h3>{item}</h3>
          </div>
        ))}
      </motion.section>

      {/* Feature Content */}
      <div className="text-center py-10">
        {active === "Smart Timer" && <p>Use Pomodoro timer 🔥</p>}
        {active === "Focus Mode" && <p>Block distractions 🚫</p>}
        {active === "Insights" && <p>Track progress 📊</p>}
        {active === "Goals" && <p>Set goals 🎯</p>}
      </div>

      {/* 🔥 ANALYTICS (ADDED) */}
      <section className="text-center py-10">
        <h2 className="text-2xl">Analytics 📊</h2>
        <p>Tasks Completed: {totalTasks}</p>
        <p>Total Focus Time: {Math.floor(totalTime / 60)} min</p>
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <h2 className="text-3xl mb-4">Start your focus journey</h2>
        <button className="px-6 py-3 bg-white text-black rounded-full">
          Get Started Free
        </button>
      </motion.section>

      {/* Footer */}
      <footer className="text-center p-6 text-gray-500">
        © 2026 FocusFuel
      </footer>

    </div>
  );
}