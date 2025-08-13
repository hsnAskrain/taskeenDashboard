import { apiClient } from '@/lib/api-client';
import { 
  Family, 
  FamilyMember, 
  CreateFamilyDto, 
  UpdateFamilyDto, 
  CreateFamilyWithMembersDto,
  CreateFamilyMemberDto,
  UpdateFamilyMemberDto,
  FamilyWithMembers
} from '@/types/api';

class FamilyService {
  // Family CRUD operations
  async createFamily(familyData: CreateFamilyDto): Promise<Family> {
    return await apiClient.post<Family>('/family', familyData);
  }

  async getAllFamilies(): Promise<Family[]> {
    return await apiClient.get<Family[]>('/family');
  }

  async getFamilyById(id: string): Promise<Family> {
    return await apiClient.get<Family>(`/family/${id}`);
  }

  async updateFamily(id: string, familyData: UpdateFamilyDto): Promise<Family> {
    return await apiClient.patch<Family>(`/family/${id}`, familyData);
  }

  async replaceFamilyById(id: string, familyData: CreateFamilyDto): Promise<Family> {
    return await apiClient.put<Family>(`/family/${id}`, familyData);
  }

  async deleteFamily(id: string): Promise<void> {
    return await apiClient.delete<void>(`/family/${id}`);
  }

  // Create family with members
  async createFamilyWithMembers(familyWithMembersData: CreateFamilyWithMembersDto): Promise<Family> {
    return await apiClient.post<Family>('/family/with-members', familyWithMembersData);
  }

  // Family Member CRUD operations
  async createFamilyMember(memberData: CreateFamilyMemberDto): Promise<FamilyMember> {
    return await apiClient.post<FamilyMember>('/family-member', memberData);
  }

  async getAllFamilyMembers(): Promise<FamilyMember[]> {
    return await apiClient.get<FamilyMember[]>('/family-member');
  }

  async getFamilyMemberById(id: string): Promise<FamilyMember> {
    return await apiClient.get<FamilyMember>(`/family-member/${id}`);
  }

  async updateFamilyMember(id: string, memberData: UpdateFamilyMemberDto): Promise<FamilyMember> {
    return await apiClient.patch<FamilyMember>(`/family-member/${id}`, memberData);
  }

  async replaceFamilyMember(id: string, memberData: CreateFamilyMemberDto): Promise<FamilyMember> {
    return await apiClient.put<FamilyMember>(`/family-member/${id}`, memberData);
  }

  async deleteFamilyMember(id: string): Promise<void> {
    return await apiClient.delete<void>(`/family-member/${id}`);
  }

  // Utility methods
  async getFamiliesByResidentId(residentId: string): Promise<Family[]> {
    const families = await this.getAllFamilies();
    return families.filter(family => family.residentId === residentId);
  }

  async getFamilyMembersByFamilyId(familyId: string): Promise<FamilyMember[]> {
    const members = await this.getAllFamilyMembers();
    return members.filter(member => member.familyId === familyId);
  }
}

// Create and export singleton instance
export const familyService = new FamilyService();
export default familyService;