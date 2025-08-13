export class CreateJobInformationDto {
  jobTitle: string;
  departmentId?: number;
  departmentName?: string;
  divisionId?: number;
  divisionName?: string;
  unitId?: number;
  unitName?: string;
  directDate?: string;
}

export class CreatePreviousAddressDto {
  governorate?: string;
  district?: string;
  neighborhood?: string;
  houseNumber?: string;
  neighborhoodChief?: string;
  neighborhoodChiefPhone?: string;
}

export class CreateAcademicDto {
  title?: string;
  specialization?: string;
}

export class CreateKinshipDto {
  title?: string;
  withWhoId?: number;
}

export class CreateFamilyMemberDto {
  id?: number;
  fullName?: string;
  dateOfBirth?: string;
  jobInformation?: CreateJobInformationDto;
  residenceDate?: string;
  previousResidentialAddress?: CreatePreviousAddressDto;
  maritalStatus?: string;
  kinship?: CreateKinshipDto;
  academicAchievement?: CreateAcademicDto;
  gender?: boolean;
  phoneNumber?: string;
  notes?: string;
}

export class CreateRelativeDto {
  fullName?: string;
  phoneNumber?: string;
  location?: string;
}

export class CreateFamilyWithMembersDto {
  family: {
    headOfFamilyId?: number;
    currentResidentialAddress?: string;
    propertyType?: string;
    propertyNumber?: string;
    distributionArea?: string;
    nearestPointOfInterest?: string;
    status?: boolean;
  };
  members: CreateFamilyMemberDto[];
  relatives?: CreateRelativeDto[];
  headOfFamily?: CreateFamilyMemberDto;
}