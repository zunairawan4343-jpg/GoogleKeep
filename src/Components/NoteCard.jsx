import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useNotesStore } from "../Store/useNotesStore";

const colors = ["bg-white", "bg-red-200", "bg-yellow-200", "bg-green-200", "bg-blue-200"];

export default function NoteCard({ note, index }) {
  const { togglePin, deleteNote, changeColor, openModalFn } = useNotesStore();
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: note.id,
    data: { index },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`p-4 rounded shadow relative ${note.color}`}
      onClick={() => openModalFn(note)}
    >
      <button onClick={(e) => { e.stopPropagation(); togglePin(note.id); }}>
        📌
      </button>
      <button onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }} className="absolute top-2 right-2">
        ✕
      </button>

      <div className="font-semibold">{note.title}</div>
      <div className="text-sm">{note.text}</div>

      <div className="flex gap-1 mt-2">
        {colors.map((c) => (
          <div
            key={c}
            onClick={(e) => { e.stopPropagation(); changeColor(note.id, c); }}
            className={`w-5 h-5 rounded-full ${c} border cursor-pointer`}
          />
        ))}
      </div>
    </div>
  );
}
