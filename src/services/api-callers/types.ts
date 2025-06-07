import {
  RestApiClientDataTransformers,
  RestApiClientOpts,
} from "@utils/rest-api-client";

export type BaseApiCallerOpts = {
  restApiClientOpts: RestApiClientOpts;
};

export type BaseApiCallerEndpointDef = {
  endpoint: string;
  dataTransformers: RestApiClientDataTransformers;
};
