import { BaseType, LookUpDataType } from './common';

export type SkillsType = LookUpDataType;
export type SkillsSectionType = BaseType & { skills: SkillsType[] };
