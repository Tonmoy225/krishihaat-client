'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaPaperPlane, FaRobot } from 'react-icons/fa6';
import { authClient } from '@/lib/auth-client';
import { authFetch } from '@/lib/authFetch';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const greeting = {
  role: 'assistant',
  text: 'Hi! I am the KrishiHaat Harvest Assistant. Tell me what you need, for example: I need 10 kg of good mango in Dhaka this month.',
};

const suggestions = [
  'Which batches are open right now?',
  'I need 10 kg of mango, what do you recommend?',
  'How should I store lychee?',
];

// AI reply te /batches/<id> thakle seta link hoye jabe
const batchPath = new RegExp('(/batches/[a-f0-9]{24})');

function MessageText({ text }) {
  return (
    <p className='whitespace-pre-wrap'>
      {text.split(batchPath).map((part, i) =>
        part.startsWith('/batches/') ? (
          <Link key={i} href={part} className='font-semibold underline'>View batch</Link>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export default function AiAssistantPage() {
  const { data: session, isPending } = authClient.useSession();
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function send(text) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: 'user', text: content }];
    setMessages(next);
    setInput('');
    setError('');
    setLoading(true);
    try {
      // shurur greeting server e pathai na
      const history = next.slice(1);
      const { reply } = await authFetch('/ai/chat', { method: 'POST', body: JSON.stringify({ messages: history }) });
      setMessages([...next, { role: 'assistant', text: reply }]);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  if (isPending) return <Container className='py-20 text-center text-muted'>Loading...</Container>;

  if (!session || session.user.role !== 'user') {
    return (
      <Container className='py-20'>
        <div className='mx-auto max-w-md rounded-xl border border-line bg-surface p-8 text-center'>
          <FaRobot className='mx-auto text-4xl text-primary' />
          <h1 className='mt-4 text-2xl font-bold text-ink'>Harvest Assistant</h1>
          <p className='mt-2 text-muted'>
            {session ? 'The assistant is available for buyer accounts.' : 'Login as a buyer to chat with the assistant.'}
          </p>
          {!session && (
            <div className='mt-5'>
              <Button href='/login?redirect=/ai-assistant'>Login</Button>
            </div>
          )}
        </div>
      </Container>
    );
  }

  return (
    <Container className='py-12'>
      <div className='mx-auto max-w-3xl'>
        <h1 className='text-3xl font-bold text-ink'>Harvest Assistant</h1>
        <p className='mt-1 text-muted'>Ask for batch recommendations, storage tips or simple recipes.</p>

        <div className='mt-6 flex h-[28rem] flex-col gap-3 overflow-y-auto rounded-xl border border-line bg-surface p-4'>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm ${
                m.role === 'user' ? 'self-end bg-primary text-white' : 'self-start bg-primary-light text-ink'
              }`}
            >
              <MessageText text={m.text} />
            </div>
          ))}
          {loading && <div className='self-start rounded-xl bg-primary-light px-4 py-2.5 text-sm text-muted'>Thinking...</div>}
          <div ref={bottomRef} />
        </div>

        {error && <p className='mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700'>{error}</p>}

        <div className='mt-3 flex flex-wrap gap-2'>
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className='rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink hover:border-primary'
            >
              {s}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className='mt-3 flex gap-3'
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder='Type your question...'
            className='w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary'
          />
          <Button type='submit' disabled={loading}><FaPaperPlane /> Send</Button>
        </form>
      </div>
    </Container>
  );
}