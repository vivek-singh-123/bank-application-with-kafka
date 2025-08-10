import React, { useState, useEffect, useRef } from 'react';

export default function VoiceInput({ onResult }) {
  const [listening, setListening] = useState(false);

  // Refs to manage SpeechRecognition and its state
  const recognitionRef    = useRef(null);
  const shouldBeListening = useRef(false);
  const isRecognizing     = useRef(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error('Web Speech API not supported');
      return;
    }

    const recog = new SpeechRecognition();
    recog.continuous       = true;      // stay open
    recog.lang             = 'en-US';
    recog.interimResults   = false;     // only final results
    recog.maxAlternatives  = 1;

    // Fired when recognition actually starts
    recog.onstart = () => {
      isRecognizing.current = true;
      setListening(true);
      console.log('🟢 Recognition started');
    };

    // Handle final transcript
    recog.onresult = event => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim();
      onResult(transcript);
    };

    // If an error occurs
    recog.onerror = event => {
      console.error('Speech recognition error', event.error);
    };

    // Fired when recognition stops (either manually or after a pause)
    recog.onend = () => {
      isRecognizing.current = false;
      console.log('🔴 Recognition ended');
      if (shouldBeListening.current) {
        // Auto-restart if the user didn’t hit “Stop”
        recog.start();
      } else {
        setListening(false);
      }
    };

    recognitionRef.current = recog;
  }, [onResult]);

  const startListening = () => {
    const recog = recognitionRef.current;
    if (!recog || isRecognizing.current) return;

    shouldBeListening.current = true;
    recog.start();
  };

  const stopListening = () => {
    const recog = recognitionRef.current;
    if (!recog || !isRecognizing.current) return;

    shouldBeListening.current = false;
    recog.stop();
  };

  return (
    <div style={{ textAlign: 'center', margin: '1rem 0' }}>
      <button
        onClick={listening ? stopListening : startListening}
        style={{
          fontSize: '1.5rem',
          padding: '0.5rem 1rem',
          borderRadius: '50%',
          background: listening ? '#c00' : '#4caf50',
          color: '#fff',
          border: 'none'
        }}
      >
        {listening ? '🎙️ Listening…' : '🎤 Speak'}
      </button>
    </div>
  );
}
