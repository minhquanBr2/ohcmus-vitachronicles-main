import { CSSProperties, ReactNode } from "react";

export type BaseComponentProps = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export type AdvanceSearches = {
  [key: string]: {
    id: string;
    value: string;
  }[]
};

export type HistoryProps = {
  text?: string;
  location?: string[];
  timeline?: string[];
  ocr?: string[];
  concept?: string[];
  mode?: string;
  model?: string;
}

export type ValidationErrorResponse = {
  detail: [
    {
      loc: [string, 0];
      msg: string;
      type: string;
    }
  ];
};

export type MetadataImagesResponse = {
  Tags: string[];
  OCR?: string[];
  Caption: string;
  CaptionScore: number;
  utc_time: string;
  local_time: string;
  time_zone: any;
  "heart_rate(bpm)": number;
  heart_rate_conf: number;
  calories: number;
  distance: number;
  "artist name": any;
  "song name": any;
  "album name": any;
  sleep_level?: string;
  awake: any;
  minutesToFallAsleep: number;
  minutesAsleep: number;
  minutesAwake: number;
  minutesAfterWakeup: number;
  timeInBed: number;
  sleep_efficiency: number;
  minute_id: string;
  stop: boolean;
  new_lat: number;
  new_lng: number;
  semantic_name: string;
  foursquare_id?: string;
  original_name?: string;
  categories?: string;
  parent: any;
  movement: string;
  movement_prob: number;
  city: string;
  country: string;
  new_timezone: string;
  id: string;
  new_location: {
    lat: number;
    lon: number;
  };
}[];


export type ImageResponse = {
  id: string;
  path: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  date: string;
  time: string;
  score: number;
}

export type SearchReponse = {
  status: string,
  mode: string,
  results: 
    {
      cluster_name: string,
      image_list: ImageResponse[]
    }[],
  state_id: string,
}

export type TaskListResponse = {
  "templateId": string,
  "name": string,
  "comment": string,
  "taskGroup": string,
  "taskType": string,
  "duration": number
}[]

export type ValidationListResponse = {
  "id": string,
  "name": string,
  "type": "SYNCHRONOUS",
  "status": "CREATED",
  "properties": {
    "participantCanView": boolean,
    "shuffleTasks": boolean,
    "allowRepeatedTasks": boolean,
    "limitSubmissionPreviews": number
  },
  "templateId": string,
  "templateDescription": string,
  "teams": [
    {
      "id": string,
      "name": string,
      "color": string
    }
  ],
  "taskTemplates": TaskListResponse;
}[]

