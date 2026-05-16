import { Request } from 'express';
import request from 'services/tammRequest';
import adLockerConfig from 'config/environment/adlockerinprogress';
import serviceConfig from 'config/environment/service';
import { getUserInfoWithValidation } from 'services/authService';
import { getLoggedInUserId } from 'utils/session';
import { RECORD_ACTIONS, ADGE_ID, APPLICATION_TYPE, CHANNEL } from 'constants/uep';
import { AdlUpsertApplicationData, AdlUpsertRequest } from 'utils/uep/types';
import { SERVICES } from 'constants/uep';

export default async function upsert(req: Request, adlApplicationData: AdlUpsertApplicationData) {
  if (!adlApplicationData.gspCode) {
    req.log.error('adlocker-upsert-error: GSP Code is not provided.');
    return 'adlocker-upsert-error: GSP Code is not provided.';
  }

  const serviceDetails = SERVICES[adlApplicationData.gspCode];

  if (!serviceDetails) {
    req.log.error('adlocker-upsert-error: Service details not found.');
    return 'adlocker-upsert-error: Service details not found.';
  }

  const accessToken = req.header('Authorization');
  const thirdPartyToken = req.header('Auth-Third-Party-Token');
  if (!accessToken || !thirdPartyToken) {
    req.log.error('adlocker-upsert-error: Authorization or Auth-Third-Party-Token not provided.');
    return 'adlocker-upsert-error: Authorization or Auth-Third-Party-Token not provided.';
  }

  try {
    const session = await getUserInfoWithValidation(req);
    const userIDN = getLoggedInUserId(session);

    if (!userIDN) {
      req.log.error('adlocker-upsert-error: userIDN not fetched from Session!');
      return 'adlocker-upsert-error: userIDN not fetched from Session!';
    }

    let upsertRequset: AdlUpsertRequest = {
      header: {
        channelid: CHANNEL.TAMM,
      },
      body: {
        data: [
          {
            RefCode: serviceDetails.serviceId,
            RecordAction: RECORD_ACTIONS.INSERT,
            ProviderStatusCode: `${adlApplicationData.applicationStatus.id}`,
            ProviderStatusName_EN: adlApplicationData.applicationStatus.en,
            ProviderStatusName_AR: adlApplicationData.applicationStatus.ar,
            UserID: userIDN,
            ADGEID: ADGE_ID,
            StatusDate: new Date().toISOString(),
            ApplicationType: APPLICATION_TYPE.APPLICATION,
            RefKey: adlApplicationData.refKey,
            Metadata: {
              ...adlApplicationData.metadata,
            },
          },
        ],
      },
    };

    const requestConfig = {
      url: `${adLockerConfig.baseUrl}${adLockerConfig.endpoints.upsert}`,
      //   params,
      method: 'post',
      data: {
        header: {
          ...upsertRequset.header,
        },
        body: {
          ...upsertRequset.body,
        },
      },
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        [serviceConfig.authHeaders.internal]:
          serviceConfig.uep.apiGatewayKey || req.header(serviceConfig.authHeaders.internal),
      },
    };

    const response = await request(requestConfig, req);
    if (['error', 'fail'].includes(response?.data?.header?.status)) {
      throw response?.data?.header?.message;
    }

    return response?.data?.body?.data[0];
  } catch (err) {
    req.log.error(`adlocker-upsert-error: ${err}`);
    return `adlocker-upsert-error: ${err}`;
  }
}
