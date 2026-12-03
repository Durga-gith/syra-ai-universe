
import React from "react";
import { useState, useEffect, useRef } from "react";
import {
  Plus,
  MessageSquare,
  Settings,
  Send,
  Sparkles,
  Menu,
  X,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  XCircle,
  LayoutDashboard,
  GraduationCap,
  Palette,
  Sprout,
  Cpu,
  Brain,
  Trophy,
  Target,
  BookOpen,
  Code2,
  Lightbulb,
  Rocket,
  FileText,
  WandSparkles,
  Star,
  ArrowRight,
  Flame,
  CircleCheck,
  FolderOpen
} from "lucide-react";

import InfinityLogo from "./components/InfinityLogo";
import SyraAvatar from "./components/SyraAvatar";

const STORAGE_KEY = "syra-conversations-v1";

function createChat() {
  return {
    id: crypto.randomUUID(),
    title: "New conversation",
    messages: [],
    createdAt: Date.now()
  };
}


export default function App() {
  const [chats, setChats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [createChat()];
    } catch {
      return [createChat()];
    }
  });

  const [activeId, setActiveId] = useState(() => chats[0]?.id);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [copied, setCopied] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(() => localStorage.getItem("syra-voice-enabled") !== "false");
  const [autoSpeak, setAutoSpeak] = useState(() => localStorage.getItem("syra-auto-speak") !== "false");
  const [speechRate, setSpeechRate] = useState(() => Number(localStorage.getItem("syra-speech-rate") || 0.96));
  const [speechVoice, setSpeechVoice] = useState(() => localStorage.getItem("syra-speech-voice") || "");
  const [availableVoices, setAvailableVoices] = useState([]);
  const [activePage, setActivePage] = useState("chat");
  const [xp, setXp] = useState(() => Number(localStorage.getItem("syra-xp") || 0));
  const [completedLessons, setCompletedLessons] = useState(() => Number(localStorage.getItem("syra-lessons") || 0));
  const [savedGoals, setSavedGoals] = useState(() => {
    try { return JSON.parse(localStorage.getItem("syra-goals") || "[]"); }
    catch { return []; }
  });
  const [goalInput, setGoalInput] = useState("");

  const recognitionRef = useRef(null);
  const textareaRef = useRef(null);
  const bottomRef = useRef(null);

  const activeChat = chats.find((chat) => chat.id === activeId) || chats[0];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("syra-voice-enabled", String(voiceEnabled));
    localStorage.setItem("syra-auto-speak", String(autoSpeak));
    localStorage.setItem("syra-speech-rate", String(speechRate));
    localStorage.setItem("syra-speech-voice", speechVoice);
  }, [voiceEnabled, autoSpeak, speechRate, speechVoice]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const loadVoices = () => setAvailableVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort?.();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages, loading]);

  useEffect(() => { localStorage.setItem("syra-xp", String(xp)); }, [xp]);
  useEffect(() => { localStorage.setItem("syra-lessons", String(completedLessons)); }, [completedLessons]);
  useEffect(() => { localStorage.setItem("syra-goals", JSON.stringify(savedGoals)); }, [savedGoals]);

  const navigation = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "chat", label: "AI Companion", icon: MessageSquare },
    { id: "learn", label: "LEARN", icon: GraduationCap },
    { id: "create", label: "CREATE", icon: Palette },
    { id: "grow", label: "GROW", icon: Sprout },
    { id: "future", label: "FUTURE LAB", icon: Cpu },
    { id: "think", label: "THINK LAB", icon: Brain },
    { id: "achievements", label: "Achievements", icon: Trophy }
  ];

  function openWorld(page) {
    setActivePage(page);
    setMobileSidebar(false);
  }

  function startWorldPrompt(prompt) {
    setActivePage("chat");
    setMobileSidebar(false);
    sendMessage(prompt);
  }

  function addGoal(event) {
    event.preventDefault();
    const value = goalInput.trim();
    if (!value) return;
    setSavedGoals((items) => [...items, { id: crypto.randomUUID(), text: value, done: false }]);
    setGoalInput("");
  }

  function toggleGoal(id) {
    setSavedGoals((items) => items.map((goal) => goal.id === id ? { ...goal, done: !goal.done } : goal));
  }

  function completeActivity() {
    setCompletedLessons((value) => value + 1);
    setXp((value) => value + 15);
  }

  function renderWorkspace() {
    const pageDetails = {
      learn: {
        eyebrow: "LEARN · KNOWLEDGE STUDIO",
        title: "Turn curiosity into understanding.",
        description: "A guided study space for school subjects, new skills and learning at your own pace.",
        cards: [
          { icon: BookOpen, title: "Explain a topic", description: "Get a clear, step-by-step explanation.", prompt: "Teach me a topic step by step. Start by asking what subject and level I am studying." },
          { icon: FileText, title: "Study plan", description: "Build a realistic plan for an upcoming test.", prompt: "Help me create a realistic study plan. Ask me the subject, exam date and time I can study." },
          { icon: Lightbulb, title: "Practice quiz", description: "Test what you know and learn from mistakes.", prompt: "Create a short interactive quiz for me. Ask one question at a time and explain my answers." },
          { icon: Star, title: "Flashcards", description: "Turn important ideas into quick revision cards.", prompt: "Help me create useful flashcards. Ask me for the topic and then make question-and-answer cards." }
        ]
      },
      create: {
        eyebrow: "CREATE · CREATIVE STUDIO",
        title: "Make something that is yours.",
        description: "Explore original ideas, writing, presentations and projects with SYRA as your creative partner.",
        cards: [
          { icon: WandSparkles, title: "Story and writing", description: "Develop a story, poem or article in your own voice.", prompt: "Let's create an original piece of writing. Help me choose an idea and develop it in my own voice." },
          { icon: Palette, title: "Creative ideas", description: "Brainstorm unusual ideas and turn one into a plan.", prompt: "Run a creative brainstorming session with me. Give me varied original ideas and help me choose one." },
          { icon: FileText, title: "Presentation builder", description: "Plan a clear, engaging presentation.", prompt: "Help me plan a polished presentation. Ask me the topic, audience and length." },
          { icon: Rocket, title: "Project planner", description: "Break a personal project into achievable steps.", prompt: "Help me turn a project idea into a practical step-by-step plan." }
        ]
      },
      grow: {
        eyebrow: "GROW · PERSONAL DEVELOPMENT",
        title: "Build skills, confidence and momentum.",
        description: "Set small goals, reflect on progress and develop habits without pressure or comparison.",
        cards: [
          { icon: Target, title: "Set a goal", description: "Turn something you care about into a first step.", prompt: "Help me set one realistic personal goal and choose a small first step." },
          { icon: Flame, title: "Build a habit", description: "Design a manageable routine that fits your day.", prompt: "Help me build a healthy, realistic habit. Ask what I want to practise and what might get in the way." },
          { icon: MessageSquare, title: "Communication", description: "Practise expressing ideas and listening well.", prompt: "Help me practise a communication skill with a friendly role-play." },
          { icon: Sprout, title: "Reflect and reset", description: "Review what is working and what you want to change.", prompt: "Guide me through a short, positive reflection on my progress and next steps." }
        ]
      },
      future: {
        eyebrow: "FUTURE LAB · TECHNOLOGY & INNOVATION",
        title: "Explore what you could build next.",
        description: "Discover coding, AI, robotics, digital skills and future pathways through practical projects.",
        cards: [
          { icon: Code2, title: "Learn coding", description: "Start a coding lesson matched to your level.", prompt: "Teach me coding from my current level. Ask which language or project interests me." },
          { icon: Cpu, title: "Understand AI", description: "Explore how artificial intelligence works.", prompt: "Teach me how artificial intelligence works using simple examples and a small activity." },
          { icon: Rocket, title: "Build an app idea", description: "Turn an idea into a first product plan.", prompt: "Help me design a beginner-friendly app idea, including its users, features and first prototype steps." },
          { icon: Lightbulb, title: "Explore careers", description: "Connect interests with possible future pathways.", prompt: "Help me explore future careers based on my interests and strengths. Keep the options open and practical." }
        ]
      },
      think: {
        eyebrow: "THINK LAB · REASONING & DISCOVERY",
        title: "Question carefully. Think independently.",
        description: "Strengthen reasoning, problem-solving, decision-making and media literacy.",
        cards: [
          { icon: Brain, title: "Logic challenge", description: "Try a puzzle with hints before the answer.", prompt: "Give me an engaging logic puzzle. Let me try before revealing the answer, and offer hints if I ask." },
          { icon: Lightbulb, title: "Critical thinking", description: "Examine an idea from different perspectives.", prompt: "Give me a short critical-thinking exercise about evaluating a claim from different perspectives." },
          { icon: CircleCheck, title: "Decision practice", description: "Compare options and understand trade-offs.", prompt: "Help me practise making a thoughtful decision by comparing options, evidence and trade-offs." },
          { icon: BookOpen, title: "Media literacy", description: "Learn how to check claims and sources.", prompt: "Teach me how to evaluate whether an online claim is reliable, using a practical example." }
        ]
      }
    };

    if (activePage === "dashboard") {
      const totalMessages = chats.reduce((sum, chat) => sum + chat.messages.filter((m) => m.role === "user").length, 0);
      const achievements = [
        { title: "First steps", detail: "Send your first message to SYRA", unlocked: totalMessages > 0 },
        { title: "Curious mind", detail: "Earn 50 learning XP", unlocked: xp >= 50 },
        { title: "Goal setter", detail: "Create your first personal goal", unlocked: savedGoals.length > 0 },
        { title: "Learning streak", detail: "Complete a learning activity", unlocked: completedLessons > 0 }
      ];
      return (
        <section className="syra-page dashboard-page">
          <div className="page-heading"><span className="page-eyebrow">YOUR PERSONAL UNIVERSE</span><h1>Welcome back. <span>Keep exploring.</span></h1><p>Your progress, projects and next steps — all in one place.</p></div>
          <div className="dashboard-stats">
            <div className="stat-card"><Sparkles/><strong>{xp}</strong><span>Total XP</span></div>
            <div className="stat-card"><BookOpen/><strong>{completedLessons}</strong><span>Learning activities</span></div>
            <div className="stat-card"><MessageSquare/><strong>{totalMessages}</strong><span>Conversations started</span></div>
            <div className="stat-card"><Target/><strong>{savedGoals.filter(g => g.done).length}/{savedGoals.length}</strong><span>Goals completed</span></div>
          </div>
          <div className="page-section-heading"><div><h2>Explore your worlds</h2><p>Choose a space to get started.</p></div></div>
          <div className="world-card-grid">
            {navigation.filter(item => !["dashboard", "chat", "achievements"].includes(item.id)).map((item) => {
              const Icon = item.icon;
              return <button className="world-card" key={item.id} onClick={() => openWorld(item.id)}><Icon/><strong>{item.label}</strong><span>Open your {item.label.toLowerCase()} workspace</span><ArrowRight className="world-arrow"/></button>;
            })}
          </div>
          <div className="dashboard-lower-grid">
            <div className="dashboard-panel"><h2>My goals</h2><p>Small steps add up. Add a goal you want to work towards.</p><form className="goal-form" onSubmit={addGoal}><input value={goalInput} onChange={(e) => setGoalInput(e.target.value)} placeholder="e.g. Practise maths for 15 minutes"/><button type="submit" disabled={!goalInput.trim()}>Add</button></form><div className="goal-list">{savedGoals.length ? savedGoals.map(goal => <label key={goal.id} className="goal-item"><input type="checkbox" checked={goal.done} onChange={() => toggleGoal(goal.id)}/><span className={goal.done ? "goal-done" : ""}>{goal.text}</span></label>) : <span className="empty-note">Your goals will appear here.</span>}</div></div>
            <div className="dashboard-panel"><h2>Milestones</h2><div className="milestone-list">{achievements.map(a => <div className={`milestone ${a.unlocked ? "unlocked" : ""}`} key={a.title}><Trophy size={17}/><div><strong>{a.title}</strong><span>{a.detail}</span></div><span className="milestone-state">{a.unlocked ? "Unlocked" : "In progress"}</span></div>)}</div></div>
          </div>
        </section>
      );
    }

    if (activePage === "achievements") {
      const items = [
        { title: "First conversation", detail: "Start a conversation with SYRA", unlocked: chats.some(c => c.messages.some(m => m.role === "user")) },
        { title: "Curious mind", detail: "Earn 50 XP", unlocked: xp >= 50 },
        { title: "Bright explorer", detail: "Earn 150 XP", unlocked: xp >= 150 },
        { title: "Goal setter", detail: "Create a personal goal", unlocked: savedGoals.length > 0 },
        { title: "Goal achiever", detail: "Complete a personal goal", unlocked: savedGoals.some(g => g.done) },
        { title: "Learning explorer", detail: "Complete a learning activity", unlocked: completedLessons > 0 }
      ];
      return <section className="syra-page"><div className="page-heading"><span className="page-eyebrow">ACHIEVEMENT UNIVERSE</span><h1>Your progress deserves <span>recognition.</span></h1><p>Collect milestones as you learn, create and explore. Progress is personal — there is no leaderboard.</p></div><div className="achievement-summary"><Trophy size={28}/><div><strong>{items.filter(i => i.unlocked).length} / {items.length}</strong><span>Milestones unlocked</span></div><div className="xp-total"><strong>{xp} XP</strong><span>Total experience</span></div></div><div className="achievement-grid">{items.map(item => <article className={`achievement-card ${item.unlocked ? "unlocked" : ""}`} key={item.title}><div className="achievement-icon"><Trophy/></div><strong>{item.title}</strong><p>{item.detail}</p><span>{item.unlocked ? "UNLOCKED" : "KEEP EXPLORING"}</span></article>)}</div></section>;
    }

    const details = pageDetails[activePage];
    if (!details) return null;
    return <section className="syra-page workspace-page"><div className="page-heading"><span className="page-eyebrow">{details.eyebrow}</span><h1>{details.title}</h1><p>{details.description}</p></div><div className="workspace-grid">{details.cards.map((card) => { const Icon = card.icon; return <button className="workspace-card" key={card.title} onClick={() => startWorldPrompt(card.prompt)}><span className="workspace-icon"><Icon/></span><strong>{card.title}</strong><p>{card.description}</p><span className="workspace-action">Start with SYRA <ArrowRight size={15}/></span></button>; })}</div><div className="workspace-tip"><Sparkles size={17}/><p><strong>Learning tip</strong> SYRA can guide you, but your ideas and effort make the work yours. Ask questions, try things and verify important information.</p><button className="complete-activity-button" onClick={completeActivity}>Mark activity complete <CircleCheck size={15}/></button></div></section>;
  }

  function updateChat(id, updater) {
    setChats((previous) =>
      previous.map((chat) => (chat.id === id ? updater(chat) : chat))
    );
  }

  function newChat() {
    const chat = createChat();
    setChats((previous) => [chat, ...previous]);
    setActiveId(chat.id);
    setInput("");
    setMobileSidebar(false);
  }

  function deleteChat(id) {
    const remaining = chats.filter((chat) => chat.id !== id);

    if (remaining.length === 0) {
      const replacement = createChat();
      setChats([replacement]);
      setActiveId(replacement.id);
      return;
    }

    setChats(remaining);

    if (activeId === id) {
      setActiveId(remaining[0].id);
    }
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function speakText(text) {
    if (!voiceEnabled || !text?.trim() || !("speechSynthesis" in window)) return;
    stopSpeaking();
    const cleanText = text
      .replace(/```[\s\S]*?```/g, " Code sample omitted. ")
      .replace(/https?:\/\/\S+/g, "link")
      .replace(/[#*_`>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const chosenVoice = availableVoices.find((voice) => voice.name === speechVoice);
    if (chosenVoice) utterance.voice = chosenVoice;
    utterance.lang = chosenVoice?.lang || "en-US";
    utterance.rate = Number(speechRate) || 0.96;
    utterance.pitch = 1.04;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      window.alert("Speech recognition is not available in this browser. Please use a recent version of Chrome.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    stopSpeaking();
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) transcript += event.results[i][0].transcript;
      setInput(transcript);
    };
    recognition.onerror = (event) => {
      console.error("SYRA speech recognition:", event.error);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    try { recognition.start(); } catch (error) {
      console.error(error);
      setListening(false);
    }
  }

  async function sendMessage(text = input) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    stopSpeaking();
    recognitionRef.current?.stop?.();

    const chatId = activeId;
    const chat = chats.find((item) => item.id === chatId);

    if (!chat) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed
    };

    const assistantId = crypto.randomUUID();
    const updatedMessages = [...chat.messages, userMessage];

    updateChat(chatId, (current) => ({
      ...current,
      title:
        current.messages.length === 0
          ? trimmed.slice(0, 40)
          : current.title,
      messages: [
        ...updatedMessages,
        {
          id: assistantId,
          role: "assistant",
          content: ""
        }
      ]
    }));

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages.map(({ role, content }) => ({
            role,
            content
          }))
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Something went wrong.");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported by this response.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let finished = false;
      let assistantReply = "";

      function addText(token) {
        if (!token) return;
        assistantReply += token;

        updateChat(chatId, (current) => ({
          ...current,
          messages: current.messages.map((message) =>
            message.id === assistantId
              ? { ...message, content: message.content + token }
              : message
          )
        }));
      }

      function processEvent(eventText) {
        const lines = eventText.split(/\r?\n/);

        for (const line of lines) {
          if (!line.startsWith("data:")) continue;

          const data = line.slice(5).trim();

          if (!data || data === "[DONE]") {
            if (data === "[DONE]") finished = true;
            continue;
          }

          try {
            console.log("SYRA STREAM EVENT:", data);
            const parsed = JSON.parse(data);
            const token = parsed.choices?.[0]?.delta?.content;

            if (token) {
              addText(token);
            }

            if (parsed.error) {
              throw new Error(parsed.error);
            }
          } catch (error) {
            if (error instanceof SyntaxError) {
              console.warn("Could not parse stream event:", data);
            } else {
              throw error;
            }
          }
        }
      }

      while (!finished) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() || "";

        for (const eventText of events) {
          processEvent(eventText);
        }
      }

      buffer += decoder.decode();

      if (buffer.trim()) {
        processEvent(buffer);
      }

      reader.releaseLock();
      if (assistantReply.trim()) setXp((value) => value + 10);

      if (autoSpeak && assistantReply.trim()) speakText(assistantReply);

      updateChat(chatId, (current) => ({
        ...current,
        messages: current.messages.filter(
          (message) =>
            message.id !== assistantId || message.content.trim() !== ""
        )
      }));
    } catch (error) {
      updateChat(chatId, (current) => ({
        ...current,
        messages: current.messages.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                content:
                  message.content ||
                  "I couldn't connect right now. Please check the SYRA server and try again.\n\n" +
                    error.message
              }
            : message
        )
      }));
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  async function copyMessage(id, text) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  }

  const suggestions = [
    {
      icon: "✦",
      title: "Explore an idea",
      text: "Help me brainstorm something original"
    },
    {
      icon: "⌘",
      title: "Write something",
      text: "Help me write a beautiful piece of text"
    },
    {
      icon: "⌁",
      title: "Learn something",
      text: "Teach me a topic from beginner to advanced"
    },
    {
      icon: "↗",
      title: "Build something",
      text: "Help me build a creative project"
    }
  ];

  return (
    <div className="app-shell">
      {mobileSidebar && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileSidebar(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`sidebar
          ${sidebarOpen ? "sidebar-open" : "sidebar-collapsed"}
          ${mobileSidebar ? "sidebar-mobile-visible" : ""}
        `}
      >
        <div className="sidebar-top">
          <div className="brand">
            <InfinityLogo size={42} />
            {sidebarOpen && (
              <div className="brand-text">
                <span className="brand-name">SYRA</span>
                <span className="brand-sub">AI UNIVERSE</span>
              </div>
            )}
          </div>

          <button
            className="icon-btn mobile-close"
            onClick={() => setMobileSidebar(false)}
            title="Close sidebar"
          >
            <X size={19} />
          </button>

          <button
            className="icon-btn sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Toggle sidebar"
          >
            {sidebarOpen ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </button>
        </div>

        <button className="new-chat-button" onClick={newChat}>
          <Plus size={19} />
          {sidebarOpen && <span>New conversation</span>}
        </button>

        <nav className="universe-nav" aria-label="SYRA navigation">
          {sidebarOpen && <div className="sidebar-section-label">YOUR UNIVERSE</div>}
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`universe-nav-item ${activePage === item.id ? "active" : ""}`}
                onClick={() => openWorld(item.id)}
                title={item.label}
              >
                <Icon size={17} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {sidebarOpen && (
          <>
            <div className="sidebar-section-label">YOUR CHATS</div>

            <div className="chat-list">
              {chats.map((chat) => (
                <div
                  className={`chat-item ${activeId === chat.id ? "active" : ""}`}
                  key={chat.id}
                  onClick={() => {
                    setActiveId(chat.id);
                    setMobileSidebar(false);
                  }}
                >
                  <MessageSquare size={16} className="chat-item-icon" />

                  <span className="chat-title">{chat.title}</span>

                  <button
                    className="delete-chat"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(chat.id);
                    }}
                    title="Delete chat"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="sidebar-bottom">
          <button className="sidebar-footer-button" onClick={() => setSettingsOpen(true)}>
            <Settings size={17} />
            {sidebarOpen && <span>Settings</span>}
          </button>

          <div className="profile-card">
            <div className="profile-avatar">S</div>
            {sidebarOpen && (
              <div className="profile-info">
                <div className="profile-name">SYRA User</div>
                <div className="profile-plan">Personal space</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-panel">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            onClick={() => setMobileSidebar(true)}
          >
            <Menu size={20} />
          </button>

          <div className="model-selector">
            <span className="model-dot" />
            <span>SYRA Intelligence</span>
            <ChevronDown size={15} />
          </div>

          <div className="topbar-right">
            <div className="online-status">
              <span className="online-dot" />
              <span>Online</span>
            </div>
          </div>
        </header>

        {activePage === "chat" ? (
        <>
        <div className="conversation-layout">
          <aside className="syra-presence-panel">
            <div className="syra-presence-kicker"><Sparkles size={13} /> YOUR AI COMPANION</div>
            <div className="syra-presence-figure">
              <SyraAvatar
                  speaking={speaking}
                  listening={listening}
                  height="100%"
                />
            </div>
            <div className="syra-presence-name">SYRA <span>∞</span></div>
            <div className="syra-presence-status">
              <span className={`presence-dot ${speaking ? "active" : ""}`} />
              {speaking ? "Speaking with you" : listening ? "Listening to you" : loading ? "Thinking of a helpful response" : "Here with you"}
            </div>
            <p className="syra-presence-description">Your AI companion for learning, creativity, confidence and future skills.</p>
            <div className="syra-world-list">
              <span>LEARN</span><span>CREATE</span><span>GROW</span><span>FUTURE LAB</span><span>THINK LAB</span>
            </div>
          </aside>
          <section className="conversation">
          {activeChat?.messages.length === 0 ? (
            <div className="welcome-screen">
              <div className="welcome-eyebrow">
                <Sparkles size={14} />
                YOUR AI UNIVERSE
              </div>

              <h1>
                The universe is yours
                <br />
                <span>to explore.</span>
              </h1>

              <p className="welcome-description">
                Welcome! I'm SYRA, your AI learning and creativity companion.
                Explore LEARN, CREATE, GROW, FUTURE LAB and THINK LAB with me.
              </p>
              <button className="welcome-voice-button" onClick={() => speakText("Hey! Welcome to SYRA. I'm your AI companion. I can help you learn, create, think independently, explore technology and grow your skills. Choose a world and let's get started.")}>
                <Volume2 size={16} /> Hear SYRA's introduction
              </button>

              <div className="suggestion-grid">
                {suggestions.map((item, index) => (
                  <button
                    className="suggestion-card"
                    key={index}
                    onClick={() => sendMessage(item.text)}
                  >
                    <span className="suggestion-icon">{item.icon}</span>
                    <span className="suggestion-title">{item.title}</span>
                    <span className="suggestion-text">{item.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
            <div className="messages">
              {activeChat?.messages.map((message) => (
                <div
                  className={`message-row ${message.role}`}
                  key={message.id}
                >
                  <div className="message-avatar">
                    {message.role === "assistant" ? (
                      <InfinityLogo size={30} />
                    ) : (
                      <User size={17} />
                    )}
                  </div>

                  <div className="message-content">
                    <div className="message-author">
                      {message.role === "assistant" ? "SYRA" : "YOU"}
                    </div>

                    <div className="message-text">
                      {message.content}
                    </div>

                    {message.role === "assistant" && message.content && (
                      <div className="message-actions">
                        <button
                          className="message-action"
                          onClick={() =>
                            copyMessage(message.id, message.content)
                          }
                        >
                          {copied === message.id ? (
                            <Check size={14} />
                          ) : (
                            <Copy size={14} />
                          )}
                          {copied === message.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="message-row assistant">
                  <div className="message-avatar">
                    <InfinityLogo size={30} />
                  </div>

                  <div className="message-content">
                    <div className="message-author">SYRA</div>
                    <div className="typing-indicator">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
            </>
          )}
          </section>
        </div>

        {/* INPUT */}
        <div className="composer-area">
          <div className="composer">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message SYRA..."
              rows={1}
            />

            <button
              type="button"
              className={`voice-button ${listening ? "voice-active" : ""}`}
              onClick={startListening}
              title={listening ? "Stop listening" : "Speak to SYRA"}
              aria-label={listening ? "Stop listening" : "Speak to SYRA"}
            >
              {listening ? <MicOff size={17} /> : <Mic size={17} />}
            </button>
            <button
              type="button"
              className="voice-button"
              onClick={() => {
                if (speaking) stopSpeaking();
                else {
                  const last = [...(activeChat?.messages || [])].reverse().find((m) => m.role === "assistant" && m.content);
                  if (last) speakText(last.content);
                }
              }}
              title={speaking ? "Stop SYRA speaking" : "Hear the last answer"}
              aria-label={speaking ? "Stop speaking" : "Hear last answer"}
            >
              {speaking ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <button
              className={`send-button ${input.trim() ? "send-active" : ""}`}
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              title="Send message"
            >
              <Send size={17} />
            </button>
          </div>

          <div className="composer-note">
            <Sparkles size={12} />
            SYRA can make mistakes. Explore, question, and verify.
          </div>
        </div>
        </>
        ) : (
          <div className="workspace-content">{renderWorkspace()}</div>
        )}
      </main>

      {settingsOpen && (
        <div className="settings-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
          <section className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
            <header className="settings-header">
              <div><span className="settings-kicker">PERSONALISE YOUR EXPERIENCE</span><h2 id="settings-title">SYRA Settings</h2></div>
              <button className="icon-btn" onClick={() => setSettingsOpen(false)} aria-label="Close settings"><X size={20} /></button>
            </header>
            <div className="settings-section">
              <h3>Voice experience</h3>
              <label className="setting-row"><span><strong>Voice responses</strong><small>Allow SYRA to speak answers aloud.</small></span><input type="checkbox" checked={voiceEnabled} onChange={(e) => { setVoiceEnabled(e.target.checked); if (!e.target.checked) stopSpeaking(); }} /></label>
              <label className="setting-row"><span><strong>Speak automatically</strong><small>Read each answer after it finishes generating.</small></span><input type="checkbox" checked={autoSpeak} disabled={!voiceEnabled} onChange={(e) => setAutoSpeak(e.target.checked)} /></label>
              <label className="setting-field"><span>Speech speed</span><select value={speechRate} onChange={(e) => setSpeechRate(Number(e.target.value))}><option value="0.85">Slow</option><option value="0.96">Natural</option><option value="1.08">Fast</option><option value="1.2">Faster</option></select></label>
              <label className="setting-field"><span>Voice</span><select value={speechVoice} onChange={(e) => setSpeechVoice(e.target.value)}><option value="">System default</option>{availableVoices.map((voice) => <option key={`${voice.name}-${voice.lang}`} value={voice.name}>{voice.name} ({voice.lang})</option>)}</select></label>
              <button className="settings-test-button" onClick={() => speakText("Hello! I'm SYRA. It's lovely to explore and learn with you.")} disabled={!voiceEnabled}> <Volume2 size={16} /> Test SYRA voice</button>
            </div>
            <div className="settings-section">
              <h3>Privacy & controls</h3>
              <p className="settings-note">Your conversations are currently stored in this browser on this device. Clearing browser site data may remove them. This local prototype does not yet include account sync or cloud backup.</p>
              <button className="settings-secondary-button" onClick={() => { stopSpeaking(); setSettingsOpen(false); }}>Close settings</button>
            </div>
            <p className="settings-footer">SYRA ∞ · Explore your universe. Unlock your potential.</p>
          </section>
        </div>
      )}
    </div>
  );
}
