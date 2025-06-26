"use client";
import { useAuth, useHomepage } from "@contexts";
import {
  CardImageProps,
  Carousel,
  TimelineSectionProps,
} from "@shared-components";
import { useCallback, useEffect, useMemo } from "react";
import {
  EmptyState,
  LoadingOverlay,
  QAPopUp,
  SigninPopUp,
  TimelineSectionWrapper,
  TimelineSectionWrapperProps,
} from "./_components";
import { SearchedContent } from "./_components/SearchedContent";
import "./styles.sass";

export default function HomePage() {
  const { openSignIn, setOpenSignIn } = useAuth();

  const {
    displayType,
    searchResult,
    notSearchYet,
    selectedImages,
    setSelectedImages,
    likeImages,
    setLikeImages,
    dislikeImages,
    setDislikeImages,
    model,
    selectedViewTimeline,
    selectedZoomCluster,
    selectedZoomIndex,
    setSelectedZoomIndex,
    setSelectedZoomCluster,
    setSelectedViewTimeline,
    setOpenCarousel,
    setOpenTimeline,
    openCarousel,
    mode,
    openTimeline,
  } = useHomepage();

  const listImages: CardImageProps[] = useMemo(
    () =>
      searchResult && searchResult.results
        ? searchResult.results.map((item, idx) => ({
            images: item.image_list.map((img) => ({
              ...img,
              reaction: likeImages.includes(img.id)
                ? "like"
                : dislikeImages.includes(img.id)
                ? "dislike"
                : undefined,
              selected: selectedImages.some((image) => image.id === img.id),
              original: false,
            })),
            title: item.cluster_name.split("---")[0],
            subtitle: item.cluster_name.split("---")[1],
            display: displayType as CardImageProps["display"],
            onClick: (imageId: string, imageName: string) => {
              setSelectedImages(prevSelected => {
                const isSelected = prevSelected.some((image) => image.id === imageId); 
                if (isSelected) {
                  return prevSelected.filter(item => item.id !== imageId);
                } else {
                  return [...prevSelected, { id: imageId, name: imageName }];
                }
              });
            },
            onViewTimeline: (imageId: string, imageName: string, location: string, date: string, time: string) => {
              setSelectedViewTimeline({
                id: imageId,
                name: imageName,
                location: location,
                date: date,
                time: time,
              });
              setOpenTimeline(true);
            },
            onLike: (imageId: string) => {
              if (likeImages.includes(imageId)) {
                setLikeImages([
                  ...likeImages.filter((item) => item !== imageId),
                ]);
              } else {
                setLikeImages([...likeImages, imageId]);
                setDislikeImages([
                  ...dislikeImages.filter((item) => item !== imageId),
                ]);
              }
            },
            onDislike: (imageId: string) => {
              if (dislikeImages.includes(imageId)) {
                setDislikeImages([
                  ...dislikeImages.filter((item) => item !== imageId),
                ]);
              } else {
                setDislikeImages([...dislikeImages, imageId]);
                setLikeImages([
                  ...likeImages.filter((item) => item !== imageId),
                ]);
              }
            },
            onZoom: (index: number) => {
              if (mode === "similar") {
                setSelectedZoomIndex(idx);
                setSelectedZoomCluster(
                  searchResult.results.map((item) => item.image_list[0])
                );
              } else {
                setSelectedZoomIndex(index);
                setSelectedZoomCluster(item.image_list);
              }
              setOpenCarousel(true);
            },
          }))
        : [],
    [searchResult, displayType, selectedImages, likeImages, dislikeImages]
  );

  const onCloseCarousel = useCallback(() => {
    setOpenCarousel(false);
    setSelectedZoomIndex(0);
    setSelectedZoomCluster([]);
  }, []);

  const onCloseTimeline = useCallback(() => {
    if (openCarousel && openTimeline) {
      return;
    } else {
      setOpenTimeline(false);
    }
  }, [openCarousel, openTimeline]);

  const onCloseSignIn = useCallback(() => {
    setOpenSignIn(false);
  }, []);

  useEffect(() => {
    if (openTimeline) {
      setOpenCarousel(false);
    }
  }, [openTimeline]);

  return (
    <div className="homepage">
      {/* Show carousel on zoom */}
      <Carousel
        items={selectedZoomCluster}
        currentIdx={selectedZoomIndex}
        open={openCarousel}
        onClose={onCloseCarousel}
      />

      <TimelineSectionWrapper
        open={openTimeline}
        imageId={selectedViewTimeline?.id || ""}
        onClose={onCloseTimeline}
        model={model as TimelineSectionProps["model"]}
      />

      <EmptyState
        className={`homepage__${notSearchYet ? "show" : "hide"}-empty-state`}
      />

      <SearchedContent
        items={listImages}
        className={`homepage__${notSearchYet ? "hide" : "show"}-search-content`}
      >
      </SearchedContent>

      <SigninPopUp open={openSignIn} onClose={onCloseSignIn} />

      <LoadingOverlay />
    </div>
  );
}
