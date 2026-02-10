import { useState } from "react";

export default function CalendarView({ selectedDate, onDateSelect }) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const monthName = currentMonth.toLocaleString("default", {
    month: "long",
  });

  const prevMonth = () =>
    setCurrentMonth(new Date(year, month - 1, 1));

  const nextMonth = () =>
    setCurrentMonth(new Date(year, month + 1, 1));

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={prevMonth}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-zinc-700"
        >
          ◀
        </button>

        <h2 className="font-semibold dark:text-white">
          {monthName} {year}
        </h2>

        <button
          onClick={nextMonth}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-zinc-700"
        >
          ▶
        </button>
      </div>

      {/* DAYS */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="font-medium text-gray-500">
            {d}
          </div>
        ))}

        {Array(firstDay)
          .fill(null)
          .map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

        {Array(daysInMonth)
          .fill(null)
          .map((_, i) => {
            const date = new Date(year, month, i + 1)
              .toISOString()
              .split("T")[0];

            const isSelected = selectedDate === date;

            return (
              <button
                key={date}
                onClick={() => onDateSelect(date)}
                className={`py-2 rounded-lg transition
                  ${
                    isSelected
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-gray-200 dark:hover:bg-zinc-700"
                  }
                `}
              >
                {i + 1}
              </button>
            );
          })}
      </div>
    </div>
  );
}
