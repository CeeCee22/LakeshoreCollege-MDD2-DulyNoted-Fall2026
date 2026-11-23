import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useNoteContext } from '../context/NoteContext';
import dayjs from 'dayjs';
import spanish from 'dayjs/locale/es';
import relativeTime from 'dayjs/plugin/relativeTime';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';

dayjs.extend(relativeTime);
dayjs.locale(spanish);

function formatDate(date: Date, language: string) {
    const oneWeekAgo = dayjs().subtract(7, 'day');

    if (dayjs(date).isBefore(oneWeekAgo)) {
        return dayjs(date).locale(language).format('h:mm a on M/D/YYYY');
    } else {
        return dayjs(date).locale(language).fromNow();
    }
}

export default function NoteListItem(props: {id: string, text: string, createdAt: Date, updatedAt?: Date,onClick?: () => void, onDelete?: () => void}) {
    const { id, text, createdAt, updatedAt,onDelete } = props;
    const history = useNavigate();
    const { setSelectedNote } = useNoteContext();
    const { i18n } = useTranslation();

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
            <p>{formatDate(updatedAt || createdAt, i18n.language || 'en')}</p>
            {onDelete && (
                <button className="permanentDelete" onClick={(event) => {
                    event.stopPropagation();
                    onDelete();
                }}>{i18n.t('deletePermanently')}</button>
             )}
        </div>
    );
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    createdAt: PropTypes.instanceOf(Date).isRequired
}