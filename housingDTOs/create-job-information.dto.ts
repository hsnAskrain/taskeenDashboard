export class CreateJobInformationDto {
  jobTitle: string;
  department?: number;
  division?: number;
  unit?: number;
  directDate?: Date;
}