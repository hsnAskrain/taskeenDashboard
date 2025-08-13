// Utility functions to convert between frontend models and backend DTOs

import { 
  CreateFamilyMemberDto, 
  FamilyMemberResponseDto, 
  CreateFamilyDto,
  FamilyResponseDto,
  CreateJobInformationDto,
  JobInformationResponseDto,
  CreateAcademicAchievementDto,
  AcademicAchievementResponseDto,
  CreatePreviousResidentialAddressDto,
  PreviousResidentialAddressResponseDto,
  CreateKinshipDto,
  KinshipResponseDto
} from '@/types/api';

// Gender conversion utilities
export const convertGenderToBoolean = (gender: string): boolean => {
  return gender === 'male' || gender === 'ذكر' || gender === true;
};

export const convertGenderToString = (gender: boolean): string => {
  return gender ? 'male' : 'female';
};

export const convertGenderToArabic = (gender: boolean): string => {
  return gender ? 'ذكر' : 'أنثى';
};

// Date conversion utilities
export const convertDateToISO = (date: string | Date | null): Date | undefined => {
  if (!date) return undefined;
  return typeof date === 'string' ? new Date(date) : date;
};

export const convertDateToString = (date: Date | string | null): string => {
  if (!date) return '';
  if (typeof date === 'string') return date;
  return date.toISOString().split('T')[0];
};

// Family Member conversions
export const convertFamilyMemberToDTO = (member: any): CreateFamilyMemberDto => {
  return {
    familyID: member.familyId ? Number(member.familyId) : undefined,
    fullName: member.fullName || '',
    dateOfBirth: convertDateToISO(member.birthDate || member.dateOfBirth),
    jobInformation: member.jobInformationId ? Number(member.jobInformationId) : undefined,
    residenceDate: convertDateToISO(member.residenceDate),
    previousResidentialAddress: member.previousResidentialAddressId ? Number(member.previousResidentialAddressId) : undefined,
    maritalStatus: member.maritalStatus || 'single',
    kinship: member.kinshipId ? Number(member.kinshipId) : member.kinship ? Number(member.kinship) : undefined,
    academicAchievement: member.academicAchievementId ? Number(member.academicAchievementId) : undefined,
    gender: convertGenderToBoolean(member.gender),
    phoneNumber: member.phoneNumber ? Number(member.phoneNumber) : undefined,
    notes: member.notes || ''
  };
};

export const convertDTOToFamilyMember = (dto: FamilyMemberResponseDto): any => {
  return {
    id: dto.id.toString(),
    familyId: dto.familyID?.toString(),
    fullName: dto.fullName || '',
    birthDate: convertDateToString(dto.dateOfBirth),
    jobInformationId: dto.jobInformation?.toString(),
    residenceDate: convertDateToString(dto.residenceDate),
    previousResidentialAddressId: dto.previousResidentialAddress?.toString(),
    maritalStatus: dto.maritalStatus || 'single',
    kinshipId: dto.kinship?.toString(),
    academicAchievementId: dto.academicAchievement?.toString(),
    gender: convertGenderToString(dto.gender || true),
    phoneNumber: dto.phoneNumber?.toString(),
    notes: dto.notes || ''
  };
};

// Family conversions
export const convertFamilyToDTO = (family: any): CreateFamilyDto => {
  return {
    headOfFamily: family.headOfFamilyId ? Number(family.headOfFamilyId) : undefined,
    currentResidentialAddress: family.currentResidentialAddress || undefined,
    propertyType: family.propertyType || undefined,
    propertyNumber: family.propertyNumber || undefined,
    distributionArea: family.distributionArea || undefined,
    nearestPointOfInterest: family.nearestPointOfInterest || family.nearestLandmark || undefined,
    status: family.status !== undefined ? Boolean(family.status) : true
  };
};

export const convertDTOToFamily = (dto: FamilyResponseDto): any => {
  return {
    id: dto.id.toString(),
    headOfFamilyId: dto.headOfFamily?.toString(),
    currentResidentialAddress: dto.currentResidentialAddress || '',
    propertyType: dto.propertyType || '',
    propertyNumber: dto.propertyNumber || '',
    distributionArea: dto.distributionArea || '',
    nearestPointOfInterest: dto.nearestPointOfInterest || '',
    nearestLandmark: dto.nearestPointOfInterest || '',
    status: dto.status !== null ? Boolean(dto.status) : true,
    members: dto.familyMembers?.map(convertDTOToFamilyMember) || [],
    relatives: dto.relatives || []
  };
};

// Job Information conversions
export const convertJobInfoToDTO = (jobInfo: any): CreateJobInformationDto => {
  return {
    jobTitle: jobInfo.title || jobInfo.jobTitle || '',
    department: jobInfo.departmentId ? Number(jobInfo.departmentId) : undefined,
    division: jobInfo.divisionId ? Number(jobInfo.divisionId) : undefined,
    unit: jobInfo.unitId ? Number(jobInfo.unitId) : undefined,
    directDate: convertDateToISO(jobInfo.startDate || jobInfo.directDate)
  };
};

// Academic Achievement conversions  
export const convertAcademicToDTO = (academic: any): CreateAcademicAchievementDto => {
  return {
    title: academic.name || academic.title || '',
    specialization: academic.specialization || academic.level || ''
  };
};

// Previous Residential Address conversions
export const convertAddressToDTO = (address: any): CreatePreviousResidentialAddressDto => {
  return {
    governorate: address.governorate || '',
    district: address.city || address.district || '',
    neighborhood: address.neighborhood || '',
    houseNumber: address.houseNumber || '',
    neighborhoodChief: address.neighborhoodChief || '',
    neighborhoodChiefPhone: address.neighborhoodChiefPhone || ''
  };
};

// Kinship conversions
export const convertKinshipToDTO = (kinship: any): CreateKinshipDto => {
  return {
    title: kinship.relationship || kinship.title || '',
    withWho: kinship.withWho ? Number(kinship.withWho) : undefined
  };
};

export const convertDTOToKinship = (dto: KinshipResponseDto): any => {
  return {
    id: dto.id.toString(),
    relationship: dto.title || '',
    title: dto.title || '',
    withWho: dto.withWho?.toString(),
    description: ''
  };
};

// Validation helpers
export const validateFamilyMemberData = (member: CreateFamilyMemberDto): string[] => {
  const errors: string[] = [];
  
  if (!member.fullName?.trim()) {
    errors.push('الاسم الكامل مطلوب');
  }
  
  if (!member.kinship || member.kinship === 0) {
    errors.push('صلة القرابة مطلوبة');
  }
  
  return errors;
};

export const validateFamilyData = (family: CreateFamilyDto): string[] => {
  const errors: string[] = [];
  
  // Add family validation rules as needed
  
  return errors;
};