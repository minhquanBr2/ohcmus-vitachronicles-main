import { BaseApiCaller } from "./base.api-caller";
import { BaseApiCallerOpts } from "./types";

export class MainApiCaller extends BaseApiCaller {
  constructor(opts: BaseApiCallerOpts) {
    super(opts);
  }

  protected _initEndpointDefs(): void {
    this._endpointDefs["SAMPLE"] = {
      endpoint: "/sample",
      dataTransformers: {
        preRequest: [],
        postRequest: [],
      },
    };
  }

  async getSample() {
    return this._restApiClient.get<any>(
      this._buildEndpoint(this._endpointDefs["SAMPLE"].endpoint, {})
    );
  }
}
