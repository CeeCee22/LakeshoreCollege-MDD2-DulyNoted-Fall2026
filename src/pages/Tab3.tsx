import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab3.css';
import { useNoteContext } from '../context/NoteContext';
import NoteListItem from '../components/NoteListItem';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { IonAlert } from '@ionic/react';

const Tab3: React.FC = () => {
  const { notes, setSelectedNote, deleteNote } = useNoteContext();
  const archivedNotes = notes.filter(note => note.archived);
  const { t } = useTranslation();
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('tab3')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{t('tab3')}</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="noteList">
          {archivedNotes.length === 0 ? (
            <p>{t('noArchivedNotes')}</p>
          ) : (
            archivedNotes.map(note => (
              <div key={note.id}>
                <NoteListItem
                  key={note.id}
                  id={note.id}
                  text={note.text}
                  createdAt={note.createdAt}
                  onClick={() => setSelectedNote(note.id, note.text)}
                  onDelete={() => setNoteToDelete(note.id)}
                />
              </div>
            ))
          )}
        </div>
      </IonContent>

      <IonAlert
        isOpen={noteToDelete !== null}
        onDidDismiss={() => setNoteToDelete(null)}
        header={t('deleteNote')}
        message={t('deleteConfirm')}
        buttons={[
          {
            text: t('no'),
            role: 'cancel',
          },
          {
            text: t('yes'),
            handler: () => {
              if (noteToDelete !== null) {
                deleteNote(noteToDelete);
                setNoteToDelete(null);
              }
            }
          }
        ]}
      />

    </IonPage>
  );
};

export default Tab3;
