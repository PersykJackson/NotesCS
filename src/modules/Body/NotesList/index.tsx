import { FC } from 'react';
import { IconButton } from '@mui/material';
import { Add, Clear } from '@mui/icons-material';
import { JSONContent } from '@tiptap/react';
import type { Note as NoteEntity } from '../index.tsx';
import './index.css';

interface NoteProps extends Omit<NoteEntity, 'content'> {
  content: JSONContent | null;
  isSelected: boolean;
  onClick: (id: number) => void;
  onClickDelete: (id: number) => void;
}

const Note: FC<NoteProps> = ({
  id,
  timestamp,
  content,
  isSelected,
  onClick,
  onClickDelete,
}) => {
  const noteDate = new Date(Number(timestamp));
  const isToday = (timestamp: string) => (
    new Date().setHours(0, 0, 0, 0) === new Date(Number(timestamp)).setHours(0, 0, 0, 0)
  );

  return (
    <div className={`note${isSelected ? ' active' : ''}`} onClick={() => onClick(id)}>
      <IconButton
        className="close"
        onClick={(e) => {
          e.stopPropagation();
          onClickDelete(id);
        }}
      >
        <Clear />
      </IconButton>
      {content && <div className="title">{
        content.content?.[0]?.content?.reduce((prev, content) => prev + content.text, '')
      }</div>}
      <div className="timestamp">
        {isToday(timestamp) ? noteDate.toLocaleTimeString() : noteDate.toLocaleDateString()}
      </div>
    </div>
  );
};

interface NotesListProps {
  notes: NoteEntity[];
  selectedNoteId: number | null;
  onNoteClick: (id: number) => void;
  onClickAdd: () => void;
  onClickDelete: (id: number) => void;
}

const NotesList: FC<NotesListProps> = ({
  notes,
  selectedNoteId,
  onNoteClick,
  onClickAdd,
  onClickDelete,
}) => (
  <div className="notesList">
    {
      notes.sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).map((note) => <Note
        key={note.id}
        {...note}
        content={note.content && JSON.parse(note.content)}
        isSelected={note.id === selectedNoteId}
        onClick={onNoteClick}
        onClickDelete={onClickDelete}
        />)
      }
      <IconButton
        className="add"
        onClick={onClickAdd}
      >
        <Add className="icon" />
      </IconButton>
    </div>
);

export default NotesList;
