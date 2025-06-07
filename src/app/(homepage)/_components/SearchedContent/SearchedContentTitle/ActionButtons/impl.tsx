"use client";
import { useHomepage } from "@contexts";
import { Button, InputDropdown } from "@shared-components";
import { useCallback } from "react";
import { SortSelection } from "./SortSelection";
import "./styles.sass";
import { ActionButtonsProps } from "./types";

export function ActionButtons({
  viewValue,
  onChangeViewValue,
}: ActionButtonsProps) {
  const {
    mode,
    setMode,
    selectedImages,
    likeImages,
    dislikeImages,
    onSubmitFeedback,
    setOpenQAPopUp,
    submit,
  } = useHomepage();
  const onSubmit = useCallback(() => submit("search-page", false), [submit]);

  return (
    <div className="action-buttons">
      <Button
        className="action-buttons__submit-qa-btn"
        onClick={() => setOpenQAPopUp(true)}
      >
        Q/A
      </Button>

      <Button
        prefixElm={
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.5 10H15.75C15.13 10 14.6 10.38 14.37 10.91L12.11 16.2C12.04 16.37 12 16.56 12 16.75V18C12 18.55 12.45 19 13 19H18.18L17.52 22.18L17.5 22.42C17.5 22.73 17.63 23.01 17.83 23.22L18.62 24L23.56 19.06C23.83 18.79 24 18.41 24 18V11.5C24 10.67 23.33 10 22.5 10ZM22 17.79V10.5L16.08 12L13.5 15L14 16.87L16.08 12H22V17.79Z"
              fill="#FC3838"
            />
            <path
              d="M12 6C12 5.45 11.55 5 11 5H5.82L6.48 1.82L6.5 1.59C6.5 1.28 6.37 1 6.17 0.79L5.38 0L0.44 4.94C0.17 5.21 0 5.59 0 6V12.5C0 13.33 0.67 14 1.5 14H8.25C8.87 14 9.4 13.62 9.63 13.09L11.89 7.8C11.96 7.63 12 7.44 12 7.25V6ZM3.36 7L7.92 12L5.82 8.16976L2 6.21L3.36 7Z"
              fill="#34C955"
            />
          </svg>
        }
        className="action-buttons__submit-feedback-btn"
        disabled={likeImages.length === 0 && dislikeImages.length === 0}
        onClick={onSubmitFeedback}
      >
        Feedback
      </Button>

      <Button
        className="action-buttons__submit-btn"
        suffixElm={"submit"}
        disabled={!(Array.isArray(selectedImages) && selectedImages.length > 0)}
        onClick={onSubmit}
      >
        Submit
      </Button>

      <InputDropdown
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
      />

      <div className="action-buttons__view-list">
        <SortSelection value={viewValue} onChange={onChangeViewValue} />
      </div>
    </div>
  );
}
