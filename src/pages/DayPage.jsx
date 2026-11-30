import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Calendar from "../components/calendar/Calendar";
import LogForm from "../components/log/LogForm";
import LogItem from "../components/log/LogItem";
import AddActivityModal from "../components/modals/AddActivityModal";
import { toDateKey } from "../utils/date";

function getToday() {
  return toDateKey(new Date());
}

function isValidDateKey(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && toDateKey(date) === value;
}

function DayPage() {
  const { logs, addLog, toggleLog, editLog, deleteLog, addNote } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedDate = searchParams.get("date");
  const [selectedDate, setSelectedDate] = useState(() =>
    isValidDateKey(requestedDate) ? requestedDate : getToday()
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedLogs = logs.filter((log) => log.date === selectedDate);
  const mainLogs = selectedLogs.filter((log) => log.parentId === null);
  const doneCount = mainLogs.filter((log) => log.completed).length;
  const isToday = selectedDate === getToday();

  function addTask(text) {
    addLog(text, null, selectedDate);
  }

  function addSubTask(text, parentId) {
    addLog(text, parentId, selectedDate);
  }

  function selectDate(date) {
    setSelectedDate(date);
    setSearchParams({ date }, { replace: true });
  }

  const dateLabel = new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
    "id-ID",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <main className="page container-page task-day-page pb-16">
      <section
        className="page-heading day-heading my-10 flex flex-col items-center text-center sm:my-12"
        aria-labelledby="day-title"
      >
        <p className="day-date mb-3 text-sm text-muted sm:mb-4">{dateLabel}</p>
        <h1
          id="day-title"
          className="font-serif text-5xl font-normal leading-none text-ivory sm:text-6xl md:text-7xl"
        >
          What's on{" "}
          <span className="text-coral">{isToday ? "today" : "this day"}?</span>
        </h1>
      </section>

      <section
        className="day-dashboard grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]"
        aria-label="Task perday"
      >
        <Calendar value={selectedDate} onChange={selectDate} />

        <section
          className="day-task-list rounded-2xl bg-ivory p-5 text-[#081c05] sm:p-6 md:p-7"
          aria-labelledby="day-task-title"
        >
          <header className="day-task-header mb-4 flex items-center justify-between gap-3">
            <h2 id="day-task-title" className="font-serif text-2xl leading-none sm:text-3xl">
              Task perday
            </h2>
            <span className="day-task-progress shrink-0 rounded-full bg-coral/15 px-3 py-1 text-xs text-coral">
              {doneCount} / {mainLogs.length} done
            </span>
          </header>

          {mainLogs.length === 0 && (
            <p className="day-task-empty py-4 text-sm text-muted">
              Belum ada task untuk tanggal ini.
            </p>
          )}
          <ul className="log-list m-0 grid list-none gap-2 p-0">
            {mainLogs.map((log) => (
              <LogItem
                key={log.id}
                log={log}
                subLogs={selectedLogs.filter((item) => item.parentId === log.id)}
                onToggle={toggleLog}
                onDelete={deleteLog}
                onEdit={editLog}
                onAddSub={addSubTask}
              />
            ))}
          </ul>

          <LogForm onAdd={addTask} onOpenModal={() => setIsModalOpen(true)} />
        </section>
      </section>

      {isModalOpen && (
        <AddActivityModal
          onClose={() => setIsModalOpen(false)}
          onAddLog={addTask}
          onAddNote={addNote}
        />
      )}
    </main>
  );
}

export default DayPage;
