import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { NoteProvider } from '../../context/NoteContext';
import NoteListPage from '../NoteListPage';
import '../../i18next';

test('displays a message when there are no notes', () => {
    render(
        <MemoryRouter>
            <NoteProvider>
                <NoteListPage />
            </NoteProvider>
        </MemoryRouter>
    );

    expect(
        screen.getByText('No notes yet. Click the + button to create one!')
    ).toBeDefined();
});

test('displays add note button', () => {
    render(
        <MemoryRouter>
            <NoteProvider>
                <NoteListPage />
            </NoteProvider>
        </MemoryRouter>
    );

    expect(document.querySelector('ion-fab-button')).not.toBeNull();
});