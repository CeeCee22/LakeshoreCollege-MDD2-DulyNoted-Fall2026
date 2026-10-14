import React, { useState, useEffect } from 'react';
import { useNoteContext } from '../context/NoteContext';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router';

export default function NoteEditPage(){
    const { selectedNoteId, selectedNoteText, isNewNote, notes, updateNote, deleteNote, addNote, clearNote } = useNoteContext();
    const [noteText, setNoteText] = useState("");
    const history = useNavigate();

    useEffect(() => {
        if(isNewNote){
            setNoteText("");
        }
        else{
            setNoteText(selectedNoteText || "");
        }
    }, [selectedNoteText, isNewNote]);

    if(!selectedNoteId && !isNewNote){
        return(
            <div className="noteEditPage">
                {notes.length === 0 ? <p>No notes available. Click the + button on the list page to add one!</p>
                    : <p>Select a note from your list to edit.</p>
                }
            </div>
        );
    }

    const goBack = () => {
        clearNote();
        history('/tab1');
    };

    const handleSave = () => {
        if(selectedNoteId){
            updateNote(selectedNoteId, noteText);
        } else{
            addNote(noteText);
        }
        goBack();
    };

    const handleCancel = () => {
        goBack();
    };

    const handleDelete = () => {
        if(selectedNoteId) {
            deleteNote(selectedNoteId);
        };
    };

    return (
        <div className="noteEditPage">
            <h2>
                {isNewNote ? "Add a New Note" : selectedNoteId ? `Now editing Note ${selectedNoteId}` : ""}
            </h2>
            <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} />
            <div className="buttonGroup">
                <button onClick={handleSave}>Save</button>
                <button onClick={handleCancel}>Cancel</button>
                {selectedNoteId && !isNewNote && <button onClick={handleDelete}>Delete</button>}
            </div>
        </div>
    );
}

NoteEditPage.propTypes = {
    note: PropTypes.shape({
        id: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        createdAt: PropTypes.instanceOf(Date).isRequired
    })
};