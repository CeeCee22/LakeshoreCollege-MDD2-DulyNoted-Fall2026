import type { Meta } from '@storybook/react-vite';
import NoteListPage from '../components/NoteListPage';
import { MemoryRouter } from 'react-router-dom';
import { NoteProvider } from '../context/NoteContext';

const meta: Meta<typeof NoteListPage> = {
    title: 'Components/NoteListPage',
    component: NoteListPage,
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

export const EmptyList = {};