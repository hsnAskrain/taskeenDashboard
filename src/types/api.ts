// API Request and Response Types for Housing Management System
// Based on housing-api.json OpenAPI specification

// Authentication Types
export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface RegisterRequest {
  fullname: string;
  userName: string;
  role: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ResetPasswordRequest {
  userName: string;
}

export interface User {
  id: string;
  fullname: string;
  userName: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

// Core Entity Types
export interface Family {
  id: string;
  residentId: string;
  members: FamilyMember[];
  createdAt: string;
  updatedAt: string;
}

export interface FamilyMember {
  id: string;
  familyId: string;
  fullName: string;
  birthDate: string;
  gender: 'male' | 'female';
  kinshipId: string;
  nationalId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Resident {
  id: string;
  fullName: string;
  birthDate: string;
  nationalId: string;
  gender: 'male' | 'female';
  maritalStatus: 'married' | 'single' | 'divorced' | 'widowed';
  phoneNumber: string;
  email?: string;
  academicAchievementId: string;
  jobInformationId: string;
  familyId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Organizational Structure Types
export interface Department {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Division {
  id: string;
  name: string;
  departmentId: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Unit {
  id: string;
  name: string;
  divisionId: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobInformation {
  id: string;
  title: string;
  startDate: string;
  departmentId: string;
  divisionId: string;
  unitId: string;
  residentId: string;
  createdAt: string;
  updatedAt: string;
}

// Supporting Entity Types
export interface AcademicAchievement {
  id: string;
  name: string;
  level: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Kinship {
  id: string;
  relationship: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Relative {
  id: string;
  name: string;
  relationship: string;
  residentId: string;
  phoneNumber?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PreviousResidentialAddress {
  id: string;
  address: string;
  city: string;
  governorate: string;
  residentId: string;
  fromDate: string;
  toDate?: string;
  createdAt: string;
  updatedAt: string;
}

// DTO Types for API requests - Updated to match backend DTOs
export interface CreateFamilyDto {
  headOfFamily?: number;
  currentResidentialAddress?: string;
  propertyType?: string;
  propertyNumber?: string;
  distributionArea?: string;
  nearestPointOfInterest?: string;
  status?: boolean;
}

export interface FamilyResponseDto {
  id: number;
  headOfFamily: number | null;
  currentResidentialAddress: string | null;
  propertyType: string | null;
  propertyNumber: string | null;
  distributionArea: string | null;
  nearestPointOfInterest: string | null;
  status: boolean | null;
  headOfFamilyMember?: any;
  familyMembers?: any[];
  relatives?: any[];
}

export interface UpdateFamilyDto {
  headOfFamily?: number;
  currentResidentialAddress?: string;
  propertyType?: string;
  propertyNumber?: string;
  distributionArea?: string;
  nearestPointOfInterest?: string;
  status?: boolean;
}

export interface CreateFamilyWithMembersDto {
  // Resident details
  fullName: string;
  birthDate: string;
  gender: 'male' | 'female';
  maritalStatus: 'married' | 'single' | 'divorced' | 'widowed';
  phoneNumber: string;
  notes?: string;

  // Academic Achievement (assuming backend maps string to ID)
  academicAchievement: string;

  // Job Information (assuming backend maps strings to IDs or takes nested object)
  jobTitle: string;
  department: string;
  division: string;
  unit: string;
  startDate: string;

  // Housing Information (assuming backend handles these as part of resident creation)
  housingDate?: string | null;
  currentHousingAddress?: string | null;
  previousHousingAddress: string;
  propertyType?: string | null;
  propertyNumber?: string | null;
  distributionArea?: string | null;
  nearestLandmark?: string | null;

  // Family Members
  members: CreateFamilyMemberDto[];
}

export interface CreateFamilyMemberDto {
  familyID?: number;
  fullName?: string;
  dateOfBirth?: Date;
  jobInformation?: number;
  residenceDate?: Date;
  previousResidentialAddress?: number;
  maritalStatus?: string;
  kinship?: number | string; // Allow both for compatibility
  academicAchievement?: number;
  gender?: boolean; // true for male, false for female
  phoneNumber?: number | string; // Allow both string and number
  notes?: string;
}

export interface FamilyMemberResponseDto {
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

export interface UpdateFamilyMemberDto {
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

export interface CreateRelativeDto {
  name: string;
  relationship: string;
  residentId: string;
  phoneNumber?: string;
  address?: string;
}

export interface UpdateRelativeDto {
  name?: string;
  relationship?: string;
  phoneNumber?: string;
  address?: string;
}

export interface CreateJobInformationDto {
  jobTitle: string;
  department?: number;
  division?: number;
  unit?: number;
  directDate?: Date;
}

export interface JobInformationResponseDto {
  id: number;
  jobTitle: string;
  department?: number;
  division?: number;
  unit?: number;
  directDate?: Date;
  departmentRef?: any;
  divisionRef?: any;
  unitRef?: any;
  familyMembers?: any[];
}

export interface UpdateJobInformationDto {
  jobTitle?: string;
  department?: number;
  division?: number;
  unit?: number;
  directDate?: Date;
}

export interface CreateDepartmentDto {
  name: string;
  description?: string;
}

export interface UpdateDepartmentDto {
  name?: string;
  description?: string;
}

export interface CreateDivisionDto {
  name: string;
  departmentId: string;
  description?: string;
}

export interface UpdateDivisionDto {
  name?: string;
  departmentId?: string;
  description?: string;
}

export interface CreateUnitDto {
  name: string;
  divisionId: string;
  description?: string;
}

export interface UpdateUnitDto {
  name?: string;
  divisionId?: string;
  description?: string;
}

export interface CreatePreviousResidentialAddressDto {
  governorate?: string;
  district?: string;
  neighborhood?: string;
  houseNumber?: string;
  neighborhoodChief?: string;
  neighborhoodChiefPhone?: string;
}

export interface PreviousResidentialAddressResponseDto {
  id: number;
  governorate?: string;
  district?: string;
  neighborhood?: string;
  houseNumber?: string;
  neighborhoodChief?: string;
  neighborhoodChiefPhone?: string;
  familyMembers?: any[];
}

export interface UpdatePreviousResidentialAddressDto {
  governorate?: string;
  district?: string;
  neighborhood?: string;
  houseNumber?: string;
  neighborhoodChief?: string;
  neighborhoodChiefPhone?: string;
}

export interface CreateKinshipDto {
  title?: string;
  withWho?: number;
}

export interface KinshipResponseDto {
  id: number;
  title?: string;
  withWho?: number;
  withWhoMember?: any;
  familyMembers?: any[];
}

export interface UpdateKinshipDto {
  title?: string;
  withWho?: number;
}

export interface CreateAcademicAchievementDto {
  title?: string;
  specialization?: string;
}

export interface AcademicAchievementResponseDto {
  id: number;
  title?: string;
  specialization?: string;
  familyMembers?: any[];
}

export interface UpdateAcademicAchievementDto {
  title?: string;
  specialization?: string;
}

// Department DTOs to match backend
export interface DepartmentResponseDto {
  id: number;
  name: string;
  description?: string;
}

// Division DTOs to match backend
export interface DivisionResponseDto {
  id: number;
  name: string;
  departmentId: number;
  description?: string;
}

// Unit DTOs to match backend
export interface UnitResponseDto {
  id: number;
  name: string;
  divisionId: number;
  description?: string;
}

// Relative DTOs to match backend
export interface CreateRelativeDto {
  name?: string;
  relationship?: string;
  phoneNumber?: string;
  address?: string;
}

export interface RelativeResponseDto {
  id: number;
  name?: string;
  relationship?: string;
  phoneNumber?: string;
  address?: string;
  familyMembers?: any[];
}

// API Response wrapper types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

// Extended types for frontend use (including related data)
export interface FamilyWithMembers extends Family {
  resident?: Resident;
  membersWithKinship?: (FamilyMember & { kinship?: Kinship })[];
}

export interface ResidentWithDetails extends Resident {
  family?: Family;
  jobInformation?: JobInformation;
  academicAchievement?: AcademicAchievement;
  relatives?: Relative[];
  previousAddresses?: PreviousResidentialAddress[];
}

export interface JobInformationWithDetails extends JobInformation {
  department?: Department;
  division?: Division;
  unit?: Unit;
  resident?: Resident;
}

// Dashboard statistics type
export interface DashboardStats {
  totalResidents: number;
  totalFamilies: number;
  totalFamilyMembers: number;
  marriedResidents: number;
  singleResidents: number;
  totalDepartments: number;
  totalDivisions: number;
  totalUnits: number;
}

// Report types
export interface ReportRequest {
  type: 'residents' | 'families' | 'departments' | 'custom';
  filters?: {
    dateFrom?: string;
    dateTo?: string;
    departmentId?: string;
    divisionId?: string;
    unitId?: string;
    maritalStatus?: string;
    gender?: string;
  };
  format: 'pdf' | 'excel' | 'csv';
}

export interface ReportResponse {
  id: string;
  fileName: string;
  downloadUrl: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
}