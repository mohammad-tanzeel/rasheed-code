import { AtLeastOne, BaseType, LocalizedString } from './common';

export type ResidenceInfoSectionType = BaseType & {
  countryId: number;
  country: LocalizedString;
  emirateId: number;
  emirate: LocalizedString;
  cityId: number;
  city: LocalizedString;
  districtId: number;
  district: LocalizedString;
  address?: string;
};
export type ResidenceInfoPayloadType = AtLeastOne<
  Pick<ResidenceInfoSectionType, 'countryId' | 'address'> & { emirateId?: number; cityId?: number; districtId?: number }
>;
