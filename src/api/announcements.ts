/* eslint-disable max-len */
import inatjs from "inaturalistjs";
import type { CamelCasedPropertiesDeep } from "type-fest";

// the following was generated with:
// npx openapi-typescript https://api.inaturalist.org/v2/api-docs -o ./src/types/inaturalistjs.d.ts
import type { paths } from "../types/inaturalistjs";
import handleError from "./error";

const ANNOUNCEMENTS_FIELDS = {
  id: true,
  body: true,
  dismissible: true,
  start: true,
  placement: true,
};

const PARAMS = {
  fields: ANNOUNCEMENTS_FIELDS,
  placement: "mobile",
};

type AnnouncementsResponseRaw = paths["/announcements"]["get"]["responses"]["200"]["content"]["application/json"];
type AnnouncementsResponse = CamelCasedPropertiesDeep<AnnouncementsResponseRaw>

const searchAnnouncements = async ( params: object = {}, opts: object = {} ): Promise<AnnouncementsResponse> => {
  try {
    const { results } = await inatjs.announcements.search(
      { ...PARAMS, ...params },
      opts,
    );
    return results;
  } catch ( e ) {
    // TODO: generify `HandleError`
    return handleError( e, { context: { functionName: "searchAnnouncements", opts } } );
  }
};

const dismissAnnouncement = async ( params: object = {}, opts: object = {} ): Promise<?number> => {
  try {
    return await inatjs.announcements.dismiss( params, opts );
  } catch ( e ) {
    return handleError( e, { context: { functionName: "dismissAnnouncement", opts } } );
  }
};

export { dismissAnnouncement, searchAnnouncements };
