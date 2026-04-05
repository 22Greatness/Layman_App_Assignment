export class ChatMessage {
  constructor(data = {}) {
    this.id = data.id || Date.now().toString() + Math.random().toString(36).slice(2);
    this.role = data.role || 'user'; // 'user' | 'bot'
    this.text = data.text || '';
    this.timestamp = data.timestamp || new Date().toISOString();
  }

  get isBot() {
    return this.role === 'bot';
  }

  get isUser() {
    return this.role === 'user';
  }
}
