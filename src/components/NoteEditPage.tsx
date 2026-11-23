import React, { useState, useEffect } from 'react';
import { useNoteContext } from '../context/NoteContext';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router';
import { IonAlert } from '@ionic/react';
import { useTranslation } from 'react-i18next';

export default function NoteEditPage(){
    const { selectedNoteId, selectedNoteText, isNewNote, notes, updateNote, deleteNote, addNote, clearNote, archiveNote, shareNote } = useNoteContext();
    const selectedNote = notes.find(note => note.id === selectedNoteId);
    const [noteText, setNoteText] = useState("");
    const [deleteAlert, setDeleteAlert] = useState(false);
    const history = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        setDeleteAlert(false);

        if(isNewNote){
            setNoteText("");
        }
        else{
            setNoteText(selectedNoteText || "");
        }
    }, [selectedNoteText, isNewNote, selectedNoteId]);

    if(!selectedNoteId && !isNewNote){
        return(
            <div className="noteEditPage">
                {notes.length === 0 ? <p>{t('noNotes')}</p>
                    : <p>{t('selectNote')}</p>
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
        setDeleteAlert(true);
    };

    const handleArchive = () => {
        if(selectedNoteId){
            archiveNote(selectedNoteId);
            goBack();
        }
    };

    return (
        <div className="noteEditPage">
            <h2>
                {isNewNote ? t('addNewNote') : selectedNoteId ? t('nowEditingNote', { id: selectedNoteId }) : ""}
            </h2>
            <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} />
            <div className="buttonGroup">
                <button onClick={handleSave}>{t('save')}</button>
                <button onClick={handleCancel}>{t('cancel')}</button>
                {selectedNote && (
                    <button onClick={() => shareNote(selectedNote)}>Share</button>
                )}
                {selectedNoteId && !isNewNote && <button onClick={handleDelete}>{t('delete')}</button>}
                {selectedNoteId && !isNewNote && !selectedNote?.archived && <button onClick={handleArchive}>{t('archive')}</button>}
            </div>

            <IonAlert
                isOpen={deleteAlert}
                onDidDismiss={() => setDeleteAlert(false)}
                header={t('deleteNote')}
                message={t('deleteConfirm')}
                buttons={[
                    {
                        text: t('no'),
                        role: 'cancel',
                        handler: () => setDeleteAlert(false)
                    },
                    {
                        text: t('yes'),
                        handler: () => {
                            if (selectedNoteId) {
                                deleteNote(selectedNoteId);
                                goBack();
                            }
                        },
                    },
                ]}
            />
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