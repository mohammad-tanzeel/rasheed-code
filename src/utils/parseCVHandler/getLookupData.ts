import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';
import { Request } from 'express';
type LookupIdParam = { lookupId: number; lookupIds?: never } | { lookupId?: never; lookupIds: number[] };
const getLookupData = async (
  request: Request,
  { lookupType, lookupId, lookupIds }: { lookupType: number } & LookupIdParam,
) => {
  let payload: any = {
    lookupType,
    pageNumber: 1,
  };
  if (!lookupIds) {
    payload = { ...payload, lookupId };
  } else {
    payload = { ...payload, lookupIds };
  }
  return await uepRequest({
    endpoint: config.uep.v1.getLookups,
    method: 'POST',
    req: request,
    formData: {
      ...payload,
    },
  });
};
export default getLookupData;
