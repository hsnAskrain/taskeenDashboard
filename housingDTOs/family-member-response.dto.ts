export class FamilyMemberResponseDto {
  id: number;
  familyID: number | null;
  fullName: string | null;
  dateOfBirth: Date | null;
  jobInformation: number | null;
  residenceDate: Date | null;
  previousResidentialAddress: number | null;
  maritalStatus: string | null;
  kinship: number | null;
  academicAchievement: number | null;
  gender: boolean | null;
  phoneNumber: number | null;
  notes: string | null;
  family?: any;
  jobInfo?: any;
  previousAddress?: any;
  kinshipRelation?: any;
  academic?: any;
}