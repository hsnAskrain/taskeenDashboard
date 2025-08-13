import { apiClient } from '@/lib/api-client';
import { 
  Relative, 
  CreateRelativeDto, 
  UpdateRelativeDto 
} from '@/types/api';

class RelativeService {
  // Relative CRUD operations
  async createRelative(relativeData: CreateRelativeDto): Promise<Relative> {
    return await apiClient.post<Relative>('/relative', relativeData);
  }

  async getAllRelatives(): Promise<Relative[]> {
    return await apiClient.get<Relative[]>('/relative');
  }

  async getRelativeById(id: string): Promise<Relative> {
    return await apiClient.get<Relative>(`/relative/${id}`);
  }

  async updateRelative(id: string, relativeData: UpdateRelativeDto): Promise<Relative> {
    return await apiClient.patch<Relative>(`/relative/${id}`, relativeData);
  }

  async replaceRelative(id: string, relativeData: CreateRelativeDto): Promise<Relative> {
    return await apiClient.put<Relative>(`/relative/${id}`, relativeData);
  }

  async deleteRelative(id: string): Promise<void> {
    return await apiClient.delete<void>(`/relative/${id}`);
  }

  // Utility methods
  async getRelativesByResidentId(residentId: string): Promise<Relative[]> {
    const relatives = await this.getAllRelatives();
    return relatives.filter(relative => relative.residentId === residentId);
  }

  async getRelativesByRelationship(relationship: string): Promise<Relative[]> {
    const relatives = await this.getAllRelatives();
    return relatives.filter(relative => relative.relationship === relationship);
  }
}

// Create and export singleton instance
export const relativeService = new RelativeService();
export default relativeService;