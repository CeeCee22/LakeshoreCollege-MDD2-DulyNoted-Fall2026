import React, { createContext, useContext, useState, useEffect } from 'react';

const API_URL = "http://localhost:3030/";

export interface Note {
    id: string;
    text: string;
    createdAt: Date;
    updatedAt?: Date;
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
    shareNote: (note: Note) => void;
    shareAllNotes: () => void;
}

const NoteContext = createContext<NoteContextType>({
    notes: [],
    selectedNoteId: null,
    selectedNoteText: "",
    isNewNote: false,
    shareNote: () => { },
    shareAllNotes: () => { },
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

    useEffect(() => {
        const fetchNotes = async () => {
            try{
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"  
                    },
                    body: JSON.stringify({
                        query: `
                        query{
                            notes(includeArchived: true){
                                id
                                text
                                createdAt
                                updatedAt
                                archived}}`

                    })
                });

                const result = await response.json();

                if(!response.ok || result.errors){
                    throw new Error("Failed to fetch notes");
                }

                setNotes(result.data.notes.map((note: Note) => ({
                    ...note,
                    createdAt: new Date(note.createdAt),
                    updateAt: note.updatedAt ? new Date(note.updatedAt): undefined
                })));
            }catch (error){
                console.error("Error fetching notes:", error);
            }
        };

        fetchNotes();
    }, []);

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

    const addNote = async (text: string) => {
        if(text.trim().length === 0) {
            return;
        }

        try{
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: `
                        mutation CreateNote($note: CreateNoteInput!){
                            createNote(note: $note){
                                id
                                text
                                createdAt
                                updatedAt
                                archived}}`,
                    variables: {
                        note: {
                            text,
                            archived: false
                        }
                    }
                })
            });

            const result = await response.json();

            if(!response.ok || result.errors){
                throw new Error("Failed to create note");
            }

            const newNote: Note = {
                ...result.data.createNote,
                createdAt: new Date(result.data.createNote.createdAt),
                updatedAt: result.data.createNote.updatedAt 
                    ? new Date(result.data.createNote.updatedAt)
                    : undefined
            };

            setNotes((prev) => [...prev, newNote]);
        }catch(error){
            console.error("Error creating note:", error);
        }

    };

    const updateNote = async (id: string, text: string) => {
        if(text.trim().length === 0) {
            await deleteNote(id);
            return;
        }

        try{
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: `
                        mutation UpdateNote($id: ID!, $note: UpdateNoteInput!){
                            updateNote(id: $id, note: $note){
                                id
                                text
                                createdAt
                                updatedAt
                                archived}}`,
                    variables: {
                        id,
                        note: {
                            text
                        }
                    }
                })
            });

            const result = await response.json();

            if(!response.ok || result.errors){
                throw new Error("Failed to update note");
            }

            const updatedNote: Note = {
                ...result.data.updateNote,
                createdAt: new Date(result.data.updateNote.createdAt),
                updatedAt: result.data.updateNote.updatedAt
                    ? new Date(result.data.updateNote.updatedAt)
                    : undefined
            };

            setNotes((prev) => prev.map((note) => note.id === id ? updatedNote : note));
        }catch (error){
            console.error("Error updating note:", error);
        }
    };

    const deleteNote = async (id: string) => {

        try{
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: `
                        mutation DeleteNote($id: ID!){
                            deleteNote(id: $id){
                                id}}`,
                    variables: {
                        id
                    }
                })
            });

            const result = await response.json();

            if(!response.ok || result.errors){
                throw new Error("Failed to delete note");
            }

            setNotes((prev) => prev.filter((note) => note.id !== id));

            if(selectedNoteId === id){
                clearNote();
            }
        }catch (error){
            console.error("Error deleting note:", error);
        }

    };

    const archiveNote = async (id: string) => {

        try{
            const response = await fetch(API_URL, {
                method: "POST", 
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: `
                        mutation UpdateNote($id: ID!, $note: UpdateNoteInput!){
                            updateNote(id: $id, note: $note){
                            id
                            text
                            createdAt
                            updatedAt
                            archived}}`,
                    variables: {
                        id, 
                        note: {
                            archived: true
                        }
                    }
                })
            });

            const result = await response.json();

            if(!response.ok || result.errors){
                throw new Error("Failed to archive note");
            }

            const archivedNote: Note = {
                ...result.data.updateNote,
                createdAt: new Date(result.data.updateNote.createdAt),
                updatedAt: result.data.updateNote.updatedAt
                    ? new Date(result.data.updateNote.updatedAt)
                    : undefined
            };

            setNotes((prev) => prev.map((note) => note.id === id ? archivedNote : note));
        }catch (error){
            console.error("Error archiving note:", error);
        }

    };

    const shareNote = async (note: Note) => {
        try{
            if(navigator.share){
                await navigator.share({
                    title: "Duly Noted",
                    text: note.text
                });
            }else{
                console.log("Sharing is not supported on this device.");
            }
        }catch (error){
            console.error("Error sharing note:", error);
        }
    };

    const shareAllNotes = async () => {
        const activeNotes = notes.filter(note => !note.archived);
        const allNotesText = activeNotes.map(note => note.text).join("\n\n");

        try{
            if(navigator.share){
                await navigator.share({
                    title: "Duly Notes - All Notes",
                    text: allNotesText
                });
            }else{
                console.log("Sharing is not supported on this device.");
            }
        }catch (error){
            console.error("Error sharing notes:", error);
        }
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
            archiveNote,
            shareNote, 
            shareAllNotes
        }}>
            {children}
        </NoteContext.Provider>
    );
};

export const useNoteContext = () => useContext(NoteContext);