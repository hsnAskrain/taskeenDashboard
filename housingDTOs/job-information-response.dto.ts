export class JobInformationResponseDto {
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