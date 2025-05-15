import { MessageSender } from './MessageSender.ts';
import { Note } from '../modules/Body';

enum MessageTypes {
  getNotes = 'getNotes',
  createNote = 'createNote',
  updateNote = 'updateNote',
  deleteNote = 'deleteNote',
}

class ApiService {
  private messageSender: MessageSender;
  private responseHandlers: Record<MessageTypes, null | ((e: DataMessageEvent<any>) => void)> = {
    [MessageTypes.getNotes]: null,
    [MessageTypes.createNote]: null,
    [MessageTypes.updateNote]: null,
    [MessageTypes.deleteNote]: null,
  };

  constructor() {
    this.messageSender = new MessageSender();
    this.messageSender.listen<Note>((e) => {
      const handler = this.responseHandlers[e.data.type];

      if (!handler) {
        console.log('Unknown response type: ' + e.data.type);
        return;
      }

      handler(e);
    });
  }
  
  private addResponseHandler<T>(
    type: MessageTypes,
    handler: null | ((e: DataMessageEvent<T>) => void),
  ) {
    this.responseHandlers[type] = handler;
  }

  public read<T>(handler: (e: DataMessageEvent<T>) => void): void {
    this.addResponseHandler(MessageTypes.getNotes, handler);
    this.messageSender.sendMessage(MessageTypes.getNotes, null);
  }

  public create<T>(note: Note, handler: (e: DataMessageEvent<T>) => void) {
    this.addResponseHandler(MessageTypes.createNote, handler);
    this.messageSender.sendMessage(MessageTypes.createNote, note);
  }
  
  public update<T>(note: Note, handler?: (e: DataMessageEvent<T>) => void) {
    this.addResponseHandler(MessageTypes.updateNote, handler || null);
    this.messageSender.sendMessage(MessageTypes.updateNote, note);
  }

  public delete<T>(id: number, handler: (e: DataMessageEvent<T>) => void) {
    this.addResponseHandler(MessageTypes.deleteNote, handler);
    this.messageSender.sendMessage(MessageTypes.deleteNote, id);
  }
}

export default new ApiService();
