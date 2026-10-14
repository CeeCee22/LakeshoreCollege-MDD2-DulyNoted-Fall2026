import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { NoteProvider } from '../../context/NoteContext';
import Tab3 from '../../pages/Tab3';
import '../../i18next';

test('displays a message when there are no archived notes', () => {
    render(
        <MemoryRouter>
            <NoteProvider>
                <Tab3 />
            </NoteProvider>
        </MemoryRouter>
    );

    expect(screen.getByText('No archived notes yet.')).toBeDefined();
});

test('displays Archived page title', () => {
    render(
        <MemoryRouter>
            <NoteProvider>
                <Tab3 />
            </NoteProvider>
        </MemoryRouter>
    );

    expect(screen.getAllByText('Archived')).toHaveLength(2);
});