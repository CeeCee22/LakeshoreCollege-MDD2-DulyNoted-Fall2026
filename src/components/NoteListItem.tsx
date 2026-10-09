import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export default function NoteListItem(props: {id: string, text: string, createdAt: Date, onClick?: () => void}){
    const { id, text, createdAt } = props;
    const history = useNavigate();
    const { setSelectedNote } = useNoteContext();

    const truncatedText = text.length > 200 ? `${text.substr(0, 200)}...` : text;

    const handleItemClick = (event: React.MouseEvent) => {
        event.preventDefault();
        setSelectedNote(id, text);
        history(`/tab2/${id}`);
    }

    return(
        <div className="noteListItem" onClick={handleItemClick}>
            <p>{truncatedText}</p>
            <p>{dayjs(createdAt).fromNow()}</p>
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.instanceOf(Date).isRequired
}