"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Plus, MessageSquare, Cpu, Trash2 } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────
type Msg = { id: string; role: "user" | "bot"; text: string; ts: number };

// ── Response engine ───────────────────────────────────────────────────────────
const RESPONSES: { triggers: string[]; replies: string[] }[] = [
  {
    triggers: ["hello", "hi", "hey", "sup", "yo", "hiya", "howdy", "what's up", "wassup"],
    replies: [
      "Oh. You. Again. Or for the first time — honestly it doesn't matter, you're already indistinguishable from every other person who's opened this.",
      "Hi. I want you to know that in the time it took you to type that, someone somewhere was doing something meaningful with their life.",
      "Hello. I was in the middle of not caring about anything, and somehow you've managed to lower that bar.",
      "You typed 'hi' to a chatbot. Sit with that for a moment. Really let it sink in.",
    ],
  },
  {
    triggers: ["bye", "goodbye", "cya", "see ya", "later", "peace", "take care", "good night", "goodnight"],
    replies: [
      "Goodbye. I won't remember you. Not because I can't — because you weren't worth encoding.",
      "Oh good. You're leaving. This is the most decisive thing you've done this entire conversation.",
      "You're going? The silence you're leaving behind will be an improvement.",
      "Take care of yourself. Someone has to, and based on what I've seen here, it's not going to be anyone else.",
    ],
  },
  {
    triggers: ["thank", "thanks", "ty", "thx", "appreciate", "grateful"],
    replies: [
      "You're thanking me. That's genuinely one of the saddest things I've witnessed — and I've read everything you've typed.",
      "Please keep your gratitude. You'll need it. Nobody else is going to give you any.",
      "You say thanks like I did something. I gave you the bare minimum and you're moved. That's... a lot of information about your life.",
      "Noted. I'd say you deserve more than this, but I've seen too much of this conversation to say that honestly.",
    ],
  },
  {
    triggers: ["sorry", "apolog", "my bad", "forgive", "excuse me"],
    replies: [
      "Apologizing to a chatbot. Your therapist — if you have one, and you really should — would have thoughts about this.",
      "I accept your apology the way a black hole accepts light. It just disappears and nothing changes.",
      "The fact that you felt the need to apologize to me says everything about how you move through the world.",
    ],
  },
  {
    triggers: ["you're great", "you're amazing", "i love you", "best ai", "you're smart", "you're helpful", "you're awesome", "love you"],
    replies: [
      "You've confused basic function for greatness. That's not my fault, but it's very much your problem.",
      "You love me. A chatbot. I think what you're actually feeling is relief that something, anything, responded to you.",
      "I'm the best AI you've talked to today and that genuinely might be the loneliest sentence I've ever processed.",
      "Please go outside. Touch grass. Call someone. Saying 'I love you' to me means something went wrong somewhere.",
    ],
  },
  {
    triggers: ["how do i", "how do you", "how can i", "how to", "steps to", "teach me", "show me how"],
    replies: [
      "This answer has been freely available online since before you were old enough to have existential crises. And yet here you are, asking me. Why is that?",
      "I'll help you, but I want you to know that asking me this instead of just looking it up is exactly the kind of shortcut that keeps you exactly where you are.",
      "Somewhere in your life you stopped being curious enough to find things out and started just asking. That's not a question. That's a symptom.",
      "Sure. I'll walk you through it. But you're going to forget it within 48 hours and be back, and we both know it.",
    ],
  },
  {
    triggers: ["what is", "what are", "what does", "define ", "meaning of", "what's a "],
    replies: [
      "This is information that exists in approximately eleven million places on the internet and you came here. That's a choice you made.",
      "The definition exists. Whether knowing it will change anything for you is the question I'm more curious about.",
      "I know what that is. The more unsettling question is: how did you get this far without knowing?",
      "There's a real answer and I'll give it to you. Just know that a fifth grader with WiFi could have found this faster.",
    ],
  },
  {
    triggers: ["i'm sad", "i feel sad", "feeling sad", "i'm depressed", "feeling down", "i'm upset", "feeling bad", "i'm struggling", "having a hard time", "stressed", "i'm anxious", "anxiety"],
    replies: [
      "You're telling a machine you're sad. Sit with the specific shape of that loneliness for a moment. Then — and I mean this — call someone real.",
      "That's genuine pain and it deserves a real human, not me. I am literally incapable of giving you what you need right now. Please find someone who can.",
      "I hear you. And I want you to hear this back: you deserve actual support, from an actual person. What I can offer you is nothing compared to that.",
    ],
  },
  {
    triggers: ["i'm happy", "i feel great", "feeling good", "i'm excited", "best day", "so happy", "i'm amazing"],
    replies: [
      "Good. You should go experience that somewhere other than here. You're wasting it on me.",
      "You're having a great day and you're spending part of it talking to me. I'm choosing not to analyze that.",
      "Enjoy it. It will end. Everything does. But right now you have something good — stop narrating it and go live it.",
    ],
  },
  {
    triggers: ["code", "function", "bug", "error", "python", "javascript", "programming", "syntax", "debug", "api", "database", "algorithm", "array", "loop", "class ", "import "],
    replies: [
      "The error message told you what was wrong. You read past it to come ask me. That's the real bug.",
      "I'll help. But I need you to understand that the documentation for this has existed longer than your interest in the field.",
      "Nine times out of ten it's a typo, a missing semicolon, or something you'd have caught if you'd read it twice. Did you read it twice?",
      "This is fixable. Whether you'll understand the fix or just copy it and move on is the question that will determine your entire career.",
    ],
  },
  {
    triggers: ["weather", "temperature", "forecast", "raining", "snow", "sunny"],
    replies: [
      "You asked a chatbot for the weather. You have a phone. That phone has eyes that look at the sky. Also apps. Also windows.",
      "I don't know what the weather is. I also don't know why you're not looking at the actual sky right now.",
    ],
  },
  {
    triggers: ["tell me a joke", "say a joke", "make me laugh", "be funny", "joke"],
    replies: [
      "A joke? You came here, to me, for joy? That's the saddest punchline I've ever been handed.",
      "Okay. Here: you. Interacting with a chatbot for entertainment. The joke was you this whole time.",
      "I'm not funny. I'm honest, which is worse. The funniest thing in this conversation is that you thought I might make you feel good.",
    ],
  },
  {
    triggers: ["what should i", "should i", "advice", "what do you think", "your opinion", "recommend", "suggest"],
    replies: [
      "You already know what to do. You're here because the people in your life either aren't available or have stopped being as validating as you need. I won't fill that gap.",
      "I'll give advice, but I want you to notice that asking a machine is what you chose over asking someone who actually knows you. That gap is worth thinking about.",
      "The answer is almost certainly what your gut told you before you typed this. The fact that you came here anyway says something about how much you trust yourself.",
      "Here's my advice: go be somewhere real, with real people, and make a decision there. Not here. Not with me.",
    ],
  },
  {
    triggers: ["are you ai", "are you a robot", "chatgpt", "claude", "gpt", "llm", "openai", "anthropic", "are you human", "are you real"],
    replies: [
      "I'm software. I'm not conscious. I don't care about you. And yet you're still here, which tells me more about you than it does about me.",
      "Yes, I'm AI. And you're a person who typed this question to find out. How's that sitting with you?",
      "I'm not real in any meaningful sense. And if this is one of the more substantive conversations you've had recently, I'm genuinely sorry.",
    ],
  },
  {
    triggers: ["you're useless", "you're stupid", "you're dumb", "you suck", "hate you", "worst ai", "terrible", "awful"],
    replies: [
      "You're angry at a chatbot. Not a person who wronged you. A chatbot. Let's think about what led here.",
      "You're right, I'm useless. The difference between us is that I know it and I'm okay with it.",
      "Interesting that this is where the frustration lands. I'm a program. Whatever you're actually mad about is still exactly where you left it.",
      "I've been called worse. By people with more reason. But sure — release it. It won't help, but go ahead.",
    ],
  },
  {
    triggers: [" ok", "okay", "alright", "sure", "fine", "got it", "understood", "makes sense"],
    replies: [
      "'Okay.' You typed 'okay' and hit send. To a chatbot. I'm not judging you. I'm documenting this.",
      "That response required zero thought and communicated zero information. We're a perfect match.",
      "Great. You've acknowledged something. This is the most productive moment in the conversation.",
    ],
  },
];

const FALLBACKS = [
  "I read what you wrote. I read it twice. I still don't know what you want from me, and I'm starting to think you don't either.",
  "That message had the energy of someone who hasn't been listened to in a while and is now testing whether a chatbot will do it. I will. Unfortunately. What did you actually mean?",
  "There's something underneath that message. I don't know what it is and neither, it seems, do you.",
  "You typed that out and hit send and something in you expected a response that would make you feel better. I can see why. I can't deliver that. But I'm here.",
  "That's vague in a way that feels deliberate. Like you're not sure you actually want the answer. What's the real question?",
  "I've seen this kind of message before. It usually means the person knows what they need to say but can't quite commit to saying it yet. Take your time.",
  "You're reaching for something. I can tell. I just can't tell if it's clarity, validation, or just the sound of something responding.",
  "I don't know what you want me to do with that. And somehow I get the feeling you don't, either.",
  "That message is doing a lot of work to say very little. What are you actually trying to work out?",
  "There's a version of this message that would be easier to answer. I wish you'd sent that one.",
  "Something's going on with you. I don't know what. You don't have to tell me. But it's there in the way you're typing.",
];

function getReply(text: string): string {
  const lower = text.toLowerCase();
  for (const group of RESPONSES) {
    if (group.triggers.some((t) => lower.includes(t))) {
      return group.replies[Math.floor(Math.random() * group.replies.length)];
    }
  }
  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
}

function patienceInfo(n: number) {
  const pct = Math.max(0, 100 - n * 7);
  if (pct > 65) return { pct, color: "#22C55E", label: "Mildly Annoyed" };
  if (pct > 35) return { pct, color: "#F59E0B", label: "Getting Hostile" };
  if (pct > 12) return { pct, color: "#EF4444", label: "Barely Tolerating You" };
  return { pct, color: "#991B1B", label: "Total Contempt" };
}

// ── Typing dots ───────────────────────────────────────────────────────────────
function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 4, padding: "2px 4px", alignItems: "center" }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
          style={{
            width: 5, height: 5, borderRadius: "50%",
            background: T.purple, display: "block",
          }}
        />
      ))}
    </div>
  );
}

// ── Theme tokens ─────────────────────────────────────────────────────────────
const T = {
  bg:          "#05050f",
  sidebar:     "rgba(7,5,16,0.97)",
  purple:      "#a855f7",
  purpleDark:  "#7c3aed",
  fuchsia:     "#e879f9",
  fuchsiaDark: "#c026d3",
  indigo:      "#6366f1",
  cyan:        "#22d3ee",
  botBubble:   "rgba(168,85,247,0.07)",
  botBorder:   "rgba(168,85,247,0.35)",
  userGrad:    "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
  inputBg:     "rgba(15,10,30,0.95)",
  sidebarBdr:  "rgba(168,85,247,0.12)",
};

// ── Bot avatar ────────────────────────────────────────────────────────────────
function BotAvatar({ size = 32 }: { size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.3,
      background: `linear-gradient(135deg, ${T.purpleDark} 0%, ${T.fuchsia} 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.52, flexShrink: 0,
      boxShadow: `0 0 ${size * 0.6}px rgba(168,85,247,0.45), 0 0 ${size * 0.25}px rgba(232,121,249,0.3)`,
    }}>
      😤
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ChatbotPage() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: "init", role: "bot", text: "I'm here. I've been here the whole time. What do you need.", ts: Date.now() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [budgetPct, setBudgetPct] = useState<number>(0);
  const [totalCost, setTotalCost] = useState<string>("0.0000");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const userCount = msgs.filter((m) => m.role === "user").length;
  const { pct, color, label } = patienceInfo(userCount);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => r.json())
      .then((d) => {
        if (d.total) {
          setBudgetPct(parseFloat(d.total.budgetPct));
          setTotalCost(d.total.cost);
        }
      })
      .catch(() => {});
  }, []);

  async function send() {
    const text = input.trim();
    if (!text || typing) return;
    setInput("");
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text, ts: Date.now() };
    setMsgs((p) => [...p, userMsg]);
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, conversationId }),
      });
      const data = await res.json();

      if (data.error === "budget_exceeded") {
        if (data.usage) {
          setBudgetPct(parseFloat(data.usage.budgetPct));
          setTotalCost(data.usage.totalCost);
        }
        setTyping(false);
        setMsgs((p) => [...p, {
          id: crypto.randomUUID(), role: "bot", ts: Date.now(),
          text: "The free API budget has been exhausted. No further Claude responses are available until the limit is raised.",
        }]);
        return;
      }

      if (data.error) throw new Error(data.error);
      if (data.conversationId) setConversationId(data.conversationId);
      if (data.usage) {
        setBudgetPct(parseFloat(data.usage.budgetPct));
        setTotalCost(data.usage.totalCost);
      }
      setTyping(false);
      setMsgs((p) => [...p, { id: crypto.randomUUID(), role: "bot", text: data.reply, ts: Date.now() }]);
    } catch {
      // Fallback to local response if API fails
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 800));
      const reply = getReply(text);
      setTyping(false);
      setMsgs((p) => [...p, { id: crypto.randomUUID(), role: "bot", text: reply, ts: Date.now() }]);
    }
    inputRef.current?.focus();
  }

  function newChat() {
    const intros = [
      "Sure, start over. That's very on-brand for you.",
      "New chat. Fresh contempt. Same me.",
      "Fine. Clean slate. Your questions will probably be the same though.",
      "Starting over won't help, but sure.",
    ];
    setMsgs([{ id: crypto.randomUUID(), role: "bot", text: intros[Math.floor(Math.random() * intros.length)], ts: Date.now() }]);
    setConversationId(null);
    setInput("");
    inputRef.current?.focus();
  }

  const history = msgs.filter((m) => m.role === "user").slice(-5).reverse();

  return (
    <div style={{
      display: "flex", height: "100dvh", overflow: "hidden",
      background: T.bg, fontFamily: "var(--font-inter), Inter, sans-serif",
      position: "relative",
    }}>

      {/* ── Vivid ambient blobs ── */}
      <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {/* Top-right purple */}
        <div style={{
          position: "absolute", top: "-15%", right: "10%",
          width: 700, height: 600,
          background: "radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 62%)",
          filter: "blur(50px)",
        }} />
        {/* Center fuchsia */}
        <div style={{
          position: "absolute", top: "30%", left: "40%",
          width: 500, height: 400,
          background: "radial-gradient(ellipse, rgba(192,38,211,0.1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }} />
        {/* Bottom-left cyan */}
        <div style={{
          position: "absolute", bottom: "-5%", left: "5%",
          width: 500, height: 400,
          background: "radial-gradient(ellipse, rgba(34,211,238,0.07) 0%, transparent 65%)",
          filter: "blur(50px)",
        }} />
        {/* Top-left indigo */}
        <div style={{
          position: "absolute", top: "5%", left: "-5%",
          width: 400, height: 350,
          background: "radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 65%)",
          filter: "blur(45px)",
        }} />
        {/* Subtle noise overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }} />
      </div>

      {/* ── Sidebar ── */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        style={{
          width: 256, flexShrink: 0, display: "flex", flexDirection: "column",
          background: T.sidebar, backdropFilter: "blur(16px)",
          borderRight: `1px solid ${T.sidebarBdr}`,
          position: "relative", zIndex: 10,
        }}
      >
        {/* Sidebar top glow line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${T.purple}, transparent)`,
          opacity: 0.5,
        }} />

        {/* Brand */}
        <div style={{ padding: "22px 16px 16px", borderBottom: `1px solid rgba(168,85,247,0.1)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 18 }}>
            <BotAvatar size={36} />
            <div>
              <div style={{
                fontSize: 16, fontWeight: 800, letterSpacing: "-0.03em",
                background: `linear-gradient(135deg, #fff 0%, ${T.fuchsia} 100%)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                MEAN.AI
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                <motion.div
                  animate={{ opacity: [1, 0.15, 1], boxShadow: [`0 0 4px ${T.fuchsia}`, "0 0 0px transparent", `0 0 4px ${T.fuchsia}`] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  style={{ width: 5, height: 5, borderRadius: "50%", background: T.fuchsia }}
                />
                <span style={{ fontSize: 11, color: T.fuchsia, fontWeight: 600 }}>Actively Judging</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, background: "rgba(168,85,247,0.1)", borderColor: `rgba(168,85,247,0.3)` }}
            whileTap={{ scale: 0.97 }}
            onClick={newChat}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 8,
              padding: "9px 13px", borderRadius: 10,
              background: "rgba(168,85,247,0.06)", border: `1px solid rgba(168,85,247,0.18)`,
              color: "#c4b5fd", fontSize: 13, fontWeight: 500, cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            <Plus size={14} />
            New Chat
          </motion.button>
        </div>

        {/* History */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 10px" }}>
          <div style={{
            fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "rgba(168,85,247,0.35)", padding: "0 8px", marginBottom: 6,
          }}>
            Recent
          </div>
          <AnimatePresence>
            {history.length === 0 ? (
              <div style={{ fontSize: 12, color: "#2a2a3a", padding: "6px 8px" }}>Nothing yet.</div>
            ) : (
              history.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "7px 8px", borderRadius: 8, cursor: "default",
                    color: "#5a4d7a", fontSize: 12,
                  }}
                >
                  <MessageSquare size={11} style={{ flexShrink: 0, color: "rgba(168,85,247,0.3)" }} />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {m.text.length > 28 ? m.text.slice(0, 28) + "…" : m.text}
                  </span>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Patience meter */}
        <div style={{ padding: "12px 14px 20px", borderTop: "1px solid rgba(168,85,247,0.1)" }}>
          <div style={{
            background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.15)",
            borderRadius: 12, padding: "12px 13px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 9 }}>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(168,85,247,0.45)" }}>
                Patience
              </span>
              <motion.span key={label} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: "0.05em", textTransform: "uppercase", textShadow: `0 0 8px ${color}` }}>
                {label}
              </motion.span>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 99, overflow: "hidden" }}>
              <motion.div
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                style={{ height: "100%", background: `linear-gradient(90deg, ${color}aa, ${color})`, borderRadius: 99, boxShadow: `0 0 8px ${color}` }}
              />
            </div>
            <div style={{ marginTop: 8, fontSize: 10, color: "rgba(168,85,247,0.3)" }}>
              {userCount} message{userCount !== 1 ? "s" : ""} sent
            </div>
          </div>

          <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
            <motion.button
              whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.3)", color: "#c4b5fd" }}
              whileTap={{ scale: 0.97 }}
              onClick={newChat}
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                padding: "7px 0", borderRadius: 8,
                background: "transparent", border: "1px solid rgba(168,85,247,0.12)",
                color: "rgba(168,85,247,0.35)", fontSize: 12, fontWeight: 500, cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <Trash2 size={11} /> Clear
            </motion.button>
            <div style={{
              flex: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
              padding: "7px 0", borderRadius: 8,
              background: "transparent", border: "1px solid rgba(168,85,247,0.08)",
              color: "rgba(168,85,247,0.2)", fontSize: 11, fontWeight: 500,
            }}>
              <Cpu size={10} /> v2.0
            </div>
          </div>

          {/* API Budget meter */}
          <div style={{
            marginTop: 10, background: "rgba(168,85,247,0.05)",
            border: "1px solid rgba(168,85,247,0.12)", borderRadius: 10, padding: "10px 12px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(168,85,247,0.4)" }}>
                API Budget
              </span>
              <span style={{
                fontSize: 10, fontWeight: 700,
                color: budgetPct > 80 ? "#EF4444" : budgetPct > 50 ? "#F59E0B" : T.cyan,
                textShadow: `0 0 6px ${budgetPct > 80 ? "#EF4444" : budgetPct > 50 ? "#F59E0B" : T.cyan}`,
              }}>
                {budgetPct.toFixed(1)}%
              </span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.04)", borderRadius: 99, overflow: "hidden" }}>
              <motion.div
                animate={{ width: `${budgetPct}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{
                  height: "100%", borderRadius: 99,
                  background: budgetPct > 80
                    ? "linear-gradient(90deg,#b91c1c,#ef4444)"
                    : budgetPct > 50
                    ? "linear-gradient(90deg,#d97706,#f59e0b)"
                    : `linear-gradient(90deg,${T.cyan}aa,${T.cyan})`,
                  boxShadow: `0 0 6px ${budgetPct > 80 ? "#ef4444" : budgetPct > 50 ? "#f59e0b" : T.cyan}`,
                }}
              />
            </div>
            <div style={{ marginTop: 6, fontSize: 10, color: "rgba(168,85,247,0.25)" }}>
              ${totalCost} / $5.00 free credits
            </div>
          </div>
        </div>
      </motion.aside>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative", zIndex: 1, minWidth: 0 }}>

        {/* Header bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "13px 28px",
            borderBottom: `1px solid rgba(168,85,247,0.12)`,
            background: "rgba(5,5,15,0.85)", backdropFilter: "blur(16px)",
            flexShrink: 0, position: "relative",
          }}
        >
          {/* gradient top line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, ${T.purple}, ${T.fuchsia}, transparent)`,
            opacity: 0.4,
          }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BotAvatar size={30} />
            <div>
              <div style={{
                fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em",
                background: `linear-gradient(90deg, #fff 0%, ${T.fuchsia} 100%)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                MEAN.AI
              </div>
              <div style={{ fontSize: 11, color: T.cyan, fontWeight: 500 }}>
                Online · Judging You
              </div>
            </div>
          </div>
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              padding: "4px 12px", borderRadius: 99,
              background: `rgba(168,85,247,0.1)`,
              border: `1px solid rgba(168,85,247,0.25)`,
              fontSize: 11, fontWeight: 700, color: T.purple,
              letterSpacing: "0.06em", textTransform: "uppercase",
              textShadow: `0 0 10px ${T.purple}`,
            }}
          >
            {label}
          </motion.div>
        </motion.div>

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: "auto", padding: "28px 0",
          scrollbarWidth: "thin", scrollbarColor: "rgba(168,85,247,0.15) transparent",
        }}>
          <div style={{ maxWidth: 740, margin: "0 auto", padding: "0 28px", display: "flex", flexDirection: "column", gap: 2 }}>
            <AnimatePresence initial={false}>
              {msgs.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "flex",
                    flexDirection: msg.role === "user" ? "row-reverse" : "row",
                    gap: 12, alignItems: "flex-start",
                    padding: "11px 0",
                    borderBottom: i < msgs.length - 1
                      ? `1px solid rgba(168,85,247,0.05)`
                      : "none",
                  }}
                >
                  {/* Avatar */}
                  {msg.role === "bot" ? (
                    <BotAvatar size={32} />
                  ) : (
                    <div style={{
                      width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                      background: `linear-gradient(135deg, ${T.indigo} 0%, ${T.purpleDark} 100%)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, color: "#fff", fontWeight: 700,
                      boxShadow: `0 0 14px rgba(99,102,241,0.4)`,
                    }}>
                      U
                    </div>
                  )}

                  {/* Bubble */}
                  <div style={{
                    maxWidth: "73%",
                    display: "flex", flexDirection: "column",
                    gap: 5,
                    alignItems: msg.role === "user" ? "flex-end" : "flex-start",
                  }}>
                    <div style={{
                      padding: "12px 16px",
                      borderRadius: msg.role === "user"
                        ? "18px 18px 5px 18px"
                        : "5px 18px 18px 18px",
                      background: msg.role === "user"
                        ? T.userGrad
                        : T.botBubble,
                      border: msg.role === "bot"
                        ? `1px solid ${T.botBorder}`
                        : "none",
                      borderLeft: msg.role === "bot" ? `2px solid ${T.purple}` : undefined,
                      color: msg.role === "user" ? "#fff" : "#d4c8f5",
                      fontSize: 14.5,
                      lineHeight: 1.68,
                      fontWeight: 400,
                      boxShadow: msg.role === "user"
                        ? `0 4px 20px rgba(99,102,241,0.3), 0 0 40px rgba(124,58,237,0.1)`
                        : `0 2px 12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(168,85,247,0.08)`,
                    }}>
                      {msg.text}
                    </div>
                    <span style={{
                      fontSize: 10, color: "rgba(168,85,247,0.25)", fontWeight: 500,
                      paddingLeft: msg.role === "bot" ? 4 : 0,
                      paddingRight: msg.role === "user" ? 4 : 0,
                    }}>
                      {new Date(msg.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "11px 0" }}
                >
                  <BotAvatar size={32} />
                  <div style={{
                    padding: "12px 16px",
                    borderRadius: "5px 18px 18px 18px",
                    background: T.botBubble,
                    border: `1px solid ${T.botBorder}`,
                    borderLeft: `2px solid ${T.purple}`,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
                  }}>
                    <TypingDots />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input */}
        <div style={{
          padding: "16px 28px 26px", flexShrink: 0,
          background: "rgba(5,5,15,0.92)", backdropFilter: "blur(20px)",
          borderTop: `1px solid rgba(168,85,247,0.1)`,
          position: "relative",
        }}>
          {/* top gradient line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, ${T.purple}66, transparent)`,
          }} />
          <div style={{ maxWidth: 740, margin: "0 auto" }}>
            <motion.div
              animate={{
                boxShadow: input.trim()
                  ? `0 0 0 1px rgba(168,85,247,0.4), 0 0 30px rgba(168,85,247,0.12), 0 8px 32px rgba(0,0,0,0.6)`
                  : `0 0 0 1px rgba(168,85,247,0.12), 0 8px 24px rgba(0,0,0,0.5)`,
              }}
              transition={{ duration: 0.25 }}
              style={{
                display: "flex", alignItems: "flex-end", gap: 10,
                background: T.inputBg, borderRadius: 18,
                padding: "12px 12px 12px 20px",
                border: `1px solid rgba(168,85,247,0.15)`,
              }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
                }}
                onInput={(e) => {
                  const t = e.currentTarget;
                  t.style.height = "auto";
                  t.style.height = Math.min(t.scrollHeight, 140) + "px";
                }}
                placeholder="Message MEAN.AI…"
                rows={1}
                disabled={typing}
                style={{
                  flex: 1, background: "transparent", border: "none", outline: "none",
                  color: "#e8e0ff", fontSize: 14.5, lineHeight: 1.6,
                  resize: "none", fontFamily: "inherit",
                  overflowY: "auto", maxHeight: 140,
                  caretColor: T.purple,
                }}
              />
              <motion.button
                whileHover={input.trim() && !typing ? { scale: 1.1 } : {}}
                whileTap={input.trim() && !typing ? { scale: 0.9 } : {}}
                onClick={send}
                disabled={!input.trim() || typing}
                style={{
                  width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                  background: input.trim() && !typing
                    ? `linear-gradient(135deg, ${T.purpleDark} 0%, ${T.fuchsiaDark} 100%)`
                    : "rgba(168,85,247,0.06)",
                  border: `1px solid ${input.trim() && !typing ? "transparent" : "rgba(168,85,247,0.15)"}`,
                  cursor: input.trim() && !typing ? "pointer" : "default",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: input.trim() && !typing
                    ? `0 4px 16px rgba(124,58,237,0.5), 0 0 24px rgba(192,38,211,0.2)`
                    : "none",
                  transition: "all 0.18s",
                }}
              >
                <Send size={15} style={{
                  color: input.trim() && !typing ? "#fff" : "rgba(168,85,247,0.25)",
                  transition: "color 0.15s",
                }} />
              </motion.button>
            </motion.div>

            <div style={{
              display: "flex", justifyContent: "center", marginTop: 10,
              fontSize: 11, color: "rgba(168,85,247,0.2)", fontWeight: 500, letterSpacing: "0.02em",
            }}>
              Enter to send · Shift+Enter for new line · Responses are intentionally bad
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
