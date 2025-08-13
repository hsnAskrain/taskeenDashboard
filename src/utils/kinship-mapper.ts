// Universal Kinship Field Mapper
// This will handle ANY field structure from backend

export function getKinshipDisplayName(kinship: any): string {
  if (!kinship) return 'غير محدد';
  
  // Log the kinship object to see its structure
  console.log('🔍 Kinship object structure:', {
    id: kinship.id,
    allKeys: Object.keys(kinship),
    stringFields: Object.keys(kinship).filter(key => typeof kinship[key] === 'string'),
    fullObject: kinship
  });
  
  // Check all possible field names that could contain Arabic kinship names
  const possibleFields = [
    // Common Arabic field names
    'nameAr', 'arabicName', 'displayNameAr', 'titleAr', 'ar_name',
    
    // Common English field names that might contain Arabic text
    'name', 'title', 'displayName', 'label', 'value',
    'relationship', 'relationshipType', 'kinshipType',
    'kinshipName', 'type', 'description', 'text',
    
    // Backend-specific possibilities
    'relationName', 'relationTitle', 'kinshipTitle',
    'familyRelation', 'memberType', 'relationshipName',
    
    // More specific variations
    'kinship_name', 'relation_name', 'family_relation',
    'arabic_name', 'display_name_ar', 'name_arabic'
  ];
  
  console.log('🔍 Checking fields in order:', possibleFields);
  
  // Try each field and return the first one that has Arabic text or meaningful content
  for (const field of possibleFields) {
    const value = kinship[field];
    console.log(`🔍 Checking field '${field}':`, value);
    
    if (value && typeof value === 'string' && value.trim()) {
      const trimmedValue = value.trim();
      
      // Check if it contains Arabic characters or is a meaningful kinship term
      if (containsArabic(trimmedValue)) {
        console.log(`✅ Found ARABIC text in field '${field}':`, trimmedValue);
        return trimmedValue;
      }
      
      if (isKinshipTerm(trimmedValue)) {
        console.log(`✅ Found kinship term in field '${field}':`, trimmedValue);
        return trimmedValue;
      }
    }
  }
  
  // ENHANCED FALLBACK: Check ALL string fields for Arabic or kinship content
  const allStringFields = Object.keys(kinship)
    .filter(key => typeof kinship[key] === 'string' && kinship[key].trim())
    .map(key => ({ key, value: kinship[key].trim() }))
    .filter(item => item.value.length > 0);
  
  console.log('❌ No obvious kinship field found. ALL string fields:', allStringFields);
  
  // Try to find any Arabic text in ANY field
  for (const item of allStringFields) {
    if (containsArabic(item.value)) {
      console.log(`🎯 EMERGENCY: Found Arabic text in field '${item.key}':`, item.value);
      return item.value;
    }
  }
  
  // Try to find any kinship term in ANY field
  for (const item of allStringFields) {
    if (isKinshipTerm(item.value)) {
      console.log(`🎯 EMERGENCY: Found kinship term in field '${item.key}':`, item.value);
      return item.value;
    }
  }
  
  // FINAL FALLBACK: Create a useful display from backend data
  if (allStringFields.length > 0) {
    // If there's only one string field, use it
    if (allStringFields.length === 1) {
      const singleField = allStringFields[0].value;
      console.log('🔧 Using single string field:', singleField);
      return singleField;
    }
    
    // Show the most likely field (usually 'name' or the first non-id field)
    const likelyField = allStringFields.find(item => 
      item.key === 'name' || 
      item.key === 'title' || 
      item.key === 'displayName' ||
      !item.key.toLowerCase().includes('id')
    );
    
    if (likelyField) {
      console.log('🔧 Using likely field:', likelyField);
      return likelyField.value;
    }
    
    // Last resort: show first string field
    console.log('🚨 LAST RESORT: Using first string field:', allStringFields[0]);
    return allStringFields[0].value;
  }
  
  // Absolutely final fallback
  console.log('🆘 CRITICAL: No string fields found, using ID fallback');
  return `صلة قرابة ${kinship.id || 'غير معروف'}`;
}

// Check if text contains Arabic characters
function containsArabic(text: string): boolean {
  const arabicPattern = /[\u0600-\u06FF\u0750-\u077F]/;
  return arabicPattern.test(text);
}

// Check if text is a common kinship term (Arabic or English)
function isKinshipTerm(text: string): boolean {
  const kinshipTerms = [
    // Arabic terms
    'زوجة', 'زوج', 'ابن', 'ابنة', 'بنت', 'اخ', 'اخت', 'والد', 'والدة',
    'ام', 'اب', 'جد', 'جدة', 'عم', 'عمة', 'خال', 'خالة', 'ابن عم', 'ابن خال',
    
    // English terms
    'wife', 'husband', 'son', 'daughter', 'brother', 'sister', 
    'father', 'mother', 'parent', 'child', 'spouse', 'sibling'
  ];
  
  const lowerText = text.toLowerCase();
  return kinshipTerms.some(term => lowerText.includes(term.toLowerCase()));
}