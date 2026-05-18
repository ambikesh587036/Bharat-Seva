import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import { chatbotFaqs, getChatbotReply } from '../data/chatbotKnowledge'

function ChatMessage({ role, text }) {
  const isBot = role === 'bot'
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isBot
            ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
            : 'bg-gradient-to-r from-navy to-indigo-700 text-white'
        }`}
      >
        {isBot && (
          <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-saffron">
            <Bot className="h-3 w-3" /> Student Assistant
          </span>
        )}
        {text}
      </div>
    </motion.div>
  )
}

export default function StudentChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! I help with scholarships, careers, internships, exams, and government student portals. How can I help?',
    },
  ])
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, open])

  const send = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((m) => [...m, { role: 'user', text: trimmed }])
    setInput('')
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getChatbotReply(trimmed) }])
    }, 400)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ opacity: 0, x: 80, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.95 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="fixed bottom-20 right-4 z-[56] flex h-[min(520px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:bottom-24 sm:right-6"
              role="dialog"
              aria-label="Student assistant chat"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-navy to-indigo-800 px-4 py-3 dark:border-slate-700">
                <div className="flex items-center gap-2 text-white">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Student AI Assistant</p>
                    <p className="text-xs text-white/70">Scholarships · Careers · Exams</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-white/80 hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((msg, i) => (
                  <ChatMessage key={i} role={msg.role} text={msg.text} />
                ))}
              </div>

              <div className="border-t border-slate-200 p-3 dark:border-slate-700">
                <p className="mb-2 text-xs font-medium text-slate-500">Quick questions</p>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {chatbotFaqs.map((faq) => (
                    <button
                      key={faq}
                      type="button"
                      onClick={() => send(faq)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600 hover:border-saffron hover:text-navy dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {faq.length > 28 ? `${faq.slice(0, 28)}…` : faq}
                    </button>
                  ))}
                </div>
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about scholarships, jobs, exams…"
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={!input.trim()}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-saffron to-orange-600 text-white disabled:opacity-50"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </motion.button>
                </form>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-5 right-4 z-[54] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-navy via-indigo-700 to-violet-700 text-white shadow-xl ring-4 ring-white/20 dark:ring-slate-800 sm:bottom-6 sm:right-6"
        aria-label={open ? 'Close student chat' : 'Open student chat'}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  )
}
