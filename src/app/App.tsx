import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Dashboard } from "./components/Dashboard";
import { AuthModal } from "./components/AuthModal";
import { Questionnaire } from "./components/Questionnaire";
import { PresentationQuestionnaire } from "./components/PresentationQuestionnaire";
import { Editor } from "./components/Editor";
import { PresentationEditor } from "./components/PresentationEditor";
import { PaywallProvider } from "./components/Paywall";
import { Answers } from "./components/questionnaire/answers";

type Flow = "text" | "presentation";
type Screen = "dashboard" | "questionnaire" | "editor";

// Detect whether a free-text prompt is asking for a presentation.
function looksLikePresentation(text: string) {
  return /презентац|слайд|презу/i.test(text);
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [flow, setFlow] = useState<Flow>("text");
  const [authOpen, setAuthOpen] = useState(false);
  // Topic typed on the dashboard input; used to skip the topic block later.
  const [topic, setTopic] = useState("");
  // Structured questionnaire result, echoed by the workspace chat.
  const [answers, setAnswers] = useState<Answers | null>(null);

  const handleContinue = (a: Answers) => {
    setAnswers(a);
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
        {screen === "editor" && answers ? (
          flow === "presentation" ? (
            <PresentationEditor answers={answers} onCreateAccompanyingText={() => {}} onHome={goHome} />
          ) : (
            <Editor answers={answers} flow={flow} onHome={goHome} />
          )
        ) : screen === "questionnaire" ? (
          flow === "presentation" ? (
            <PresentationQuestionnaire initialTopic={topic} onContinue={handleContinue} onHome={goHome} />
          ) : (
            <Questionnaire initialTopic={topic} onContinue={handleContinue} onHome={goHome} onSwitchToPresentation={switchToPresentation} />
          )
        ) : (
          <>
            <Dashboard onSubmit={handleSubmit} onAction={handleAction} />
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
