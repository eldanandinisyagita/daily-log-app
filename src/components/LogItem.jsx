import { useState } from "react";
import { PencilIcon, TrashIcon, PlusIcon } from "./ui/icons";

function LogItem({ log, subLogs = [], isSub = false, onToggle, onDelete, onEdit, onAddSub }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(log.text);
  const [isAddingSub, setIsAddingSub] = useState(false);
  const [subText, setSubText] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function cancelEdit() {
    setEditText(log.text);
    setIsEditing(false);
  }

  function cancelSub() {
    setSubText("");
    setIsAddingSub(false);
  }

  function handleEditSubmit(e) {
    e.preventDefault();
    if (editText.trim() === "") return;
    onEdit(log.id, editText);
    setIsEditing(false);
  }

  function handleSubSubmit(e) {
    e.preventDefault();
    if (subText.trim() === "") return;
    onAddSub(subText, log.id);
    cancelSub();
  }

  return (
    <li className={`log-item space-y-2 ${isSub ? "is-sub ml-4" : ""}`}>
      <div className="log-row group flex min-h-9 items-center gap-2 rounded-xl bg-[#e8e5d6] px-3 py-2">
        {isEditing ? (
          <form className="log-edit flex min-w-0 flex-1 items-center gap-2" onSubmit={handleEditSubmit}>
            <input
              className="inline-input min-w-0 flex-1 bg-transparent text-xs outline-none"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && cancelEdit()}
              autoFocus
            />
            <button type="submit" className="link-btn text-xs text-muted hover:text-[#081c05]">simpan</button>
            <button type="button" className="link-btn text-xs text-muted hover:text-[#081c05]" onClick={cancelEdit}>batal</button>
          </form>
        ) : (
          <>
            <button
              type="button"
              className={`dot order-first h-3 w-3 shrink-0 rounded-full border ${
                log.completed
                  ? "dot-done border-coral bg-coral"
                  : "border-sage bg-transparent"
              }`}
              onClick={() => onToggle(log.id)}
              aria-label={log.completed ? "Tandai belum selesai" : "Tandai selesai"}
              aria-pressed={log.completed}
            />
            <span className={`log-text min-w-0 flex-1 text-xs ${log.completed ? "done text-muted line-through" : ""}`}>
              {log.text}
            </span>
            <button
              type="button"
              className="more-btn rounded px-1 text-[10px] tracking-wider text-[#081c05]/50 opacity-0 transition-opacity hover:text-[#081c05] focus-visible:opacity-100 group-hover:opacity-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              •••
            </button>
          </>
        )}
      </div>

      {isMenuOpen && !isEditing && (
        <div className="log-menu flex justify-end gap-1">
          <button
            type="button"
            aria-label="Edit"
            onClick={() => { setIsEditing(true); setIsMenuOpen(false); }}
          >
            <PencilIcon />
          </button>
          {!isSub && (
            <button
              type="button"
              aria-label="Tambah sub-log"
              onClick={() => { setIsAddingSub(true); setIsMenuOpen(false); }}
            >
              <PlusIcon />
            </button>
          )}
          <button type="button" aria-label="Hapus" onClick={() => onDelete(log.id)}>
            <TrashIcon />
          </button>
        </div>
      )}

      {isAddingSub && (
        <form className="sub-form ml-4 flex rounded-xl bg-[#e8e5d6] px-3" onSubmit={handleSubSubmit}>
          <input
            className="inline-input min-w-0 flex-1 bg-transparent py-2 text-xs outline-none"
            value={subText}
            onChange={(e) => setSubText(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && cancelSub()}
            placeholder="add sub log ..."
            autoFocus
          />
        </form>
      )}

      {subLogs.length > 0 && (
        <ul className="sub-list m-0 grid list-none gap-2 p-0">
          {subLogs.map((sub) => (
            <LogItem
              key={sub.id}
              log={sub}
              isSub
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default LogItem;