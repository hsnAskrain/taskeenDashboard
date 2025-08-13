import { apiClient } from '@/lib/api-client';
import { 
  AcademicAchievement, 
  CreateAcademicAchievementDto, 
  UpdateAcademicAchievementDto 
} from '@/types/api';

class AcademicAchievementService {
  // Academic Achievement CRUD operations
  async createAcademicAchievement(achievementData: CreateAcademicAchievementDto): Promise<AcademicAchievement> {
    return await apiClient.post<AcademicAchievement>('/academic-achievement', achievementData);
  }

  async getAllAcademicAchievements(): Promise<AcademicAchievement[]> {
    return await apiClient.get<AcademicAchievement[]>('/academic-achievement');
  }

  async getAcademicAchievementById(id: string): Promise<AcademicAchievement> {
    return await apiClient.get<AcademicAchievement>(`/academic-achievement/${id}`);
  }

  async updateAcademicAchievement(id: string, achievementData: UpdateAcademicAchievementDto): Promise<AcademicAchievement> {
    return await apiClient.patch<AcademicAchievement>(`/academic-achievement/${id}`, achievementData);
  }

  async replaceAcademicAchievement(id: string, achievementData: CreateAcademicAchievementDto): Promise<AcademicAchievement> {
    return await apiClient.put<AcademicAchievement>(`/academic-achievement/${id}`, achievementData);
  }

  async deleteAcademicAchievement(id: string): Promise<void> {
    return await apiClient.delete<void>(`/academic-achievement/${id}`);
  }

  // Utility methods
  async getAcademicAchievementByLevel(level: string): Promise<AcademicAchievement[]> {
    const achievements = await this.getAllAcademicAchievements();
    return achievements.filter(achievement => achievement.level === level);
  }

  async getAcademicAchievementByName(name: string): Promise<AcademicAchievement | null> {
    const achievements = await this.getAllAcademicAchievements();
    return achievements.find(achievement => achievement.name === name) || null;
  }
}

// Create and export singleton instance
export const academicAchievementService = new AcademicAchievementService();
export default academicAchievementService;