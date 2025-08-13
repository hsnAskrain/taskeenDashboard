import { apiClient } from '@/lib/api-client';
import { 
  Division, 
  CreateDivisionDto, 
  UpdateDivisionDto 
} from '@/types/api';

class DivisionService {
  // Division CRUD operations
  async createDivision(divisionData: CreateDivisionDto): Promise<Division> {
    return await apiClient.post<Division>('/division', divisionData);
  }

  async getAllDivisions(): Promise<Division[]> {
    return await apiClient.get<Division[]>('/division');
  }

  async getDivisionById(id: string): Promise<Division> {
    return await apiClient.get<Division>(`/division/${id}`);
  }

  async updateDivision(id: string, divisionData: UpdateDivisionDto): Promise<Division> {
    return await apiClient.patch<Division>(`/division/${id}`, divisionData);
  }

  async replaceDivision(id: string, divisionData: CreateDivisionDto): Promise<Division> {
    return await apiClient.put<Division>(`/division/${id}`, divisionData);
  }

  async deleteDivision(id: string): Promise<void> {
    return await apiClient.delete<void>(`/division/${id}`);
  }

  // Utility methods
  async getDivisionsByDepartmentId(departmentId: string): Promise<Division[]> {
    const divisions = await this.getAllDivisions();
    return divisions.filter(division => division.departmentId === departmentId);
  }

  async getDivisionByName(name: string): Promise<Division | null> {
    const divisions = await this.getAllDivisions();
    return divisions.find(division => division.name === name) || null;
  }
}

// Create and export singleton instance
export const divisionService = new DivisionService();
export default divisionService;