import { GspCode } from 'constants/uep';

export interface TAMMServiceConfig {
  gspCode: GspCode;
  serviceId: string;
  refCode: string;
}

export type Name = {
  en: string;
  ar: string;
};

interface Metadata {
  [key: string]: string | number | Record<string, any>;
}

export interface AdlUpsertApplicationData {
  refKey: string;
  gspCode: GspCode;
  applicationStatus: any;
  metadata?: Metadata;
}

export interface AdlUpsertRequestBodyItem {
  UserID: string;
  RefCode: string;
  RefKey: string;
  RecordAction: string;
  ProviderStatusCode: string;
  ProviderStatusName_EN: string;
  ProviderStatusName_AR: string;
  ADGEID: string;
  StatusDate: string;
  ApplicationType: string;
  JourneyInstanceID?: string;
  JourneyStage?: string;
  JourneyStageName_EN?: string;
  JourneyStageName_AR?: string;
  JourneyStageOrder?: string;
  Metadata: Metadata;
}

export interface AdlUpsertRequestBody {
  data: AdlUpsertRequestBodyItem[];
}

interface AdlUpsertRequestHeader {
  channelid: string;
}

export interface AdlUpsertRequest {
  header: AdlUpsertRequestHeader;
  body: AdlUpsertRequestBody;
}
