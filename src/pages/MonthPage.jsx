import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { toDateKey } from "../utils/date";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function MonthPage() {
  const { logs, sortedNotes } = useApp();
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const monthLabel = visibleMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const mainLogs = logs.filter((log) => log.parentId === null);
  const monthLogs = mainLogs.filter((log) => {
    const date = new Date(`${log.date}T00:00:00`);
    return date.getFullYear() === year && date.getMonth() === month;
  });
  const calendarCells = [
    ...Array.from({ length: firstDayOffset }, (_, index) => ({
      key: `empty-${index}`,
      empty: true,
    })),
    ...Array.from({ length: daysInMonth }, (_, index) => ({
      key: `${year}-${month}-${index + 1}`,
      day: index + 1,
    })),
  ];
  const trailingEmptyCells = (7 - (calendarCells.length % 7)) % 7;
  calendarCells.push(
    ...Array.from({ length: trailingEmptyCells }, (_, index) => ({
      key: `trailing-empty-${index}`,
      empty: true,
    }))
  );
  const weeks = Array.from(
    { length: calendarCells.length / 7 },
    (_, index) => calendarCells.slice(index * 7, index * 7 + 7)
  );

  function changeMonth(offset) {
    setVisibleMonth(new Date(year, month + offset, 1));
  }

  return (
    <main className="page month-page container-page pb-16">
      <section className="page-heading month-heading page-heading day-heading my-10 flex flex-col items-center text-center sm:my-12" aria-labelledby="month-title">
        <p className="month-date-label mb-3 text-sm text-muted sm:mb-4 ">{monthLabel}</p>
        <h1 id="month-title" className="font-serif text-5xl font-normal leading-none text-ivory sm:text-6xl md:text-7xl">
          The month <span className="text-coral">ahead.</span>
        </h1>
      </section>

      <section className="page-content month-content bg-ivory text-base p-8 rounded-[22px]" aria-label={`${monthLabel} calendar`}>
        <div className="month-calendar-header mb-8">

          {/* Header content */}
          <div className="month-calendar-info flex justify-between items-center mb-2">
            <h2 className="month-calendar-title text-4xl font-serif text-base">{monthLabel}</h2>
            <p className="month-task-count text-xs text-coral py-1 px-3 rounded-full bg-coral/10" aria-label={`You have ${monthLogs.length} tasks for this month`}>
              {monthLogs.length} tasks for this month
            </p>
          </div>

          {/* Navigation */}
          <div className="month-calendar-navigation flex justify-between items-center">
            <button
              type="button"
              className="previous-month rounded-[20px] px-2 py-1 text-xs text-muted transition hover:bg-surface hover:text-coral border border-muted hover:border-coral"
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
            >
              Previous month
            </button>

            <button
              type="button"
              className="next-month rounded-[20px] px-2 py-1 text-xs text-muted transition hover:bg-surface hover:text-coral border border-muted hover:border-coral"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
            >
              Next month
            </button>
          </div>

          
        </div>

        <table className="month-calendar w-full table-fixed border-collapse">
          <thead>
            <tr>
              {WEEKDAYS.map((weekday) => (
                <th
                  className="month-weekday border-b border-[#e6e2d2] px-1 pb-2 text-left font-serif text-xs font-normal italic text-muted sm:px-2 sm:pb-3 sm:text-sm"
                  scope="col"
                  aria-label={weekday}
                  key={weekday}
                >
                  {weekday.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, weekIndex) => (
              <tr key={`week-${weekIndex}`}>
                {week.map((cell) => {
                  if (cell.empty) {
                    return (
                      <td
                        className="month-empty-day h-[58px] border-b border-[#e6e2d2] sm:h-[66px]"
                        key={cell.key}
                      />
                    );
                  }

                  const date = new Date(year, month, cell.day);
                  const dateKey = toDateKey(date);
                  const dayLogs = monthLogs.filter((log) => log.date === dateKey);
                  const dayNotes = sortedNotes.filter(
                    (note) => note.deadline === dateKey
                  );
                  const isToday = dateKey === toDateKey(new Date());

                  return (
                    <td
                      className="month-day h-[58px] border-b border-[#e6e2d2] px-1.5 py-1 align-top sm:h-[66px] sm:px-2 sm:py-1.5"
                      key={cell.key}
                      aria-current={isToday ? "date" : undefined}
                    >
                      <Link
                        className="month-day-link flex h-full flex-col items-start rounded-md text-left transition-colors hover:bg-[#e8e5d6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-coral"
                        to={`/history/day?date=${dateKey}`}
                        aria-label={`View tasks for ${date.toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}`}
                      >
                        <span
                          className={`month-day-number inline-grid size-6 place-items-center rounded-full text-[11px] leading-none sm:size-7 sm:text-xs ${
                            isToday
                              ? "bg-coral font-medium text-[#081c05]"
                              : "text-[#081c05]"
                          }`}
                        >
                          {cell.day}
                        </span>
                        <span
                          className="month-day-markers ml-[6px] mt-1 flex min-h-1.5 items-center gap-1"
                          aria-hidden="true"
                        >
                          {dayLogs.length > 0 && (
                            <span className="month-task-marker size-1.5 rounded-full bg-coral" />
                          )}
                          {dayNotes.length > 0 && (
                            <span className="month-deadline-marker size-1.5 rounded-full bg-sage" />
                          )}
                        </span>
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default MonthPage;