import { TAMMServiceConfig } from 'utils/uep/types';

export const enum GSP_CODE {
  DGE_0001 = 'DGE/0001',
}

export type GspCode = (typeof GSP_CODE)[keyof typeof GSP_CODE];

export const SERVICES: Record<GspCode, TAMMServiceConfig> = {
  [GSP_CODE.DGE_0001]: {
    gspCode: GSP_CODE.DGE_0001,
    serviceId: '7140',
    refCode: '213000010',
  },
};
