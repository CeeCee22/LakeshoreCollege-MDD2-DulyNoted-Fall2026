import React, { createContext, useContext, useState } from 'react';

export interface Note {
    id: string;
    text: string;
    createdAt: Date;
    archived: boolean;
}

interface NoteContextType {
    notes: Note[];
    selectedNoteId: string | null;
    selectedNoteText: string;
    isNewNote: boolean;
    archiveNote: (id: string) => void;
    setSelectedNote: (id: string, text: string, isNew?: boolean) => void;
    clearNote: () => void;
    addNote: (text: string) => void;
    updateNote: (id: string, text: string) => void;
    deleteNote: (id: string) => void;
}

const NoteContext = createContext<NoteContextType>({
    notes: [],
    selectedNoteId: null,
    selectedNoteText: "",
    isNewNote: false,
    archiveNote: () => { },
    setSelectedNote: () => { },
    clearNote: () => { },
    addNote: () => { },
    updateNote: () => { },
    deleteNote: () => { }
});

export const NoteProvider: React.FC<{ children: React.ReactNode}> = ({ children }) => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
    const [selectedNoteText, setSelectedNoteText] = useState("");
    const [isNewNote, setIsNewNote] = useState(false);

    const setSelectedNote = (id: string, text: string, isNew = false) => {
        setSelectedNoteId(id);
        setSelectedNoteText(text);
        setIsNewNote(isNew);
    };

    const clearNote = () => {
        setSelectedNoteId(null);
        setSelectedNoteText("");
        setIsNewNote(false);
    }

    const addNote = (text: string) => {
        if(text.trim().length === 0) {
            return;
        }

        const newNote: Note = {
            id: (notes.length + 1).toString(),
            text,
            createdAt: new Date(),
            archived: false
        };
        setNotes([...notes, newNote]);
    }

    const updateNote = (id: string, text: string) => {
        if(text.trim().length === 0) {
            deleteNote(id);
            return;
        }

        setNotes((prev) => prev.map(note => note.id === id ? { ...note, text} : note));
    }

    const deleteNote = (id: string) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
        if (selectedNoteId === id){
            clearNote();
        }
    };

    const archiveNote = (id: string) => {
        setNotes((prev) =>
            prev.map(note =>
                note.id === id ? { ...note, archived: true } : note
            )
        );
    };

    return (
        <NoteContext.Provider value={{
            notes,
            selectedNoteId,
            selectedNoteText,
            isNewNote,
            setSelectedNote,
            clearNote,
            addNote,
            updateNote,
            deleteNote,
            archiveNote
        }}>
            {children}
        </NoteContext.Provider>
    );
};

export const useNoteContext = () => useContext(NoteContext);