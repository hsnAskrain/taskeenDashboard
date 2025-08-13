import { apiClient } from '@/lib/api-client';
import { 
  Department, 
  CreateDepartmentDto, 
  UpdateDepartmentDto 
} from '@/types/api';

class DepartmentService {
  // Department CRUD operations
  async createDepartment(departmentData: CreateDepartmentDto): Promise<Department> {
    return await apiClient.post<Department>('/department', departmentData);
  }

  async getAllDepartments(): Promise<Department[]> {
    return await apiClient.get<Department[]>('/department');
  }

  async getDepartmentById(id: string): Promise<Department> {
    return await apiClient.get<Department>(`/department/${id}`);
  }

  async updateDepartment(id: string, departmentData: UpdateDepartmentDto): Promise<Department> {
    return await apiClient.patch<Department>(`/department/${id}`, departmentData);
  }

  async replaceDepartment(id: string, departmentData: CreateDepartmentDto): Promise<Department> {
    return await apiClient.put<Department>(`/department/${id}`, departmentData);
  }

  async deleteDepartment(id: string): Promise<void> {
    return await apiClient.delete<void>(`/department/${id}`);
  }

  // Utility methods
  async getDepartmentByName(name: string): Promise<Department | null> {
    const departments = await this.getAllDepartments();
    return departments.find(department => department.name === name) || null;
  }
}

// Create and export singleton instance
export const departmentService = new DepartmentService();
export default departmentService;