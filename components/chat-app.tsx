'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';

type UiMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const starterConversation: UiMessage[] = [
  {
    role: 'assistant',
    content:
      'Halo. Ini versi single-provider yang siap dideploy ke Vercel. Tulis pesanmu, lalu backend Next.js akan meneruskannya ke OpenAI secara aman.'
  }
];

export function ChatApp() {
  const [messages, setMessages] = useState<UiMessage[]>(starterConversation);
  const [input, setInput] = useState('');
  const [systemPrompt, setSystemPrompt] = useState(
    'Kamu adalah asisten yang jelas, membantu, rapi, dan menjawab dalam Bahasa Indonesia kecuali diminta lain.'
  );
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [showConfig, setShowConfig] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const appName = useMemo(() => process.env.NEXT_PUBLIC_APP_NAME || 'Neo AI Chat', []);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const nextMessages: UiMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            ...nextMessages.map((message) => ({ role: message.role, content: message.content }))
          ],
          temperature: 0.7
        })
      });

      const data = (await response.json()) as { text?: string; error?: string };
      if (!response.ok) throw new Error(data.error || 'Permintaan gagal.');

      setMessages((current) => [...current, { role: 'assistant', content: data.text || 'Tidak ada balasan.' }]);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Terjadi kesalahan.';
      setError(message);
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: `Terjadi error: ${message}`
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className={`page ${theme}`}>
      <div className="background-orb orb-a" />
      <div className="background-orb orb-b" />
      <div className="background-grid" />

      <div className="shell">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="hero"
        >
          <div className="brand-card">
            <div className="brand-icon">AI</div>
            <div>
              <p className="eyebrow">Next.js + OpenAI + Vercel</p>
              <h1>{appName}</h1>
              <p className="hero-copy">
                UI neobrutalism dengan animasi halus, backend aman, dan setup yang disederhanakan supaya gampang deploy.
              </p>
            </div>
          </div>

          <div className="hero-actions">
            <button className="neo-button neo-button-soft" onClick={() => setShowConfig((value) => !value)}>
              {showConfig ? 'Sembunyikan Panel' : 'Tampilkan Panel'}
            </button>
            <button
              className="neo-button neo-button-accent"
              onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </motion.header>

        <section className="layout-grid single-provider">
          <AnimatePresence>
            {showConfig && (
              <motion.aside
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="sidebar"
              >
                <div className="neo-panel">
                  <div className="panel-head">
                    <h2>Konfigurasi</h2>
                    <span className="mini-badge">Single Provider</span>
                  </div>

                  <div className="config-note strong">
                    <strong>OpenAI</strong>
                    <p>API key dibaca dari environment variable server. Frontend tidak menyimpan secret.</p>
                  </div>

                  <label className="field">
                    <span>System Prompt</span>
                    <textarea
                      rows={7}
                      value={systemPrompt}
                      onChange={(event) => setSystemPrompt(event.target.value)}
                    />
                  </label>

                  <div className="config-note">
                    <strong>Deploy cepat</strong>
                    <p>Set env di Vercel, import repo, lalu deploy tanpa perlu konfigurasi custom route tambahan.</p>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          <section className="chat-column">
            <div className="neo-panel chat-panel">
              <div className="chat-topbar">
                <div>
                  <p className="eyebrow">Provider aktif</p>
                  <h2>OpenAI</h2>
                </div>
                <div className="chat-topbar-right">
                  <span className="mini-badge">Server Route</span>
                </div>
              </div>

              <div className="message-list">
                {messages.map((message, index) => (
                  <motion.div
                    key={`${message.role}-${index}`}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    className={`message-row ${message.role}`}
                  >
                    <div className={`message-bubble ${message.role}`}>
                      <span className="message-role">{message.role === 'user' ? 'Kamu' : 'AI'}</span>
                      <p>{message.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="composer">
                <textarea
                  className="composer-input"
                  rows={4}
                  placeholder="Tulis pesanmu di sini..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault();
                      void sendMessage();
                    }
                  }}
                />
                <button className="neo-button neo-button-send" onClick={() => void sendMessage()} disabled={isSending}>
                  {isSending ? 'Mengirim...' : 'Kirim'}
                </button>
              </div>

              {error ? <p className="error-text">{error}</p> : null}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
