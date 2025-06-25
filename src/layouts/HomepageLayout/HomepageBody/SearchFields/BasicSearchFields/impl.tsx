'use client';
import { SEARCH_TAG_CONFIG } from "@configs";
import { useHomepage } from "@contexts";
import { SearchField, TagInput } from "@shared-components";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SearchFieldButton } from "../SearchFieldButton";
import "./styles.sass";
import { UploadVisualButton } from "./UploadVisualButton";

export function BasicSearchFields() {
  const {
    search,
    setSearch,
    setEnableFetchText,
    loadingSubmit,
    enableSearchByEnter,
    setShowAdvancedSearches,
    onRemoveAdvancedSearch,
    searchLength,
    onChangeAdvancedSearch,
    advances,
  } = useHomepage();

  const enableSearch = useCallback(
    () => setEnableFetchText && setEnableFetchText(true),
    [setEnableFetchText]
  );

  const onChanceSearchFocus = useCallback(
    (focus: boolean) => {
      if (focus) {
        setShowAdvancedSearches(focus);
      }
    },
    [setShowAdvancedSearches]
  );

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Enter" && setEnableFetchText && enableSearchByEnter) {
        setEnableFetchText(true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    // Clean up the event listener when the component unmounts
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [setEnableFetchText, loadingSubmit, enableSearchByEnter]);

  const advancedSearchs = useMemo(() => {
    const items: JSX.Element[] = [];
    Object.entries(advances).forEach(([key, value]) => {
      value.forEach((item) => {
        if (item.id.startsWith(SEARCH_TAG_CONFIG.LOCATION.id)) {
          items.push(
            <TagInput
              id={item.id}
              tagInputType="location"
              onRemove={onRemoveAdvancedSearch}
              value={value.find((v) => v.id === item.id)?.value ?? ""}
              onChange={onChangeAdvancedSearch}
            />
          );
        } else if (item.id.startsWith(SEARCH_TAG_CONFIG.TIMELINE.id)) {
          items.push(
            <TagInput
              id={item.id}
              tagInputType="timeline"
              onRemove={onRemoveAdvancedSearch}
              value={value.find((v) => v.id === item.id)?.value ?? ""}
              onChange={onChangeAdvancedSearch}
            />
          );
        } else if (item.id.startsWith(SEARCH_TAG_CONFIG.OCR.id)) {
          items.push(
            <TagInput
              id={item.id}
              tagInputType="ocr"
              onRemove={onRemoveAdvancedSearch}
              value={value.find((v) => v.id === item.id)?.value ?? ""}
              onChange={onChangeAdvancedSearch}
            />
          );
        } else if (item.id.startsWith(SEARCH_TAG_CONFIG.CONCEPT.id)) {
          items.push(
            <TagInput
              id={item.id}
              tagInputType="concept"
              onRemove={onRemoveAdvancedSearch}
              value={value.find((v) => v.id === item.id)?.value ?? ""}
              onChange={onChangeAdvancedSearch}
            />
          );
        }
      });
    });
    return items;
  }, [advances]);

  const advancedSearchsRef = useRef<HTMLDivElement>(null);
  const [advancedSearchHeight, setAdvancedSearchHeight] = useState(0);

  useLayoutEffect(() => {
    const updateSearchHeight = () => {
      if (advancedSearchsRef.current) {
        setAdvancedSearchHeight(advancedSearchsRef.current.offsetHeight);
      }
    }
    window.addEventListener('resize', updateSearchHeight);
    updateSearchHeight();
    return () => window.removeEventListener('resize', updateSearchHeight);
  },);

// Move all code from Voice Search Button to this file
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
      // setTranscript('(Transcribing...)');
      console.log('Transcribing...');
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
        console.log('Transcription result:', text);
        // NEW: Set the search context with the transcription
        setSearch(text);
      } catch (err) {
        console.error(err);
        // setTranscript('Transcription failed.');
      } finally {
        setLoading(false);
      }
    } else {
      try {
        await startRecording();
        setIsRecording(true);
        // setTranscript('(Listening...)');
        console.log('Listening...');
      } catch (err) {
        console.error(err);
        setTranscript('Microphone access denied.');
      }
    }
  };

// END moving all code from Voice Search Button to this file

  return (
    <div className="basic-search-fields">
      <SearchField
        prefix="search"
        placeholder={`${advances[SEARCH_TAG_CONFIG.CONCEPT.id].length > 0 ||
          advances[SEARCH_TAG_CONFIG.LOCATION.id].length > 0 ||
          advances[SEARCH_TAG_CONFIG.OCR.id].length > 0 ||
          advances[SEARCH_TAG_CONFIG.TIMELINE.id].length > 0
          ? ""
          : "Search for an image in your library!"
          }
          `}
        className="basic-search-fields__query-search"
        value={search}
        onChange={setSearch}
        onChangeFocused={onChanceSearchFocus}
        onClick={() => onChanceSearchFocus(true)}
        style={{
          height: `${Math.max(50, advancedSearchHeight + 10)}px`,
        }}
      >
        <UploadVisualButton className="basic-search-fields__search-visual-btn" />
        <div
          className="basic-search-fields__advanced-searchs"
          style={{
            left: `calc(60px + ${searchLength}px)`,
            right: `calc(50px)`,
          }}
          ref={advancedSearchsRef}
        >
          {advancedSearchs.map((search) => search)}
        </div>
      </SearchField>

      <SearchFieldButton
        className="basic-search-fields__search-btn"
        onClick={enableSearch}
        style={{
          height: `${Math.max(50, advancedSearchHeight + 10)}px`,
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.7233 13.8365H14.7296L14.3774 13.4969C15.6527 12.0176 16.3536 10.1292 16.3522 8.1761C16.3522 6.55902 15.8727 4.97826 14.9743 3.63371C14.0759 2.28915 12.7989 1.2412 11.305 0.622372C9.81097 0.0035426 8.16703 -0.158371 6.58102 0.157105C4.99502 0.472582 3.53818 1.25128 2.39473 2.39473C1.25128 3.53818 0.472582 4.99502 0.157105 6.58102C-0.158371 8.16703 0.0035426 9.81097 0.622372 11.305C1.2412 12.7989 2.28915 14.0759 3.63371 14.9743C4.97826 15.8727 6.55902 16.3522 8.1761 16.3522C10.2013 16.3522 12.0629 15.6101 13.4969 14.3774L13.8365 14.7296V15.7233L20.1258 22L22 20.1258L15.7233 13.8365ZM8.1761 13.8365C5.04403 13.8365 2.51573 11.3082 2.51573 8.1761C2.51573 5.04403 5.04403 2.51573 8.1761 2.51573C11.3082 2.51573 13.8365 5.04403 13.8365 8.1761C13.8365 11.3082 11.3082 13.8365 8.1761 13.8365Z"
            fill="white"
          />
        </svg>
      </SearchFieldButton>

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
