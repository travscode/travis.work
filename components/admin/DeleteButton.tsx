"use client";

export default function DeleteButton() {
  return (
    <button
      className="text-sm text-red-400 hover:text-red-300 underline"
      onClick={(e) => {
        if (!confirm("Delete this project? This can't be undone.")) e.preventDefault();
      }}
    >
      Delete project
    </button>
  );
}
