import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Dashboard } from "./components/Dashboard";
import { AuthModal } from "./components/AuthModal";
import { Questionnaire } from "./components/Questionnaire";
import { PresentationQuestionnaire } from "./components/PresentationQuestionnaire";
import { Editor } from "./components/Editor";
import { PresentationEditor } from "./components/PresentationEditor";
import { PaywallProvider } from "./components/Paywall";
import { Library } from "./components/Library";
import { Projects } from "./components/Projects";
import { Chats } from "./components/Chats";
import type { NavKey } from "./components/LeftNav";
import { Answers } from "./components/questionnaire/answers";

type Flow = "text" | "presentation";
type Screen = "dashboard" | "questionnaire" | "editor" | "library" | "projects" | "chats";

// Detect whether a free-text prompt is asking for a presentation.
function looksLikePresentation(text: string) {
  return /презентац|слайд|презу/i.test(text);
}

// Allow deep-linking to a screen via the URL hash (e.g. #library, #projects).
// Handy for previews; harmless in normal use.
function initialScreen(): Screen {
  if (typeof window === "undefined") return "dashboard";
  const h = window.location.hash.replace("#", "");
  return h === "library" || h === "projects" || h === "chats" ? (h as Screen) : "dashboard";
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen);
  const [flow, setFlow] = useState<Flow>("text");
  const [authOpen, setAuthOpen] = useState(false);
  // Topic typed on the dashboard input; used to skip the topic block later.
  const [topic, setTopic] = useState("");
  // Structured questionnaire result, echoed by the workspace chat.
  const [answers, setAnswers] = useState<Answers | null>(null);
  // Project opened from the Library "Мои проекты" grid, if any.
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  // When opening an already-finished work (from a project), the editor should
  // show the completed result instead of replaying the generation animation.
  const [editorPreloaded, setEditorPreloaded] = useState(false);

  const handleContinue = (a: Answers) => {
    setAnswers(a);
    setEditorPreloaded(false);
    setScreen("editor");
  };

  const handleSubmit = (value: string) => {
    setTopic(value);
    setFlow(looksLikePresentation(value) ? "presentation" : "text");
    setAuthOpen(true);
  };

  const handleAction = (key: string) => {
    // Action tiles open auth without a pre-filled topic.
    setTopic("");
    setFlow(key === "presentation" ? "presentation" : "text");
    setAuthOpen(true);
  };

  const handleAuthorized = () => {
    setAuthOpen(false);
    setScreen("questionnaire");
  };

  // Mid-questionnaire switch: user picked "Другое" and typed a presentation.
  const switchToPresentation = (t: string) => {
    setTopic(t);
    setFlow("presentation");
  };

  // Clicking the logo returns to the first screen (dashboard) and resets state.
  const goHome = () => {
    setScreen("dashboard");
    setFlow("text");
    setAuthOpen(false);
    setTopic("");
    setAnswers(null);
  };

  // Sidebar navigation shared across dashboard / library / projects screens.
  const handleNavigate = (key: NavKey) => {
    if (key === "new") {
      goHome();
    } else if (key === "library") {
      setScreen("library");
    } else if (key === "projects") {
      setSelectedProjectId(null);
      setScreen("projects");
    } else if (key === "chats") {
      setScreen("chats");
    }
    // Other destinations (learning, jobs, trainers, skills, chats) are not
    // built yet — left as no-ops so the sidebar stays consistent everywhere.
  };

  const openProjects = () => {
    setSelectedProjectId(null);
    setScreen("projects");
  };

  const openProject = (id: string) => {
    setSelectedProjectId(id);
    setScreen("projects");
  };

  // Opening a specific work (from a project card) launches the workspace/editor
  // for that work, choosing the presentation vs text layout by its kind.
  const openWork = (title: string, workFlow: Flow) => {
    setAnswers({ title, request: `Открой работу «${title}»`, fields: [] });
    setFlow(workFlow);
    setEditorPreloaded(true);
    setScreen("editor");
  };

  // Key each screen so AnimatePresence can crossfade between them.
  const screenKey = screen === "questionnaire" ? `questionnaire-${flow}` : screen;

  return (
    <PaywallProvider>
      <AnimatePresence mode="wait">
      <motion.div
        key={screenKey}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-svh w-full"
      >
        {screen === "library" ? (
          <Library onNavigate={handleNavigate} onOpenProjects={openProjects} onOpenProject={openProject} />
        ) : screen === "projects" ? (
          <Projects onNavigate={handleNavigate} initialProjectId={selectedProjectId} onOpenWork={openWork} />
        ) : screen === "chats" ? (
          <Chats onNavigate={handleNavigate} />
        ) : screen === "editor" && answers ? (
          flow === "presentation" ? (
            <PresentationEditor answers={answers} onCreateAccompanyingText={() => {}} onHome={goHome} preloaded={editorPreloaded} />
          ) : (
            <Editor answers={answers} flow={flow} onHome={goHome} preloaded={editorPreloaded} />
          )
        ) : screen === "questionnaire" ? (
          flow === "presentation" ? (
            <PresentationQuestionnaire initialTopic={topic} onContinue={handleContinue} onHome={goHome} />
          ) : (
            <Questionnaire initialTopic={topic} onContinue={handleContinue} onHome={goHome} onSwitchToPresentation={switchToPresentation} />
          )
        ) : (
          <>
            <Dashboard onSubmit={handleSubmit} onAction={handleAction} onNavigate={handleNavigate} />
            <AnimatePresence>
              {authOpen && <AuthModal onClose={() => setAuthOpen(false)} onAuthorized={handleAuthorized} />}
            </AnimatePresence>
          </>
        )}
      </motion.div>
      </AnimatePresence>
    </PaywallProvider>
  );
}
