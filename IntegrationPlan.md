# Comprehensive API Integration Implementation Request

## Project Overview
Transform the existing Next.js housing management application into a fully functional system by implementing complete API integration based on the provided OpenAPI specification. The app manages housing for a military institution with three core modules: Dashboard, Residents & Families, and Reports.

## **IMPORTANT DESIGN CONSTRAINT:**
**PRESERVE THE EXISTING DESIGN** - Do NOT make unnecessary changes to the current UI/UX design. The existing design is already polished and production-ready. Only modify the design if absolutely necessary for API integration functionality. Focus on:
- Keeping the same layout structure
- Maintaining the current component styling
- Preserving the Arabic/RTL interface
- Retaining the existing navigation and sidebar
- Only adding new elements when required for API functionality

## API Specification Reference
**BASE API SPECIFICATION:** Use the provided `housing-api.json` OpenAPI 3.0.0 specification file as the complete reference for all API endpoints, request/response schemas, and authentication requirements.

**Key API Endpoints Available:**
- **Authentication:** `/auth/login`, `/auth/register`, `/auth/profile`, `/auth/users`, `/auth/reset-password`, `/auth/change-password`
- **Family Management:** `/family/*`, `/family-member/*`, `/family/with-members`
- **Organizational Structure:** `/department/*`, `/division/*`, `/unit/*`, `/job-information/*`
- **Supporting Data:** `/relative/*`, `/kinship/*`, `/academic-achievement/*`, `/previous-residential-address/*`

**Security Scheme:** JWT Bearer Token authentication as defined in the API specification.

**Important:** All DTO schemas in the API are currently empty objects `{}` - you'll need to implement reasonable TypeScript interfaces based on the context and relationships between entities.

### 1. **WORK WITH EXISTING CODEBASE**
```typescript
// Build upon existing structure:
- Use current component architecture
- Extend existing hooks (like use-auth.ts)
- Integrate with current context providers
- Maintain existing file organization
- Work with current UI components
- Preserve existing utils and helpers

// Replace mock data with real API calls:
- Update existing mock-data.ts with API calls
- Replace static data in components with API integration
- Maintain same data structures where possible
- Keep existing component props interfaces
```

### 2. API Service Layer Architecture
```typescript
// Implement a robust API service layer with:
- Centralized HTTP client with interceptors
- Automatic token management and refresh
- Request/response transformation
- Error handling and retry logic
- TypeScript interfaces matching API schemas
- Environment-based configuration
```

### 3. Authentication System Enhancement
**Build on existing auth system in `hooks/auth/use-auth.ts`:**
- Replace mock authentication with real API calls to `/auth/login`
- Update the existing JWT token management 
- Enhance current cookie-based storage
- Integrate with `/auth/profile` for user data
- Extend role-based access control using `/auth/users`
- Maintain existing redirect logic and session handling
- Update existing logout functionality

### 4. Dashboard Page Integration - **MINIMAL DESIGN CHANGES**
**Enhance existing dashboard components with real API data:**
- Update StatCard components with live data from API endpoints
- Enhance DashboardChart components with real statistics
- Replace mock data in getStats() with API calls
- Integrate family, department, and resident counting endpoints
- Maintain existing chart designs and animations
- Keep current layout and component structure
- Only add loading states and error handling UI

### 5. Residents & Families Module - **PRESERVE EXISTING UI**
**Enhance existing functionality without major design changes:**

#### Main Residents Page Enhancement:
- Replace mockResidentsData with real API calls to family endpoints
- Integrate server-side pagination using existing pagination component
- Enhance existing search/filter functionality with API queries
- Connect existing CRUD operations to `/family/*` and `/family-member/*` endpoints
- Maintain current card and table view layouts
- Keep existing modal designs for edit/delete operations
- Only enhance loading states and validation feedback

#### Individual Resident Details Page Enhancement:
- Connect existing form fields to real API data
- Integrate family member management with `/family-member/*` endpoints
- Connect job information to `/job-information/*` endpoints
- Link academic achievements to `/academic-achievement/*` endpoints
- Maintain existing responsive layout and component structure
- Keep current edit modes and form validation design

### 6. Reports System Enhancement - **KEEP EXISTING DESIGN**
**Integrate with existing report components:**
- Connect existing ReportTypeCard components to real data from API
- Enhance existing export functionality with real report generation
- Integrate with family and organizational endpoints for data
- Maintain existing report selection and configuration UI
- Keep current date picker and format selector designs
- Only add real export processing and download functionality
- Preserve existing recent reports list design

## TypeScript Interface Implementation

### API Schema Implementation Required
Since the OpenAPI specification shows empty DTO schemas (`{}`), implement comprehensive TypeScript interfaces based on:

```typescript
// Core Entities (based on existing mock data structure)
interface Family {
  id: string;
  residentId: string;
  members: FamilyMember[];
  createdAt: string;
  updatedAt: string;
}

interface FamilyMember {
  id: string;
  familyId: string;
  fullName: string;
  birthDate: string;
  gender: 'male' | 'female';
  kinshipId: string;
  nationalId?: string;
}

interface Resident {
  id: string;
  fullName: string;
  birthDate: string;
  nationalId: string;
  gender: 'male' | 'female';
  maritalStatus: 'married' | 'single' | 'divorced' | 'widowed';
  phoneNumber: string;
  email?: string;
  academicAchievementId: string;
  jobInformationId: string;
  familyId?: string;
  notes?: string;
}

// Organizational Structure
interface Department {
  id: string;
  name: string;
  description?: string;
}

interface Division {
  id: string;
  name: string;
  departmentId: string;
  description?: string;
}

interface Unit {
  id: string;
  name: string;
  divisionId: string;
  description?: string;
}

interface JobInformation {
  id: string;
  title: string;
  startDate: string;
  departmentId: string;
  divisionId: string;
  unitId: string;
  residentId: string;
}

// Supporting Entities
interface AcademicAchievement {
  id: string;
  name: string;
  level: string;
}

interface Kinship {
  id: string;
  relationship: string;
  description?: string;
}

interface PreviousResidentialAddress {
  id: string;
  address: string;
  city: string;
  governorate: string;
  residentId: string;
  fromDate: string;
  toDate?: string;
}
```

## Technical Implementation Standards

### API Integration Best Practices:
1. **Error Handling Strategy:**
   ```typescript
   - HTTP status code handling (200, 400, 401, 403, 404, 500)
   - User-friendly error messages in Arabic
   - Network failure recovery
   - Validation error display
   - Global error boundary implementation
   ```

2. **Loading States & UX:**
   ```typescript
   - Skeleton screens for initial loads
   - Progressive loading for large datasets
   - Spinner states for actions
   - Optimistic updates where appropriate
   - Debounced search and filters
   ```

3. **Data Management:**
   ```typescript
   - React Query/SWR for server state management
   - Cache invalidation strategies
   - Background refetching
   - Offline functionality considerations
   - Data persistence for user preferences
   ```

4. **Security Implementation:**
   ```typescript
   - HTTPS enforcement
   - XSS protection
   - CSRF token handling
   - Input sanitization
   - Secure token storage (httpOnly cookies)
   ```

### Performance Optimization:
- Lazy loading for components and routes
- Image optimization and lazy loading
- Bundle splitting for better caching
- API response compression
- Infinite scrolling for large datasets
- Memory leak prevention

### Responsive Design:
- Mobile-first approach
- Touch-friendly interactions
- Keyboard navigation support
- Screen reader compatibility
- RTL layout optimization for Arabic

## Specific Page Requirements

### Dashboard Implementation:
```typescript
// Must include:
- Real-time statistics widgets
- Interactive charts with drill-down
- Quick action buttons
- Recent activity timeline
- System health indicators
- Customizable dashboard layout
```

### Residents & Families Implementation:
```typescript
// Must include:
- Advanced data grid with sorting/filtering
- Bulk import/export functionality
- Family tree visualization
- Document management system
- Audit trail for all changes
- Advanced search with multiple criteria
```

### Reports Implementation:
```typescript
// Must include:
- Report builder interface
- Template management
- Scheduled reports dashboard
- Export queue management
- Report sharing capabilities
- Custom filtering and grouping
```

## API Endpoints Integration Map

### Authentication Endpoints:
- POST /auth/login → Login functionality
- POST /auth/register → User registration (admin only)
- POST /auth/reset-password → Password reset
- POST /auth/change-password → Password change
- GET /auth/profile → User profile
- GET /auth/users → Users management

### Core Data Endpoints:
- Family: GET, POST, PUT, PATCH, DELETE /family/*
- Family Members: GET, POST, PUT, PATCH, DELETE /family-member/*
- Relatives: GET, POST, PUT, PATCH, DELETE /relative/*
- Job Information: GET, POST, PUT, PATCH, DELETE /job-information/*
- Departments: GET, POST, PUT, PATCH, DELETE /department/*
- Academic Achievements: GET, POST, PUT, PATCH, DELETE /academic-achievement/*

## Quality Assurance Requirements

### Testing Strategy:
- Unit tests for API service functions
- Integration tests for API endpoints
- E2E tests for critical user flows
- Performance testing for large datasets
- Accessibility testing compliance

### Error Scenarios to Handle:
- Network connectivity issues
- Server downtime
- Invalid user sessions
- Concurrent data modifications
- File upload failures
- Large dataset timeouts

### Documentation Requirements:
- API integration documentation
- Component usage examples
- Error handling guide
- Performance optimization notes
- Deployment configuration

## Delivery Expectations

### Code Quality:
- TypeScript strict mode compliance
- ESLint/Prettier configuration
- Consistent naming conventions
- Comprehensive error boundaries
- Performance monitoring setup

### User Experience:
- Smooth transitions and animations
- Intuitive navigation flow
- Clear feedback for all actions
- Accessibility compliance (WCAG 2.1)
- Mobile-responsive design

### Production Readiness:
- Environment configuration management
- Logging and monitoring setup
- Error tracking integration
- Performance metrics collection
- Security headers configuration

## Success Criteria
The implementation is successful when:
1. All API endpoints are properly integrated and tested
2. Real-time data flows seamlessly throughout the application
3. User interactions are responsive with proper feedback
4. Error handling provides clear, actionable messages
5. The application works offline where possible
6. Performance metrics meet production standards
7. Security best practices are implemented throughout
8. The codebase is maintainable and well-documented

## **FINAL IMPLEMENTATION REMINDERS**

### Design Preservation Checklist:
✅ **DO:**
- Replace mock data with real API calls
- Add proper loading states using existing patterns
- Enhance error handling with current UI components
- Integrate real authentication while keeping current login design
- Add API validation feedback using existing form components
- Implement real CRUD operations behind existing buttons/actions

❌ **DON'T:**
- Change existing page layouts or navigation structure
- Modify current color schemes or theming
- Alter existing component styling or animations
- Change current Arabic text or RTL behavior
- Modify existing responsive breakpoints
- Remove or significantly change existing UI elements

### Success Criteria
The implementation is successful when:
1. **All existing UI/UX design is preserved** with minimal visual changes
2. All API endpoints from housing-api.json are properly integrated and tested
3. Real-time data flows seamlessly through existing components
4. User interactions work with actual backend data
5. Error handling provides clear feedback using current design patterns
6. The application maintains its current professional appearance
7. All three main pages (Dashboard, Residents-Families, Reports) are fully functional with real data
8. The existing Arabic/RTL interface works perfectly with real API data

**Priority Focus:** Maintain the existing polished design while making it fully functional with the provided API. The goal is to have the same beautiful interface working with real data instead of mock data.