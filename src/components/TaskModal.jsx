import { useState } from "react";

export default function TaskModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [hours, setHours] = useState("");
  const [video, setVideo] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    const hrs = Number(hours);

    if (!title || !hours) {
      setError("Task name and hours are required");
      return;
    }

    if (hrs <= 0 || hrs > 24) {
      setError("⏱ Hours must be between 1 and 24");
      return;
    }

    onSave({
      title,
      hours: hrs,
      video,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4 dark:text-white">
          Add Task
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Task name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 dark:bg-zinc-700 dark:text-white"
          />

          <input
            type="number"
            placeholder="Hours (1–24)"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 dark:bg-zinc-700 dark:text-white"
          />

          <input
            type="url"
            placeholder="YouTube link (optional)"
            value={video}
            onChange={(e) => setVideo(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 dark:bg-zinc-700 dark:text-white"
          />

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
}
