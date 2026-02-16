import React, { useState, useEffect } from "react";

export default function Modal({ note, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setText(note.text || "");
    } else {
      setTitle("");
      setText("");
    }
  }, [note]);

  const handleClose = () => {
    if (!title && !text) {
      onClose();
      return;
    }

    onSave({
      id: note ? note.id : Date.now(),
      title,
      text,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl rounded-xl p-4 shadow-lg">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-lg font-semibold outline-none mb-2"
        />
        <textarea
          placeholder="Take a note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full resize-none outline-none min-h-[120px]"
        />
        <div className="flex justify-end mt-4">
          <button
            onClick={handleClose}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}


