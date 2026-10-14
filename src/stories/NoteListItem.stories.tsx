import type { Meta, Preview } from '@storybook/react-vite';
import NoteListItem from '../components/NoteListItem';
import { MemoryRouter } from 'react-router-dom';

const meta: Meta<typeof NoteListItem> = {
    title: 'Components/NoteListItem',
    component: NoteListItem,
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ],
};

export default meta;

//common default for stories
const preview: Preview = {
    args: {
        onClick: () => console.log('NoteListItem clicked'),
    },
};

//short text
export const ShortText = {
    ...preview,
    args: {
        ...preview.args,
        id: '1',
        text: 'This is a short note.',
        createdAt: new Date('2026-01-01T11:00:00'),
    },
};

//long text
export const LongText = {
    ...preview,
    args: {
        ...preview.args,
        id: '2',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        createdAt: new Date('2026-01-01T12:00:00'),
    },
};

export const EmptyText = {
    ...preview,
    args: {
        ...preview.args,
        id: '3',
        text: '',
        createdAt: new Date('2026-01-01T13:00:00'),
    },
};

export const SpacesOnly = {
    ...preview,
    args: {
        ...preview.args,
        id: '4',
        text: '    ',
        createdAt: new Date('2026-01-01T14:00:00'),
    },
};