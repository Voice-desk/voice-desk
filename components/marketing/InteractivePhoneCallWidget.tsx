"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  PhoneCall, PhoneOff, Mic, MicOff, CalendarCheck2,
  Headphones, Check, RefreshCw, UserCheck, Calendar, Clock, ArrowRight
} from "lucide-react";

interface DialogueStep {
  sender: "caller" | "ai";
  text: string;
  action?: string;
}

const SARAH_RECEPTIONIST = {
  id: "sarah",
  name: "Sarah",
  role: "AI Receptionist",
  avatar: "/assets/avatar-sarah.jpg",
  greeting: "Hello! Thank you for calling Ringlya. I'm Sarah, your AI receptionist. How can I assist you today?",
};

const SAMPLE_SCENARIOS = [
  {
    label: "Book a Table",
    icon: Calendar,
    dialogue: [
      { sender: "caller" as const, text: "Do you have a table for four this Friday around 7 PM?" },
      {
        sender: "ai" as const,
        text: "I can certainly help with that! May I have your name and best contact number to reserve your spot for Friday at 7:00 PM?",
        action: "Outcome captured · Table Reservation",
      },
    ],
  },
  {
    label: "Business Hours",
    icon: Clock,
    dialogue: [
      { sender: "caller" as const, text: "What are your opening hours on weekends?" },
      {
        sender: "ai" as const,
        text: "We are open Saturday and Sunday from 9:00 AM to 10:00 PM. Would you like me to note anything else for your visit?",
        action: "Information provided · Business Hours",
      },
    ],
  },
  {
    label: "Staff Handoff",
    icon: Headphones,
    dialogue: [
      { sender: "caller" as const, text: "I have a complex request and need to speak directly to a staff member." },
      {
        sender: "ai" as const,
        text: "I understand! I'm transferring you directly to our front desk team right now. Please hold for just a moment.",
        action: "Live Transfer Triggered · Staff Takeover",
      },
    ],
  },
];

export default function InteractivePhoneCallWidget() {
  const [callState, setCallState] = useState<"idle" | "ringing" | "connected" | "ended">("idle");
  const [callDuration, setCallDuration] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<DialogueStep[]>([]);
  const [isAiSpeaking, setIsAiSpeaking] = useState<boolean>(false);
  const [capturedOutcome, setCapturedOutcome] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle call timer
  useEffect(() => {
    if (callState === "connected") {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callState]);

  // Speak greeting using Web Speech API if supported
  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      utterance.onstart = () => setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setIsAiSpeaking(true);
      setTimeout(() => setIsAiSpeaking(false), 3000);
    }
  };

  const handleStartCall = () => {
    setCallState("ringing");
    setTimeout(() => {
      setCallState("connected");
      setCallDuration(0);
      const initialGreeting: DialogueStep = {
        sender: "ai",
        text: SARAH_RECEPTIONIST.greeting,
      };
      setTranscript([initialGreeting]);
      speakText(SARAH_RECEPTIONIST.greeting);
    }, 1200);
  };

  const handleSelectScenario = (scenario: typeof SAMPLE_SCENARIOS[0]) => {
    const callerMsg = scenario.dialogue[0];
    const aiMsg = scenario.dialogue[1];

    setTranscript((prev) => [...prev, callerMsg]);

    setTimeout(() => {
      setTranscript((prev) => [...prev, aiMsg]);
      if (aiMsg.action) {
        setCapturedOutcome(aiMsg.action);
      }
      speakText(aiMsg.text);
    }, 900);
  };

  const handleEndCall = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsAiSpeaking(false);
    setCallState("ended");
  };

  const handleReset = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setCallState("idle");
    setCallDuration(0);
    setTranscript([]);
    setCapturedOutcome(null);
    setIsAiSpeaking(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="phone-widget-shell">
      {/* Mobile Phone Mockup Frame - Light Theme */}
      <div className="phone-mockup-frame light-theme">
        {/* Top Status Bar & Notch */}
        <div className="phone-notch-bar">
          <span className="phone-time">1:30</span>
          <div className="phone-notch">
            <span className="notch-camera" />
            <span className="notch-speaker" />
          </div>
          <div className="phone-status-icons">
            <span className="status-text">5G</span>
          </div>
        </div>

        {/* Phone Inner Screen Content */}
        <div className="phone-screen">
          {/* IDLE / RINGING STATE */}
          {(callState === "idle" || callState === "ringing") && (
            <div className="screen-idle-layout">
              <div className="avatar-wrapper">
                <div className={`avatar-aura ${callState === "ringing" ? "pulsing" : ""}`} />
                <div className="avatar-image-container">
                  <Image
                    src={SARAH_RECEPTIONIST.avatar}
                    alt={SARAH_RECEPTIONIST.name}
                    fill
                    priority
                    className="avatar-image"
                  />
                </div>
              </div>

              <div className="avatar-meta">
                <h3 className="assistant-name">{SARAH_RECEPTIONIST.name}</h3>
                <p className="assistant-tagline">Ringlya AI Receptionist</p>
                <div className="ready-badge">
                  <span className="live-dot" />
                  <span>{callState === "ringing" ? "Connecting call..." : "Ready to answer"}</span>
                </div>
              </div>

              {/* Call Answer Pill Button */}
              <div className="call-answer-area">
                <button
                  onClick={handleStartCall}
                  disabled={callState === "ringing"}
                  className="click-to-answer-btn"
                >
                  <div className="phone-icon-bubble">
                    <PhoneCall className="w-5 h-5 text-white" />
                  </div>
                  <span className="btn-label">
                    {callState === "ringing" ? "Connecting..." : "Click to answer"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* CONNECTED LIVE CALL STATE */}
          {callState === "connected" && (
            <div className="screen-connected-layout">
              {/* Call Top Header */}
              <div className="connected-header">
                <div className="connected-avatar">
                  <Image
                    src={SARAH_RECEPTIONIST.avatar}
                    alt={SARAH_RECEPTIONIST.name}
                    width={42}
                    height={42}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="connected-name">{SARAH_RECEPTIONIST.name}</h4>
                  <div className="call-timer-badge">
                    <span className="recording-dot" />
                    <span>{formatTime(callDuration)}</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Soundwave Spectrum Visualizer */}
              <div className="soundwave-container">
                <div className={`wave-bars ${isAiSpeaking ? "speaking" : "idle"}`}>
                  {[0.4, 0.8, 1.2, 0.6, 1.4, 0.9, 1.5, 0.7, 1.1, 0.5, 1.3, 0.8].map((factor, idx) => (
                    <i
                      key={idx}
                      style={{
                        animationDuration: `${0.6 * factor}s`,
                        height: isAiSpeaking ? `${Math.min(36, 12 * factor + 10)}px` : "6px",
                      }}
                    />
                  ))}
                </div>
                <small className="speech-status-text">
                  {isAiSpeaking ? `${SARAH_RECEPTIONIST.name} is speaking...` : "Listening for caller..."}
                </small>
              </div>

              {/* Live Conversation Transcript */}
              <div className="transcript-box">
                {transcript.map((step, idx) => (
                  <div
                    key={idx}
                    className={`transcript-bubble ${step.sender === "ai" ? "ai-bubble" : "caller-bubble"}`}
                  >
                    <small className="sender-tag">{step.sender === "ai" ? SARAH_RECEPTIONIST.name : "You (Caller)"}</small>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>

              {/* Captured Outcome Chip */}
              {capturedOutcome && (
                <div className="captured-action-chip">
                  <CalendarCheck2 className="w-4 h-4 text-purple-600 flex-none" />
                  <span>{capturedOutcome}</span>
                  <Check className="w-4 h-4 text-purple-600 ml-auto" />
                </div>
              )}

              {/* Interactive Caller Scenario Chips */}
              <div className="scenario-prompts">
                <p className="scenario-title">Try asking {SARAH_RECEPTIONIST.name}:</p>
                <div className="prompt-buttons">
                  {SAMPLE_SCENARIOS.map((sc, idx) => {
                    const Icon = sc.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectScenario(sc)}
                        disabled={isAiSpeaking}
                        className="prompt-chip"
                      >
                        <Icon className="w-3.5 h-3.5 text-purple-600" />
                        <span>{sc.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Call Control Footer Actions */}
              <div className="connected-controls">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`control-btn ${isMuted ? "muted" : ""}`}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                <button
                  onClick={handleEndCall}
                  className="control-btn end-call-btn"
                  title="End Call"
                >
                  <PhoneOff className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={() => handleSelectScenario(SAMPLE_SCENARIOS[2])}
                  className="control-btn takeover-btn"
                  title="Staff Takeover Handoff"
                >
                  <Headphones className="w-4 h-4 text-purple-600" />
                </button>
              </div>
            </div>
          )}

          {/* ENDED CALL SUMMARY STATE */}
          {callState === "ended" && (
            <div className="screen-ended-layout">
              <div className="ended-icon-wrapper">
                <UserCheck className="w-7 h-7 text-purple-600" />
              </div>
              <h3>Call Completed</h3>
              <p className="call-summary-text">
                Duration: {formatTime(callDuration)} • Facts grounded by Ringlya.
              </p>
              {capturedOutcome && (
                <div className="ended-outcome-card">
                  <small>Outcome Recorded</small>
                  <strong>{capturedOutcome}</strong>
                </div>
              )}

              <button onClick={handleReset} className="try-again-btn">
                <RefreshCw className="w-4 h-4" />
                <span>Test Another Call</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
