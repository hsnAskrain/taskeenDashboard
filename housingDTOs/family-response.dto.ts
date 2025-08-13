export class FamilyResponseDto {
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