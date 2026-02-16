import { useNotesStore } from "../Store/Zustand";
import Modal from "./Modal";
import { SortableNote } from "./SortableNote";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

const highlight = (text, search) => {
  if (!search) return text;
  const regex = new RegExp(`(${search})`, "gi");
  return text.split(regex).map((part, i) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <span key={i} className="bg-yellow-200">{part}</span>
    ) : (
      part
    )
  );
};

export default function Notes() {
  const {
    notes,
    searchTerm,
    openModal,
    activeNote,
    openModalFn,
    closeModalFn,
    saveNote,
    deleteNote,
    viewMode,
    reorderNotes
  } = useNotesStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDragEnd(event) {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = notes.findIndex((n) => n.id === active.id);
      const newIndex = notes.findIndex((n) => n.id === over.id);

      const newOrder = arrayMove(notes, oldIndex, newIndex);
      reorderNotes(newOrder);
    }
  }

  return (
    <div className={`p-6 ${viewMode === 'list' ? 'max-w-4xl' : 'max-w-6xl'} mx-auto`}>
      <div
        className="bg-white p-4 rounded-xl cursor-text mb-6 shadow"
        onClick={() => openModalFn()}
      >
        Take a note...
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filteredNotes.map(n => n.id)}
          strategy={rectSortingStrategy}
        >
          <div className={`grid gap-4 ${viewMode === 'list'
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
            }`}>
            {filteredNotes.map((note) => (
              <SortableNote key={note.id} id={note.id}>
                <div
                  className="group bg-white p-4 rounded-xl shadow cursor-pointer relative h-full"
                  onClick={() => openModalFn(note)}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(note.id);
                    }}
                     onPointerDown={(e) => e.stopPropagation()}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-500 z-10"
                  >
                    ✕
                  </button>

                  <div className="font-semibold mb-1">
                    {highlight(note.title, searchTerm)}
                  </div>
                  <div className="text-sm whitespace-pre-line">
                    {highlight(note.text, searchTerm)}
                  </div>
                </div>
              </SortableNote>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {openModal && (
        <Modal
          note={activeNote}
          onClose={closeModalFn}
          onSave={saveNote}
        />
      )}
    </div>
  );
}
