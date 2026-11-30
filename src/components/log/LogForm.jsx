import { useState } from "react";

function LogForm({ onAdd, onOpenModal }) {
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    onAdd(inputValue);
    setInputValue("");
  }

  return (
    <form
      className="add-bar mt-3 flex items-center gap-2 rounded-full border border-dashed border-sage px-3 py-1.5 focus-within:border-solid"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="add task log ..."
        className="min-w-0 flex-1 bg-transparent py-1 text-xs text-[#081c05] outline-none placeholder:text-muted"
      />
      <button
        type="button"
        className="add-bar-btn grid h-7 w-7 shrink-0 place-items-center rounded-full bg-coral text-ivory transition-opacity hover:opacity-80"
        onClick={onOpenModal}
        aria-label="Add activity"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      </button>
    </form>
  );
}

export default LogForm;