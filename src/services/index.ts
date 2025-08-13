// Export all services from a centralized location
export { default as authService } from './auth.service';
export { default as familyService } from './family.service';
export { default as departmentService } from './department.service';
export { default as divisionService } from './division.service';
export { default as unitService } from './unit.service';
export { default as jobInformationService } from './job-information.service';
export { default as academicAchievementService } from './academic-achievement.service';
export { default as kinshipService } from './kinship.service';
export { default as relativeService } from './relative.service';
export { default as previousResidentialAddressService } from './previous-residential-address.service';
export { default as statisticsService } from './statistics.service';

// Export API client and utilities
export { apiClient, createApiWrapper, withRetry } from '../lib/api-client';

// Re-export types for convenience
export type * from '../types/api';