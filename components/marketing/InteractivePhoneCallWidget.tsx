"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type Vapi from "@vapi-ai/web";
import { Check, Mic, MicOff, Phone, PhoneOff, ShieldCheck } from "lucide-react";

type CallState = "idle" | "connecting" | "active" | "ended";
type Caption = { speaker: "Sarah" | "You" | "System"; text: string };
type ActiveSpeaker = "assistant" | "user" | null;
type VapiAssistantConfig = Exclude<Parameters<Vapi["start"]>[0], string | undefined>;
type VapiWebConfig = {
  publicKey?: string;
  assistantId?: string;
  assistant?: VapiAssistantConfig;
  error?: string;
};
type VapiMessage = {
  type?: string;
  role?: "assistant" | "user";
  status?: "started" | "stopped" | "ended";
  transcriptType?: "partial" | "final";
  transcript?: string;
};

const trustedBrands = ["Northstar", "Portside", "Aster", "Morrow", "Everlane", "Luma Health"];

export default function InteractivePhoneCallWidget() {
  const [callState, setCallState] = useState<CallState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<ActiveSpeaker>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [permissionNote, setPermissionNote] = useState("Starting secure voice session…");
  const [captions, setCaptions] = useState<Caption[]>([]);

  const callStateRef = useRef<CallState>("idle");
  const vapiRef = useRef<Vapi | null>(null);
  const timerRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);

  const setState = (next: CallState) => {
    callStateRef.current = next;
    setCallState(next);
  };

  const formatTime = (value: number) =>
    `${Math.floor(value / 60).toString().padStart(2, "0")}:${(value % 60).toString().padStart(2, "0")}`;

  const addCaption = (caption: Caption) => {
    setCaptions((current) => [...current.slice(-3), caption]);
  };

  const clearTimer = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const resetCallUi = () => {
    setCaptions([]);
    setSeconds(0);
    setIsMuted(false);
    setIsSpeaking(false);
    setIsThinking(false);
    setActiveSpeaker(null);
    setAudioLevel(0);
    setState("idle");
  };

  const showEndedState = () => {
    if (callStateRef.current === "idle" || callStateRef.current === "ended") return;
    clearTimer();
    setIsSpeaking(false);
    setIsThinking(false);
    setActiveSpeaker(null);
    setAudioLevel(0);
    setState("ended");
    if (resetRef.current) window.clearTimeout(resetRef.current);
    resetRef.current = window.setTimeout(resetCallUi, 2400);
  };

  const handleVapiMessage = (message: VapiMessage) => {
    if (message.type === "transcript" || message.type === "transcript[transcriptType='final']") {
      if (message.transcriptType !== "final" || !message.transcript?.trim()) return;
      addCaption({
        speaker: message.role === "assistant" ? "Sarah" : "You",
        text: message.transcript.trim(),
      });
      if (message.role === "user") setIsThinking(true);
      if (message.role === "assistant") setIsThinking(false);
      return;
    }

    if (message.type === "speech-update" && message.role) {
      if (message.status === "started") {
        setActiveSpeaker(message.role);
        setIsSpeaking(message.role === "assistant");
        setIsThinking(false);
      } else if (message.status === "stopped") {
        setActiveSpeaker(null);
        setIsSpeaking(false);
        setIsThinking(message.role === "user");
      }
      return;
    }

    if (message.type === "status-update" && message.status === "ended") showEndedState();
  };

  // Voice-provider boundary: the UI only calls these two functions.
  const startCall = async () => {
    if (callStateRef.current !== "idle") return;
    if (resetRef.current) window.clearTimeout(resetRef.current);
    setState("connecting");
    setPermissionNote("Starting secure voice session…");
    setCaptions([]);
    setSeconds(0);
    setIsMuted(false);

    try {
      const response = await fetch("/api/vapi/web-config", { cache: "no-store" });
      const config = (await response.json()) as VapiWebConfig;
      if (!response.ok || !config.publicKey) throw new Error(config.error || "Unable to load Vapi configuration.");

      setPermissionNote("Allow microphone access to speak with Sarah…");
      const { default: VapiClient } = await import("@vapi-ai/web");
      const vapi = new VapiClient(config.publicKey);
      vapiRef.current = vapi;

      vapi.on("call-start", () => {
        setState("active");
        clearTimer();
        timerRef.current = window.setInterval(() => setSeconds((current) => current + 1), 1000);
      });
      vapi.on("call-end", () => {
        if (vapiRef.current === vapi) vapiRef.current = null;
        vapi.removeAllListeners();
        showEndedState();
      });
      vapi.on("speech-start", () => {
        setActiveSpeaker("assistant");
        setIsSpeaking(true);
        setIsThinking(false);
      });
      vapi.on("speech-end", () => {
        setActiveSpeaker((current) => current === "assistant" ? null : current);
        setIsSpeaking(false);
      });
      vapi.on("volume-level", (level) => setAudioLevel(Math.max(0, Math.min(1, level))));
      vapi.on("local-volume-level", (level) => setAudioLevel(Math.max(0, Math.min(1, level))));
      vapi.on("message", handleVapiMessage);
      vapi.on("call-start-failed", (event) => {
        console.error("Vapi call failed to start:", event.error);
        setPermissionNote("Sarah couldn’t connect. Check the Vapi web configuration.");
      });
      vapi.on("error", (error) => {
        console.error("Vapi web call error:", error);
        if (callStateRef.current === "connecting") {
          setPermissionNote("Sarah couldn’t connect. Check microphone access and try again.");
        } else if (callStateRef.current === "active") {
          addCaption({ speaker: "System", text: "The voice connection had a problem. Please try again." });
        }
      });

      const assistant = config.assistantId ?? config.assistant;
      if (!assistant) throw new Error("No Vapi assistant is configured.");
      const call = await vapi.start(assistant);
      if (!call) throw new Error("Vapi did not start the call.");
    } catch (error) {
      console.error("Unable to start Sarah Vapi call:", error);
      vapiRef.current?.removeAllListeners();
      const vapi = vapiRef.current;
      vapiRef.current = null;
      if (vapi) void vapi.stop();
      setPermissionNote(error instanceof Error && error.message.includes("not configured")
        ? error.message
        : "Sarah couldn’t connect. Check microphone access and try again.");
      resetRef.current = window.setTimeout(resetCallUi, 2800);
    }
  };

  const endCall = () => {
    if (callStateRef.current === "idle") return;
    const vapi = vapiRef.current;
    vapiRef.current = null;
    vapi?.removeAllListeners();
    if (vapi) void vapi.stop();
    showEndedState();
  };

  const toggleMute = () => {
    setIsMuted((current) => {
      const next = !current;
      vapiRef.current?.setMuted(next);
      return next;
    });
  };

  useEffect(() => () => {
    const vapi = vapiRef.current;
    vapiRef.current = null;
    vapi?.removeAllListeners();
    if (vapi) void vapi.stop();
    clearTimer();
    if (resetRef.current) window.clearTimeout(resetRef.current);
  }, []);

  return (
    <div className="sarah-phone-demo">
      <div className={`sarah-iphone is-${callState}`} aria-live="polite">
        <div className="iphone-side-button iphone-side-button-a" aria-hidden="true" />
        <div className="iphone-side-button iphone-side-button-b" aria-hidden="true" />
        <div className="iphone-side-button iphone-side-button-c" aria-hidden="true" />
        <div className="iphone-screen">
          <div className="iphone-dynamic-island" aria-hidden="true"><i /><span /></div>
          <div className="iphone-status"><span>9:41</span><span>5G&nbsp;&nbsp;●</span></div>

          <video className="sarah-video-placeholder" autoPlay muted loop playsInline poster="/assets/avatar-sarah-v2.png" aria-label="Replaceable looping background for Sarah" />
          <Image src="/assets/avatar-sarah-v2.png" alt="Sarah, Ringlya AI receptionist" fill priority sizes="(max-width: 760px) 82vw, 390px" className="sarah-phone-portrait" />
          <div className="sarah-screen-wash" aria-hidden="true" />

          {callState === "idle" && (
            <div className="sarah-idle-screen">
              <div className="incoming-label"><span /> Incoming call</div>
              <div className="sarah-caller-name"><h2>Sarah</h2><p>Ringlya AI receptionist</p></div>
              <button type="button" className="sarah-answer-button" onClick={() => void startCall()}>
                <span className="answer-pulse" aria-hidden="true"><i /><Phone /></span>
                <span>Click to answer</span>
              </button>
            </div>
          )}

          {callState === "connecting" && (
            <div className="sarah-connecting-screen">
              <span className="connecting-orbit"><Phone /></span>
              <h2>Connecting…</h2>
              <p>{permissionNote}</p>
              <small>Powered by Vapi web voice.</small>
            </div>
          )}

          {callState === "active" && (
            <div className="sarah-active-screen">
              <div className="active-call-top"><span className="active-dot" /> Live with Sarah <strong>{formatTime(seconds)}</strong></div>
              <div className="sarah-active-identity"><h2>Sarah</h2><p>{isMuted ? "Microphone muted" : isThinking ? "Thinking…" : isSpeaking ? "Speaking" : activeSpeaker === "user" ? "Hearing you" : "Listening"}</p></div>
              <div className={`live-waveform ${isSpeaking ? "is-speaking" : ""}`} aria-label={isSpeaking ? "Sarah is speaking" : "Listening for your voice"}>
                {[9,18,30,14,38,22,44,27,36,17,31,12,24,8].map((height, index) => <i key={index} style={{ height: Math.max(8, Math.round(height * (.55 + audioLevel))) }} />)}
              </div>
              <div className="live-captions" aria-label="Live captions">
                <span className="caption-label">Live captions</span>
                {captions.slice(-2).map((caption, index) => <p key={`${caption.speaker}-${index}`}><strong>{caption.speaker}</strong>{caption.text}</p>)}
              </div>
              <div className="active-call-controls">
                <button type="button" onClick={toggleMute} aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}>{isMuted ? <MicOff /> : <Mic />}<span>{isMuted ? "Unmute" : "Mute"}</span></button>
                <button type="button" className="end-call-control" onClick={endCall} aria-label="End call"><PhoneOff /><span>End</span></button>
              </div>
            </div>
          )}

          {callState === "ended" && (
            <div className="sarah-ended-screen"><span><Check /></span><h2>Call ended</h2><p>Thanks for speaking with Sarah.</p></div>
          )}

          <div className="iphone-home-indicator" aria-hidden="true" />
        </div>
      </div>

      <div className="trusted-by-strip" aria-label="Trusted by growing service teams">
        <p>Trusted by</p>
        <div className="trusted-logo-viewport">
          <div className="trusted-logo-track">
            {[...trustedBrands, ...trustedBrands].map((brand, index) => <span key={`${brand}-${index}`}><i>{brand.slice(0, 1)}</i>{brand}</span>)}
          </div>
        </div>
      </div>
      <div className="phone-trust-note"><ShieldCheck /> Live Vapi voice demo · No phone number required</div>
    </div>
  );
}
