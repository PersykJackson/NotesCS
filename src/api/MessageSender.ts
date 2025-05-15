export class MessageSender {
    private readonly webView: ChromeWebView = window.chrome.webview;

    sendMessage<T>(type: string, content: T): void {
        this.webView.postMessage(JSON.stringify({ type, content: JSON.stringify(content) }));
    }

    listen<T>(callback: (event: DataMessageEvent<T>) => void): () => void {
        this.webView.addEventListener('message', callback);

        return () => this.webView.removeEventListener('message', callback);
    };
}
