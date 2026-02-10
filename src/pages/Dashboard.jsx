import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import CalendarView from "../components/CalendarView";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import AnimatedBackground from "../components/AnimatedBackground";

export default function Dashboard() {
  /* ---------------- THEME ---------------- */
  const [theme, setTheme] = useState("light");
  const [bgVariant, setBgVariant] = useState("aurora");

  useEffect(() => {
    const root = document.documentElement;
    theme === "dark"
      ? root.classList.add("dark")
      : root.classList.remove("dark");
  }, [theme]);

  /* ---------------- TASK STATE ---------------- */
  const [tasksByDate, setTasksByDate] = useState({});
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const tasks = tasksByDate[selectedDate] || [];

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const totalHours = tasks.reduce(
    (sum, t) => sum + Number(t.hours || 0),
    0
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🌈 BACKGROUND */}
      {theme === "light" ? (
        <AnimatedBackground variant={bgVariant} />
      ) : (
        <div
          className="fixed inset-0 -z-10"
          style={{
            background:
              "linear-gradient(135deg, #2e2e38, #3a3a46, #2e2e38)",
          }}
        />
      )}

      {/* 🧊 CONTENT */}
      <motion.div
        className="relative z-10 min-h-screen flex justify-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-full max-w-4xl">
          {/* HEADER */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-indigo-700 dark:text-indigo-300">
              ScheduleIT
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Plan your day. Track your progress. Stay consistent.
            </p>

            {/* CONTROLS */}
            <div className="flex justify-center gap-4 mt-4">
              {theme === "light" && (
                <select
                  value={bgVariant}
                  onChange={(e) => setBgVariant(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-white/70 backdrop-blur-md border"
                >
                  <option value="aurora">🌌 Aurora</option>
                  <option value="candle">🕯️ Candle</option>
                  <option value="flower">🌸 Flower</option>
                </select>
              )}

              <button
                onClick={() =>
                  setTheme(theme === "light" ? "dark" : "light")
                }
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                {theme === "light" ? "🌙 Dark" : "☀️ Light"}
              </button>
            </div>
          </header>

          {/* CALENDAR */}
          <section className="mb-6 rounded-xl p-4 shadow-lg bg-white/70 dark:bg-zinc-800/70 backdrop-blur-md">
            <CalendarView
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
            />
          </section>

          {/* PROGRESS */}
          <section className="mb-6 rounded-xl p-4 shadow-lg bg-white/70 dark:bg-zinc-800/70 backdrop-blur-md">
            <div className="flex justify-between text-sm mb-2 text-gray-700 dark:text-gray-300">
              <span className="font-medium">Daily Progress</span>
              <span>{progress}%</span>
            </div>

            <div className="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2">
              <motion.div
                className="bg-indigo-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              ⏱ Total time today: <strong>{totalHours} hrs</strong>
            </p>
          </section>

          {/* TASKS */}
          <section className="rounded-xl p-4 shadow-lg bg-white/70 dark:bg-zinc-800/70 backdrop-blur-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold dark:text-white">
                Tasks
              </h2>
              <button
                onClick={() => {
                  setEditingTask(null);
                  setShowModal(true);
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                + Add Task
              </button>
            </div>

            {tasks.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center">
                No tasks for this day
              </p>
            ) : (
              <AnimatePresence>
                <div className="space-y-3">
                  {tasks.map((task, index) => (
                    <TaskCard
                      key={index}
                      task={task}
                      onToggle={() => {
                        const updated = [...tasks];
                        updated[index].completed = !updated[index].completed;
                        setTasksByDate({
                          ...tasksByDate,
                          [selectedDate]: updated,
                        });
                      }}
                      onDelete={() => {
                        const updated = tasks.filter((_, i) => i !== index);
                        setTasksByDate({
                          ...tasksByDate,
                          [selectedDate]: updated,
                        });
                      }}
                      onStar={() => {
                        const updated = [...tasks];
                        updated[index].important = !updated[index].important;
                        setTasksByDate({
                          ...tasksByDate,
                          [selectedDate]: updated,
                        });
                      }}
                      onEdit={() => {
                        setEditingTask({ ...task, index });
                        setShowModal(true);
                      }}
                    />
                  ))}
                </div>
              </AnimatePresence>
            )}
          </section>

          {/* MODAL */}
          <AnimatePresence>
            {showModal && (
              <TaskModal
                editingTask={editingTask}
                onClose={() => {
                  setEditingTask(null);
                  setShowModal(false);
                }}
                onSave={(task) => {
                  const todayTasks = tasksByDate[selectedDate] || [];

                  // ⏱️ 24-hour limit logic
                  const usedHours = todayTasks.reduce((sum, t, i) => {
                    if (task.index !== undefined && i === task.index) return sum;
                    return sum + Number(t.hours || 0);
                  }, 0);

                  if (usedHours + Number(task.hours) > 24) {
                    alert("Total task hours cannot exceed 24 hours in a day");
                    return;
                  }

                  const updated = [...todayTasks];

                  if (task.index !== undefined) {
                    updated[task.index] = task; // edit
                  } else {
                    updated.push({
                      ...task,
                      completed: false,
                      important: false,
                    }); // add
                  }

                  setTasksByDate({
                    ...tasksByDate,
                    [selectedDate]: updated,
                  });

                  setEditingTask(null);
                  setShowModal(false);
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
