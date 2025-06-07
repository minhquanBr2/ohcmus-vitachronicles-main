"use client";

import { SEARCH_TAG_CONFIG } from "@configs";
import { HISTORY_CONFIG } from "@configs/history.config";
import { SESSION_COOKIE } from "@constants";
import { useAuth } from "@contexts/Auth";
import { useNotification } from "@contexts/Notifcation";
import { ClientSideCookieClient } from "@utils";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import {
  AdvanceSearches,
  HistoryProps,
  ImageResponse,
  SearchReponse
} from "types";
import { v4 } from "uuid";
import { HomepageContext } from "./context";

type HomepageProviderProps = {
  children: React.ReactNode;
};

export function HomepageProvider({ children }: HomepageProviderProps) {
  const { notify } = useNotification();
  const {
    loadingLogout,
    loadingSignIn,
    loadingSignIn2,
    openSignIn,
    isSignIn,
    setOpenSignIn,
    selectedEvaluation,
    selectedTask,
  } = useAuth();

  const [enableSearchByEnter, setEnableSearchByEnter] = useState(false);

  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [qa, setQa] = useState("");
  const [openQAPopUp, setOpenQAPopUp] = useState(false);
  const [showAdvancedSearches, setShowAdvancedSearches] = useState(false);

  const [displayType, setDisplayType] = useState("single");
  const [search, setSearch] = useState("");
  const [searchLength, setSearchLength] = useState(0);

  const [advances, setAdvances] = useState<AdvanceSearches>({
    [SEARCH_TAG_CONFIG.TIMELINE.id]: [],
    [SEARCH_TAG_CONFIG.LOCATION.id]: [],
    [SEARCH_TAG_CONFIG.OCR.id]: [],
    [SEARCH_TAG_CONFIG.CONCEPT.id]: [],
  });

  const [model, setModel] = useState("LSC_ensemble");
  const [mode, setMode] = useState("moment");
  const [searchResult, setSearchResult] = useState<SearchReponse | undefined>();
  const [notSearchYet, setNotSearchYet] = useState(true);
  const [loading, setLoading] = useState(false);
  const [enableFetchText, setEnableFetchText] = useState(false);
  const [stateId, setStateId] = useState<string | null>(null);

  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedImagesTimeline, setSelectedImagesTimeline] = useState<
    string[]
  >([]);
  const [likeImages, setLikeImages] = useState<string[]>([]);
  const [dislikeImages, setDislikeImages] = useState<string[]>([]);

  const [selectedZoomIndex, setSelectedZoomIndex] = useState<number>(0);
  const [selectedZoomCluster, setSelectedZoomCluster] = useState<
    ImageResponse[]
  >([]);
  const [selectedViewTimeline, setSelectedViewTimeline] = useState<string>("");
  const [openCarousel, setOpenCarousel] = useState(false);
  const [openTimeline, setOpenTimeline] = useState(false);

  const [history, setHistory] = useState<HistoryProps[]>([]);

  const addHistory = useCallback((h: HistoryProps) => {
    let newHistory = [...history];
    if (newHistory.length === HISTORY_CONFIG.MAX_DISPLAYED_ITEMS) {
      newHistory.splice(0, 1);
    }
    newHistory.push(h);
    setHistory(newHistory);
    ClientSideCookieClient.set(HISTORY_CONFIG.COOKIE_NAME, JSON.stringify(newHistory));
  }, [history]);

  const removeHistory = useCallback((index: number) => {
    let newHistory = [...history];
    newHistory.splice(index, 1);
    setHistory(newHistory);
    ClientSideCookieClient.set(HISTORY_CONFIG.COOKIE_NAME, JSON.stringify(newHistory));
  }, [history]);

  const onAddAdvancedSearch = useCallback((id: string) =>
    Object.entries(SEARCH_TAG_CONFIG).forEach(
      ([key, _value]) => {
        if (id.startsWith(_value.id)) {
          setAdvances((advance) => ({
            ...advance,
            [_value.id]: [
              ...advance[_value.id].filter(item => item.id !== id),
              {
                id,
                value: ''
              }
            ]
          }
          ));
          return;
        }
      }
    ), []);


  const onRemoveAllAdvancedSearches = useCallback(() => {
    setAdvances({
      [SEARCH_TAG_CONFIG.TIMELINE.id]: [],
      [SEARCH_TAG_CONFIG.LOCATION.id]: [],
      [SEARCH_TAG_CONFIG.OCR.id]: [],
      [SEARCH_TAG_CONFIG.CONCEPT.id]: [],
    });
  }, []);

  const onChangeAdvancedSearch = useCallback((id: string, value: string) =>
    Object.entries(SEARCH_TAG_CONFIG).forEach(
      ([key, _value]) => {
        if (id.startsWith(_value.id)) {
          setAdvances((advance) => ({
            ...advance,
            [_value.id]: [
              ...advance[_value.id].filter(item => item.id !== id),
              {
                id,
                value
              }
            ]
          }
          ));
          return;
        }
      }
    ), []);

  const onRemoveAdvancedSearch = useCallback((id: string) =>
    Object.entries(SEARCH_TAG_CONFIG).forEach(
      ([key, _value]) => {
        if (id.startsWith(_value.id)) {
          setAdvances((advance) => ({
            ...advance,
            [_value.id]: [
              ...advance[_value.id].filter(item => item.id !== id),
            ]
          }
          ));
          return;
        }
      }
    ), []);

  const onLoadSearch = useCallback((index: number) => {
    setSearch(history[index].text ?? '');
    setAdvances({
      [SEARCH_TAG_CONFIG.TIMELINE.id]: history[index].timeline?.map(item => ({ id: SEARCH_TAG_CONFIG.TIMELINE.id + v4(), value: item })) ?? [],
      [SEARCH_TAG_CONFIG.LOCATION.id]: history[index].location?.map(item => ({ id: SEARCH_TAG_CONFIG.LOCATION.id + v4(), value: item })) ?? [],
      [SEARCH_TAG_CONFIG.OCR.id]: history[index].ocr?.map(item => ({ id: SEARCH_TAG_CONFIG.OCR.id + v4(), value: item })) ?? [],
      [SEARCH_TAG_CONFIG.CONCEPT.id]: history[index].concept?.map(item => ({ id: SEARCH_TAG_CONFIG.CONCEPT.id + v4(), value: item })) ?? [],
    });
    setEnableFetchText(true);
  }, [history]);

  const uploadImage = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("files", file);

      setNotSearchYet(false);
      setLoading(true);

      axios
        .post(
          "http://selab.nhtlongcs.com:20890/search/visual",
          {
            mode: mode === "similar" ? "moment" : mode,
            urls: null,
            files: file,
            model,
          },
          {
            headers: {
              "content-type": "multipart/form-data",
            },
          }
        )
        .then((response) => {
          setSearchResult(response.data);
        })
        .catch((error) => {
          console.log(error);
          if (setSearchResult) {
            setSearchResult(undefined);
            setStateId(null);
          }
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [mode, model]
  );

  const onSubmitFeedback = useCallback(() => {
    setLoading(true);
    axios
      .post("http://selab.nhtlongcs.com:20890/search/feedback", {
        positive: likeImages,
        negative: dislikeImages,
        state_id: stateId,
        mode: mode === "similar" ? "moment" : mode,
        model,
      })
      .then((response) => {
        const state_id = response.data.state_id;
        if (state_id) {
          setStateId(state_id);
        }
        axios
          .post("http://selab.nhtlongcs.com:20890/chat/filter", {
            state_id: state_id,
            mode: mode === "similar" ? "moment" : mode,
            text: search,
            model,
            filters: {
              timeline: advances[SEARCH_TAG_CONFIG.TIMELINE.id].map(item => item.value),
              ocr: advances[SEARCH_TAG_CONFIG.OCR.id].map(item => item.value),
              concepts: advances[SEARCH_TAG_CONFIG.CONCEPT.id].map(item => item.value),
              color: [],
              caption: [],
              objects: [],
              month: [],
              year: [],
              location: advances[SEARCH_TAG_CONFIG.LOCATION.id].map(item => item.value),
              range_time: [],
            },
          })
          .then((response) => {
            setSearchResult(response.data);
          })
          .catch((error) => {
            console.log(error);
            if (setSearchResult) {
              setSearchResult(undefined);
              setStateId(null);
            }
          })
          .finally(() => {
            setLoading(false);
            setEnableFetchText(false);
            setDislikeImages([]);
            setLikeImages([]);
          });
        notify("Feedback successfully!", "success");
      })
      .catch((error) => {
        console.log(error);
        notify("Something went wrong when feedback", "error");
        setLoading(false);
        setEnableFetchText(false);
        setDislikeImages([]);
        setLikeImages([]);
        setSearchResult(undefined);
        setStateId(null);
      });
  }, [likeImages, dislikeImages, stateId]);

  const submit = useCallback(
    (
      page: "section-timeline" | "search-page" | "qa" = "search-page",
      isqa: boolean = false
    ) => {
      const ids =
        page === "search-page"
          ? selectedImages
          : page === "section-timeline"
            ? selectedImagesTimeline
            : [];

      // console.log(ids)
      const session = ClientSideCookieClient.get(SESSION_COOKIE);
      if (!isSignIn || !session) {
        notify("Please sign in first", "error");
        setOpenSignIn(true);
        return;
      }
      if (loadingSubmit) {
        notify("Please wait while submiting", "warn");
        return;
      }
      setLoadingSubmit(true);
      axios
        .post(
          `https://vbs.videobrowsing.org/api/v2/submit/${selectedEvaluation}?session=${session}`,
          {
            answerSets: [
              {
                taskId: selectedTask,
                answers: isqa
                  ? [
                    {
                      text: qa,
                    },
                  ]
                  : ids.map((id) => ({
                    mediaItemName: id,
                  })),
              },
            ],
          }
        )
        .then((response) => {
          console.log(response.status);
          if (isqa) {
            setOpenQAPopUp(false);
          }
          notify(
            `Submission ${response.data.status ? "completed!" : "got error!"
            } - ${response.data.description}`,
            "info"
          );
        })
        .catch((error) => {
          console.log(error);
          if (error.response) {
            console.log(error.response.data); // => the response payload
            notify(
              `Submission got error! - ${error.response.data.description}`,
              "error"
            );
          } else {
            notify(`Submission got error! - ${error}`, "error");
          }
        })
        .finally(() => {
          setSelectedImages([]);
          setSelectedImagesTimeline([]);
          setQa("");
          setLoadingSubmit(false);
        });
    },
    [
      isSignIn,
      selectedImages,
      selectedImagesTimeline,
      selectedEvaluation,
      selectedTask,
      qa,
    ]
  );

  useEffect(() => {
    if (enableFetchText && !loading) {
      setNotSearchYet(false);
      setLoading(true);
      setShowAdvancedSearches(false);

      axios
        .post("http://selab.nhtlongcs.com:20890/search/text", {
          mode: mode === "similar" ? "moment" : mode,
          text: search,
          state_id: null,
          model,
        })
        .then((response) => {
          const state_id = response.data.state_id;
          setStateId(response.data.state_id);
          axios
            .post("http://selab.nhtlongcs.com:20890/chat/filter", {
              state_id: state_id,
              mode: mode === "similar" ? "moment" : mode,
              text: search,
              model,
              filters: {
                timeline: advances[SEARCH_TAG_CONFIG.TIMELINE.id].map(item => item.value),
                ocr: advances[SEARCH_TAG_CONFIG.OCR.id].map(item => item.value),
                concepts: advances[SEARCH_TAG_CONFIG.CONCEPT.id].map(item => item.value),
                color: [],
                caption: [],
                objects: [],
                month: [],
                year: [],
                location: advances[SEARCH_TAG_CONFIG.LOCATION.id].map(item => item.value),
                range_time: [],
              },
            })
            .then((response) => {
              setSearchResult(response.data);
              addHistory({
                text: search,
                location: advances[SEARCH_TAG_CONFIG.LOCATION.id].map(item => item.value),
                timeline: advances[SEARCH_TAG_CONFIG.TIMELINE.id].map(item => item.value),
                ocr: advances[SEARCH_TAG_CONFIG.OCR.id].map(item => item.value),
                concept: advances[SEARCH_TAG_CONFIG.CONCEPT.id].map(item => item.value),
                mode,
                model,

              })
            })
            .catch((error) => {
              console.log(error);
              if (setSearchResult) {
                setSearchResult(undefined);
                setStateId(null);
              }
            })
            .finally(() => {
              setLoading(false);
              setEnableFetchText(false);
              setSelectedImages([]);
              setDislikeImages([]);
              setLikeImages([]);
            });
        })
        .catch((error) => {
          console.log(error);
          setLoading(false);
          if (setSearchResult) {
            setSearchResult(undefined);
            setStateId(null);
          }
        }).finally(() => {
          setDislikeImages([]);
          setSelectedImages([]);
          setLikeImages([]);
        });
    }
  }, [enableFetchText]);

  useEffect(() => {
    if (stateId) {
      axios
        .post("http://selab.nhtlongcs.com:20890/settings/change-cluster", {
          state_id: stateId,
          mode: mode === "similar" ? "moment" : mode,
          model,
        })
        .then((response) => {
          setSearchResult(response.data);
          if (response.data.state_id) {
            setStateId(response.data.state_id);
          } else {
            setStateId(null);
          }
        })
        .catch((error) => {
          console.log(error);
          if (setSearchResult) {
            setSearchResult(undefined);
            setStateId(null);
          }
        })
        .finally(() => {
          setLoading(false);
          setEnableFetchText(false);
        });
    }
  }, [mode]);

  useEffect(() =>
    setEnableSearchByEnter(!(loadingSubmit || loadingLogout || loadingSignIn || loadingSignIn2 || openSignIn))
    , [loadingSubmit, loadingLogout, loadingSignIn, loadingSignIn2, openSignIn]);

  useEffect(() => {
    const historyCookies = ClientSideCookieClient.get(HISTORY_CONFIG.COOKIE_NAME);
    if (historyCookies) {
      setHistory(JSON.parse(historyCookies));
    }
  }, []);

  // console.log(search, JSON.stringify(advances));

  return (
    <HomepageContext.Provider
      value={{
        onAddAdvancedSearch,
        onRemoveAdvancedSearch,
        onRemoveAllAdvancedSearches,

        enableSearchByEnter,
        search,
        setSearch,
        searchLength,
        setSearchLength,
        model,

        advances,
        onChangeAdvancedSearch,

        setModel,
        mode,
        setMode,
        searchResult,
        setSearchResult,
        notSearchYet,
        setNotSearchYet,
        loading,
        setLoading,
        enableFetchText,
        setEnableFetchText,
        uploadImage,

        selectedImages,
        setSelectedImages,
        selectedImagesTimeline,
        setSelectedImagesTimeline,
        likeImages,
        setLikeImages,
        dislikeImages,
        setDislikeImages,
        displayType,
        setDisplayType,
        selectedZoomIndex,
        setSelectedZoomIndex,
        selectedZoomCluster,
        setSelectedZoomCluster,
        selectedViewTimeline,
        setSelectedViewTimeline,
        openCarousel,
        setOpenCarousel,
        openTimeline,
        setOpenTimeline,
        onSubmitFeedback,
        submit,
        loadingSubmit,
        setLoadingSubmit,
        qa,
        setQa,
        openQAPopUp,
        setOpenQAPopUp,

        showAdvancedSearches,
        setShowAdvancedSearches,

        history,
        addHistory,
        removeHistory,
        onLoadSearch
      }}
    >
      {children}
    </HomepageContext.Provider>
  );
}
