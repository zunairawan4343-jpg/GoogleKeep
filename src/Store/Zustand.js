import { create } from "Zustand";
import { db } from "../Firebase";
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc, query, where } from "firebase/firestore";

export const useNotesStore = create((set, get) => ({
  notes: [],
  searchTerm: "",
  openModal: false,
  activeNote: null,
  currentUser: null,

  setSearchTerm: (value) => set({ searchTerm: value }),

  setCurrentUser: (user) => {
    set({ currentUser: user });
    if (user) {
      get().fetchNotes(user.uid);
    } else {
      
      get().fetchNotes(null);
    }
  },

  openModalFn: (note = null) =>
    set({ openModal: true, activeNote: note }),

  closeModalFn: () =>
    set({ openModal: false, activeNote: null }),

  fetchNotes: async (uid) => {
   
    const currentUid = uid || get().currentUser?.uid;

    try {
      let q;
      if (currentUid) {
      
        q = query(collection(db, "notes"), where("uid", "==", currentUid));
      } else {
       
        q = query(collection(db, "notes"));
      }

      const querySnapshot = await getDocs(q);
      let notes = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      
      if (!currentUid) {
        notes = notes.filter(note => !note.uid);
      } else {
       
        notes = notes.filter(note => note.uid === currentUid);
      }

      set({ notes });
    } catch (error) {
      console.error("Error fetching notes: ", error);
      if (error.code === 'permission-denied') {
        alert("Firebase Permission Error: Check your Firestore Security Rules in Firebase Console.");
      }
    }
  },

  checkAndMigrate: async () => {

  },

  saveNote: async (note) => {
    const notes = get().notes;
    const currentUser = get().currentUser;

    const exists = notes.find((n) => n.id === note.id);

    try {
      if (exists) {
        const noteRef = doc(db, "notes", note.id);
        await updateDoc(noteRef, {
          title: note.title,
          text: note.text,
        });

        const updated = notes.map((n) => (n.id === note.id ? note : n));
        set({ notes: updated });
      } else {
        const newNoteData = {
          title: note.title,
          text: note.text,
          createdAt: new Date().toISOString(),
          ...(currentUser ? { uid: currentUser.uid } : {})
        };

        const docRef = await addDoc(collection(db, "notes"), newNoteData);

        const newNote = { ...newNoteData, id: docRef.id };
        set({ notes: [newNote, ...notes] });
      }
    } catch (error) {
      console.error("Error saving note: ", error);
      if (error.code === 'permission-denied') {
        alert("Permission Denied: Cannot save note. Check Firestore Rules.");
      }
    }
  },

  viewMode: "grid",

  toggleViewMode: () => {
    set((state) => ({
      viewMode: state.viewMode === "grid" ? "list" : "grid"
    }));
  },

  reorderNotes: (newOrder) => {
    set({ notes: newOrder });
  },

  migrateLegacyNotes: async () => {
    const currentUser = get().currentUser;
    if (!currentUser) return;

    try {
     
      const querySnapshot = await getDocs(collection(db, "notes"));
      const legacyNotes = querySnapshot.docs.filter(doc => !doc.data().uid);

      if (legacyNotes.length === 0) {
        alert("No legacy notes found to migrate.");
        return;
      }

      const confirm = window.confirm(`Found ${legacyNotes.length} legacy notes. Migrate them to your account?`);
      if (!confirm) return;

      const instructions = legacyNotes.map(noteDoc =>
        updateDoc(doc(db, "notes", noteDoc.id), { uid: currentUser.uid })
      );

      await Promise.all(instructions);
      alert("Migration successful! Refreshing notes...");
      get().fetchNotes(currentUser.uid);

    } catch (error) {
      console.error("Error migrating notes: ", error);
      alert("Migration failed. Check console.");
    }
  },

  deleteNote: async (id) => {
    try {
      await deleteDoc(doc(db, "notes", id));
      const updated = get().notes.filter((n) => n.id !== id);
      set({ notes: updated });
    } catch (error) {
      console.error("Error deleting note: ", error);
    }
  },
}));
