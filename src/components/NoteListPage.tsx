import React from 'react';
import PropTypes from 'prop-types';

export default function NoteListPage({text}){
    
    return (
        <div className="page">
            <div className="noteList">
                <div className="noteListItem">
                    <p>{text}</p>
                </div>
            </div>
        </div>
    )
}

NoteListPage.propTypes = {
    text: PropTypes.string.isRequired
}