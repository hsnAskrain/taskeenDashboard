import { apiClient } from '@/lib/api-client';
import { 
  JobInformation, 
  CreateJobInformationDto, 
  UpdateJobInformationDto,
  JobInformationWithDetails 
} from '@/types/api';

class JobInformationService {
  // Job Information CRUD operations
  async createJobInformation(jobData: CreateJobInformationDto): Promise<JobInformation> {
    return await apiClient.post<JobInformation>('/job-information', jobData);
  }

  async getAllJobInformation(): Promise<JobInformation[]> {
    return await apiClient.get<JobInformation[]>('/job-information');
  }

  async getJobInformationById(id: string): Promise<JobInformation> {
    return await apiClient.get<JobInformation>(`/job-information/${id}`);
  }

  async updateJobInformation(id: string, jobData: UpdateJobInformationDto): Promise<JobInformation> {
    return await apiClient.patch<JobInformation>(`/job-information/${id}`, jobData);
  }

  async replaceJobInformation(id: string, jobData: CreateJobInformationDto): Promise<JobInformation> {
    return await apiClient.put<JobInformation>(`/job-information/${id}`, jobData);
  }

  async deleteJobInformation(id: string): Promise<void> {
    return await apiClient.delete<void>(`/job-information/${id}`);
  }

  // Utility methods
  async getJobInformationByResidentId(residentId: string): Promise<JobInformation[]> {
    const jobInformation = await this.getAllJobInformation();
    return jobInformation.filter(job => job.residentId === residentId);
  }

  async getJobInformationByDepartmentId(departmentId: string): Promise<JobInformation[]> {
    const jobInformation = await this.getAllJobInformation();
    return jobInformation.filter(job => job.departmentId === departmentId);
  }

  async getJobInformationByDivisionId(divisionId: string): Promise<JobInformation[]> {
    const jobInformation = await this.getAllJobInformation();
    return jobInformation.filter(job => job.divisionId === divisionId);
  }

  async getJobInformationByUnitId(unitId: string): Promise<JobInformation[]> {
    const jobInformation = await this.getAllJobInformation();
    return jobInformation.filter(job => job.unitId === unitId);
  }
}

// Create and export singleton instance
export const jobInformationService = new JobInformationService();
export default jobInformationService;