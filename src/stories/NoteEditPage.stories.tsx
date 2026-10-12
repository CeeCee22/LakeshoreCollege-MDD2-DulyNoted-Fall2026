import type { Meta } from '@storybook/react-vite';
import NoteEditPage from '../components/NoteEditPage';
import { MemoryRouter } from 'react-router-dom';
import { NoteProvider } from '../context/NoteContext';

const meta: Meta<typeof NoteEditPage> = {
    title: 'Components/NoteEditPage',
    component: NoteEditPage,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <NoteProvider>
                    <Story />
                </NoteProvider>
            </MemoryRouter>
        ),
    ],
};

export default meta;

export const NoNotes = {};