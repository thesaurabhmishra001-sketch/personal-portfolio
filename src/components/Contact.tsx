import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import emailjs from 'emailjs-com';
import { validateEmail } from '../lib/utils';

interface ContactProps {
  onToast: (_message: string, _type: 'success' | 'error') => void;
}

export const Contact = ({ onToast }: ContactProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  useEffect(() => {
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, [publicKey]);

  const createMailtoLink = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`${message}

From: ${email}`);
    return `mailto:thesaurabhmishra001@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !email || !message) {
      onToast('Please fill in every field before sending.', 'error');
      return;
    }
    if (!validateEmail(email)) {
      onToast('Enter a valid email address.', 'error');
      return;
    }

    setLoading(true);

    try {
      if (isEmailJsConfigured) {
        const result = await emailjs.sendForm(
          serviceId!,
          templateId!,
          formRef.current!,
          publicKey!
        );

        if (result.status === 200) {
          onToast("Message sent successfully! I'll get back to you soon.", 'success');
          setName('');
          setEmail('');
          setMessage('');
        }
      } else {
        window.location.href = createMailtoLink();
        onToast('Opening your email app to send the message.', 'success');
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch (_error) {
      onToast('Failed to send message. Please try again or email me directly.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_0.85fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Contact</p>
            <h2 className="text-4xl font-semibold text-[color:var(--text)] sm:text-5xl">Let's build your next web project together.</h2>
            <p className="max-w-xl text-lg leading-8 text-muted">
              If you're looking for a reliable partner to build modern web applications, reach out with your idea and timeline. I'm available for internships, freelance work, and junior roles.
            </p>
            <div className="mt-8 space-y-4 rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-8 shadow-theme backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-400/10 text-sky-300 shadow-inner">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted">Email</p>
                  <p className="mt-1 text-base text-[color:var(--text)]">thesaurabhmishra001@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-violet-400/10 text-violet-300 shadow-inner">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted">Location</p>
                  <p className="mt-1 text-base text-[color:var(--text)]">Remote</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
            className="rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-8 shadow-theme backdrop-blur-xl"
          >
            <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm font-semibold text-[color:var(--text)]">Name</span>
                <input
                  name="from_name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-surface bg-[color:var(--surface-strong)]/80 px-5 py-4 text-[color:var(--text)] placeholder:text-muted focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300/20"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[color:var(--text)]">Email</span>
                <input
                  name="from_email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-surface bg-[color:var(--surface-strong)]/80 px-5 py-4 text-[color:var(--text)] placeholder:text-muted focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300/20"
                  placeholder="hello@example.com"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[color:var(--text)]">Message</span>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="mt-3 w-full rounded-3xl border border-surface bg-[color:var(--surface-strong)]/80 px-5 py-4 text-[color:var(--text)] placeholder:text-muted focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300/20"
                  placeholder="Tell me about your project goals"
                />
              </label>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-sky-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : isEmailJsConfigured ? 'Send Message' : 'Send via Email'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
