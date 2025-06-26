"use client";

import { useHomepage, useNotification } from "@contexts";
import {
  Button,
  CardImage,
  CardImageProps,
  Loading,
  Map,
} from "@shared-components";
import { nextLoadImage } from "@utils";
import axios, { AxiosError } from "axios";
import dayjs from "dayjs";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { MetadataImagesResponse, ValidationErrorResponse } from "types";
import { SearchRelatedRes, tabFilter, TimelineSectionProps } from "./types";
import "./styles.sass";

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

export function TimelineSection({
  imageId,
  model,
  className,
  style,
}: TimelineSectionProps) {
  const {
    setSelectedZoomIndex,
    setSelectedZoomCluster,
    setOpenCarousel,
    setSelectedImagesTimeline,
    submit,
    submitSingleImage,
    selectedViewTimeline,
    userMode,
  } = useHomepage();

  const { notify } = useNotification();

  const onSubmit = useCallback(
    () => submit("section-timeline", false),
    [submit]
  );
  const [cardImageList, setCardImageList] = useState<CardImageProps[]>();
  const [currentTabFilter, setCurrentTabFilter] =
    useState<tabFilter>("timeline");
  const [numSelectedImages, setNumSelectedImages] = useState<number>(0);
  type LatestImgSelected = {
    id: string;
    name: string;
    path: string;
    location: string;
    latitude: number;
    longitude: number;
    date: string;
    time: string;
  };

  const [latestImgSelected, setLatestImgSelected] = useState<LatestImgSelected | null>(null);
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    location: string;
  }>({ latitude: 0, longitude: 0, location: "" });
  const [locationHistory, setLocationHistory] = useState<
    { [key: string]: { latitude: number; longitude: number; location: string } }[]
  >([]);
  const [fetchingData, setFetchingData] = useState<boolean>(false);
  const [loadingLocation, setLoadingLocation] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("Loading...");
  const [subTitle, setSubTitle] = useState<string>("Temporally nearby Images");

  const tab: {
    value: tabFilter;
    name: string;
  }[] = [
    { value: "timeline", name: "Timeline" },
    // { value: "location", name: "Location" },
    { value: "similar", name: "Relevance" },
  ];

  const subTitleDictionary = {
    timeline: "Temporally nearby Images",
    // location: "Relevant images at the same location",
    similar: "Visually similar images of the selected image",
  }

  const onZoomClick = useCallback((index: number) => {
    setSelectedZoomIndex(index);
    setOpenCarousel(true);
  }, []);

  const onCardClick = useCallback((imageId: string, imageName: string) => {
    setCardImageList((prev) => {
      if (!prev) return prev;

      let selectedImageMeta: { 
        id: string; 
        name: string;
        path: string; 
        latitude: number; 
        longitude: number; 
        location: string; 
        time: string; 
        date: string; 
      } | null = null;

      const updated = prev.map((item) => ({
        ...item,
        images: item.images.map((img) => {
          const isSelected = img.id === imageId && !img.selected;
          if (isSelected) {
            console.log(img);
            selectedImageMeta = {
              id: img.id,
              name: img.name,
              path: img.path,
              latitude: img.latitude,
              longitude: img.longitude,
              location: img.location,
              time: img.time,
              date: img.date,
            };
          }
          return {
            ...img,
            selected: img.name === imageName && !img.selected,
          };
        }),
      }));

      if (selectedImageMeta) {
        console.log("Selected Image Meta:", selectedImageMeta);
        setLatestImgSelected(selectedImageMeta);
        setLocation({
          latitude: selectedImageMeta['latitude'] ?? 0,
          longitude: selectedImageMeta['longitude'] ?? 0,
          location: selectedImageMeta['location'] ?? "",
        });
      } else {
        setLatestImgSelected(null);
        setLocation({ latitude: 0, longitude: 0, location: "" });
      }

      return updated;
    });

    setSelectedImagesTimeline([{id: imageId, name: imageName}]);
  }, []);

  const fetchRelatedImages = useCallback(
  async (id: string, modalType: string, filter: tabFilter) => {

    let apiUrl = "";
    let payload: any = {
      dataset: "lsc24",
      model: "clips"
    };

    if (filter === "timeline") {
      apiUrl = "http://158.37.65.49:8002/explore/explore_neighbor_images";
      payload.image_id = id;
      payload.span = 15;
    // } else if (filter === "location") {
    //   apiUrl = "http://158.37.65.49:8002/explore/explore_similar_images";
    //   payload.image_ids = [id];
    } else if (filter === "similar") {
      apiUrl = "http://158.37.65.49:8002/explore/explore_similar_images";
      payload.image_ids = [id];
    } else {
      notify("Unknown tab filter mode", "error");
      return;
    }

    await axios
      .post(apiUrl, payload)
      .then((res) => ({
        status: res.status,
        statusText: res.statusText,
        data: res.data,
      }))
      .then((res) => {
        if (res.status !== 200) {
          notify("Error: Failed to get explore results", "error");
          return;
        }

        const imageList = res.data.response;

        setSelectedZoomCluster(imageList);

        setCardImageList(
          imageList.map((item: any) => ({
            images: [
              {
                id: item.record_id,
                path: item.img_link.replace(":20716", ":8005").replace("jpg", "webp"),
                name: item.image_id.split("/").pop(),
                location: item.location ?? "", 
                latitude: item.latitude ?? 41,
                longitude: item.longitude ?? 29,
                date: item.date ?? "",
                time: item.time ?? "",
                selected: false,
                original: item.record_id === imageId,
              },
            ],
            title: item.time + ", " + item.date.split("-").reverse().join("/"),
            size: "small",
            onZoom: onZoomClick,
            onClick: onCardClick,
          }))
        );
      })
      .catch((error: AxiosError) => {
        notify(`Error ${error.code}: ${error.message}`, "error");
      });
  },
  [onZoomClick, onCardClick]
);
  // fetch related images when imageId or currentTabFilter changes
  useEffect(() => {
    if (imageId === "") {
      setCardImageList([]);
      return;
    }

    setSubTitle(subTitleDictionary[currentTabFilter] );

    setLatestImgSelected(null);
    setFetchingData(true);
    fetchRelatedImages(imageId, model, currentTabFilter).then(() => {
      setFetchingData(false);
    });
  }, [imageId, currentTabFilter, fetchRelatedImages]);

  // get the number of selected images
  useEffect(() => {
    if (true) {
      setTitle(`${selectedViewTimeline?.location}`);
      setSubTitle(`${formatDateTime(selectedViewTimeline?.date || "", selectedViewTimeline?.time || "")}`);
      return;
    }
    // const matched = cardImageList?.flatMap(item => item.images).find(img => img.id === latestImgSelected.id);
    // if (matched && matched.time && matched.location) {
    //   setTitle(`${matched.location} - ${dayjs(matched.time).format("DD/MM/YYYY")}`);
    // }
  }, [latestImgSelected, cardImageList]);

  // get location of the selected image from metadata
  useEffect(() => {
    if (latestImgSelected === null) {
      setLocation({ latitude: 0, longitude: 0, location: "" });
      setLoadingLocation(true);
      return;
    }

    // check if the location of the selected image is already fetched
    const locationExists = locationHistory.find(
      (item) => item[latestImgSelected.id]
    );

    if (locationExists) {
      setLocation(locationExists[latestImgSelected.id]);
      setLoadingLocation(false);
      return;
    }

    setLocation({
      latitude: latestImgSelected.latitude,
      longitude: latestImgSelected.longitude,
      location: latestImgSelected.location,
    });

    setLoadingLocation(false);
    
  }, [latestImgSelected]);

  return (
    <div
      className={`
                timeline-section
                timeline-section--${fetchingData ? "loading" : "loaded"}
                timeline-section--${userMode}
                ${className || ""}
            `}
      style={style}
    >
      <div className="timeline-section__header">
        <div className="timeline-section__header__info">
          <p className="timeline-section__header__info__title">
            {title}
          </p>
          <p className="timeline-section__header__info__subtitle">
            {subTitle}
          </p>
        </div>
        <div className="timeline-section__header__tab-filter">
          {tab.map((tabName) => (
            <button
              key={tabName.value}
              className={`
                                timeline-section__header__tab-filter__tab
                                ${
                                  currentTabFilter === tabName.value
                                    ? "timeline-section__header__tab-filter--active"
                                    : ""
                                }
                            `}
              disabled={fetchingData}
              onClick={() => setCurrentTabFilter(tabName.value)}
            >
              {tabName.name}
            </button>
          ))}
        </div>
      </div>
      <div className="timeline-section__body">
        <div className="timeline-section__body__images-wrapper">
          <div className="timeline-section__body__images-wrapper__items">
            {!fetchingData &&
              cardImageList &&
              cardImageList.map((item, index) => (
                <CardImage
                  {...item}
                  key={`timeline-card-image-item-${index}`}
                />
              ))}
            {fetchingData && <Loading />}
          </div>
        </div>
        <div className="timeline-section__body__panel">
          <div className="timeline-section__body__panel__panel-wrapper">
            <div className="timeline-section__body__panel__panel-wrapper__selected-image">
              <p className="timeline-section__body__panel__panel-wrapper__selected-image__title" style={{ fontSize: '1rem', fontWeight: 700 }}
              >
                Selected Image
              </p>
              <div className="timeline-section__body__panel__panel-wrapper__selected-image__image-wrapper">
                {latestImgSelected !== null && (
                  <Image
                    loader={nextLoadImage}
                    // src={`http://selab.nhtlongcs.com:20867/origin/${latestImgSelected.path}${latestImgSelected.id}.jpg`}
                    src={latestImgSelected.path}
                    quality={100}
                    width={0}
                    height={0}
                    loading="lazy"
                    alt="Selected Image"
                  />
                )}
              </div>
              {(latestImgSelected !== null && latestImgSelected.location && latestImgSelected.name) && (
                <div className='timeline-section__body__panel__panel-wrapper__selected-image__content-wrapper'>
                    <div className='timeline-section__body__panel__panel-wrapper__selected-image__content-wrapper__content-section'>
                      {latestImgSelected.location && 
                        <p className='timeline-section__body__panel__panel-wrapper__selected-image__content-wrapper__content-section__title'> {latestImgSelected.location}
                        </p>
                      }
                      {latestImgSelected.date && latestImgSelected.time &&
                        <p className='timeline-section__body__panel__panel-wrapper__selected-image__content-wrapper__content-section__subtitle'>
                          {formatDateTime(latestImgSelected.date, latestImgSelected.time)}
                        </p>
                      }
                    </div>
                    <div className='timeline-section__body__panel__panel-wrapper__selected-image__content-wrapper__button-suffix'
                        onClick={() => {
                            if (latestImgSelected.name) {
                                submitSingleImage(latestImgSelected.name);
                            }
                        }}
                    >
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.33516 9.66484L15.5246 1.47541M7.43467 9.92071L9.48445 15.1916C9.66503 15.6559 9.75531 15.8881 9.88541 15.9559C9.99819 16.0146 10.1325 16.0147 10.2454 15.9561C10.3756 15.8885 10.4661 15.6564 10.6472 15.1923L15.7874 2.02075C15.9509 1.60178 16.0326 1.39229 15.9879 1.25843C15.949 1.14218 15.8578 1.05095 15.7416 1.01212C15.6077 0.9674 15.3982 1.04915 14.9793 1.21265L1.80773 6.35276C1.34361 6.53388 1.11154 6.62444 1.04391 6.75462C0.985287 6.86746 0.985366 7.00181 1.04413 7.11459C1.11191 7.24469 1.34408 7.33497 1.80841 7.51555L7.07929 9.56533C7.17354 9.60199 7.22067 9.62032 7.26035 9.64862C7.29553 9.67371 7.32629 9.70447 7.35138 9.73965C7.37968 9.77933 7.39801 9.82646 7.43467 9.92071Z" stroke="#323232" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            </path>
                        </svg>
                    </div>
                </div>
              )}
              {/* <Button
                className="timeline-section__body__panel__panel-wrapper__selected-image__submit-btn"
                suffixElm="submit"
                disabled={numSelectedImages === 0 || fetchingData}
                onClick={onSubmit}
              >
                Submit selected images ({numSelectedImages})
              </Button> */}
            </div>
            <div className="timeline-section__body__panel__panel-wrapper__map">
              <div className="timeline-section__body__panel__panel-wrapper__map__map-wrapper">
                {latestImgSelected !== null && !loadingLocation ? (
                  <Map
                    latitude={location.latitude}
                    longitude={location.longitude}
                    locationName=""
                  />
                ) : latestImgSelected !== null && loadingLocation ? (
                  <Loading />
                ) : (
                  <p className="timeline-section__body__panel__panel-wrapper__map__map-wrapper__no-location-text">
                    Select the image to see the map
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
