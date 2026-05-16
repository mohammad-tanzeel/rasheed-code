import { AtLeastOne, BaseType } from './common';

export type ContactInfoSectionType = BaseType & {
  email: string;
  phone1: string;
  phone2: string;
  linkedInUrl: string;
};

export type ContactInfoPayloadType = AtLeastOne<Partial<Pick<ContactInfoSectionType, 'phone2' | 'linkedInUrl'>>>;
