import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import ReactMarkdown from 'react-markdown';

dayjs.extend(relativeTime);
function formatDate(date: Date) {
    const oneWeekAgo = dayjs().subtract(7, 'day');

    if (dayjs(date).isBefore(oneWeekAgo)) {
        return dayjs(date).format('h:mm a on M/D/YYYY');
    } else {
        return dayjs(date).fromNow();
    }
}

export default function NoteListItem(props: {id: string, text: string, createdAt: Date, onClick?: () => void}){
    const { id, text, createdAt } = props;
    const history = useNavigate();
    const { setSelectedNote } = useNoteContext();

    const truncatedText = text.length > 200 ? `${text.substr(0, 200)}...` : text;

    const displayText = text.trim().length === 0 
        ? 'No note text'
        : truncatedText;

    const handleItemClick = (event: React.MouseEvent) => {
        event.preventDefault();
        setSelectedNote(id, text);
        history(`/tab2/${id}`);
    }

    return(
        <div className="noteListItem" onClick={handleItemClick}>
            <ReactMarkdown>{displayText}</ReactMarkdown>
            <p>{formatDate(createdAt)}</p>
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.instanceOf(Date).isRequired
}