import React from 'react';
import PropTypes from 'prop-types';

export default function NoteListItem({id, text, dateTimeText, onClick}){
    return(
        <div className="noteListItem" onClick={() => onClick && onClick(id)}>
            <p>{text.length > 200 ? text.slice(0, 200) + "..." : text}</p>
            <p>{dateTimeText}</p>
        </div>
    )
}

NoteListItem.propTypes = {
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    dateTimeText: PropTypes.string.isRequired,
    onClick: PropTypes.func
}