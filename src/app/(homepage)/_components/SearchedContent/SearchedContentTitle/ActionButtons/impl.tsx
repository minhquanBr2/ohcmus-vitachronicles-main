"use client";
import { useHomepage } from "@contexts";
import { Button, InputDropdown } from "@shared-components";
import { useCallback, useEffect } from "react";
import { SortSelection } from "./SortSelection";
import "./styles.sass";
import { ActionButtonsProps } from "./types";
import { QAPopUp } from "../../../QAPopUp";

export function ActionButtons({
  viewValue,
  onChangeViewValue,
}: ActionButtonsProps) {
  const {
    mode,
    setMode,
    userMode,
    setUserMode,
    selectedImages,
    likeImages,
    dislikeImages,
    onSubmitFeedback,
    qaButtonRef,
    setOpenQAPopUp,
    submit,
  } = useHomepage();

  const onSubmit = useCallback(() => submit("search-page", false), [submit]);

  // ✅ New: Open Q&A popup
  const openQAPopup = () => {
    setOpenQAPopUp(true);
  };

  useEffect(() => {
    if (userMode === 'novice' && viewValue !== 'single') {
      onChangeViewValue?.('single');
    }
  }, [userMode, viewValue, onChangeViewValue]);

  return (
    <div className="action-buttons">
      <Button
        className="action-buttons__submit-qa-btn"
        onClick={openQAPopup}
        ref={qaButtonRef}
      >
        <div className="button__content">
          <span className="button__content__children">
            Q&A
          </span>
          <QAPopUp />
        </div>
      </Button>
      
      <Button
        className="action-buttons__submit-btn"
        disabled={!(Array.isArray(selectedImages) && selectedImages.length > 0)}
        onClick={onSubmit}
      >
        <div className="button__content">
          <span className="button__content__children">
            ({selectedImages.length}) Submit Images
          </span>
        </div>
      </Button>

      {/* <InputDropdown
        className="action-buttons__sort-dropdown"
        value={mode}
        onChange={setMode}
        options={[
          {
            value: "similar",
            label: "Sort by relevance",
          },
          {
            value: "timeline",
            label: "Sort by timeline",
          },
          {
            value: "location",
            label: "Sort by location",
          },
        ]}
        showDefaultText={false}
      /> */}

      {userMode === "expert" ? (
        <div className="action-buttons__view-list">
          <SortSelection value={viewValue} onChange={onChangeViewValue} />
        </div>
      ) : null}
    </div>
  );
}
