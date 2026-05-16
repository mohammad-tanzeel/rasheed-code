import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import config from 'config/environment/service';
import uepRequest from 'services/uepRequest';
import { handleUEPRequestError } from 'services/errorHandling';

export default async function discoverJobs(request: Request, res: Response) {
  try {
    const payload = { ...request.body };
    if (!payload.pageNumber) payload.pageNumber = 1;
    const response = await uepRequest({
      endpoint: config.uep.v1.discoverJobs,
      method: 'POST',
      req: request,
      formData: { ...payload },
    });
    return createSuccessResponse(res, 200, {
      ...response,
      items: response.items.map((item: any) => {
        const {
          jobSSKey,
          jobTitle,
          jobCities,
          careerLevel,
          workMode,
          entitySector,
          jobIndustry,
          vacancyType,
          entityLogoSSKey,
          entity,
        } = item;
        return {
          jobSSKey,
          jobTitle,
          jobCities,
          careerLevel,
          workMode,
          entitySector,
          jobIndustry,
          vacancyType,
          entityLogoSSKey,
          entity,
        };
      }),
    });
  } catch (err) {
    return handleUEPRequestError(err, request, res);
  }
}
