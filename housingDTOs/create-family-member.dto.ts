export class CreateFamilyMemberDto {
  familyID?: number;
  fullName?: string;
  dateOfBirth?: Date;
  jobInformation?: number;
  residenceDate?: Date;
  previousResidentialAddress?: number;
  maritalStatus?: string;
  kinship?: number;
  academicAchievement?: number;
  gender?: boolean;
  phoneNumber?: number;
  notes?: string;
}