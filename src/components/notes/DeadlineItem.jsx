import { formatDate } from "../../utils/date";

function DeadlineItem({ note, onDelete }) {
  return (
    <li className="deadline-item relative rounded-xl bg-[#e8e5d6] px-3 py-2.5 pr-14">
      <span className="deadline-item-date block text-[10px] text-coral">
        {formatDate(note.deadline)}
      </span>
      {note.title && (
        <strong className="deadline-item-title block font-serif text-base font-normal leading-snug">
          {note.title}
        </strong>
      )}
      {note.text && (
        <span className="deadline-item-text block text-xs text-muted">
          {note.text}
        </span>
      )}
      <button
        type="button"
        className="deadline-item-delete absolute right-3 top-2.5 text-[10px] text-muted transition-colors hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
        onClick={() => onDelete(note.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default DeadlineItem;