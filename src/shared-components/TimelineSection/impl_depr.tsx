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
  const [latestImgSelected, setLatestImgSelected] = useState<{
    id: string;
    path: string;
  } | null>(null);
  const [location, setLocation] = useState<{
    lat: number;
    lon: number;
    locationName: string;
  }>({ lat: 0, lon: 0, locationName: "" });
  const [locationHistory, setLocationHistory] = useState<
    { [key: string]: { lat: number; lon: number; locationName: string } }[]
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
    { value: "location", name: "Location" },
    { value: "similar", name: "Relevance" },
  ];

  const subTitleDictionary = {
    timeline: "Temporally nearby Images",
    location: "Relevant images at the same location",
    similar: "Visually similar images of the selected image",
  }

  const onZoomClick = useCallback((index: number) => {
    setSelectedZoomIndex(index);
    setOpenCarousel(true);
  }, []);

  const onCardClick = useCallback((imageId: string) => {
    setSelectedImagesTimeline([imageId]);

    setCardImageList((prev) => {
      if (!prev) {
        return prev;
      }

      return prev.map((item) => ({
        ...item,
        images: item.images.map((img) => {
          if (!img.selected && img.id === imageId) {
            setLatestImgSelected({ id: img.id, path: img.path });
          } else if (img.selected && img.id === imageId) {
            setLatestImgSelected(null);
          }
          return {
            ...img,
            selected: img.id === imageId && !img.selected ? true : false,
          };
        }),
      }));
    });
  }, []);

  const fetchRelatedImages = useCallback(
    async (id: string, modalType: string, filter: tabFilter) => {
      await axios
        .get(
          `http://selab.nhtlongcs.com:20890/search/related?mode=${filter}&image_id=${id}&model=${modalType}`
        )
        .then((searchRes) => ({
          status: searchRes.status,
          statusText: searchRes.statusText,
          data: searchRes.data,
        }))
        .then(async (searchRes) => {
          switch (searchRes.status) {
            case 200:
              setSelectedZoomCluster(
                (searchRes.data as SearchRelatedRes).results[0].image_list
              );
              setCardImageList(
                (searchRes.data as SearchRelatedRes).results[0].image_list.map(
                  (item) =>
                    ({
                      images: [
                        {
                          id: item.id,
                          path: item.path,
                          name: item.name,
                          location: item.location,
                          selected: false,
                        },
                      ],
                      title: item.name,
                      size: "small",
                      onZoom: onZoomClick,
                      onClick: onCardClick,
                    } as CardImageProps)
                )
              );

              break;
            case 422:
              console.error(
                "Validation Error:",
                searchRes.data as ValidationErrorResponse
              );
              notify("Validation Error: Can not get related result", "error");
              break;
            default:
              console.error(
                `Error ${searchRes.status}: ${searchRes.statusText}`
              );
              notify("Error: Can not get related result", "error");
          }
        })
        .catch((error: AxiosError) => {
          notify(`Error ${error.code}: ${error.message}`, "error");
        });
    },
    [onZoomClick, onCardClick]
  );

  const fetchMetadataImages = useCallback(
    async (id: string): Promise<MetadataImagesResponse> => {
      if (id === "") {
        return {} as MetadataImagesResponse;
      }

      return await axios
        .post(
          "http://selab.nhtlongcs.com:20890/metadata",
          {
            image_ids: [imageId],
            fields: [],
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
        .then((metadataRes) => ({
          status: metadataRes.status,
          statusText: metadataRes.statusText,
          data: metadataRes.data,
        }))
        .then((metadataRes) => {
          switch (metadataRes.status) {
            case 200:
              return metadataRes.data as MetadataImagesResponse;
            case 422:
              notify("Validation Error: Can not get metadata", "error");
              console.error(
                "Validation Error:",
                metadataRes.data as ValidationErrorResponse
              );
              return {} as MetadataImagesResponse;
            default:
              console.error(
                `Error ${metadataRes.status}: ${metadataRes.statusText}`
              );
              return {} as MetadataImagesResponse;
          }
        })
        .catch((error: AxiosError) => {
          notify(`Error ${error.code}: ${error.message}`, "error");
          return {} as MetadataImagesResponse;
        });
    },
    []
  );

  // const onSubmitSelectedImages = useCallback((e: MouseEvent<HTMLButtonElement>) => {
  //     e.preventDefault();

  //     // do something with the selected images
  //     // console.log('Selected images:', cardImageList?.filter((item) => item.images[0].selected) || []);
  // }, [cardImageList]);

  // fetch related images when imageId or currentTabFilter changes
  useEffect(() => {
    if (imageId === "") {
      setCardImageList([]);
      return;
    }

    setSubTitle(subTitleDictionary[currentTabFilter]);

    setLatestImgSelected(null);
    setFetchingData(true);
    fetchRelatedImages(imageId, model, currentTabFilter).then(() => {
      setFetchingData(false);
    });
  }, [imageId, currentTabFilter, fetchRelatedImages]);

  // get metadata of the imageId from props then set to title
  useEffect(() => {
    setTitle("Loading...");
    if (imageId === "") {
      return;
    }

    fetchMetadataImages(imageId).then((metadata) => {
      setTitle(
        `${metadata[0].city} - ${dayjs(metadata[0].utc_time).format(
          "DD/MM/YYYY"
        )}`
      );
    });
  }, [imageId]);

  // get the number of selected images
  useEffect(() => {
    if (!cardImageList) {
      return;
    }

    setNumSelectedImages(
      cardImageList.filter((item) => item.images[0].selected).length
    );
  }, [cardImageList]);

  // get location of the selected image from metadata
  useEffect(() => {
    if (latestImgSelected === null) {
      setLocation({ lat: 0, lon: 0, locationName: "" });
      setLoadingLocation(false);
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

    setLoadingLocation(true);
    fetchMetadataImages(latestImgSelected.id).then((metadata) => {
      setLocation({
        ...metadata[0].new_location,
        locationName: metadata[0].city,
      });
      setLocationHistory([
        ...locationHistory,
        {
          [latestImgSelected.id]: {
            ...metadata[0].new_location,
            locationName: metadata[0].city,
          },
        },
      ]);
      setLoadingLocation(false);
    });
  }, [latestImgSelected]);

  return (
    <div
      className={`
                timeline-section
                timeline-section--${fetchingData ? "loading" : "loaded"}
                ${className || ""}
            `}
      style={style}
    >
      <div className="timeline-section__header">
        <div className="timeline-section__header__info">
          <p className="timeline-section__header__info__title">{title}</p>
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
              <p className="timeline-section__body__panel__panel-wrapper__selected-image__title">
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
              <Button
                className="timeline-section__body__panel__panel-wrapper__selected-image__submit-btn"
                suffixElm="submit"
                disabled={numSelectedImages === 0 || fetchingData}
                onClick={onSubmit}
              >
                Submit selected images ({numSelectedImages})
              </Button>
            </div>
            <div className="timeline-section__body__panel__panel-wrapper__map">
              <div className="timeline-section__body__panel__panel-wrapper__map__map-wrapper">
                {latestImgSelected !== null && !loadingLocation ? (
                  <Map
                    latitude={location.lat}
                    longitude={location.lon}
                    locationName={location.locationName}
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
