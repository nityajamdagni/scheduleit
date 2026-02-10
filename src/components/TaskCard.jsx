import { motion } from "framer-motion";
import { Star, Trash2, Pencil } from "lucide-react";

export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
  onStar,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className={`
        flex items-center justify-between p-4 rounded-xl shadow
        ${
          task.important
            ? "bg-yellow-100 dark:bg-yellow-900/40"
            : "bg-white/80 dark:bg-zinc-800"
        }
      `}
    >
      {/* LEFT */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="mt-1 w-4 h-4 accent-indigo-600"
        />

        <div className="space-y-1">
          <p
            className={`font-medium ${
              task.completed
                ? "line-through text-gray-400 dark:text-gray-500"
                : "text-gray-800 dark:text-gray-100"
            }`}
          >
            {task.title}
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            ⏱ {task.hours} hrs
          </p>

          {task.video && (
            <a
              href={task.video}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-indigo-500 hover:underline"
            >
              ▶ Watch Video
            </a>
          )}
        </div>
      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex gap-3 items-center">
        <button onClick={onStar}>
          <Star
            size={18}
            className={`transition ${
              task.important
                ? "fill-yellow-500 text-yellow-500"
                : "text-gray-400 dark:text-gray-500"
            }`}
          />
        </button>

        <button onClick={onEdit}>
          <Pencil
            size={18}
            className="text-blue-500 hover:text-blue-600"
          />
        </button>

        <button onClick={onDelete}>
          <Trash2
            size={18}
            className="text-red-500 hover:text-red-600"
          />
        </button>
      </div>
    </motion.div>
  );
}
