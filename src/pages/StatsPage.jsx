import { useApp } from "../context/AppContext";
import { addDays, startOfWeek, toDateKey } from "../utils/date";

const CHART_DAYS = 12;

function StatsPage() {
  const { logs } = useApp();
  const mainLogs = logs.filter((log) => log.parentId === null);
  const totalByDate = {};
  const doneByDate = {};

  mainLogs.forEach((log) => {
    totalByDate[log.date] = (totalByDate[log.date] || 0) + 1;
    if (log.completed) {
      doneByDate[log.date] = (doneByDate[log.date] || 0) + 1;
    }
  });

  const today = new Date();
  const todayKey = toDateKey(today);
  const weekStartKey = toDateKey(startOfWeek(today));
  const weekEndKey = toDateKey(addDays(startOfWeek(today), 6));
  const thisWeekLogs = mainLogs.filter(
    (log) => log.date >= weekStartKey && log.date <= weekEndKey
  );
  const thisWeekDone = thisWeekLogs.filter((log) => log.completed).length;
  const unfinishedThisWeek = thisWeekLogs.length - thisWeekDone;

  let streak = 0;
  const streakCursor = new Date(today);
  if (!totalByDate[todayKey]) {
    streakCursor.setDate(streakCursor.getDate() - 1);
  }
  while (totalByDate[toDateKey(streakCursor)]) {
    streak += 1;
    streakCursor.setDate(streakCursor.getDate() - 1);
  }

  const chartData = Array.from({ length: CHART_DAYS }, (_, index) => {
    const date = addDays(today, index - (CHART_DAYS - 1));
    const dateKey = toDateKey(date);

    return {
      date: dateKey,
      label: date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
      }),
      total: totalByDate[dateKey] || 0,
      done: doneByDate[dateKey] || 0,
    };
  });
  const maxTotal = Math.max(...chartData.map((day) => day.total), 1);

  const summaryItems = [
    {
      label: "Total tasks",
      value: thisWeekLogs.length,
      description: "this week",
      className: "total-tasks-summary",
    },
    {
      label: "Done",
      value: thisWeekDone,
      description: `${thisWeekLogs.length === 0 ? 0 : Math.round((thisWeekDone / thisWeekLogs.length) * 100)}% of the total`,
      className: "done-summary",
    },
    {
      label: "Not finished yet",
      value: unfinishedThisWeek,
      description: "It's still possible to catch up",
      className: "unfinished-summary",
    },
    {
      label: "Streak",
      value: streak,
      description: "consecutive days",
      className: "streak-summary",
    },
  ];

  return (
    <main className="page graphic-page mx-auto w-full max-w-[1200px] px-5 pb-12 text-ivory sm:px-8">
      <section
        className="page-heading graphic-heading mx-auto mb-7 mt-10 flex max-w-xl flex-col items-center text-center md:mb-8 md:mt-12"
        aria-labelledby="graphic-title"
      >
        <p className="graphic-eyebrow text-xs text-muted sm:text-sm">
          All the tasks you&apos;ve listed, in a single chart
        </p>
        <h1
          id="graphic-title"
          className="mt-2 flex flex-col font-serif font-normal leading-[0.95] tracking-[-0.04em]"
        >
          <span className="graphic-title-first-line text-2xl italic text-ivory sm:text-3xl">
            Your tasks,
          </span>
          <span className="graphic-title-second-line text-5xl text-ivory sm:text-6xl">
            at a <span className="heading-accent text-coral">glance.</span>
          </span>
        </h1>
      </section>

      <section
        className="page-content graphic-content mx-auto max-w-[1080px]"
        aria-label="Task statistics"
      >
        <div className="statistics-summary grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {summaryItems.map((item) => (
            <article
              className={`statistics-card ${item.className} min-h-[108px] rounded-2xl bg-ivory p-4 text-[#081c05] sm:p-5`}
              key={item.label}
            >
              <h2 className="statistics-label font-serif text-xs italic text-muted sm:text-sm">
                {item.label}
              </h2>
              <p
                className={`statistics-value mt-1 font-serif text-4xl leading-none ${
                  item.className === "done-summary" || item.className === "streak-summary"
                    ? "text-coral"
                    : "text-[#081c05]"
                }`}
              >
                {item.value}
              </p>
              <p className="statistics-description mt-1 text-[10px] sm:text-xs">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <figure className="daily-chart mt-4 rounded-2xl bg-ivory p-4 text-[#081c05] sm:p-6">
          <figcaption className="daily-chart-header flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="daily-chart-title-group">
              <h2 className="daily-chart-title font-serif text-xl sm:text-2xl">
                Daily Tasks
              </h2>
              <p className="daily-chart-description text-[10px] text-muted sm:text-xs">
                Finished vs. Total, Last {CHART_DAYS} Days
              </p>
            </div>

            <ul
              className="daily-chart-legend m-0 flex list-none items-center gap-4 p-0 text-[10px] sm:text-xs"
              aria-label="Chart legend"
            >
              <li className="daily-chart-legend-item flex items-center gap-1.5">
                <span
                  className="chart-legend-marker done-marker h-2 w-2 rounded-full bg-coral"
                  aria-hidden="true"
                />
                <span>Done</span>
              </li>
              <li className="daily-chart-legend-item flex items-center gap-1.5">
                <span
                  className="chart-legend-marker total-marker h-2 w-2 rounded-full bg-[#dfe0cc]"
                  aria-hidden="true"
                />
                <span>Total</span>
              </li>
            </ul>
          </figcaption>

          {thisWeekLogs.length === 0 && (
            <p className="daily-chart-empty mt-4 text-xs text-muted">
              No tasks logged this week yet.
            </p>
          )}

          <ol
            className="daily-chart-days mt-5 m-0 grid list-none grid-cols-6 items-end gap-x-2 gap-y-4 border-b border-[#e6e2d2] p-0 pb-2 sm:grid-cols-12"
            aria-label="Daily task totals"
          >
            {chartData.map((day) => {
              const totalHeight = (day.total / maxTotal) * 112;
              const doneHeight =
                day.total === 0 ? 0 : (day.done / day.total) * totalHeight;

              return (
                <li
                  className="daily-chart-day flex h-[154px] min-w-0 flex-col items-center justify-end gap-2"
                  key={day.date}
                >
                  <span className="daily-chart-value text-[10px] text-[#081c05]">
                    {day.total}
                  </span>
                  <div
                    className="daily-chart-bar relative h-[var(--total-height)] w-full max-w-7 overflow-hidden rounded-t-md"
                    role="img"
                    aria-label={`${day.done} done out of ${day.total} tasks on ${day.date}`}
                    style={{
                      "--total-height": `${totalHeight}px`,
                      "--done-height": `${doneHeight}px`,
                    }}
                  >
                    <span
                      className="daily-chart-total-bar absolute inset-0 bg-[#dfe0cc]"
                      aria-hidden="true"
                    />
                    <span
                      className="daily-chart-done-bar absolute inset-x-0 bottom-0 h-[var(--done-height)] bg-coral"
                      aria-hidden="true"
                    />
                  </div>
                  <time
                    className="daily-chart-date text-[9px] text-muted sm:text-[10px]"
                    dateTime={day.date}
                  >
                    {day.label}
                  </time>
                </li>
              );
            })}
          </ol>
        </figure>
      </section>
    </main>
  );
}

export default StatsPage;
