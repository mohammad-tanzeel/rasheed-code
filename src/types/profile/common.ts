export type BaseType = {
  isSavedToDB: boolean;
};
export type LocalizedString = {
  en: string;
  ar: string;
};

export type FileAttachmentType = {
  fileId: string;
  fileSSKey: string;
  fileName: string;
  size: number;
  fileType?: string;
  documentTypeId?: number;
};

export type LookUpDataType = LocalizedString & { id: number };

export type AtLeastOne<T, Keys extends keyof T = keyof T> = Keys extends keyof T
  ? Required<Pick<T, Keys>> & Partial<Omit<T, Keys>>
  : never;
