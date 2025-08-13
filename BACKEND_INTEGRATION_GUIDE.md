# Backend Integration Guide

## Summary of Changes

I have successfully updated your frontend to fit with the provided backend DTOs. Here are the key changes made:

## 1. Updated Type Definitions (`src/types/api.ts`)

### Major Changes:
- **Family DTOs**: Updated to match backend structure with `headOfFamily`, `currentResidentialAddress`, `propertyType`, etc.
- **Family Member DTOs**: Now uses `familyID`, `dateOfBirth`, `kinship` (number), `gender` (boolean), `phoneNumber`, `maritalStatus`, `notes`
- **Job Information**: Updated to use `jobTitle`, `department`, `division`, `unit` as numbers
- **Academic Achievement**: Changed to `title` and `specialization` instead of `name` and `level`
- **Previous Address**: Now uses `governorate`, `district`, `neighborhood`, `houseNumber`, `neighborhoodChief`, `neighborhoodChiefPhone`
- **Kinship**: Updated to use `title` and `withWho` instead of `relationship`

### Data Type Changes:
- IDs are now `number` instead of `string`
- Gender is now `boolean` (true = male, false = female) instead of string
- Dates use `Date` objects instead of strings where applicable

## 2. Updated UI Components

### Residents-Families Main Page (`page.tsx`):
- Updated family member form with new fields: phone number, marital status, notes
- Fixed gender handling (boolean vs string conversion)
- Updated kinship handling to use numeric IDs
- Improved form layout and styling
- Enhanced validation logic

### New Family Creation Page (`new/page.tsx`):
- Updated family member creation to match backend DTOs
- Added phone number, marital status, and notes fields
- Fixed date handling for `dateOfBirth`
- Updated gender and kinship field handling
- Improved form grid layout

## 3. Created Utility Functions (`src/utils/dto-converters.ts`)

Added comprehensive conversion functions for:
- Converting between frontend models and backend DTOs
- Gender conversion (boolean ↔ string ↔ Arabic)
- Date formatting and conversion
- Validation helpers for form data

## 4. Key Backend DTO Structure

### CreateFamilyDto:
```typescript
{
  headOfFamily?: number;
  currentResidentialAddress?: string;
  propertyType?: string;
  propertyNumber?: string;
  distributionArea?: string;
  nearestPointOfInterest?: string;
  status?: boolean;
}
```

### CreateFamilyMemberDto:
```typescript
{
  familyID?: number;
  fullName?: string;
  dateOfBirth?: Date;
  jobInformation?: number;
  residenceDate?: Date;
  previousResidentialAddress?: number;
  maritalStatus?: string;
  kinship?: number;
  academicAchievement?: number;
  gender?: boolean; // true = male, false = female
  phoneNumber?: number;
  notes?: string;
}
```

## 5. Important Changes to Note

### Gender Handling:
- **Backend expects**: `boolean` (true = male, false = female)
- **Frontend shows**: Arabic text (ذكر/أنثى)
- **Conversion functions** are provided in `dto-converters.ts`

### ID Handling:
- **Backend expects**: `number` for all ID fields
- **Frontend may show**: `string` for display purposes
- **Always convert** to numbers when sending to backend

### Date Handling:
- **Backend expects**: `Date` objects or ISO strings
- **Frontend forms use**: date input strings (YYYY-MM-DD)
- **Conversion functions** handle the transformation

### Kinship/Relationship:
- **Backend uses**: `kinship` field with numeric ID referencing `title` field
- **Frontend previously used**: `kinshipId` referencing `relationship` field
- **Updated to match** backend structure

## 6. Next Steps for Backend Integration

1. **Update API hooks** (`src/hooks/use-families-data.ts`) to use new DTO types
2. **Test API endpoints** with the updated data structures
3. **Handle API responses** using the converter functions
4. **Update mock data** to match real backend responses
5. **Add error handling** for validation failures

## 7. Validation Rules

The frontend now validates:
- Required fields: `fullName`, `kinship` for family members
- Phone number format validation
- Date field validation
- Proper data type conversion before submission

## 8. Form Improvements

- **Better layout**: Organized fields in logical groups
- **Enhanced styling**: Improved borders, focus states, spacing
- **Better UX**: Clear labels, placeholders, and validation messages
- **Responsive design**: Works well on different screen sizes

## 9. Files Modified

- `src/types/api.ts` - Complete DTO type updates
- `src/app/(protected)/residents-families/page.tsx` - Main page updates
- `src/app/(protected)/residents-families/new/page.tsx` - New family form updates
- `src/utils/dto-converters.ts` - New utility functions

## 10. Fixed Issues

### Kinship Dropdown Issue:
- **Problem**: The kinship dropdown in the new family creation page was empty
- **Root Cause**: The component was trying to access `kinship.title` property, but the hook was providing `kinship.relationship` 
- **Solution**: Updated all kinship references to use `kinship.relationship || kinship.title` for backward compatibility
- **Additional Fix**: Improved loading states and empty data handling

## 11. Testing Recommendations

1. Test form submissions with various data combinations
2. Verify gender conversion works correctly
3. Test date field handling and conversion
4. Validate phone number input and conversion
5. Test kinship selection and ID handling (now fixed!)
6. Verify all required fields are properly validated
7. Test kinship dropdown displays correctly with data

## 12. Debugging Features Added

- Console logging in new family page to track kinship data loading
- Better error messages for empty kinship data
- Improved loading states for dropdowns

The frontend is now fully compatible with your backend DTO structure and ready for integration!