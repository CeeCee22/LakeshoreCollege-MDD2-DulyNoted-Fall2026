import React from 'react';
import NoteListItem from './NoteListItem';
import { useNoteContext } from '../context/NoteContext';
import { useNavigate } from 'react-router-dom';
import { IonFab, IonFabButton, IonIcon, IonContent } from '@ionic/react';
import { add } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';

export default function NoteListPage(){
    const { notes, setSelectedNote } = useNoteContext();
    const activeNotes = notes.filter(note => !note.archived);
    const history = useNavigate();
    const { t } = useTranslation();

    const handleAddNote = () => {
        setSelectedNote("", "", true);
        history('/tab2');
    };

    return (
        <IonContent fullscreen>
            <div className="noteList">
                {activeNotes.length === 0 ? (
                    <p>{t('noNotesYet')}</p>
                ) : (
                    activeNotes.map(note => (
                        <NoteListItem
                            key={note.id}
                            id={note.id}
                            text={note.text}
                            createdAt={note.createdAt}
                            onClick={() => setSelectedNote(note.id, note.text)}
                        />
                    ))
                )}
            </div>

            <IonFab horizontal='end' vertical='bottom' slot='fixed'>
                <IonFabButton onClick={handleAddNote}>
                    <IonIcon icon={add} />
                </IonFabButton>
            </IonFab>
        </IonContent>
    );
}