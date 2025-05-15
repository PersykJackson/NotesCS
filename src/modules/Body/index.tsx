import { FC, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import ApiService from '../../api/ApiService.ts';
import NotesList from './NotesList';
import NoteEditor from './NoteEditor';
import { getTempIdGenerator, isTempId } from '../../utils';
import './index.css';

export interface Note {
  id: number;
  timestamp: string;
  content: string | null;
}

const Body: FC = () => {
  const [
    selectedNoteId,
    setSelectedNoteId,
  ] = useState<number | null>(1);
  const [notes, setNotes] = useState<Note[]>([]);
  const selectedNote = notes.find(({ id }) => id === selectedNoteId) || null;
  const getTempId = getTempIdGenerator();

  const updateNote = (id: number, updatedNote: Partial<Note>) => {
    const timestamp = Date.now().toString();

    setNotes((notes) => notes.reduce<Note[]>((notes, note) => {
      if (note.id === id) {
        return [...notes, { ...note, timestamp, ...updatedNote }];
      }

      return [...notes, note];
    }, []));

    if (id >= 0 && updatedNote.content !== selectedNote?.content) {
      ApiService.update({
        id,
        content: updatedNote.content || null,
        timestamp,
      });
    }
  };

  const createNote = async () => {
    const timestamp = Date.now().toString();
    const tempId = getTempId();
    const content = JSON.stringify({
      type: 'doc',
      content: [{ type: 'heading', attrs: { level: 1 } }],
    });

    setNotes((notes) => [...notes, {
      id: tempId,
      timestamp,
      content,
    }]);

    ApiService.create<Note>({ id: tempId, timestamp, content }, (e) => {
      const { status, content } = e.data;
 
      if (status === 'Success' && content) {
        updateNote(tempId, { id: content.id });
        setSelectedNoteId(content.id);
      } else {
        //handle
      }
    });
  };

  const deleteNote = async (id: number) => {
    if (isTempId(id)) {
      // show message
    } else {
      ApiService.delete(id, (e) => {
        const { status } = e.data;

        if (status === 'Success') {
          setNotes((notes) => notes.filter((note) => note.id !== id));
        }
      });
    }
  };

  useEffect(() => {
    ApiService.read<Note[]>((e) => {
      const { status, content } = e.data;

      if (status === 'Success') {
        setNotes(content)
      } else {
        //handle
      }
    });
  }, []);

  return (
    <main>
      <NotesList
        notes={notes}
        selectedNoteId={selectedNoteId}
        onNoteClick={setSelectedNoteId}
        onClickAdd={createNote}
        onClickDelete={deleteNote}
      />
      {selectedNote && (
        <NoteEditor
          note={selectedNote}
          onNoteUpdated={debounce(
            (id: number, content: string) => updateNote(id, { content }),
            1000,
          )}
        />
      )}
    </main>
  );
};

export default Body;
