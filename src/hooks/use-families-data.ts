"use client";

import { useState, useEffect } from 'react';
import { familyService, kinshipService } from '@/services';
import { Family, FamilyMember, Kinship, ApiError, FamilyWithMembers, CreateFamilyWithMembersDto } from '@/types/api';

interface UseFamiliesDataReturn {
  families: FamilyWithMembers[];
  loading: boolean;
  error: string | null;
  kinships: Kinship[];
  refetch: () => Promise<void>;
  createFamily: (familyData: any) => Promise<void>;
  updateFamily: (id: string, familyData: any) => Promise<void>;
  deleteFamily: (id: string) => Promise<void>;
  createFamilyMember: (memberData: any) => Promise<void>;
  updateFamilyMember: (id: string, memberData: any) => Promise<void>;
  deleteFamilyMember: (id: string) => Promise<void>;
}

export function useFamiliesData(): UseFamiliesDataReturn {
  const [families, setFamilies] = useState<FamilyWithMembers[]>([]);
  const [kinships, setKinships] = useState<Kinship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch families, family members, and kinships in parallel
      const [familiesData, kinshipsData] = await Promise.all([
        familyService.getAllFamilies(),
        kinshipService.getAllKinships()
      ]);

      // Get all family members
      const allMembers = await familyService.getAllFamilyMembers();
      
      // Combine families with their members
      const familiesWithMembers: FamilyWithMembers[] = familiesData.map(family => {
        const familyMembers = allMembers.filter(member => member.familyId === family.id);
        
        // Map members with kinship data
        const membersWithKinship = familyMembers.map(member => {
          const kinship = kinshipsData.find(k => k.id === member.kinshipId);
          return {
            ...member,
            kinship
          };
        });

        return {
          ...family,
          members: familyMembers,
          membersWithKinship
        };
      });

      setFamilies(familiesWithMembers);
      
      // If kinships data is empty, use demo data
      if (!kinshipsData || kinshipsData.length === 0) {
        console.log('API returned empty kinships, using demo data');
        const demoKinships = [
          {
            id: "demo-kinship-1",
            relationship: "زوجة",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-2",
            relationship: "ابن",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-3",
            relationship: "ابنة",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-4",
            relationship: "زوج",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-5",
            relationship: "والد",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-6",
            relationship: "والدة",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-7",
            relationship: "أخ",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: "demo-kinship-8",
            relationship: "أخت",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ];
        setKinships(demoKinships);
      } else {
        setKinships(kinshipsData);
      }
      
      console.log('Kinships loaded successfully:', kinshipsData);
    } catch (err) {
      const apiError = err as ApiError;
      console.error('Families data fetch error:', err);
      console.error('Full error object:', JSON.stringify(err, null, 2));
      
      // Set fallback demo data when API is unavailable
      const demoFamilies: FamilyWithMembers[] = [
        {
          id: "demo-family-1",
          residentId: "demo-resident-1",
          members: [
            {
              id: "demo-member-1",
              familyId: "demo-family-1",
              fullName: "فاطمة أحمد محمد",
              birthDate: "1990-03-15",
              gender: 'female',
              kinshipId: "demo-kinship-1",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            },
            {
              id: "demo-member-2",
              familyId: "demo-family-1",
              fullName: "علي أحمد محمد",
              birthDate: "2015-06-10",
              gender: 'male',
              kinshipId: "demo-kinship-2",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            }
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          membersWithKinship: [
            {
              id: "demo-member-1",
              familyId: "demo-family-1",
              fullName: "فاطمة أحمد محمد",
              birthDate: "1990-03-15",
              gender: 'female',
              kinshipId: "demo-kinship-1",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              kinship: {
                id: "demo-kinship-1",
                relationship: "زوجة",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }
            },
            {
              id: "demo-member-2",
              familyId: "demo-family-1",
              fullName: "علي أحمد محمد",
              birthDate: "2015-06-10",
              gender: 'male',
              kinshipId: "demo-kinship-2",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              kinship: {
                id: "demo-kinship-2",
                relationship: "ابن",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }
            }
          ]
        }
      ];
      
      const demoKinships = [
        {
          id: "demo-kinship-1",
          relationship: "زوجة",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-2",
          relationship: "ابن",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-3",
          relationship: "ابنة",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-4",
          relationship: "زوج",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-5",
          relationship: "والد",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-6",
          relationship: "والدة",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-7",
          relationship: "أخ",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-kinship-8",
          relationship: "أخت",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      
      setFamilies(demoFamilies);
      setKinships(demoKinships);
      console.log('Using demo kinships:', demoKinships);
      setError(`تحذير: استخدام البيانات التوضيحية - ${apiError.message || 'لا يمكن الاتصال بالخادم'}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refetch = async () => {
    await fetchData();
  };

  const createFamily = async (familyData: CreateFamilyWithMembersDto) => {
    try {
      console.log('Creating family with data:', JSON.stringify(familyData, null, 2));
      await familyService.createFamilyWithMembers(familyData);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      console.error('Family creation failed:', {
        status: apiError.statusCode,
        message: apiError.message,
        error: apiError.error,
        sentData: familyData
      });
      throw new Error(apiError.message || 'فشل في إنشاء العائلة');
    }
  };

  const updateFamily = async (id: string, familyData: any) => {
    try {
      await familyService.updateFamily(id, familyData);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      throw new Error(apiError.message || 'فشل في تحديث العائلة');
    }
  };

  const deleteFamily = async (id: string) => {
    try {
      await familyService.deleteFamily(id);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      throw new Error(apiError.message || 'فشل في حذف العائلة');
    }
  };

  const createFamilyMember = async (memberData: any) => {
    try {
      await familyService.createFamilyMember(memberData);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      throw new Error(apiError.message || 'فشل في إضافة عضو العائلة');
    }
  };

  const updateFamilyMember = async (id: string, memberData: any) => {
    try {
      await familyService.updateFamilyMember(id, memberData);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      throw new Error(apiError.message || 'فشل في تحديث عضو العائلة');
    }
  };

  const deleteFamilyMember = async (id: string) => {
    try {
      await familyService.deleteFamilyMember(id);
      await refetch();
    } catch (err) {
      const apiError = err as ApiError;
      throw new Error(apiError.message || 'فشل في حذف عضو العائلة');
    }
  };

  return {
    families,
    loading,
    error,
    kinships,
    refetch,
    createFamily,
    updateFamily,
    deleteFamily,
    createFamilyMember,
    updateFamilyMember,
    deleteFamilyMember,
  };
}