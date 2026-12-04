import {useEffect, useState} from 'react';
import type {HeroAction} from './Hero';
import type {NavSection} from './Navbar';

export type ActivePanel = NavSection | HeroAction | null;

interface DetailModalProps {
  activePanel: ActivePanel;
  onClose: () => void;
}

interface PanelContent {
  title: string;
  description: string;
  items?: Array<{label: string; detail: string}>;
  hasForm?: boolean;
  promptPlaceholder?: string;
}

const PANEL_DATA: Record<Exclude<ActivePanel, null>, PanelContent> = {
  Labs: {
    title: 'Mainframe Labs',
    description:
      'Our internal R&D group prototyping kinetic interfaces, spatial audio systems, and bespoke creative tooling.',
    items: [
      {label: '01. Spatial Motion', detail: 'Real-time WebGL and video-scrubbing engines for editorial narratives.'},
      {label: '02. Adaptive Interfaces', detail: 'Conversational and context-aware UI systems built around human pacing.'},
      {label: '03. Open Experiments', detail: 'Quarterly public releases exploring typography, optics, and sound.'},
    ],
  },
  Studio: {
    title: 'Mainframe Studio',
    description:
      'A compact multidisciplinary practice partnering with founders, cultural institutions, and technical teams to ship flagship brand worlds.',
    items: [
      {label: '01. Brand Architecture', detail: 'Naming, identity systems, custom typography, and art direction.'},
      {label: '02. Digital Flagships', detail: 'High-craft interactive websites, launch films, and product storytelling.'},
      {label: '03. Product Design', detail: 'Zero-to-one interface design systems built alongside engineering.'},
    ],
  },
  Openings: {
    title: 'Openings',
    description:
      'We hire deliberately and keep teams senior, small, and hands-on. Remote-friendly across overlapping European and North American hours.',
    items: [
      {label: 'Creative Technologist', detail: 'TypeScript, WebGL / Canvas, motion architecture, and tactile web craft.'},
      {label: 'Senior Brand Designer', detail: 'Editorial typography, kinetic identity systems, and art direction.'},
    ],
    hasForm: true,
    promptPlaceholder: 'Share a link to your portfolio or recent work...',
  },
  Shop: {
    title: 'Mainframe Shop',
    description:
      'Limited-edition type specimens, studio objects, and archival print editions released directly from our desk.',
    items: [
      {label: 'Object 01 — Studio Monograph', detail: '160-page Swiss-bound archive of spatial experiments and typographic notes.'},
      {label: 'Object 02 — Heavyweight Atelier Tee', detail: '400gsm organic cotton, puff-printed Mainframe® mark in pigment black.'},
    ],
  },
  'Get in touch': {
    title: 'Get in touch',
    description:
      'Tell us what you are building, your timeline, and where we can help. You can also write directly to hello@mainframe.co.',
    hasForm: true,
    promptPlaceholder: 'Brief overview of your project or inquiry...',
  },
  'Pitch us an idea': {
    title: 'Pitch us an idea',
    description:
      'Bringing a new product, campaign, or experimental brief to life? Share the core premise and target launch window.',
    hasForm: true,
    promptPlaceholder: 'Describe the idea, goals, and rough timeline...',
  },
  'Come work here': {
    title: 'Come work here',
    description:
      'Whether you see an open role or simply build things we ought to know about, send over work you are proud of.',
    hasForm: true,
    promptPlaceholder: 'Link your portfolio, GitHub, or reel...',
  },
  'Send a brief hello': {
    title: 'Send a brief hello',
    description:
      'Always happy to trade notes with fellow designers, engineers, founders, and curious minds.',
    hasForm: true,
    promptPlaceholder: 'Say hello...',
  },
  'See how we operate': {
    title: 'How we operate',
    description:
      'Every engagement starts with a focused two-week definition sprint before moving directly into high-cadence design and engineering.',
    items: [
      {label: '01. Direct Principals', detail: 'You work directly with the partners designing and building the work.'},
      {label: '02. Prototype Early', detail: 'Real code and motion in the browser within the first ten days.'},
      {label: '03. Built to Last', detail: 'Clean, maintainable handoff or ongoing embedded partnership.'},
    ],
  },
};

export function DetailModal({activePanel, onClose}: DetailModalProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  }, [activePanel]);

  useEffect(() => {
    if (!activePanel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePanel, onClose]);

  if (!activePanel) return null;

  const content = PANEL_DATA[activePanel];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please include a short note.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="panel-title"
      className="fixed inset-0 z-20 flex items-end sm:items-center justify-center bg-black/30 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white text-black border border-black/10 rounded-2xl p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2
            id="panel-title"
            className="text-[24px] sm:text-[28px] tracking-tight text-black leading-tight"
            style={{fontFamily: 'var(--font-heading)'}}
          >
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="text-black/60 hover:text-black transition-colors text-sm px-2 py-1 cursor-pointer"
          >
            Close
          </button>
        </div>

        <p className="text-[15px] leading-relaxed text-black/75 mb-6">
          {content.description}
        </p>

        {content.items && (
          <div className="divide-y divide-black/10 border-t border-b border-black/10 mb-6">
            {content.items.map((item) => (
              <div key={item.label} className="py-3">
                <div className="text-[15px] font-medium text-black">
                  {item.label}
                </div>
                <div className="text-[14px] text-black/65 mt-0.5">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        )}

        {content.hasForm && (
          submitted ? (
            <div className="rounded-xl bg-black text-white p-5">
              <p className="text-[16px] font-medium">Note received.</p>
              <p className="text-[14px] text-white/75 mt-1">
                A.R.I.A routed your message to our studio desk. We will reply to{' '}
                {email} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-black/15 px-4 py-2.5 text-[15px] text-black placeholder:text-black/40 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.promptPlaceholder}
                  className="w-full rounded-xl border border-black/15 px-4 py-2.5 text-[15px] text-black placeholder:text-black/40 focus:outline-none focus:border-black resize-none"
                />
              </div>
              {error && (
                <p role="alert" className="text-[13px] text-red-600">
                  {error}
                </p>
              )}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-5 py-2 hover:bg-black/80 transition-colors cursor-pointer"
                >
                  Send to Mainframe
                </button>
              </div>
            </form>
          )
        )}
      </div>
    </div>
  );
}
