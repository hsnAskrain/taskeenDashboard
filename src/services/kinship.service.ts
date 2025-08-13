import { apiClient } from '@/lib/api-client';
import { 
  Kinship, 
  CreateKinshipDto, 
  UpdateKinshipDto 
} from '@/types/api';

class KinshipService {
  // Kinship CRUD operations
  async createKinship(kinshipData: CreateKinshipDto): Promise<Kinship> {
    return await apiClient.post<Kinship>('/kinship', kinshipData);
  }

  async getAllKinships(): Promise<Kinship[]> {
    return await apiClient.get<Kinship[]>('/kinship');
  }

  async getKinshipById(id: string): Promise<Kinship> {
    return await apiClient.get<Kinship>(`/kinship/${id}`);
  }

  async updateKinship(id: string, kinshipData: UpdateKinshipDto): Promise<Kinship> {
    return await apiClient.patch<Kinship>(`/kinship/${id}`, kinshipData);
  }

  async replaceKinship(id: string, kinshipData: CreateKinshipDto): Promise<Kinship> {
    return await apiClient.put<Kinship>(`/kinship/${id}`, kinshipData);
  }

  async deleteKinship(id: string): Promise<void> {
    return await apiClient.delete<void>(`/kinship/${id}`);
  }

  // Utility methods
  async getKinshipByRelationship(relationship: string): Promise<Kinship | null> {
    const kinships = await this.getAllKinships();
    return kinships.find(kinship => kinship.relationship === relationship) || null;
  }
}

// Create and export singleton instance
export const kinshipService = new KinshipService();
export default kinshipService;