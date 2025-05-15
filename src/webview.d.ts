enum MessageTypes {
    getNotes = 'getNotes',
    createNote = 'createNote',
    updateNote = 'updateNote',
    deleteNote = 'deleteNote',
}

enum MessageStatuses {
    success = 'Success',
    failure = 'Failure',
}

interface MessageData<T> {
    type: MessageTypes;
    status: MessageStatuses;
    content: T;
    error?: string;
}

interface DataMessageEvent<T> {
    isTrusted: boolean;
    additionalObjects: any[];
    data: MessageData<T>;
    source: EventTarget;
    bubbles: boolean;
    cancelBubble: boolean;
    cancelable: boolean;
    composed: boolean;
    currentTarget: EventTarget
    defaultPrevented: boolean;
    eventPhase: number;
    returnValue: boolean;
    srcElement: EventTarget;
    target: EventTarget;
    timeStamp: number;
    type: 'message';
}

interface ChromeWebView {
    postMessage(message: any): void;
    addEventListener<T>(event: 'message', handler: (event: DataMessageEvent<T>) => void): void;
    removeEventListener<T>(event: 'message', handler: (event: DataMessageEvent<T>) => void): void;
}

interface Chrome {
    webview: ChromeWebView;
}

interface Window {
    chrome: Chrome;
}
