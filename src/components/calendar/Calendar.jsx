import { useState } from "react";

function toDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function Calendar({ value, onChange }) {
  const selectedDate = toDate(value);
  const [visibleMonth, setVisibleMonth] = useState(() =>
    startOfMonth(selectedDate)
  );
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = visibleMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
  const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  function changeMonth(offset) {
    setVisibleMonth(new Date(year, month + offset, 1));
  }

  function selectDate(date) {
    setVisibleMonth(startOfMonth(toDate(date)));
    onChange(date);
  }

  return (
    <section
      className="calendar rounded-2xl bg-ivory p-4 text-[#081c05] sm:p-6 md:p-8"
      aria-label="Kalender"
    >
      <header className="calendar-header mb-4 grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:mb-5">
        <button
          type="button"
          className="calendar-previous grid h-9 w-9 place-items-center rounded-full text-xl transition hover:bg-[#e8e5d6] focus-visible:outline-2 focus-visible:outline-coral"
          onClick={() => changeMonth(-1)}
          aria-label="Bulan sebelumnya"
        >
          &lt;
        </button>
        <h2 className="calendar-title text-center font-serif text-2xl font-medium leading-none sm:text-3xl md:text-4xl">
          {monthLabel}
        </h2>
        <button
          type="button"
          className="calendar-next grid h-9 w-9 place-items-center rounded-full text-xl transition hover:bg-[#e8e5d6] focus-visible:outline-2 focus-visible:outline-coral"
          onClick={() => changeMonth(1)}
          aria-label="Bulan berikutnya"
        >
          &gt;
        </button>
      </header>

      <div
        className="calendar-grid grid grid-cols-7 items-center gap-y-1 text-center"
        aria-label={monthLabel}
      >
        {weekdays.map((weekday) => (
          <span className="calendar-weekday py-2 text-xs font-medium text-muted" key={weekday}>
            {weekday}
          </span>
        ))}
        {Array.from({ length: firstDay }, (_, index) => (
          <span
            className="calendar-empty-day aspect-square"
            aria-hidden="true"
            key={`empty-${index}`}
          />
        ))}
        {days.map((day) => {
          const date = toDateKey(new Date(year, month, day));
          const isSelected = date === value;
          const isToday = date === toDateKey(new Date());

          return (
            <button
              type="button"
              className={`calendar-day mx-auto grid aspect-square w-full max-w-12 place-items-center rounded-full text-sm transition focus-visible:outline-2 focus-visible:outline-coral sm:text-base ${
                isSelected
                  ? "is-selected bg-coral text-ivory"
                  : isToday
                    ? "is-today text-coral hover:bg-[#e8e5d6]"
                    : "hover:bg-[#e8e5d6]"
              }`}
              aria-pressed={isSelected}
              aria-current={isToday ? "date" : undefined}
              key={date}
              onClick={() => selectDate(date)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default Calendar;
