import { useState, useEffect, useCallback, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────
const THEORIES = [
  {
    id: "classical-evolution",
    name: "Classical Evolutionism",
    shortName: "Classical Evol.",
    emoji: "🪜",
    color: "#D4A574",
    order: 1,
    thinkers: ["Tylor", "Morgan", "Frazer"],
    keywords: [
      "Unilinear evolution", "Survivals", "Comparative method", "Armchair anthropology",
      "Savagery → Barbarism → Civilization", "Animism → Polytheism → Monotheism",
      "Magic → Religion → Science", "The Golden Bough", "Primitive Culture",
      "Ancient Society", "Ethnocentric", "Classificatory kinship",
    ],
  },
  {
    id: "diffusionism",
    name: "Diffusionism",
    shortName: "Diffusionism",
    emoji: "🌊",
    color: "#7EB5A6",
    order: 2,
    thinkers: ["G.E. Smith", "W.J. Perry", "Graebner", "Schmidt", "Wissler", "Kroeber"],
    keywords: [
      "Diffusion", "Kulturkreise", "Culture circles", "Heliocentric theory",
      "Culture areas", "Age-Area Hypothesis", "Egypt as origin",
      "Children of the Sun", "Urmonotheismus", "Borrowing of traits",
    ],
  },
  {
    id: "historical-particularism",
    name: "Historical Particularism",
    shortName: "Hist. Particularism",
    emoji: "🔍",
    color: "#A0B8D8",
    order: 3,
    thinkers: ["Franz Boas"],
    keywords: [
      "Cultural relativism", "Inductive method", "Particular histories", "Anti-racism",
      "Fieldwork emphasis", "The Mind of Primitive Man", "Cultural glasses",
      "Each culture is unique", "Anti-generalization", "Father of American Anthropology",
    ],
  },
  {
    id: "functionalism",
    name: "Functionalism",
    shortName: "Functionalism",
    emoji: "⚙️",
    color: "#E8A87C",
    order: 4,
    thinkers: ["Malinowski"],
    keywords: [
      "Biological needs", "Participant observation", "Trobriand Islands", "Kula Ring",
      "Seven basic needs", "Argonauts of the Western Pacific", "Culture as need-fulfillment",
      "Father of Fieldwork", "Instrumental needs", "Integrative needs",
    ],
  },
  {
    id: "structural-functionalism",
    name: "Structural-Functionalism",
    shortName: "Struct-Func.",
    emoji: "🏗️",
    color: "#C8A2C8",
    order: 5,
    thinkers: ["Radcliffe-Brown"],
    keywords: [
      "Social structure", "Organic analogy", "Social solidarity", "Synchronic analysis",
      "Joking relationships", "Avoidance relationships",
      "Structure and Function in Primitive Society", "Durkheim's influence",
      "Society as organism", "Maintenance of social order",
    ],
  },
  {
    id: "culture-personality",
    name: "Culture and Personality",
    shortName: "Culture & Pers.",
    emoji: "🧠",
    color: "#F2B5D4",
    order: 6,
    thinkers: ["Benedict", "Mead", "Linton", "Kardiner", "Cora Du Bois"],
    keywords: [
      "Basic Personality Structure", "Modal Personality", "Apollonian vs Dionysian",
      "Patterns of Culture", "Coming of Age in Samoa", "National character",
      "Primary & Secondary Institutions", "Status and Role", "Enculturation",
      "Sex and Temperament", "Chrysanthemum and the Sword", "People of Alor",
    ],
  },
  {
    id: "neo-evolutionism",
    name: "Neo-Evolutionism",
    shortName: "Neo-Evol.",
    emoji: "🔄",
    color: "#B5D99C",
    order: 7,
    thinkers: ["Childe", "White", "Steward", "Sahlins", "Service"],
    keywords: [
      "Multilinear evolution", "Energy capture", "C = E × T", "Cultural Ecology",
      "Culture Core", "Neolithic Revolution", "Urban Revolution",
      "General vs Specific evolution", "Band → Tribe → Chiefdom → State",
      "Original affluent society", "Man Makes Himself", "The Science of Culture",
    ],
  },
  {
    id: "structuralism",
    name: "Structuralism",
    shortName: "Structuralism",
    emoji: "🧩",
    color: "#A8D8EA",
    order: 8,
    thinkers: ["Lévi-Strauss", "Edmund Leach"],
    keywords: [
      "Binary opposition", "Deep structure", "Mythemes", "Bricolage",
      "Raw and Cooked", "Alliance theory", "Exchange of women",
      "Saussure's influence", "Nature/Culture dichotomy", "Gumsa and Gumlao",
      "Dynamic equilibrium", "Structural Anthropology",
    ],
  },
  {
    id: "cultural-materialism",
    name: "Cultural Materialism",
    shortName: "Cult. Materialism",
    emoji: "🏭",
    color: "#FFD97D",
    order: 9,
    thinkers: ["Marvin Harris"],
    keywords: [
      "Infrastructure → Structure → Superstructure", "Etic approach",
      "Techno-environmental determinism", "Sacred cow explanation",
      "Cows Pigs Wars and Witches", "Material conditions determine culture",
      "Infrastructural determinism", "Emic vs Etic distinction",
      "Mode of production", "Mode of reproduction",
    ],
  },
  {
    id: "symbolic-interpretive",
    name: "Symbolic & Interpretive",
    shortName: "Symbolic/Interp.",
    emoji: "🎭",
    color: "#E6C3E6",
    order: 10,
    thinkers: ["Turner", "Schneider", "Geertz"],
    keywords: [
      "Thick description", "Web of significance", "Liminality", "Communitas",
      "Dominant symbols", "Wink vs twitch", "Balinese cockfight",
      "Interpretation of Cultures", "Ritual Process",
      "Kinship as symbols not biology", "Culture as text", "Forest of Symbols",
    ],
  },
  {
    id: "cognitive",
    name: "Cognitive Theories",
    shortName: "Cognitive",
    emoji: "💭",
    color: "#B8D4E3",
    order: 11,
    thinkers: ["Stephen Tyler", "Conklin"],
    keywords: [
      "Ethnoscience", "Folk taxonomy", "Componential analysis", "Cognitive maps",
      "Emic categories", "Hanunóo color categories", "Culture as mental rules",
      "Ethno-botany", "Perception is cultural", "Semantic domains",
    ],
  },
  {
    id: "postmodernism",
    name: "Post-Modernism",
    shortName: "Post-Modernism",
    emoji: "🪞",
    color: "#F4A4A4",
    order: 12,
    thinkers: ["Clifford", "Marcus"],
    keywords: [
      "Reflexivity", "Writing Culture", "Polyvocality", "Representation crisis",
      "Deconstruction", "Power/knowledge", "Foucault's influence",
      "Orientalism (Said)", "Ethnography as literature", "Multiple voices",
      "Colonial critique", "Experimental ethnography",
    ],
  },
];

const ALL_CONFUSABLE_PAIRS = [
  { question: "Function serves individual biological needs", correct: "Functionalism", wrong: "Structural-Functionalism", explanation: "Malinowski's Functionalism links culture to biological needs. Radcliffe-Brown's Structural-Functionalism focuses on maintaining social structure.", theories: ["functionalism", "structural-functionalism"] },
  { question: "Function maintains the social structure as a whole", correct: "Structural-Functionalism", wrong: "Functionalism", explanation: "Radcliffe-Brown saw function as contribution to social order. Malinowski saw it as satisfying individual needs.", theories: ["functionalism", "structural-functionalism"] },
  { question: "Etic (outsider) perspective is primary", correct: "Cultural Materialism", wrong: "Cognitive Theories", explanation: "Harris prioritized Etic (observer's) view. Cognitive theorists prioritized Emic (insider's) categories.", theories: ["cultural-materialism", "cognitive"] },
  { question: "Emic (insider) categories are the focus", correct: "Cognitive Theories", wrong: "Cultural Materialism", explanation: "Cognitive anthropologists discover how people themselves classify the world. Harris focused on what people DO, not what they SAY.", theories: ["cognitive", "cultural-materialism"] },
  { question: "Culture spreads from one centre (Egypt) to all others", correct: "Diffusionism (British)", wrong: "Diffusionism (German)", explanation: "British school (Smith & Perry) was extreme — Egypt as sole origin. German school accepted multiple centres (Kulturkreise).", theories: ["diffusionism"] },
  { question: "Culture develops through multiple independent paths", correct: "Neo-Evolutionism", wrong: "Classical Evolutionism", explanation: "Steward's multilinear evolution ≠ Tylor/Morgan's unilinear evolution. Neo-Evolutionists accepted multiple pathways.", theories: ["neo-evolutionism", "classical-evolution"] },
  { question: "All societies pass through the same fixed stages", correct: "Classical Evolutionism", wrong: "Neo-Evolutionism", explanation: "Classical Evolutionists believed in unilinear progression. Neo-Evolutionists rejected this for multilinear paths.", theories: ["classical-evolution", "neo-evolutionism"] },
  { question: "Culture is a 'web of significance' requiring interpretation", correct: "Symbolic & Interpretive", wrong: "Structuralism", explanation: "Geertz's interpretive approach focuses on meaning. Lévi-Strauss's structuralism focuses on deep mental structures.", theories: ["symbolic-interpretive", "structuralism"] },
  { question: "Universal structures of the mind underlie all cultures", correct: "Structuralism", wrong: "Symbolic & Interpretive", explanation: "Lévi-Strauss sought universal binary structures in the mind. Geertz focused on particular meanings within cultures.", theories: ["structuralism", "symbolic-interpretive"] },
  { question: "Basic Personality Structure shaped by primary institutions", correct: "Kardiner", wrong: "Cora Du Bois", explanation: "Kardiner proposed Basic Personality. Du Bois critiqued it and proposed Modal Personality instead.", theories: ["culture-personality"] },
  { question: "Modal Personality — most frequent personality type in a culture", correct: "Cora Du Bois", wrong: "Kardiner", explanation: "Du Bois replaced 'Basic' with 'Modal' — acknowledging individual variation within cultures.", theories: ["culture-personality"] },
  { question: "Apollonian vs Dionysian cultural configurations", correct: "Benedict", wrong: "Mead", explanation: "Benedict described cultural patterns/configurations. Mead focused on gender roles and adolescence.", theories: ["culture-personality"] },
  { question: "Gender roles are culturally determined, not biological", correct: "Mead", wrong: "Benedict", explanation: "Mead's Sex and Temperament studied three New Guinea tribes to show gender is cultural. Benedict focused on cultural configurations.", theories: ["culture-personality"] },
  { question: "Studied the Kula Ring ceremonial exchange", correct: "Malinowski", wrong: "Radcliffe-Brown", explanation: "Malinowski studied the Kula Ring in Trobriand Islands. Radcliffe-Brown studied joking/avoidance relationships.", theories: ["functionalism", "structural-functionalism"] },
  { question: "Infrastructure determines Structure and Superstructure", correct: "Cultural Materialism", wrong: "Structuralism", explanation: "Harris's infrastructure = material base. Lévi-Strauss's structure = deep mental patterns. Very different meanings of 'structure'.", theories: ["cultural-materialism", "structuralism"] },
  { question: "Ethnography is a literary construction, not objective truth", correct: "Post-Modernism", wrong: "Symbolic & Interpretive", explanation: "Post-modernists questioned ethnographic authority itself. Geertz still believed interpretation could be rigorous.", theories: ["postmodernism", "symbolic-interpretive"] },
  { question: "Kinship is about symbols (blood & law), not biology", correct: "Schneider", wrong: "Lévi-Strauss", explanation: "Schneider deconstructed kinship as symbolic. Lévi-Strauss analyzed kinship as exchange systems with deep structures.", theories: ["symbolic-interpretive", "structuralism"] },
  { question: "Societies oscillate between gumsa and gumlao models", correct: "Edmund Leach", wrong: "Lévi-Strauss", explanation: "Leach studied Kachin political oscillation. Lévi-Strauss focused on universal binary oppositions in myths.", theories: ["structuralism"] },
];

// ─── UTILITIES ──────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pickRandom(arr, n) { return shuffle(arr).slice(0, n); }

// ─── QUESTION GENERATORS ────────────────────────────────────────────────────
function generateTheoryToKeywords(difficulty, pool) {
  const theory = pool[Math.floor(Math.random() * pool.length)];
  const cc = difficulty === "easy" ? 3 : difficulty === "medium" ? 4 : 5;
  const dc = difficulty === "easy" ? 3 : difficulty === "medium" ? 5 : 7;
  const correctKws = pickRandom(theory.keywords, Math.min(cc, theory.keywords.length));
  const others = pool.filter((t) => t.id !== theory.id);
  const allOther = (others.length > 0 ? others : THEORIES.filter((t) => t.id !== theory.id)).flatMap((t) => t.keywords);
  const distractors = pickRandom(allOther, Math.min(dc, allOther.length));
  return {
    type: "theory-to-keywords", prompt: "Select ALL keywords for", subject: theory.name,
    emoji: theory.emoji, color: theory.color,
    options: shuffle([...correctKws.map((k) => ({ text: k, correct: true })), ...distractors.map((k) => ({ text: k, correct: false }))]),
    correctCount: correctKws.length,
  };
}

function generateKeywordToTheory(pool) {
  const theory = pool[Math.floor(Math.random() * pool.length)];
  const keyword = theory.keywords[Math.floor(Math.random() * theory.keywords.length)];
  const wp = pool.filter((t) => t.id !== theory.id);
  const wrong = pickRandom(wp.length >= 3 ? wp : THEORIES.filter((t) => t.id !== theory.id), 3);
  return {
    type: "keyword-to-theory", prompt: "Which theory does this keyword belong to?", subject: keyword, color: theory.color,
    options: shuffle([
      { text: theory.name, emoji: theory.emoji, correct: true, color: theory.color },
      ...wrong.map((t) => ({ text: t.name, emoji: t.emoji, correct: false, color: t.color })),
    ]),
  };
}

function generateConfusablePair(activeIds) {
  const avail = ALL_CONFUSABLE_PAIRS.filter((p) => p.theories.every((t) => activeIds.includes(t)));
  if (!avail.length) return null;
  const pair = avail[Math.floor(Math.random() * avail.length)];
  return {
    type: "confusable", prompt: pair.question, subject: "⚡ Confusable Pair", color: "#FF6B6B",
    options: shuffle([{ text: pair.correct, correct: true }, { text: pair.wrong, correct: false }]),
    explanation: pair.explanation,
  };
}

function generateQuestion(mode, difficulty, activeIds) {
  const pool = THEORIES.filter((t) => activeIds.includes(t.id));
  if (mode === "theory-to-keywords") return generateTheoryToKeywords(difficulty, pool);
  if (mode === "keyword-to-theory") return generateKeywordToTheory(pool);
  if (mode === "confusable") return generateConfusablePair(activeIds) || generateKeywordToTheory(pool);
  const r = Math.random();
  if (r < 0.4) return generateTheoryToKeywords(difficulty, pool);
  if (r < 0.7) return generateKeywordToTheory(pool);
  return generateConfusablePair(activeIds) || generateKeywordToTheory(pool);
}

// ─── THEORY SELECTOR ────────────────────────────────────────────────────────
function TheorySelector({ selected, onChange }) {
  const quicks = [
    { label: "First 3", count: 3, icon: "🌱" },
    { label: "First 6", count: 6, icon: "🌿" },
    { label: "First 9", count: 9, icon: "🌳" },
    { label: "All 12", count: 12, icon: "🏔️" },
  ];
  const handleQuick = (c) => onChange(THEORIES.filter((t) => t.order <= c).map((t) => t.id));
  const toggle = (id) => {
    if (selected.includes(id)) { if (selected.length > 2) onChange(selected.filter((s) => s !== id)); }
    else onChange([...selected, id]);
  };

  return (
    <div style={{ width: "100%", maxWidth: 500 }}>
      <div style={{ fontSize: 12, color: "#6666aa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontWeight: 700 }}>
        Theories to Test <span style={{ color: "#4a4a6a", fontWeight: 400 }}>· min 2</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {quicks.map((q) => {
          const active = selected.length === q.count && THEORIES.filter((t) => t.order <= q.count).every((t) => selected.includes(t.id));
          return (
            <button key={q.count} onClick={() => handleQuick(q.count)}
              style={{ flex: 1, padding: "7px 4px", borderRadius: 8, border: `1.5px solid ${active ? "#7EB5A6" : "#1e1e3a"}`, background: active ? "#7EB5A615" : "#0e0e22", color: active ? "#7EB5A6" : "#6666aa", cursor: "pointer", fontSize: 11, fontWeight: 700, transition: "all 0.15s ease" }}>
              {q.icon} {q.label}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {THEORIES.map((t) => {
          const sel = selected.includes(t.id);
          return (
            <div key={t.id} onClick={() => toggle(t.id)}
              style={{ padding: "6px 10px", borderRadius: 8, border: `1.5px solid ${sel ? t.color : "#1a1a3a"}`, background: sel ? `${t.color}15` : "#0a0a1e", color: sel ? t.color : "#555", cursor: sel && selected.length <= 2 ? "not-allowed" : "pointer", fontSize: 11, fontWeight: 600, transition: "all 0.15s ease", opacity: sel ? 1 : 0.55, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 12 }}>{t.emoji}</span>
              <span>{t.shortName}</span>
              {sel && <span style={{ fontSize: 9 }}>✓</span>}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 10, color: "#4a4a6a", marginTop: 6 }}>
        {selected.length}/12 selected · Use quick-select buttons as you progress through the syllabus
      </div>
    </div>
  );
}

// ─── START SCREEN ───────────────────────────────────────────────────────────
function StartScreen({ onStart }) {
  const [mode, setMode] = useState("mixed");
  const [difficulty, setDifficulty] = useState("medium");
  const [timed, setTimed] = useState(false);
  const [sel, setSel] = useState(THEORIES.slice(0, 3).map((t) => t.id));

  const modes = [
    { id: "theory-to-keywords", label: "Theory → Keywords", icon: "📚", desc: "See theory, pick keywords" },
    { id: "keyword-to-theory", label: "Keyword → Theory", icon: "🔄", desc: "See keyword, pick theory" },
    { id: "confusable", label: "Confusable Pairs", icon: "⚡", desc: "Commonly confused terms" },
    { id: "mixed", label: "All Mixed", icon: "🎲", desc: "Random mix of all" },
  ];
  const diffs = [
    { id: "easy", label: "Easy", color: "#B5D99C" },
    { id: "medium", label: "Medium", color: "#FFD97D" },
    { id: "hard", label: "Hard", color: "#F4A4A4" },
  ];
  const confCount = ALL_CONFUSABLE_PAIRS.filter((p) => p.theories.every((t) => sel.includes(t))).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, padding: "12px 0" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 44, marginBottom: 6 }}>🎯</div>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 26, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #D4A574, #A8D8EA, #F4A4A4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Keyword Blitz
        </h1>
        <div style={{ color: "#8888aa", fontSize: 11, marginTop: 4 }}>Anthropological Theories · Brute-Force Memory</div>
      </div>

      <TheorySelector selected={sel} onChange={setSel} />

      <div style={{ width: "100%", maxWidth: 500 }}>
        <div style={{ fontSize: 12, color: "#6666aa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontWeight: 700 }}>Game Mode</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
          {modes.map((m) => {
            const dis = m.id === "confusable" && confCount === 0;
            return (
              <div key={m.id} onClick={() => !dis && setMode(m.id)}
                style={{ padding: "12px", borderRadius: 11, border: `2px solid ${mode === m.id ? "#7EB5A6" : "#1e1e3a"}`, background: mode === m.id ? "#7EB5A612" : "#0e0e22", cursor: dis ? "not-allowed" : "pointer", opacity: dis ? 0.3 : 1, transition: "all 0.2s ease" }}>
                <div style={{ fontSize: 18, marginBottom: 3 }}>{m.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: mode === m.id ? "#7EB5A6" : "#ccc" }}>{m.label}</div>
                <div style={{ fontSize: 10, color: "#5555aa", marginTop: 2 }}>{dis ? "Need more theories" : m.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: 500 }}>
        <div style={{ fontSize: 12, color: "#6666aa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontWeight: 700 }}>Difficulty</div>
        <div style={{ display: "flex", gap: 7 }}>
          {diffs.map((d) => (
            <div key={d.id} onClick={() => setDifficulty(d.id)}
              style={{ flex: 1, padding: "11px", borderRadius: 11, border: `2px solid ${difficulty === d.id ? d.color : "#1e1e3a"}`, background: difficulty === d.id ? `${d.color}12` : "#0e0e22", cursor: "pointer", textAlign: "center", transition: "all 0.2s ease" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: difficulty === d.id ? d.color : "#ccc" }}>{d.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: 500 }}>
        <div onClick={() => setTimed(!timed)}
          style={{ padding: "12px 16px", borderRadius: 11, border: `2px solid ${timed ? "#FFD97D" : "#1e1e3a"}`, background: timed ? "#FFD97D10" : "#0e0e22", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s ease" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: timed ? "#FFD97D" : "#ccc" }}>⏱️ Timed Mode</div>
            <div style={{ fontSize: 10, color: "#5555aa", marginTop: 1 }}>12 sec/question · Exam pressure</div>
          </div>
          <div style={{ width: 40, height: 22, borderRadius: 11, background: timed ? "#FFD97D" : "#2a2a4a", position: "relative", transition: "background 0.2s ease", flexShrink: 0 }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: timed ? 21 : 3, transition: "left 0.2s ease" }} />
          </div>
        </div>
      </div>

      <button onClick={() => onStart(mode, difficulty, timed, sel)} disabled={sel.length < 2}
        style={{ padding: "13px 52px", borderRadius: 13, border: "none", background: sel.length >= 2 ? "linear-gradient(135deg, #7EB5A6, #A8D8EA)" : "#1a1a3a", color: sel.length >= 2 ? "#0a0a1a" : "#555", fontSize: 16, fontWeight: 800, cursor: sel.length >= 2 ? "pointer" : "default", fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: "0.04em" }}>
        START GAME
      </button>
    </div>
  );
}

// ─── GAME SCREEN ────────────────────────────────────────────────────────────
function GameScreen({ mode, difficulty, timed, activeTheories, onEnd }) {
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [qNum, setQNum] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(12);
  const [showExp, setShowExp] = useState(false);
  const timerRef = useRef(null);
  const doneRef = useRef(false);

  const doSubmit = useCallback((sel) => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    setSubmitted(true);
    setQuestion((q) => {
      if (!q) return q;
      let ok = false;
      if (q.type === "theory-to-keywords") {
        const ci = q.options.map((o, i) => o.correct ? i : -1).filter((i) => i !== -1);
        ok = sel.filter((i) => q.options[i].correct).length === ci.length && sel.filter((i) => !q.options[i].correct).length === 0;
      } else {
        ok = sel.length === 1 && q.options[sel[0]].correct;
      }
      if (ok) {
        const pts = q.type === "theory-to-keywords" ? 20 : q.type === "confusable" ? 15 : 10;
        const dm = difficulty === "easy" ? 1 : difficulty === "medium" ? 1.5 : 2;
        setScore((s) => s + Math.round(pts * dm * (timed ? 1.3 : 1)));
        setStreak((s) => { const n = s + 1; setBestStreak((b) => Math.max(b, n)); return n; });
        setTotalCorrect((c) => c + 1);
      } else { setStreak(0); }
      return q;
    });
  }, [difficulty, timed]);

  const next = useCallback(() => {
    doneRef.current = false;
    setQuestion(generateQuestion(mode, difficulty, activeTheories));
    setSelected([]); setSubmitted(false); setShowExp(false); setTimeLeft(12);
    setQNum((n) => n + 1);
  }, [mode, difficulty, activeTheories]);

  useEffect(() => { next(); }, [next]);

  useEffect(() => {
    if (timed && !submitted && question) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => { if (t <= 1) { clearInterval(timerRef.current); doSubmit([]); return 0; } return t - 1; });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [timed, submitted, question, qNum, doSubmit]);

  const handleSel = (idx) => {
    if (submitted) return;
    if (question.type === "theory-to-keywords") {
      setSelected((p) => p.includes(idx) ? p.filter((i) => i !== idx) : [...p, idx]);
    } else {
      setSelected([idx]);
      setTimeout(() => doSubmit([idx]), 150);
    }
  };

  if (!question) return null;

  const ws = (idx) => selected.includes(idx);
  const optStyle = (idx) => {
    const o = question.options[idx];
    const b = { padding: question.type === "theory-to-keywords" ? "10px 14px" : "13px 16px", borderRadius: 10, border: "2px solid", cursor: submitted ? "default" : "pointer", transition: "all 0.15s ease", fontSize: 13, fontWeight: 600, textAlign: question.type === "theory-to-keywords" ? "left" : "center", lineHeight: 1.5 };
    if (!submitted) return { ...b, borderColor: ws(idx) ? question.color || "#7EB5A6" : "#1e1e3a", background: ws(idx) ? `${question.color || "#7EB5A6"}15` : "#0e0e22", color: ws(idx) ? question.color || "#7EB5A6" : "#ccc" };
    if (o.correct && ws(idx)) return { ...b, borderColor: "#4CAF50", background: "#4CAF5018", color: "#4CAF50" };
    if (o.correct) return { ...b, borderColor: "#4CAF5060", background: "#4CAF5010", color: "#4CAF50aa" };
    if (ws(idx)) return { ...b, borderColor: "#F44336", background: "#F4433618", color: "#F44336" };
    return { ...b, borderColor: "#1e1e3a", background: "#0e0e22", color: "#555" };
  };

  const wasOk = submitted && (() => {
    if (question.type === "theory-to-keywords") {
      const ci = question.options.map((o, i) => o.correct ? i : -1).filter((i) => i !== -1);
      return selected.filter((i) => question.options[i].correct).length === ci.length && selected.filter((i) => !question.options[i].correct).length === 0;
    }
    return selected.length === 1 && question.options[selected[0]].correct;
  })();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1a1a3a" }}>
        <div style={{ display: "flex", gap: 14 }}>
          {[{ l: "Score", v: score, c: "#FFD97D" }, { l: "Streak", v: `${streak}🔥`, c: "#F4A4A4" }, { l: "Best", v: bestStreak, c: "#B5D99C" }].map((s) => (
            <div key={s.l}><div style={{ fontSize: 9, color: "#5555aa", textTransform: "uppercase", letterSpacing: 1 }}>{s.l}</div><div style={{ fontSize: 17, fontWeight: 800, color: s.c, fontFamily: "'JetBrains Mono', monospace" }}>{s.v}</div></div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#5555aa" }}>Q{qNum}</span>
          <button onClick={() => onEnd(score, bestStreak, totalCorrect, qNum)} style={{ padding: "5px 12px", borderRadius: 6, border: "1px solid #2a2a4a", background: "transparent", color: "#5555aa", cursor: "pointer", fontSize: 10 }}>End</button>
        </div>
      </div>

      {timed && <div style={{ width: "100%", height: 4, background: "#1a1a3a", borderRadius: 2, overflow: "hidden" }}><div style={{ width: `${(timeLeft / 12) * 100}%`, height: "100%", background: timeLeft <= 3 ? "#F44336" : timeLeft <= 6 ? "#FFD97D" : "#4CAF50", borderRadius: 2, transition: "width 1s linear" }} /></div>}

      <div style={{ background: "#0e0e25", borderRadius: 13, padding: "22px 18px", border: `1px solid ${question.color}30`, textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#5555aa", textTransform: "uppercase", letterSpacing: 2, marginBottom: 5 }}>
          {question.type === "theory-to-keywords" ? "Theory → Keywords" : question.type === "keyword-to-theory" ? "Keyword → Theory" : "Confusable Pair"}
        </div>
        <div style={{ fontSize: 12, color: "#999", marginBottom: 8 }}>{question.prompt}</div>
        <div style={{ fontSize: question.type === "confusable" ? 15 : 20, fontWeight: 800, color: question.color, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1.4 }}>
          {question.emoji && <span style={{ marginRight: 6 }}>{question.emoji}</span>}{question.subject}
        </div>
        {question.type === "theory-to-keywords" && <div style={{ fontSize: 10, color: "#5555aa", marginTop: 5 }}>Select {question.correctCount} correct keywords</div>}
      </div>

      <div style={{ display: question.type === "theory-to-keywords" ? "grid" : "flex", gridTemplateColumns: "1fr 1fr", flexDirection: question.type !== "theory-to-keywords" ? "column" : undefined, gap: 6 }}>
        {question.options.map((opt, idx) => (
          <div key={idx} onClick={() => handleSel(idx)} style={optStyle(idx)}>
            {question.type === "theory-to-keywords" && <span style={{ marginRight: 6, fontSize: 10 }}>{submitted ? (opt.correct ? "✓" : ws(idx) ? "✗" : "·") : ws(idx) ? "◉" : "○"}</span>}
            {opt.emoji && <span style={{ marginRight: 6 }}>{opt.emoji}</span>}
            {opt.text}
          </div>
        ))}
      </div>

      {question.type === "theory-to-keywords" && !submitted && (
        <button onClick={() => doSubmit(selected)} disabled={!selected.length}
          style={{ padding: "11px", borderRadius: 10, border: "none", background: selected.length ? "linear-gradient(135deg, #7EB5A6, #A8D8EA)" : "#1a1a3a", color: selected.length ? "#0a0a1a" : "#555", fontSize: 14, fontWeight: 700, cursor: selected.length ? "pointer" : "default" }}>
          Submit ({selected.length} selected)
        </button>
      )}

      {submitted && (
        <div style={{ background: wasOk ? "#4CAF5012" : "#F4433612", border: `1px solid ${wasOk ? "#4CAF5040" : "#F4433640"}`, borderRadius: 12, padding: "16px 18px", textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 4 }}>{wasOk ? "🎉" : "😬"}</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: wasOk ? "#4CAF50" : "#F44336", fontFamily: "'Playfair Display', Georgia, serif" }}>
            {wasOk ? (streak > 3 ? `ON FIRE! ${streak} streak!` : "Correct!") : "Not quite!"}
          </div>
          {question.type === "confusable" && (
            <div style={{ marginTop: 8 }}>
              <div onClick={() => setShowExp(!showExp)} style={{ fontSize: 11, color: "#7EB5A6", cursor: "pointer", textDecoration: "underline" }}>{showExp ? "Hide" : "Show"} explanation</div>
              {showExp && <div style={{ fontSize: 11, color: "#ccc", marginTop: 6, lineHeight: 1.6, textAlign: "left", background: "#0a0a1a", padding: 10, borderRadius: 8 }}>{question.explanation}</div>}
            </div>
          )}
          <button onClick={next} style={{ marginTop: 12, padding: "10px 32px", borderRadius: 9, border: "none", background: "linear-gradient(135deg, #7EB5A6, #A8D8EA)", color: "#0a0a1a", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

// ─── RESULT SCREEN ──────────────────────────────────────────────────────────
function ResultScreen({ score, bestStreak, totalCorrect, totalQuestions, onRestart }) {
  const acc = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, padding: "32px 0" }}>
      <div style={{ fontSize: 52 }}>🏁</div>
      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 800, margin: 0, color: "#eee" }}>Game Over!</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%", maxWidth: 320 }}>
        {[
          { l: "Score", v: score, c: "#FFD97D", i: "⭐" },
          { l: "Best Streak", v: bestStreak, c: "#F4A4A4", i: "🔥" },
          { l: "Correct", v: `${totalCorrect}/${totalQuestions}`, c: "#4CAF50", i: "✓" },
          { l: "Accuracy", v: `${acc}%`, c: "#A8D8EA", i: "🎯" },
        ].map((s) => (
          <div key={s.l} style={{ background: "#0e0e25", borderRadius: 12, padding: "16px", textAlign: "center", border: `1px solid ${s.c}25` }}>
            <div style={{ fontSize: 20, marginBottom: 3 }}>{s.i}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.c, fontFamily: "'JetBrains Mono', monospace" }}>{s.v}</div>
            <div style={{ fontSize: 9, color: "#5555aa", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", color: "#999", fontSize: 12, lineHeight: 1.7, maxWidth: 360 }}>
        {acc >= 80 ? "Excellent! Keywords are locking in. Keep drilling." : acc >= 50 ? "Good progress! Focus on theories you missed." : "Each round strengthens associations. Play again!"}
      </div>
      <button onClick={onRestart} style={{ padding: "13px 40px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #7EB5A6, #A8D8EA)", color: "#0a0a1a", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Playfair Display', Georgia, serif" }}>
        PLAY AGAIN
      </button>
    </div>
  );
}

// ─── APP ────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("start");
  const [cfg, setCfg] = useState({});
  const [res, setRes] = useState({});

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a1a", color: "#eee", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "18px 14px" }}>
        <div style={{ textAlign: "center", marginBottom: 4 }}>
          <div style={{ fontSize: 9, letterSpacing: 3, color: "#3a3a5a", textTransform: "uppercase" }}>UPSC Anthropology · Paper I · Topic 6</div>
        </div>
        {screen === "start" && <StartScreen onStart={(m, d, t, a) => { setCfg({ mode: m, difficulty: d, timed: t, activeTheories: a }); setScreen("game"); }} />}
        {screen === "game" && <GameScreen mode={cfg.mode} difficulty={cfg.difficulty} timed={cfg.timed} activeTheories={cfg.activeTheories} onEnd={(s, b, c, q) => { setRes({ score: s, bestStreak: b, totalCorrect: c, totalQuestions: q }); setScreen("result"); }} />}
        {screen === "result" && <ResultScreen score={res.score} bestStreak={res.bestStreak} totalCorrect={res.totalCorrect} totalQuestions={res.totalQuestions} onRestart={() => setScreen("start")} />}
      </div>
    </div>
  );
}
