import { apiClient } from '@/lib/api-client';
import { 
  Unit, 
  CreateUnitDto, 
  UpdateUnitDto 
} from '@/types/api';

class UnitService {
  // Unit CRUD operations
  async createUnit(unitData: CreateUnitDto): Promise<Unit> {
    return await apiClient.post<Unit>('/unit', unitData);
  }

  async getAllUnits(): Promise<Unit[]> {
    return await apiClient.get<Unit[]>('/unit');
  }

  async getUnitById(id: string): Promise<Unit> {
    return await apiClient.get<Unit>(`/unit/${id}`);
  }

  async updateUnit(id: string, unitData: UpdateUnitDto): Promise<Unit> {
    return await apiClient.patch<Unit>(`/unit/${id}`, unitData);
  }

  async replaceUnit(id: string, unitData: CreateUnitDto): Promise<Unit> {
    return await apiClient.put<Unit>(`/unit/${id}`, unitData);
  }

  async deleteUnit(id: string): Promise<void> {
    return await apiClient.delete<void>(`/unit/${id}`);
  }

  // Utility methods
  async getUnitsByDivisionId(divisionId: string): Promise<Unit[]> {
    const units = await this.getAllUnits();
    return units.filter(unit => unit.divisionId === divisionId);
  }

  async getUnitByName(name: string): Promise<Unit | null> {
    const units = await this.getAllUnits();
    return units.find(unit => unit.name === name) || null;
  }
}

// Create and export singleton instance
export const unitService = new UnitService();
export default unitService;