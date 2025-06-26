'use client';
import React, { useState, useRef } from 'react';
import './styles.sass';


export function VoiceButton() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunksRef.current = [];

    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm';

    const mediaRecorder = new MediaRecorder(stream, { mimeType });

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    console.log('Recording started');
  };

  const stopRecording = (): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const mediaRecorder = mediaRecorderRef.current;
      if (!mediaRecorder) return reject('No active recorder');

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: mediaRecorder.mimeType,
        });

        // 🔒 Cleanup mic usage
        mediaRecorder.stream.getTracks().forEach((track) => track.stop());
        mediaRecorderRef.current = null;

        console.log('Recording stopped, blob size:', audioBlob.size);
        resolve(audioBlob);
      };

      // ✅ Add a slight delay to flush audio
      setTimeout(() => {
        mediaRecorder.stop();
      }, 100);
    });
  };

  const toggleRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      setTranscript('(Transcribing...)');
      try {
        const audioBlob = await stopRecording();
        const formData = new FormData();
        formData.append('file', audioBlob, 'audio.webm');
        formData.append('model', 'whisper-1');
        formData.append('response_format', 'text');

        const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_OPENAI_API_KEY}`,
          },
          body: formData,
        });

        const text = await response.text();
        // setTranscript(text);
        // NEW: Set the search context with the transcription
        setSearch(text);
      } catch (err) {
        console.error(err);
        setTranscript('Transcription failed.');
      } finally {
        setLoading(false);
      }
    } else {
      try {
        await startRecording();
        setIsRecording(true);
        setTranscript('(Listening...)');
      } catch (err) {
        console.error(err);
        setTranscript('Microphone access denied.');
      }
    }
  };

  return (
    <div className="voice-container">
      <button className="voice-button" onClick={toggleRecording} disabled={loading}>
        <svg
          className="mic-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill={isRecording ? 'red' : 'white'}
        >
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3s-3 1.34-3 3v6c0 1.66 1.34 3 3 3z"/>
          <path d="M17.3 11c0 3-2.4 5.4-5.3 5.4s-5.3-2.4-5.3-5.4H5c0 3.6 2.8 6.5 6.3 6.9V21h1.5v-3.1c3.5-.4 6.2-3.3 6.2-6.9h-1.7z"/>
        </svg>
      </button>
      <p className="transcript">{transcript}</p>
    </div>
  );
}
// This code implements a voice search button that allows users to record their voice, transcribe it using OpenAI's Whisper model, and display the transcription.
