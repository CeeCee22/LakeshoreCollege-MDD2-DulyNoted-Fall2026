import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { NoteProvider } from '../../context/NoteContext';
import NoteEditPage from '../NoteEditPage';
import '../../i18next';

test('displays a message when there is no notes', () => {
    render(
        <MemoryRouter>
            <NoteProvider>
                <NoteEditPage />
            </NoteProvider>
        </MemoryRouter>
    );

    expect(
        screen.getByText('No notes yet. Click the + button to create one!')
    ).toBeDefined();
});
