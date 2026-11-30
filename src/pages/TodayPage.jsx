import { useState } from "react";
import { useApp } from "../context/AppContext";
import LogForm from "../components/log/LogForm";
import LogItem from "../components/log/LogItem";
import AddActivityModal from "../components/modals/AddActivityModal";
import DeadlineNotes from "../components/notes/DeadlineNotes";

function TodayPage() {
  const { mainLogs, getSubLogs, addLog, toggleLog, editLog, deleteLog, addNote } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const doneCount = mainLogs.filter((log) => log.completed).length;
  const todayLabel = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="page container-page pb-16">
      <section className="page-heading hero mt-[110px] mb-16 flex items-center flex-col" aria-labelledby="home-title">
        <p className="hero-eyebrow text-sm text-muted">
          Your space to plan, track, and finish
        </p>
        <h1 id="home-title" className="mt-2 text-center font-serif font-normal leading-none">
          <span className="hero-title-line block text-2xl italic text-ivory md:text-3xl">
            Little tasks,
          </span>
          <span className="hero-title-line block text-6xl tracking-[-0.06em] text-ivory md:text-7xl">
            big <span className="hero-title-accent text-coral">days.</span>
          </span>
        </h1>
      </section>

      <section
        className="page-content home-dashboard mx-auto flex flex-row justify-start gap-8 max-[1024px]:flex-col "
        aria-label="Today's overview"
      >
        <div
          className="progress-card min-h-40 rounded-2xl bg-ivory p-4 text-[#081c05] w-full max-w-[280px] max-[1024px]:max-w-full"
          aria-labelledby="progress-title"
        >
          <h2 id="progress-title" className="font-serif text-xl italic">
            Progress
          </h2>
          <p className="progress-count my-2 font-serif text-5xl leading-none text-coral">
            {doneCount}/{mainLogs.length}
          </p>
          <p className="text-xs">tasks completed today</p>
          <p className="progress-caption mt-4 font-serif text-sm italic">
            Slowly but surely.
          </p>
        </div>

        <div
          className="today-card rounded-2xl bg-ivory p-5 text-[#081c05] w-full"
          aria-labelledby="today-title"
        >
          <header className="today-card-header mb-3 flex items-start justify-between gap-3">
            <div>
              <h2 id="today-title" className="font-serif text-2xl leading-none">
                Today's Log
              </h2>
              <p className="card-date mt-1 text-xs text-muted">
                date: {todayLabel}
              </p>
            </div>
            <span className="today-count shrink-0 rounded-full bg-coral/15 px-2 py-1 text-[10px] text-coral">
              {doneCount}/{mainLogs.length} done
            </span>
          </header>

          <progress
            className="today-progress mb-3 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-[#e6e2d2] [&::-moz-progress-bar]:bg-coral [&::-webkit-progress-bar]:bg-[#e6e2d2] [&::-webkit-progress-value]:bg-coral"
            value={doneCount}
            max={Math.max(mainLogs.length, 1)}
            aria-label={`${doneCount} of ${mainLogs.length} tasks completed`}
          />

          {mainLogs.length === 0 && (
            <p className="muted">Belum ada log hari ini. Yuk mulai catat!</p>
          )}
          <ul className="log-list m-0 grid list-none gap-2 p-0">
            {mainLogs.map((log) => (
              <LogItem
                key={log.id}
                log={log}
                subLogs={getSubLogs(log.id)}
                onToggle={toggleLog}
                onDelete={deleteLog}
                onEdit={editLog}
                onAddSub={addLog}
              />
            ))}
          </ul>

          <LogForm onAdd={addLog} onOpenModal={() => setIsModalOpen(true)} />
        </div>

        <DeadlineNotes className="deadlines-card" />
      </section>

      {isModalOpen && (
        <AddActivityModal
          onClose={() => setIsModalOpen(false)}
          onAddLog={addLog}
          onAddNote={addNote}
        />
      )}
    </main>
  );
}

export default TodayPage;