'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Vapi from '@vapi-ai/web';

type AgentState = 'idle' | 'connecting' | 'listening' | 'processing' | 'speaking';

interface UseVoiceAgentProps {
  onTranscriptUpdate?: (role: 'user' | 'assistant', text: string) => void;
  assistantId?: string; // Optional: allow overriding the assistant ID
  doctorName?: string;
}

const vapiPublicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || '';
const defaultAssistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || '';

export function useVoiceAgent({ onTranscriptUpdate, assistantId = defaultAssistantId, doctorName }: UseVoiceAgentProps = {}) {
  const [state, setState] = useState<AgentState>('idle');
  const [isSupported, setIsSupported] = useState(true); // Vapi Web SDK supports most modern browsers
  const vapiRef = useRef<any>(null);

  useEffect(() => {
    if (!vapiPublicKey) {
        console.error("Missing NEXT_PUBLIC_VAPI_PUBLIC_KEY env variable");
        return;
    }

    const vapi = new Vapi(vapiPublicKey);
    vapiRef.current = vapi;

    // Vapi Event Listeners
    vapi.on('call-start', () => {
        setState('listening');
    });

    vapi.on('call-end', () => {
        setState('idle');
    });

    vapi.on('speech-start', () => {
        setState('listening');
    });

    vapi.on('speech-end', () => {
        setState('processing');
    });
    
    // Using 'message' event for transcripts and function calls if needed
    vapi.on('message', (message: any) => {
        if (message.type === 'transcript') {
           if (message.transcriptType === 'partial' || message.transcriptType === 'final') {
               // Vapi sends transcript objects
               // message.transcript is the text
               // message.role might be inferred or we assume user if it's input
               // Actually Vapi 'transcript' message usually contains the user speech.
               // For assistant speech, it might be different or we track it via 'speech-start' logic but getting text is trickier.
               // Let's rely on transcript for user.
               if (onTranscriptUpdate && message.transcript) {
                   onTranscriptUpdate('user', message.transcript);
               }
           }
        }
    });
    
    // Verify specific events for assistant speech if available or fallback to state
    
    return () => {
        vapi.stop();
    };
  }, [onTranscriptUpdate]);

  const startListening = useCallback(() => {
    if (!vapiRef.current) return;
    if (!assistantId) {
        console.error("No Assistant ID provided");
        return;
    }
    
    setState('connecting');
    try {
        vapiRef.current.start(assistantId, {
            variableValues: {
                doctorName,
            },
        });
    } catch (err) {
        console.error("Failed to start Vapi", err);
        setState('idle');
    }
  }, [assistantId, doctorName]);

  const stop = useCallback(() => {
    if (!vapiRef.current) return;
    vapiRef.current.stop();
    // State update handled by 'call-end' event
  }, []);

  // 'speak' is generally handled by Vapi agent, but if we need to send text to it:
  const speak = useCallback((text: string) => {
      // Vapi doesn't standardized a simple 'speak' method for just TTS in the same way, 
      // typically you interact with the agent. 
      // However, we can send a message to the assistant if configured to handle it.
      // For now, we'll leave this empty or log a warning as Vapi drives the conversation.
      console.warn("Manual 'speak' is not typically used with Vapi as the Agent handles the conversation flow.");
  }, []);

  return {
    state,
    isSupported,
    startListening,
    stop,
    speak
  };
}
