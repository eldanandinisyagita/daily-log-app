import { useApp } from "../context/AppContext";
import DeadlineItem from "../components/notes/DeadlineItem";

function DeadlinesPage() {
  const { sortedNotes, deleteNote } = useApp();

  return (
    <main className="page deadlines-page container-page pb-16">
      <section
        className="page-heading deadlines-heading my-10 flex flex-col items-center text-center sm:my-12"
        aria-labelledby="deadlines-title"
      >
        <p className="deadlines-eyebrow mb-3 text-sm text-muted sm:mb-4">
          Important Dates
        </p>
        <h1
          id="deadlines-title"
          className="font-serif text-5xl font-normal leading-none text-ivory sm:text-6xl md:text-7xl"
        >
          Don&apos;t miss a <span className="heading-accent text-coral">date.</span>
        </h1>
      </section>

      <section
        className="page-content deadlines-page-content mx-auto max-w-[460px] rounded-2xl border border-coral bg-ivory p-4 text-[#081c05] sm:p-5"
        aria-labelledby="deadlines-list-title"
      >
        <h2
          id="deadlines-list-title"
          className="mb-3 font-serif text-xl font-normal sm:text-2xl"
        >
          Deadline notes
        </h2>
        {sortedNotes.length === 0 ? (
          <p className="deadlines-empty rounded-xl bg-[#e8e5d6] p-3 text-sm text-muted">
            Belum ada deadline.
          </p>
        ) : (
          <ul className="deadlines-list m-0 grid list-none gap-2 p-0">
            {sortedNotes.map((note) => (
              <DeadlineItem key={note.id} note={note} onDelete={deleteNote} />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default DeadlinesPage;