import { useState } from "react";
import { useApp } from "../context/AppContext";
import { addDays, formatWeekRange, startOfWeek, toDateKey } from "../utils/date";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function WeekPage() {
  const { logs } = useApp();
  const [weekOffset, setWeekOffset] = useState(0);
  const currentWeekStart = startOfWeek(new Date());
  const weekStart = addDays(currentWeekStart, weekOffset * 7);
  const mainLogs = logs.filter((log) => log.parentId === null);

  return (
    <main className="page week-page container-page pb-16">
      <section className="page-heading week-heading my-10 flex flex-col items-center text-center sm:my-12" aria-labelledby="week-title">
        <p className="week-date-range mb-3 text-sm text-muted sm:mb-4">
          {formatWeekRange(weekStart, addDays(weekStart, 6))}
        </p>
        <h1 id="week-title" className="font-serif text-5xl font-normal leading-none text-ivory sm:text-6xl md:text-7xl">
          This week, <span className="text-coral">planned.</span>
        </h1>
      </section>

      <section
        className="page-content week-content mx-auto"
        aria-label="Tasks by day this week"
      >
        <div
          className="week-navigation mb-3 flex items-center justify-between"
          aria-label="Choose week"
        >
          <button
            type="button"
            className="previous-week rounded-[20px] px-4 py-3 text-xs text-muted transition hover:bg-surface hover:text-ivory border border-outline"
            onClick={() => setWeekOffset((offset) => offset - 1)}
            aria-label="Previous week"
          >
            Previous week
          </button>
          <button
            type="button"
            className="next-week rounded-[20px] px-4 py-3 text-xs text-muted transition hover:bg-surface hover:text-ivory  border-outline border"
            onClick={() => setWeekOffset((offset) => offset + 1)}
            aria-label="Next week"
          >
            Next week
          </button>
        </div>

       <div className="week-grid grid grid-cols-1 min-[601px]:grid-cols-2 min-[768px]:grid-cols-4 lg:grid-cols-7 items-stretch gap-3">
          {WEEKDAYS.map((weekday, index) => {
            const date = addDays(weekStart, index);
            const dateKey = toDateKey(date);
            const dayLogs = mainLogs.filter((log) => log.date === dateKey);
            const isToday = dateKey === toDateKey(new Date());

            return (
              <article
                className={`week-day flex min-h-[300px] max-[600px]:min-h-[180px] min-w-0 flex-col rounded-xl border p-5 transition-colors ${
                  isToday
                    ? "is-today border-coral bg-ivory text-[#081c05]"
                    : "border-outline bg-surface text-ivory"
                }`}
                key={dateKey}
                aria-label={`${weekday}, ${date.getDate()}`}
                aria-current={isToday ? "date" : undefined}
              >
                <header className="week-day-header mb-2">
                  <div className="flex items-center justify-between gap-1">
                    <p
                      className={`week-day-name mb-1 font-serif text-[18px] italic ${
                        isToday ? "text-coral" : "text-muted"
                      }`}
                    >
                      {weekday.slice(0, 3)}
                    </p>
              
                  </div>
                  <h2 className="week-day-number font-serif text-5xl font-normal leading-none">
                    {date.getDate()}
                  </h2>
                </header>

                {dayLogs.length > 0 ? (
                  <ul className="week-task-list m-0 grid list-none gap-1.5 p-0">
                    {dayLogs.map((log) => (
                      <li
                        className={`week-task break-words rounded-lg px-2 py-1.5 font-sans text-[10px] leading-snug sm:text-[12px] ${
                          isToday
                            ? "bg-[#e8e5d6] text-[#081c05]"
                            : "bg-ivory/10 text-ivory"
                        } ${log.completed ? "is-completed opacity-60 line-through" : ""}`}
                        data-completed={log.completed}
                        key={log.id}
                      >
                        {log.text}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="week-day-empty mt-1 font-serif text-xs italic text-muted">
                    Nothing planned
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default WeekPage;