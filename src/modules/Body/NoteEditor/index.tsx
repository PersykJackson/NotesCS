import { FC, ClipboardEvent, useEffect } from 'react';
import {
  EditorContent,
  useEditor,
  FloatingMenu,
  BubbleMenu,
} from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { Image } from '@tiptap/extension-image';
import { CodeBlockLowlight } from '@tiptap/extension-code-block-lowlight';
import { createLowlight, common } from 'lowlight';
import ts from 'highlight.js/lib/languages/typescript';
import { Note } from '../index.tsx';
import './index.css';

const convertImageToBase64 = (image: File, onFinish: (result: string) => void) => {
  const reader = new FileReader();

  reader.addEventListener('loadend', () => {
    onFinish(reader.result as string);
  });

  reader.readAsDataURL(image);
};

interface NodeEditorProps {
  note: Note;
  onNoteUpdated: (id: number, content: string) => void;
}

const NoteEditor: FC<NodeEditorProps> = ({ note, onNoteUpdated }) => {
  const lowlight = createLowlight(common);
  lowlight.register('ts', ts);

  const editor = useEditor({
    content: note.content ? JSON.parse(note.content) : null,
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      Image,
      CodeBlockLowlight.extend().configure({ lowlight }),
    ],
  }, [note.id]);

  useEffect(() => {
    if (!editor) {
      return undefined;
    }

    const handler = () => {
      onNoteUpdated(note.id, JSON.stringify(editor.getJSON()));
    };

    editor.on('update', handler);

    return () => {
      editor.off('update', handler);
    };
  }, [note.id, editor, onNoteUpdated]);

  if (!editor) {
    return null;
  }

  const getClassIfModeActive = (mode: string) => (editor.isActive(mode) ? 'active' : '');

  const onPaste = (event: ClipboardEvent) => {
    const file = event.clipboardData.files[0];

    if (file) {
      convertImageToBase64(file, (src) => {
        editor.chain().focus().setImage({ src }).run();
      });
    }
  };

  return (
    <div className="noteEditor">
      <FloatingMenu className="floatingMenu" editor={editor} tippyOptions={{ duration: 100 }}>
        <button
          className={getClassIfModeActive('code')}
          onClick={() => editor.chain().focus().toggleCodeBlock({ language: 'ts' }).run()}
        >
          Code
        </button>
        <button
          className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          H2
        </button>
        <button
          className={getClassIfModeActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          Bullet list
        </button>
      </FloatingMenu>
      <BubbleMenu className="bubbleMenu" editor={editor} tippyOptions={{ duration: 100 }}>
        <button
          className={getClassIfModeActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>
        <button
          className={getClassIfModeActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>
        <button
          className={getClassIfModeActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          Strike
        </button>
      </BubbleMenu>
      <EditorContent editor={editor} onPaste={onPaste}/>
    </div>
  );
};

export default NoteEditor;
