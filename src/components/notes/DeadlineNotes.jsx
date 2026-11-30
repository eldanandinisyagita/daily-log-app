import { useApp } from "../../context/AppContext";

function formatDate(dateStr) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function DeadlineNotes({ className = ""}) {
  const { sortedNotes, deleteNote } = useApp();

  return (
    <div className={`${className} deadline-notes rounded-2xl bg-ivory p-4 text-[#081c05] w-full max-w-[280px] max-[1024px]:max-w-full`}>
      <h2 className="side-title border-b border-[#d8d5c7] pb-2 font-serif text-xl italic">
        Deadline notes
      </h2>
      {sortedNotes.length === 0 && (
        <p className="muted mt-3 text-xs text-muted">Belum ada deadline.</p>
      )}
      <ul className="deadline-list mt-3 grid list-none gap-3 p-0">
        {sortedNotes.map((note) => (
        <li key={note.id}>
          <span className="deadline-date block text-[10px] text-coral">
            {formatDate(note.deadline)}
          </span>
          {note.title && (
            <strong className="deadline-title block text-xs font-medium">
              {note.title}
            </strong>
          )}
          {note.text && <span className="deadline-text block text-xs text-muted">{note.text}</span>}
          <button
            className="link-btn mt-1 text-[10px] text-muted hover:text-[#081c05]"
            onClick={() => deleteNote(note.id)}
          >
            hapus
          </button>
        </li>
        ))}
      </ul>
    </div>
  );
}

export default DeadlineNotes;