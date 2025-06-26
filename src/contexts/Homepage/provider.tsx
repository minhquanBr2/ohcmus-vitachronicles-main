"use client";

import { SEARCH_TAG_CONFIG } from "@configs";
import { HISTORY_CONFIG } from "@configs/history.config";
import { SESSION_COOKIE } from "@constants";
import { useAuth } from "@contexts/Auth";
import { useNotification } from "@contexts/Notifcation";
import { ClientSideCookieClient } from "@utils";
import axios from "axios";
import { useCallback, useEffect, useState, useRef } from "react";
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
  const qaButtonRef = useRef(null); // 🔧 Add this line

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
  const [userMode, setUserMode] = useState("novice");
  const [searchResult, setSearchResult] = useState<SearchReponse | undefined>();
  const [notSearchYet, setNotSearchYet] = useState(true);
  const [loading, setLoading] = useState(false);
  const [enableFetchText, setEnableFetchText] = useState(false);
  const [stateId, setStateId] = useState<string | null>(null);

  const [selectedImages, setSelectedImages] = useState<{ id: string; name: string }[]>([]);
  const [selectedImagesTimeline, setSelectedImagesTimeline] = useState<{ id: string; name: string }[]>([]);

  const [likeImages, setLikeImages] = useState<string[]>([]);
  const [dislikeImages, setDislikeImages] = useState<string[]>([]);

  const [selectedZoomIndex, setSelectedZoomIndex] = useState<number>(0);
  const [selectedZoomCluster, setSelectedZoomCluster] = useState<
    ImageResponse[]
  >([]);
  const [selectedViewTimeline, setSelectedViewTimeline] = useState<{ id: string; name: string; location: string; date: string; time: string } | null>(null);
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
          "http://158.37.65.49:8002/search/search_with_image_query", {
            // mode: mode === "similar" ? "moment" : mode,
            // urls: null,
            image_base64: await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                resolve(reader.result as string);
              };
              reader.onerror = reject;
              reader.readAsDataURL(file);
            }
            ),
            dataset: "lsc24",
            model: "clips",
          })
        .then((response) => {
          const transformedData = transformResponse(response.data);
          setSearchResult(transformedData);
          setStateId(transformedData?.state_id || null);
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
      .post("http://158.37.65.49:8002/feedback", {
        dataset: "lsc24",
        model: "clips",
        dislike: {
          ids: dislikeImages,
          limit: 60,
        },
        like: {
          ids: likeImages,
          limit: 60,
          prior_scores: likeImages.map(image => 1.0),
        },
      })
      .then((response) => {
        console.log("Feedback response data:", response);
        const feedbackData = transformResponseFeedback(response.data);
        const likeFeedback = feedbackData?.[0];
        const dislikeFeedback = feedbackData?.[1];

        const transformedData = mergeFeedbackWithPrev(
          likeFeedback,
          dislikeFeedback,
          searchResult
        );

        if (!transformedData) {
          notify("No feedback data returned", "error");
          return;
        }

        setSearchResult(transformedData);
        setStateId(transformedData.state_id);
        notify("Feedback successfully!", "success");
      })
      .catch((error) => {
        console.log(error);
        notify("Something went wrong when feedback", "error");
        setSearchResult(undefined);
        setStateId(null);
      })
      .finally(() => {
        setLoading(false);
        setEnableFetchText(false);
        setDislikeImages([]);
        setLikeImages([]);
      });
  }, [likeImages, dislikeImages, stateId]);


  const submit = useCallback(
    (
      page: "section-timeline" | "search-page" | "qa" = "search-page",
      isqa: boolean = false
    ) => {
      const names =
        page === "search-page"
          ? selectedImages.map((item) => item.name)
          : page === "section-timeline"
            ? selectedImagesTimeline.map((item) => item.name)
            : [];

      console.log("selectedImages", selectedImages);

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
                  : names.map((name) => ({
                    mediaItemName: name,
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


  const submitSingleImage = useCallback((imageName: string) => {
    const session = ClientSideCookieClient.get(SESSION_COOKIE);

    if (!isSignIn || !session) {
      notify("Please sign in first", "error");
      setOpenSignIn(true);
      return;
    }

    if (loadingSubmit) {
      notify("Please wait while submitting", "warn");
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
              answers: [{ mediaItemName: imageName }],
            },
          ],
        }
      )
      .then((response) => {
        notify(
          `Submission ${response.data.status ? "completed!" : "got error!"} - ${response.data.description}`,
          "info"
        );
      })
      .catch((error) => {
        if (error.response) {
          notify(`Submission error - ${error.response.data.description}`, "error");
        } else {
          notify(`Submission error - ${error}`, "error");
        }
      })
      .finally(() => {
        setQa?.(""); // optional
        setLoadingSubmit(false);
      });
  }, [isSignIn, selectedEvaluation, selectedTask, loadingSubmit]);

  useEffect(() => {
    if (enableFetchText && !loading) {
      setNotSearchYet(false);
      setLoading(true);
      setShowAdvancedSearches(false);

      console.log("advances", advances);

      axios
        .post("http://158.37.65.49:8002/search/search_with_text_query", {
          dataset: "lsc24",
          model: "clips",
          text_query: search,
          display_window_size: 1,
          filters: {
            date: advances[SEARCH_TAG_CONFIG.TIMELINE.id].map(item => item.value)[0],
            location: advances[SEARCH_TAG_CONFIG.LOCATION.id].map(item => item.value)[0],
            ocr: advances[SEARCH_TAG_CONFIG.OCR.id].map(item => item.value)[0],
          }
        })
        .then((response) => {
          const transformedData = transformResponse(response.data);
          setSearchResult(transformedData);
          setStateId(transformedData?.state_id || null);

          // Optional: You can still save basic history here
          addHistory({
            text: search,
            location: [],
            timeline: [],
            ocr: [],
            concept: [],
            mode,
            model,
          });
        })
        .catch((error) => {
          console.log(error);
          setSearchResult(undefined);
          setStateId(null);
        })
        .finally(() => {
          setLoading(false);
          setEnableFetchText(false);
          setSelectedImages([]);
          setDislikeImages([]);
          setLikeImages([]);
        });
    }
  }, [enableFetchText]);

  // console.log("searchResult", searchResult);

  // useEffect(() => {
  //   if (stateId) {
  //     axios
  //       .post("http://selab.nhtlongcs.com:20890/settings/change-cluster", {
  //         state_id: stateId,
  //         mode: mode === "similar" ? "moment" : mode,
  //         model,
  //       })
  //       .then((response) => {
  //         setSearchResult(response.data);
  //         if (response.data.state_id) {
  //           setStateId(response.data.state_id);
  //         } else {
  //           setStateId(null);
  //         }
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //         if (setSearchResult) {
  //           setSearchResult(undefined);
  //           setStateId(null);
  //         }
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //         setEnableFetchText(false);
  //       });
  //   }
  // }, [mode]);

  useEffect(() => {
    if (!searchResult || !searchResult.results.length) return;

    const allImages = searchResult.results.flatMap(cluster => cluster.image_list);

    let clusteredResults: Array<{
      cluster_name: string;
      image_list: ImageResponse[];
    }> = [];

    if (mode === "timeline") {
      const groupedByDate: Record<string, ImageResponse[]> = {};

      allImages.forEach(img => {
        const key = img.date || "Unknown Date";
        if (!groupedByDate[key]) groupedByDate[key] = [];
        groupedByDate[key].push(img);
      });

      clusteredResults = Object.entries(groupedByDate)
        .map(([date, images]) => ({
          cluster_name: date.split("-").reverse().join("/") + "\n" + images[0].location + "...",
          image_list: images.sort((a, b) => a.time.localeCompare(b.time)),
        }))
        .sort((a, b) => {
          const maxScoreA = Math.max(...a.image_list.map(img => img?.score ?? 0));
          const maxScoreB = Math.max(...b.image_list.map(img => img?.score ?? 0));
          return maxScoreB - maxScoreA;
        });

    } else if (mode === "location") {
      const groupedByLocation: Record<string, ImageResponse[]> = {};

      allImages.forEach(img => {
        const key = img.location || "Unknown Location";
        if (!groupedByLocation[key]) groupedByLocation[key] = [];
        groupedByLocation[key].push(img);
      });

      clusteredResults = Object.entries(groupedByLocation)
        .map(([location, images]) => ({
          cluster_name: location + "\n" + images[0].date.split("-").reverse().join("/") + "...",
          image_list: images.sort((a, b) => (b.score ?? 0) - (a.score ?? 0)),
        }))
        .sort((a, b) => {
          const maxScoreA = Math.max(...a.image_list.map(img => img.score ?? 0));
          const maxScoreB = Math.max(...b.image_list.map(img => img.score ?? 0));
          return maxScoreB - maxScoreA;
        });

    } else if (mode === "similar") {
      clusteredResults = allImages
        .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
        .map((img, idx) => ({
          cluster_name: img.location + "\n" + img.date.split("-").reverse().join("/"),
          image_list: [img],
        }));
    }

    setSearchResult(prev => ({
      ...prev!,
      results: clusteredResults,
    }));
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
        userMode,
        setUserMode,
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
        submitSingleImage,
        loadingSubmit,
        setLoadingSubmit,
        qa,
        setQa,
        openQAPopUp,
        setOpenQAPopUp,
        qaButtonRef,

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

function transformResponse(data: any): SearchReponse | undefined {
  if (!data || !data.data) return;

  const dummyStateId = "dummy-state-id";
  const dummyMode = "text"; // or "moment", depending on your application

  // const transformedResults = data.data.map((item: any, idx: number) => ({
  //   cluster_name: item.location,
  //   image_list: [
  //     {
  //       id: item.record_id,
  //       path: item.img_link.replace(":20716", ":8005").replace("jpg", "webp"),
  //       time: item.time,
  //       activity: item.activity,
  //       image_id: item.image_id,
  //       ocr: item.ocr,
  //       location: item.location,
  //       video_id: item.video_id,
  //       date: item.date,
  //       score: item.score,
  //       neighbors: item.neighbors || [],
  //     },
  //   ],
  // }));

  const transformedResults = data.data.map((item: any, idx: number) => {
    const neighbors = item.neighbors || [];

    // Original image
    const originalImage = {
      id: item.record_id,
      name: item.image_id.split("/").pop(),
      path: item.img_link.replace(":20716", ":8005").replace("jpg", "webp"),
      activity: item.activity,
      ocr: item.ocr,
      location: item.location,
      video_id: item.video_id,
      date: item.date,
      time: item.time,
      score: item.score,
      neighbors: neighbors,
    };

    // Neighbor[0]
    const neighbor0 = neighbors[0]
      ? {
          id: neighbors[0].record_id,
          name: neighbors[0].image_id,
          path: neighbors[0].img_link.replace(":20716", ":8005").replace("jpg", "webp"),
        }
      : null;

    // Neighbor[2]
    const neighbor2 = neighbors[2]
      ? {
          id: neighbors[2].record_id,
          name: neighbors[2].image_id,
          path: neighbors[2].img_link.replace(":20716", ":8005").replace("jpg", "webp"),
        }
      : null;

    // Filter out nulls in case neighbors[0] or [2] is missing
    const image_list = [originalImage, neighbor0, neighbor2].filter(Boolean);

    const formattedDateTime = formatDateTime(item.date, item.time);

    return {
      cluster_name: item.location + "---" + formattedDateTime,
      image_list: image_list,
    };
  });


  console.log("Length of neighbor for each image:", transformedResults.map((c: { image_list: { neighbors: string | any[]; }[]; }) => c.image_list[0].neighbors.length));

  return {
    status: String(data.status),  // assuming data.status is 200 or similar
    mode: dummyMode,
    results: transformedResults,
    state_id: dummyStateId,
  };
}


function transformResponseFeedback(data: any): SearchReponse[] | undefined {
  console.log("Feedback response data:", data);
  if (!data || !data.response) return;

  const dummyStateId = "dummy-state-id";
  const dummyMode = "text"; // or "moment", depending on your application


  const likeTransformedResults = data.response.like.map((item: any, idx: number) => ({
    cluster_name: item.location,
    image_list: [
      {
        id: item.record_id,
        name: item.image_id.split("/").pop(),
        path: item.img_link.replace(":20716", ":8005").replace("jpg", "webp"),
        time: item.time,
        activity: item.activity,
        ocr: item.ocr,
        location: item.location,
        video_id: item.video_id,
        date: item.date,
        score: item.score,
        neighbors: item.neighbors || [],
      },
    ],
  }));

  const dislikeTransformedResults = data.response.dislike.map((item: any, idx: number) => ({
    cluster_name: item.location,
    image_list: [
      {
        id: item.record_id,
        name: item.image_id.split("/").pop(),
        path: item.img_link.replace(":20716", ":8005").replace("jpg", "webp"),
        time: item.time,
        activity: item.activity,
        ocr: item.ocr,
        location: item.location,
        video_id: item.video_id,
        date: item.date,
        score: item.score,
        neighbors: item.neighbors || [],
      },
    ],
  }));

  return [
    {
      status: String(data.status),  // assuming data.status is 200 or similar
      mode: dummyMode,
      results: likeTransformedResults,
      state_id: dummyStateId,
    }, 
    {
      status: String(data.status),  // assuming data.status is 200 or similar
      mode: dummyMode,
      results: dislikeTransformedResults,
      state_id: dummyStateId,
    },
  ];
}


function formatDateTime(dateStr: string, timeStr: string) {
  const datetime = new Date(`${dateStr}T${timeStr}`);

  const weekday = datetime.toLocaleDateString('en-US', { weekday: 'long' });
  const day = String(datetime.getDate()).padStart(2, '0');
  const month = String(datetime.getMonth() + 1).padStart(2, '0');
  const year = datetime.getFullYear();

  const hour = datetime.getHours();
  let partOfDay = '';

  if (hour < 12) {
    partOfDay = 'Morning';
  } else if (hour < 17) {
    partOfDay = 'Afternoon';
  } else if (hour < 21) {
    partOfDay = 'Evening';
  } else {
    partOfDay = 'Night';
  }

  return `${weekday} ${partOfDay}, ${day}/${month}/${year}`;
}


function mergeFeedbackWithPrev(
  likeFeedback: SearchReponse | undefined,
  dislikeFeedback: SearchReponse | undefined,
  prevResults: SearchReponse | undefined
): SearchReponse | undefined {
  if (!likeFeedback || !dislikeFeedback || !prevResults) return;

  const dummyStateId = "dummy-state-id";
  const dummyMode = "text"; // or "moment", depending on your application

  // Flatten all images into plain lists
  const likeImages = likeFeedback.results.flatMap(c => c.image_list);
  const prevImages = prevResults.results.flatMap(c => c.image_list);
  const dislikeImages = new Set(dislikeFeedback.results.flatMap(c => c.image_list));

  // Merge Like + Prev (Like first), and remove Disliked images
  const mergedImages = [...likeImages, ...prevImages].filter(img => !dislikeImages.has(img));

  // Re-assign each image to its own cluster
  const reassignedClusters = mergedImages.map((img, idx) => ({
    cluster_name: img.location,
    image_list: [img],
  }));

  return {
    status: String(200),  // assuming data.status is 200 or similar
    mode: dummyMode,
    results: reassignedClusters,
    state_id: dummyStateId
  };
}
