// letter.jsx — the confession letter experience
// Three phases: Envelope (sealed) → Letter (paced reveal) → Closing (response)

const { useState, useEffect, useRef, useCallback } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Palettes — sage/tan/charcoal on cream is the primary (user's pick: #5)
// ─────────────────────────────────────────────────────────────────────────────
const PALETTES = {
  sage: {
    bg: '#F2EDE4',
    paper: '#FAF6EC',
    ink: '#2B2B26',
    soft: '#5A5A4F',
    accent: '#4A5D3F',
    warm: '#A8906E',
    line: 'rgba(43,43,38,0.12)',
    shadow: 'rgba(43,43,38,0.08)',
  },
  dusk: {
    bg: '#1A1625',
    paper: '#241F33',
    ink: '#E8C5B0',
    soft: 'rgba(232,197,176,0.68)',
    accent: '#D9A273',
    warm: '#9B7B8F',
    line: 'rgba(232,197,176,0.14)',
    shadow: 'rgba(0,0,0,0.4)',
  },
  linen: {
    bg: '#FAF7F2',
    paper: '#FFFDF8',
    ink: '#2C2C2C',
    soft: '#6B6458',
    accent: '#8B7355',
    warm: '#D4C5B0',
    line: 'rgba(44,44,44,0.1)',
    shadow: 'rgba(44,44,44,0.06)',
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// The letter, broken into paced sections. Each renders with its own rhythm.
// ─────────────────────────────────────────────────────────────────────────────
const buildLetter = (name) => ([
  {
    kind: 'opener',
    lines: [
      name ? `Dear ${name},` : 'Hey,',
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "I've been thinking for a while about whether I should write this or just let things stay the way they are.",
      "But I realized I'd rather be honest than keep wondering \u201Cwhat if\u201D again.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "We've known each other for years now. And no matter what was happening in our lives \u2014 whether one of us was in a relationship or figuring things out \u2014 we somehow stayed connected.",
      "That never really changed.",
    ],
  },
  {
    kind: 'list',
    intro: 'When things hit rock bottom in our past relationships, we were there for each other.',
    items: [
      "When we didn't have anyone else to talk to, we talked to each other.",
      "When one of us felt overwhelmed or lost, the other somehow understood without needing too much explanation.",
    ],
  },
  {
    kind: 'pullquote',
    text: "That kind of connection isn't common.",
  },
  {
    kind: 'prose',
    paragraphs: [
      "There were times before when we were both single, and I could've said something. But I didn't.",
      "Part of me didn't want to risk what we already had. Our friendship meant too much to me to handle carelessly. And maybe back then, I wasn't ready to face what I was really feeling.",
    ],
  },
  {
    kind: 'pullquote',
    text: "I don't regret how things happened. But I also don't want fear to keep deciding things for me.",
  },
  {
    kind: 'prose',
    paragraphs: [
      "Somewhere along the way, my feelings stopped being just friendly concern.",
      "They became intentional.",
    ],
    emphasisLast: true,
  },
  {
    kind: 'flowers',
    paragraphs: [
      "Giving you those flowers wasn't random. It wasn't impulse.",
      "I did it because you matter to me. I admire how strong you are, even when you don't see it yourself. And when you get sad, it genuinely affects me more than I probably show.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "When you joked about just enjoying life or going through a phase, I didn't react much. But the truth is, I see so much value in you.",
      "I believe you deserve something steady. Something real. Not something temporary.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "And if there's ever a chance for something to grow between us, I'd want it to happen naturally. No pressure. No rushing.",
      "Just spending time the way we already do \u2014 maybe a little more intentionally.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "At the same time, I understand if you're not in a place where you want something serious right now. Healing takes time, and I respect that.",
      "I'm not here to rush you or corner you into anything. I just want you to know that what I feel is real, and I'm choosing to be honest about it instead of staying silent again.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "You're not obligated to reciprocate what I feel. I'm not expecting anything in return just because I'm opening up.",
    ],
  },
  {
    kind: 'prose',
    paragraphs: [
      "More than anything, I hope this honesty doesn't change the comfort and connection we already have. I value what we share. I wouldn't want things to feel awkward between us.",
      "I just didn't want to stay silent anymore.",
    ],
  },
  {
    kind: 'closing',
    text: "Whatever happens, I respect you. And I'm grateful for us \u2014 in whatever form that continues to take.",
  },
]);

// ─────────────────────────────────────────────────────────────────────────────
// Phase 1: Envelope — sealed, tap to open
// ─────────────────────────────────────────────────────────────────────────────
function Envelope({ name, onOpen, palette }) {
  const [opening, setOpening] = useState(false);
  const handle = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 1200);
  };
  return (
    <div className={`env-stage ${opening ? 'is-opening' : ''}`}>
      <div className="env-sky" />

      <div className="env-wrap">
        <div className="env-label">
          <div className="env-label-small">for</div>
          <div className="env-label-name" style={{ fontFamily: 'var(--font-script)' }}>
            {name || 'you'}
          </div>
          <div className="env-label-tiny">— a letter —</div>
        </div>

        <div className="env">
          <div className="env-body" />
          <div className="env-flap" />
          <div className="env-seal">
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
              <path d="M24 14 C 19 14, 16 18, 18 23 C 20 28, 24 30, 24 34 C 24 30, 28 28, 30 23 C 32 18, 29 14, 24 14 Z" fill="currentColor" opacity="0.85" />
            </svg>
          </div>

          {/* letter peeking out when opening */}
          <div className="env-paper-peek">
            <div className="env-paper-line" style={{ width: '72%' }} />
            <div className="env-paper-line" style={{ width: '88%' }} />
            <div className="env-paper-line" style={{ width: '64%' }} />
            <div className="env-paper-line" style={{ width: '80%' }} />
          </div>
        </div>

        <button className="env-btn" onClick={handle} disabled={opening}>
          <span>{opening ? 'opening…' : 'open the letter'}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 7 H12 M8 3 L12 7 L8 11" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="env-hint">
          written with care. take your time.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Soft reveal on scroll
// ─────────────────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  const Tag = as;
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'reveal-in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Pressed-flower SVG motif — drawn, not AI-generated art
// ─────────────────────────────────────────────────────────────────────────────
function PressedFlower({ color, accent }) {
  return (
    <svg className="flower" viewBox="0 0 220 320" aria-hidden="true">
      {/* stem */}
      <path d="M110 310 C 108 260, 114 210, 110 160 C 106 120, 112 80, 110 40"
            fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      {/* leaves */}
      <path d="M110 220 C 90 210, 72 215, 60 230 C 78 238, 96 234, 110 224 Z"
            fill={color} opacity="0.35" />
      <path d="M110 180 C 128 168, 148 172, 162 188 C 144 198, 124 196, 110 186 Z"
            fill={color} opacity="0.4" />
      <path d="M110 140 C 94 134, 80 138, 72 150 C 86 158, 100 156, 110 146 Z"
            fill={color} opacity="0.3" />
      {/* petals around bloom at top */}
      <g transform="translate(110 48)">
        {[0, 60, 120, 180, 240, 300].map((rot, i) => (
          <ellipse key={i} cx="0" cy="-18" rx="9" ry="18"
                   fill={accent} opacity="0.55"
                   transform={`rotate(${rot})`} />
        ))}
        <circle r="6" fill={color} opacity="0.8" />
      </g>
      {/* second small bud */}
      <g transform="translate(92 110)">
        {[0, 72, 144, 216, 288].map((rot, i) => (
          <ellipse key={i} cx="0" cy="-8" rx="4" ry="8"
                   fill={accent} opacity="0.45"
                   transform={`rotate(${rot})`} />
        ))}
        <circle r="2.5" fill={color} opacity="0.7" />
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Section renderers
// ─────────────────────────────────────────────────────────────────────────────
function Section({ block, idx }) {
  switch (block.kind) {
    case 'opener':
      return (
        <Reveal className="sec sec-opener">
          <div className="opener-eyebrow">A letter</div>
          {block.lines.map((l, i) => (
            <h1 key={i} className="opener-line">{l}</h1>
          ))}
        </Reveal>
      );
    case 'prose':
      return (
        <Reveal className="sec sec-prose">
          {block.paragraphs.map((p, i) => (
            <p key={i} className={block.emphasisLast && i === block.paragraphs.length - 1 ? 'p-emph' : ''}>
              {p}
            </p>
          ))}
        </Reveal>
      );
    case 'list':
      return (
        <Reveal className="sec sec-list">
          <p className="list-intro">{block.intro}</p>
          <ul>
            {block.items.map((it, i) => (
              <li key={i}><span className="tick">·</span><span>{it}</span></li>
            ))}
          </ul>
        </Reveal>
      );
    case 'pullquote':
      return (
        <Reveal className="sec sec-pull">
          <div className="pull-mark">“</div>
          <p className="pull-text">{block.text}</p>
        </Reveal>
      );
    case 'flowers':
      return (
        <Reveal className="sec sec-flowers">
          <div className="flowers-grid">
            <div className="flowers-art">
              <PressedFlower color="var(--ink)" accent="var(--warm)" />
            </div>
            <div className="flowers-text">
              {block.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
      );
    case 'closing':
      return (
        <Reveal className="sec sec-closing">
          <p>{block.text}</p>
        </Reveal>
      );
    default:
      return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Response buttons — three soft options
// ─────────────────────────────────────────────────────────────────────────────
const RESPONSES = [
  { key: 'time',  label: 'I need some time',  note: "That's okay. Take all the time you need." },
  { key: 'talk',  label: "Let's talk",         note: "I'd love that. Whenever you're ready." },
  { key: 'thank', label: 'Thank you for this', note: "Thank you for reading it." },
];

function Signoff({ onRespond, responded }) {
  return (
    <Reveal className="sec sec-signoff">
      <div className="sig">
        <div className="sig-yours">Yours,</div>
        <div className="sig-name" style={{ fontFamily: 'var(--font-script)' }}>Adrian</div>
      </div>

      <div className="divider" aria-hidden="true">
        <span /><em>·</em><span />
      </div>

      {!responded ? (
        <div className="responses">
          <div className="responses-label">if you'd like to say anything back —</div>
          <div className="responses-grid">
            {RESPONSES.map((r) => (
              <button key={r.key} className="resp-btn" onClick={() => onRespond(r.key)}>
                {r.label}
              </button>
            ))}
          </div>
          <div className="responses-hint">or just close the tab. no pressure.</div>
        </div>
      ) : (
        <div className="response-ack">
          <div className="ack-mark">
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M4 11 L9 16 L18 6" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="ack-note">{RESPONSES.find((r) => r.key === responded)?.note}</p>
          <p className="ack-meta">i'll know.</p>
        </div>
      )}
    </Reveal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Ambient music — plays an audio file if `src` is provided, otherwise
// falls back to a synthesized soft pad. Loops forever, fades in/out.
// ─────────────────────────────────────────────────────────────────────────────
function useAmbient(src) {
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = useCallback(() => {
    if (playing) return;

    // Path 1: real audio file
    if (src) {
      const a = audioRef.current || new Audio(src);
      a.loop = true;
      a.volume = 0;
      audioRef.current = a;
      a.play().then(() => {
        // Fade in
        const target = 0.28;
        const step = 0.025;
        const id = setInterval(() => {
          if (!audioRef.current) return clearInterval(id);
          const next = Math.min(target, audioRef.current.volume + step);
          audioRef.current.volume = next;
          if (next >= target) clearInterval(id);
        }, 80);
        setPlaying(true);
      }).catch(() => {
        // Browser blocked or file missing — do nothing
      });
      return;
    }

    // Path 2: synthesized fallback
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = ctxRef.current || new Ctx();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const voices = [220, 277.18, 329.63].map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.08 + Math.random() * 0.05;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.03;
      lfo.connect(lfoGain).connect(g.gain);
      lfo.start();
      osc.connect(g).connect(master);
      osc.start();
      return { osc, g, lfo };
    });
    const t = ctx.currentTime;
    master.gain.setValueAtTime(0, t);
    master.gain.linearRampToValueAtTime(0.22, t + 2.5);
    nodesRef.current = { master, voices };
    setPlaying(true);
  }, [playing, src]);

  const stop = useCallback(() => {
    // Fade out audio file
    if (audioRef.current) {
      const a = audioRef.current;
      const id = setInterval(() => {
        if (!a) return clearInterval(id);
        const next = Math.max(0, a.volume - 0.04);
        a.volume = next;
        if (next <= 0) {
          clearInterval(id);
          a.pause();
          a.currentTime = 0;
        }
      }, 60);
      setPlaying(false);
      return;
    }
    // Fade out synth
    const nodes = nodesRef.current;
    const ctx = ctxRef.current;
    if (!nodes || !ctx) { setPlaying(false); return; }
    const t = ctx.currentTime;
    nodes.master.gain.cancelScheduledValues(t);
    nodes.master.gain.setValueAtTime(nodes.master.gain.value, t);
    nodes.master.gain.linearRampToValueAtTime(0, t + 0.8);
    setTimeout(() => {
      nodes.voices.forEach((v) => { try { v.osc.stop(); v.lfo.stop(); } catch (e) {} });
      nodesRef.current = null;
    }, 900);
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop]);

  return { playing, toggle, start };
}

function MusicToggle({ playing, onToggle }) {
  return (
    <button className="music-btn" onClick={onToggle} aria-label={playing ? 'mute' : 'play soft music'}>
      <span className={`music-eq ${playing ? 'on' : ''}`}>
        <i /><i /><i />
      </span>
      <span className="music-lbl">{playing ? 'music on' : 'music'}</span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Progress bar
// ─────────────────────────────────────────────────────────────────────────────
function Progress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
      el.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="progress"><span ref={ref} /></div>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Main app
// ─────────────────────────────────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "recipientName": "",
  "palette": "dusk",
  "typography": "serif-script",
  "bodySize": 19,
  "showFlowers": true,
  "showMusic": true,
  "musicSrc": "I Wanna Be Yours.mp3",
  "formspreeId": "maqavzwq"
}/*EDITMODE-END*/;

function applyPalette(p) {
  const root = document.documentElement;
  root.style.setProperty('--bg', p.bg);
  root.style.setProperty('--paper', p.paper);
  root.style.setProperty('--ink', p.ink);
  root.style.setProperty('--soft', p.soft);
  root.style.setProperty('--accent', p.accent);
  root.style.setProperty('--warm', p.warm);
  root.style.setProperty('--line', p.line);
  root.style.setProperty('--shadow', p.shadow);
}

function applyTypography(kind) {
  const root = document.documentElement;
  const map = {
    'serif-script': { body: '"Cormorant Garamond", "Iowan Old Style", Georgia, serif', script: '"Parisienne", "Snell Roundhand", cursive' },
    'serif-only':   { body: '"Cormorant Garamond", "Iowan Old Style", Georgia, serif', script: '"Cormorant Garamond", Georgia, serif' },
    'handwritten':  { body: '"Caveat", "Bradley Hand", cursive',                       script: '"Caveat", cursive' },
    'sans-quiet':   { body: '"Fraunces", ui-serif, Georgia, serif',                   script: '"Parisienne", cursive' },
  };
  const f = map[kind] || map['serif-script'];
  root.style.setProperty('--font-body', f.body);
  root.style.setProperty('--font-script', f.script);
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [phase, setPhase] = useState('envelope'); // envelope | letter
  const [responded, setResponded] = useState(null);
  const { playing, toggle, start } = useAmbient(t.musicSrc);

  useEffect(() => { applyPalette(PALETTES[t.palette] || PALETTES.sage); }, [t.palette]);
  useEffect(() => { applyTypography(t.typography); }, [t.typography]);
  useEffect(() => { document.documentElement.style.setProperty('--body-size', t.bodySize + 'px'); }, [t.bodySize]);

  // When phase changes to letter, scroll to top and start music
  useEffect(() => {
    if (phase === 'letter') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (t.showMusic) start();
    }
  }, [phase]);

  const blocks = buildLetter(t.recipientName);

  return (
    <>
      {phase === 'envelope' && (
        <Envelope
          name={t.recipientName}
          onOpen={() => setPhase('letter')}
          palette={PALETTES[t.palette]}
        />
      )}

      {phase === 'letter' && (
        <div className="paper-stage">
          <Progress />

          <div className="topbar">
            <div className="topbar-meta">
              <span className="topbar-dot" />
              <span>a letter</span>
            </div>
            {t.showMusic && <MusicToggle playing={playing} onToggle={toggle} />}
          </div>

          <main className="paper">
            <div className="paper-inner">
              {blocks.map((b, i) => (
                <Section key={i} block={b} idx={i} />
              ))}

              <Signoff
                onRespond={(key) => {
                  setResponded(key);
                  // Fire-and-forget notification to Formspree if configured
                  if (t.formspreeId) {
                    const label = RESPONSES.find((r) => r.key === key)?.label || key;
                    fetch(`https://formspree.io/f/${t.formspreeId}`, {
                      method: 'POST',
                      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        response: label,
                        responseKey: key,
                        recipient: t.recipientName || '(unnamed)',
                        timestamp: new Date().toISOString(),
                      }),
                    }).catch(() => { /* silent */ });
                  }
                }}
                responded={responded}
              />

              <div className="foot-space" />
            </div>
          </main>
        </div>
      )}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Personal" />
        <TweakText
          label="Her name"
          value={t.recipientName}
          placeholder="(leave blank)"
          onChange={(v) => setTweak('recipientName', v)}
        />

        <TweakSection label="Mood" />
        <TweakSelect
          label="Palette"
          value={t.palette}
          options={[
            { value: 'sage',  label: 'Sage · tan · cream' },
            { value: 'linen', label: 'Linen · stone' },
            { value: 'dusk',  label: 'Dusk (dark)' },
          ]}
          onChange={(v) => setTweak('palette', v)}
        />
        <TweakSelect
          label="Typography"
          value={t.typography}
          options={[
            { value: 'serif-script', label: 'Serif + script' },
            { value: 'serif-only',   label: 'Serif (no script)' },
            { value: 'handwritten',  label: 'Handwritten' },
            { value: 'sans-quiet',   label: 'Quiet serif' },
          ]}
          onChange={(v) => setTweak('typography', v)}
        />
        <TweakSlider
          label="Body size"
          value={t.bodySize}
          min={16}
          max={24}
          unit="px"
          onChange={(v) => setTweak('bodySize', v)}
        />

        <TweakSection label="Details" />
        <TweakToggle
          label="Music button"
          value={t.showMusic}
          onChange={(v) => setTweak('showMusic', v)}
        />

        <TweakSection label="Notifications" />
        <TweakText
          label="Formspree ID"
          value={t.formspreeId}
          placeholder="e.g. mwkgabcd"
          onChange={(v) => setTweak('formspreeId', v)}
        />

        <TweakSection label="Music" />
        <TweakText
          label="Audio file"
          value={t.musicSrc}
          placeholder="music.mp3 or full URL"
          onChange={(v) => setTweak('musicSrc', v)}
        />

        <TweakSection label="Reset" />
        <TweakButton
          secondary
          label="Back to envelope"
          onClick={() => { setPhase('envelope'); setResponded(null); }}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
