import { ILoggerService } from '@tamm/logger';
import { Request, Response } from 'express';

export interface TammSession {
  'Card Expiry Date'?: string | null;
  'Card Holder Signature Image'?: string | null;
  'Date Of Birth'?: string | null;
  'First Name AR'?: string | null;
  'First Name EN'?: string | null;
  'Full Name AR'?: string | null;
  'Full Name EN'?: string | null;
  Gender?: string | null;
  titleEn?: string | null;
  titleAr?: string | null;
  profileType?: string | null;
  unifiedID?: string | null;
  'Home Address City Description EN'?: string | null;
  'Home Address Emirate Description EN'?: string | null;
  'Home Address PO Box'?: string | null;
  IDN?: string | null;
  'Last Name AR'?: string | null;
  'Last Name EN'?: string | null;
  'Marital Status'?: string | null;
  Mobile?: string | null;
  'Mother First Name AR'?: string | null;
  'Mother First Name EN'?: string | null;
  'Nationality EN'?: string | null;
  Photo?: string | null;
  originalPhotoUrl?: string | null;
  'Residency Expiry Date'?: string | null;
  'Residency Number'?: string | null;
  Type?: string | null;
  OriginalType?: string | null;
  'User Email'?: string | null;
  'User Unique Identifier'?: string | null;
  passportNumber?: string | null;
  passportexpiryDate?: string | null;
  provider?: string | null;
  SmartPassToken?: string | null;
  ThirdPartyToken?: string | null;
}

export interface IcaTranslatable {
  id?: number | null;
  arDesc?: string | null;
  enDesc?: string | null;
}

export interface CamundaInstructions {}

export interface ValidationErrorData {
  skipCustomListeners?: boolean;
  skipIoMappings?: boolean;
  instructions?: CamundaInstructions;
  value?: string;
  type?: string;
}

export interface HraRequestPayloadMockData {
  data: {
    vpc_Amount: string;
    vpc_BatchNo: string;
    vpc_Command: string;
    vpc_Currency: string;
    vpc_Locale: string;
    vpc_MerchTxnRef: string;
    vpc_Merchant: string;
    vpc_Message: string;
    vpc_TransactionNo: string;
    vpc_TxnResponseCode: string;
    vpc_Version: string;
  };
}

export interface RequestMock extends Request {}

export interface ResponseMock extends Response {}

export interface Query {}

export interface Headers {}

export interface TammRequest extends Request {
  logUuid: string;
}

export interface NameObject {
  FirstNameEn: string;
  SecondNameEn: string;
  LastNameEn: string;
  FirstNameFr: string;
  SecondNameFr: string;
  LastNameFr: string;
}

export interface DateNowMock {
  dateNow: number;
}

export interface IcaNames {
  fullArabicName: string | null;
  fullNameAr?: string | null;
  firstNameArabic: string | null;
  firstNameAr?: string | null;
  secondNameArabic: string;
  thirdNameArabic: string;
  fourthNameArabic: string;
  familyNameArabic: string | null;
  lastNameAr?: string | null;
  fullEnglishName: string | null;
  fullNameEn?: string | null;
  firstNameEnglish: string | null;
  firstNameEn?: string | null;
  secondNameEnglish: string;
  thirdNameEnglish: string;
  fourthNameEnglish: string;
  familyNameEnglish: string | null;
  lastNameEn?: string | null;
  tribe?: IcaTranslatable | null;
}

export interface IcaResponseDataAddress {
  emirate?: IcaTranslatable | null;
  city?: IcaTranslatable | null;
  area?: IcaTranslatable | null;
  street?: IcaTranslatable | null;
  building?: string | null;
  pobox?: string | null;
  mobileNumber?: string | null;
  mobileNumber2?: string | null;
  homePhone?: string | null;
  workPhone?: string | null;
  fax?: string | null;
  email?: string | null;
}

export interface Error {}

export interface Translatable {
  ar?: string | null;
  en?: string | null;
}

export interface MockLog extends ILoggerService {}

export interface CustomError {
  status: number;
  message: string;
  errorMessage: string;
}

export interface CamundaHeader {
  'Content-Type': string;
  'cache-control': string;
  [key: string]: string;
}

export interface CamundaRequestConfig {
  url: string;
  method: string;
  headers: CamundaHeader;
  data?: ValidationErrorData;
}

export interface ValidationErrorDetails {
  location: string;
  messages: string[];
}

export interface IcaResponseDataPassport {
  number?: string | null;
  type?: IcaTranslatable | null;
  issuDate?: string | null;
  expiryDate?: string | null;
  issueCountry?: IcaTranslatable | null;
  issuePlace?: string | null;
}

export interface IcaResponseDataPersonName {
  fullArabicName?: string | null;
  firstNameArabic?: string | null;
  secondNameArabic?: string | null;
  thirdNameArabic?: string | null;
  fourthNameArabic?: string | null;
  familyNameArabic?: string | null;
  fullEnglishName?: string | null;
  firstNameEnglish?: string | null;
  secondNameEnglish?: string | null;
  thirdNameEnglish?: string | null;
  fourthNameEnglish?: string | null;
  familyNameEnglish?: string | null;
  tribe?: IcaTranslatable | null;
}

interface IcaSuccessResponseData {
  unifiedNumber?: number | null;
  identityCard?: {
    number?: number | null;
    issuDate?: string | null;
    expiryDate?: string | null;
  } | null;
  nationality?: IcaTranslatable | null;
  personName?: IcaResponseDataPersonName | null;
  khulasitQaidNumber?: string | null;
  familyBookNumber?: string | null;
  edbarahNumber?: string | number | null;
  gender?: IcaTranslatable | null;
  dateOfBirth?: string | null;
  countryOfBirth?: IcaTranslatable | null;
  emirateOfBirth?: IcaTranslatable | null;
  cityOfBirth?: IcaTranslatable | null;
  placeOfBirthAr?: string | null;
  placeOfBirthEn?: string | null;
  maritalStatus?: IcaTranslatable | null;
  religion?: IcaTranslatable | null;
  passport?: IcaResponseDataPassport | null;
  immigrationFile?: {
    status?: IcaTranslatable | null;
    department?: string | null;
    type?: string | null;
    issuDate?: string | null;
    expiryDate?: string | null;
  } | null;
  occupation?: IcaTranslatable | null;
  motherNameAr?: string | null;
  motherNameEn?: string | null;
  addresses?: {
    address?: {
      localAddress?: IcaResponseDataAddress | null;
    } | null;
  } | null;
  allAddresses?: [
    {
      localAddress?: IcaResponseDataAddress | null;
    },
  ];
  qualification?: {
    country?: IcaTranslatable | null;
    specialization?: IcaTranslatable | null;
  } | null;
  familyCount?: number | null;
  familyMaleCount?: number | null;
  familyFemaleCount?: number | null;
  hasSpecialNationality?: number | null;
  adPrivileges?: string | null;
}

export interface IcaResponseData {
  status?: string | null;
  data?: IcaSuccessResponseData | null;
}

export interface uepIcaResponseData extends IcaSuccessResponseData {
  status?: string | null;
  error?: Error;
}

export interface IcaResponseError {
  detail?: string;
  errorCode?: string;
  errorDescriptionAr?: string;
  errorDescriptionEn?: string;
  message?: string;
}

export interface IcaTransformedResponseDataPassport {
  number?: string | null;
  expDate?: string | null;
  issuedByTranslatable?: Translatable | null;
  placeOfIssue?: string | null;
  issueDate?: string | null;
}

export interface IcaTransformedResponseDataLocalAddress extends Omit<IcaResponseDataAddress, 'emirate' | 'city'> {
  emirate?: string | null;
  city?: string | null;
}

export interface IcaTransformedResponseDataNames extends IcaResponseDataPersonName {
  firstNameAr?: string | null;
  firstNameEn?: string | null;
  fullNameAr?: string | null;
  fullNameEn?: string | null;
  lastNameAr?: string | null;
  lastNameEn?: string | null;
}

export interface IcaTransformedResponseData {
  passport?: IcaTransformedResponseDataPassport | null;
  dateOfBirth?: string | null;
  localAddress?: IcaTransformedResponseDataLocalAddress | null;
  names?: IcaTransformedResponseDataNames | null;
}

export interface HraRequestPayloadMock {
  status: string;
  data: HraRequestPayloadMockData;
  message: string;
}

export interface HraResponse {}

export interface UaeData {
  cardExpiryDate?: string | null;
  cardHolderSignatureImage?: string | null;
  dateOfBirth: string | null;
  emirate: string | null;
  firstNameAr: string | null;
  firstNameEn: string | null;
  fullNameAr: string | null;
  fullNameEn: string | null;
  gender?: string | null;
  homeAdressCityDescriptionEn: string | null;
  homeAdressEmirateDescriptionEn: string | null;
  homeAdressPoBox: string | null;
  idn?: string | null;
  lastNameAr: string | null;
  lastNameEn: string | null;
  location: string | null;
  maritalStatus: string | null;
  mobile?: string | null;
  motherFirstNameAr?: string | null;
  motherFirstNameEn?: string | null;
  nationalityEn?: string | null;
  photo?: string | null;
  residencyExpiryDate?: string | null;
  residencyNumber?: string | null;
  type?: string | null;
  originalType?: string | null;
  userEmail?: string | null;
  userUniqueIdentifier?: string | null;
}

export interface MohreData {
  lastUpdated?: Date | null;
  companyCode?: string | null;
  companyLicenseNumber?: string | null;
  companyName?: Translatable | null;
  emirateCode?: string | null;
  emirateOfEmployment?: Translatable | null;
  empCardType?: string | null;
  empLabourCardType?: Translatable | null;
  empStatus?: Translatable | null;
  employeeName?: Translatable | null;
  employeeWorkPermitType?: string | null;
  jobCode?: string | null;
  jobName?: Translatable | null;
  salary?: string | null;
  workPermitNumber?: string | null;
  workPermitCreatedDate?: number | null;
  workPermitExpiryDate?: number | null;
  workPermitIssueDate?: number | null;
  lastCompanyCode?: string | null;
  lastCompanyName?: string | null;
  lastCompanyLicense?: string | null;
  lastSalaryPaidAmount?: string | null;
  lastSalaryPaidOn?: Date | null;
}

export interface MohreResponse {
  CompanyCode?: string;
  CompanyLicenseNumber?: string;
  CompanyNameAR?: string;
  CompanyNameEN?: string;
  EmirateCode?: string;
  EmirateOfEmploymentAR?: string;
  EmirateOfEmploymentEN?: string;
  EmpCardType?: string;
  EmpLabourCardTypeAR?: string;
  EmpLabourCardTypeEN?: string;
  EmpStatusAR?: string;
  EmpStatusEN?: string;
  EmployeeNameAR?: string;
  EmployeeNameEN?: string;
  EmployeeWorkPermitType?: string;
  JobCode?: string;
  JobNameAR?: string;
  JobNameEN?: string;
  Salary?: string;
  WORKPERMITNUMBER?: string;
  WorkPermitCreatedDate?: string;
  WorkPermitExpiryDate?: string;
  WorkPermitIssueDate?: string;
}

export interface EmploymentDetailResponse {
  EmployerNameEn?: string | null;
  EmployerNameAr?: string | null;
  JobTitle?: string | null;
  JoinDate?: string | null;
  TerminationDate?: string | null;
  Sector?: string | null;
  SectorAr?: string | null;
  Status?: string | null;
  SalaryRange?: string | null;
}

export interface EmploymentHistoryResponse {
  EmployementDetails: EmploymentDetailResponse[] | null;
}

export interface PfResponse {
  NationalId?: string | null;
  UnifiedNumber?: string | null;
  FullArabicName?: string | null;
  DateOfBirth?: string | null;
  EmploymentStatus?: string | null;
  EmployerName?: string | null;
  Reason?: string | null;
  StringDateOfBirth?: string | null;
  EmploymentHistory?: EmploymentHistoryResponse | null;
}

export interface TerminationDate {
  xsinil?: string | null;
}

export interface PfEmploymentDetails {
  employerName?: Translatable | null;
  jobTitle?: string | null;
  joinDate?: number | null;
  terminationDate?: TerminationDate | null;
  sector?: Translatable | null;
  status?: string | null;
  salaryRange?: string | null;
}

export interface EmploymentHistory {
  employmentDetails?: PfEmploymentDetails[] | null;
}

export interface PfData {
  lastUpdated?: Date | null;
  dataAccuracy?: string | null;
  employerName?: string | null;
  employmentStatus?: string | null;
  nationalId?: string | null;
  personRecordAvailability?: string | null;
  dateOfBirth?: number | null;
  unifiedNumber?: string | null;
  fullArabicName?: string | null;
  reason?: string | null;
  stringDateOfBirth?: number | null;
  employmentHistory?: EmploymentHistory | null;
  jobTitle?: string | null;
  lastVerificationDate?: string | null;
  registrationDate?: string | null;
  employmentSector?: string | null;
}
