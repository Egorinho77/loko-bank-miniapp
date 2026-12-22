
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Send, Bot, User, LoaderCircle, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './AssistantPage.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API_URL = 'https://novel-universe-spelling-dishes.trycloudflare.com';

function getConversationId() {
  let id = localStorage.getItem('loko_chat_id');

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('loko_chat_id', id);
  }

  return id;
}

export default function AssistantPage() {
  const [conversationId] = useState(getConversationId);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Здравствуйте! Я ИИ-консультант Локо-Банка. Помогу разобраться в банковских картах, вкладах, кредитах и других услугах. Что вас интересует?',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();

    const text = input.trim();

    if (!text || loading) return;

    setInput('');
    setError('');

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: text },
    ]);

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation_id: conversationId,
          message: text,
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(
          result.detail || 'Не удалось получить ответ от ИИ'
        );
      }

      const result = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: result.answer,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ошибка подключения к серверу'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assistant-page">
      <div className="assistant-heading">
        <div className="assistant-avatar">
          <Bot size={27} />
        </div>

        <div>
          <h1>ИИ-консультант</h1>
          <span className="assistant-status">
            <span className="assistant-status-dot" />
            Локальная модель Qwen
          </span>
        </div>
      </div>

      <div className="assistant-chat">
        <div className="assistant-messages">
          {messages.map((message, index) => (
            <div
              className={`assistant-message ${
                message.role === 'user' ? 'user-message' : 'bot-message'
              }`}
              key={index}
            >
              <div className="message-avatar">
                {message.role === 'user' ? (
                  <User size={17} />
                ) : (
                  <Bot size={17} />
                )}
              </div>

              <div className="message-content">
                {message.role === 'assistant' ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {message.content}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="assistant-message bot-message">
              <div className="message-avatar">
                <Bot size={17} />
              </div>

              <div className="message-content loading-message">
                <LoaderCircle size={17} className="loading-spinner" />
                Думаю над ответом...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {error && (
          <div className="assistant-error">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        <form className="assistant-input-form" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Напишите свой вопрос..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Отправить сообщение"
          >
            <Send size={19} />
          </button>
        </form>

        <p className="assistant-disclaimer">
          Ответы ИИ носят информационный характер. Проверяйте актуальные
          условия банковских продуктов на официальном сайте банка.
        </p>
      </div>
    </div>
  );
}
