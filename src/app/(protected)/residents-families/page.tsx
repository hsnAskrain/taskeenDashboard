"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Edit,
  Eye,
  Phone,
  Mail,
  Building2,
  UserCheck,
  User,
  Baby,
  MapPin,
  UserPlus,
  Link2,
  X,
  FileText,
  Settings,
  Users,
  Home,
  Search,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Calendar,
  GraduationCap,
  Heart,
  AlertTriangle,
  Save,
  UsersRound,
  RefreshCw,
  Crown,
  Shield,
} from "lucide-react";
import { useFamiliesData } from "@/hooks/use-families-data";
import { FamilyWithMembers, CreateFamilyDto, CreateFamilyMemberDto, UpdateFamilyDto, CreateFamilyWithMembersDto, FamilyMemberResponseDto, KinshipResponseDto } from "@/types/api";
import { getKinshipDisplayName } from "@/utils/kinship-mapper";
import { ApiStatusBanner } from "@/components/ui/api-status-banner";

const ITEMS_PER_PAGE = 10;

// Gender Badge Component
const GenderBadge = ({ gender }: { gender: boolean }) => {
  return (
    <Badge 
      variant="outline" 
      className={`text-xs ${
        gender 
          ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300' 
          : 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-300'
      }`}
    >
      {gender ? 'ذكر' : 'أنثى'}
    </Badge>
  );
};

// Kinship Badge Component
const KinshipBadge = ({ relationship }: { relationship: string }) => {
  const getKinshipColor = (rel: string) => {
    if (rel.includes('زوج')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (rel.includes('ابن') || rel.includes('ابنة')) return 'bg-amber-50 text-amber-700 border-amber-200';
    if (rel.includes('أب') || rel.includes('أم')) return 'bg-purple-50 text-purple-700 border-purple-200';
    return 'bg-gray-50 text-gray-700 border-gray-200';
  };
  
  return (
    <Badge variant="outline" className={`text-xs ${getKinshipColor(relationship)}`}>
      {relationship}
    </Badge>
  );
};

export default function FamiliesManagementPage() {
  const { 
    families, 
    loading, 
    error, 
    refetch, 
    createFamily, 
    updateFamily, 
    deleteFamily,
    createFamilyMember,
    updateFamilyMember,
    deleteFamilyMember,
    kinships 
  } = useFamiliesData();
  
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  
  // Family management modals
  const [showEditFamilyModal, setShowEditFamilyModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showEditMemberModal, setShowEditMemberModal] = useState(false);
  
  // State for family operations
  const [editingFamily, setEditingFamily] = useState<FamilyWithMembers | null>(null);
  const [deletingFamily, setDeletingFamily] = useState<FamilyWithMembers | null>(null);
  const [selectedFamilyForMember, setSelectedFamilyForMember] = useState<string | null>(null);
  const [editingMember, setEditingMember] = useState<{ family: FamilyWithMembers; member: any } | null>(null);
  
  
  const [newMember, setNewMember] = useState<CreateFamilyMemberDto>({
    fullName: '',
    dateOfBirth: new Date(),
    gender: true, // true for male, false for female
    kinship: '',
    phoneNumber: '',
    maritalStatus: 'single',
    notes: '',
  });

  // Filter families based on search and status
  const filteredData = families.filter((family) => {
    const matchesSearch = 
      String(family.id).toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(family.residentId).toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.members.some(member => 
        member.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesStatus = statusFilter === "all" || 
      (statusFilter === "has-members" && family.members.length > 0) ||
      (statusFilter === "large-family" && family.members.length >= 4) ||
      (statusFilter === "small-family" && family.members.length <= 2) ||
      (statusFilter === "with-children" && family.members.some(m => 
        family.membersWithKinship?.find(mk => mk.id === m.id)?.kinship?.relationship.includes('ابن')
      ));
    
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Handle view family details
  const handleViewFamily = (family: FamilyWithMembers) => {
    window.location.href = `/residents-families/${family.id}`;
  };

  // Handle edit family
  const handleEditFamily = (family: FamilyWithMembers) => {
    setEditingFamily({ ...family });
    setShowEditFamilyModal(true);
  };

  // Handle delete family
  const handleDeleteFamily = (family: FamilyWithMembers) => {
    setDeletingFamily(family);
    setShowDeleteConfirm(true);
  };

  // Confirm delete family
  const confirmDeleteFamily = async () => {
    if (deletingFamily) {
      try {
        await deleteFamily(deletingFamily.id);
        await refetch();
      } catch (error) {
        console.error('Error deleting family:', error);
        alert('فشل في حذف العائلة');
      }
    }
    setShowDeleteConfirm(false);
    setDeletingFamily(null);
  };

  // Handle add new family with resident - redirect to dedicated page
  const handleAddFamily = () => {
    window.location.href = '/residents-families/new';
  };

  // Handle add member to family
  const handleAddMember = (familyId: string) => {
    setSelectedFamilyForMember(familyId);
    setNewMember({
      fullName: '',
      dateOfBirth: new Date(),
      gender: true,
      kinship: '',
      phoneNumber: '',
      maritalStatus: 'single',
      notes: '',
    });
    setShowAddMemberModal(true);
  };

  // Handle edit member
  const handleEditMember = (family: FamilyWithMembers, member: any) => {
    setEditingMember({ family, member: { ...member } });
    setShowEditMemberModal(true);
  };


  // Save new member
  const saveNewMember = async () => {
    try {
      if (!newMember.fullName?.trim() || !newMember.kinship || newMember.kinship === 0 || newMember.kinship === '') {
        alert('يرجى إدخال الاسم الكامل وصلة القرابة');
        return;
      }

      const memberData = {
        ...newMember,
        familyID: selectedFamilyForMember ? Number(selectedFamilyForMember) : undefined
      };

      await createFamilyMember(memberData);
      await refetch();
      setShowAddMemberModal(false);
      setNewMember({
        fullName: '',
        dateOfBirth: new Date(),
        gender: true,
        kinship: '',
        phoneNumber: '',
        maritalStatus: 'single',
        notes: '',
      });
      setSelectedFamilyForMember(null);
    } catch (error) {
      console.error('Error creating family member:', error);
      alert('فشل في إضافة عضو العائلة');
    }
  };

  // Save edited member
  const saveEditedMember = async () => {
    if (!editingMember) return;
    
    try {
      await updateFamilyMember(editingMember.member.id, editingMember.member);
      await refetch();
      setShowEditMemberModal(false);
      setEditingMember(null);
    } catch (error) {
      console.error('Error updating family member:', error);
      alert('فشل في تحديث عضو العائلة');
    }
  };

  // Delete member
  const handleDeleteMember = async (memberId: string) => {
    try {
      await deleteFamilyMember(memberId);
      await refetch();
    } catch (error) {
      console.error('Error deleting family member:', error);
      alert('فشل في حذف عضو العائلة');
    }
  };

  // Get kinship name by ID
  const getKinshipName = (kinshipId: number) => {
    const kinship = kinships.find(k => k.id === kinshipId);
    return kinship?.relationship || kinship?.title || 'غير محدد';
  };

  // Statistics
  const stats = {
    totalFamilies: families.length,
    totalMembers: families.reduce((sum, family) => sum + family.members.length, 0),
    avgMembersPerFamily: families.length > 0 ? (families.reduce((sum, family) => sum + family.members.length, 0) / families.length).toFixed(1) : '0',
    largeFamilies: families.filter(f => f.members.length >= 4).length,
    familiesWithChildren: families.filter(f => f.members.some(m => 
      f.membersWithKinship?.find(mk => mk.id === m.id)?.kinship?.relationship.includes('ابن')
    )).length,
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6 p-6">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <AlertTriangle className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            خطأ في تحميل البيانات
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={refetch} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <UsersRound className="w-8 h-8 text-primary" />
            إدارة العوائل
          </h1>
          <p className="text-muted-foreground mt-2">إدارة شاملة لبيانات العوائل وأعضائها</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={refetch} variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            تحديث البيانات
          </Button>
          <Button onClick={handleAddFamily} className="gap-2">
            <Plus className="w-4 h-4" />
            إضافة منتسب وعائلة جديدة
          </Button>
        </div>
      </div>

      {/* API Status Banner */}
      <ApiStatusBanner error={error} />

      {/* Statistics Overview */}
      <Card className="border">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold text-center text-foreground">
            إحصائيات العوائل
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <UsersRound className="w-8 h-8 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.totalFamilies}</p>
              <p className="text-sm font-medium text-muted-foreground">إجمالي العوائل</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.totalMembers}</p>
              <p className="text-sm font-medium text-muted-foreground">إجمالي الأعضاء</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center mx-auto mb-3">
                <Crown className="w-8 h-8 text-amber-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.avgMembersPerFamily}</p>
              <p className="text-sm font-medium text-muted-foreground">متوسط الأعضاء</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-3">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.largeFamilies}</p>
              <p className="text-sm font-medium text-muted-foreground">عوائل كبيرة</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-3">
                <Baby className="w-8 h-8 text-rose-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.familiesWithChildren}</p>
              <p className="text-sm font-medium text-muted-foreground">عوائل لديها أطفال</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="البحث برقم العائلة، معرف المنتسب، أو اسم عضو العائلة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-border rounded-md bg-background text-foreground min-w-[160px]"
            >
              <option value="all">جميع العوائل</option>
              <option value="has-members">لديها أعضاء</option>
              <option value="large-family">عوائل كبيرة (4+ أعضاء)</option>
              <option value="small-family">عوائل صغيرة (أقل من 3)</option>
              <option value="with-children">لديها أطفال</option>
            </select>
            
            <div className="flex border border-border rounded-md overflow-hidden">
              <button
                onClick={() => setViewMode("cards")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  viewMode === "cards" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                بطاقات
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`px-4 py-2 text-sm font-medium transition-colors border-r border-border ${
                  viewMode === "table" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                جدول
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {viewMode === "cards" ? (
        // Family Cards View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedData.map((family) => (
            <Card key={family.id} className="border shadow-sm hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-foreground">
                      {family.members.length > 0 ? family.members[0]?.fullName : `عائلة #${family.id}`}
                    </CardTitle>
                    <CardDescription className="text-sm mt-1">
                      معرف المنتسب: {family.residentId}
                    </CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {family.members.length} أعضاء
                      </Badge>
                      {family.members.length >= 4 && (
                        <Badge variant="secondary" className="text-xs">عائلة كبيرة</Badge>
                      )}
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <UsersRound className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Family Members List */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-foreground">أعضاء العائلة:</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {family.members.slice(0, 3).map((member) => {
                      const memberWithKinship = family.membersWithKinship?.find(m => m.id === member.id);
                      return (
                        <div key={member.id} className="flex items-center justify-between p-2 bg-muted/30 rounded-md text-sm">
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{member.fullName}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <KinshipBadge relationship={memberWithKinship?.kinship?.relationship || 'غير محدد'} />
                              <GenderBadge gender={member.gender} />
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-6 w-6 p-0 hover:bg-blue-50 hover:text-blue-700"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditMember(family, member);
                              }}
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="h-6 w-6 p-0 hover:bg-red-50 hover:text-red-700"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm(`هل أنت متأكد من حذف ${member.fullName}؟`)) {
                                  handleDeleteMember(member.id);
                                }
                              }}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                    {family.members.length > 3 && (
                      <p className="text-xs text-muted-foreground text-center py-1">
                        و {family.members.length - 3} أعضاء آخرين...
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-3 border-t">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 text-xs"
                    onClick={() => handleViewFamily(family)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    التفاصيل
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 text-xs"
                    onClick={() => handleEditFamily(family)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    تعديل
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs"
                    onClick={() => handleAddMember(family.id)}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    عضو
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs hover:bg-red-50 hover:text-red-700"
                    onClick={() => handleDeleteFamily(family)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        // Family Table View
        <Card>
          <CardHeader>
            <CardTitle>قائمة العوائل</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-right p-3 font-medium">رب العائلة</th>
                    <th className="text-right p-3 font-medium">معرف المنتسب</th>
                    <th className="text-right p-3 font-medium">عدد الأعضاء</th>
                    <th className="text-right p-3 font-medium">الأعضاء</th>
                    <th className="text-right p-3 font-medium">آخر تحديث</th>
                    <th className="text-right p-3 font-medium">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((family) => (
                    <tr 
                      key={family.id} 
                      className="border-b hover:bg-muted transition-colors cursor-pointer"
                      onDoubleClick={() => handleViewFamily(family)}
                    >
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <UsersRound className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {family.members.length > 0 ? family.members[0]?.fullName : `عائلة #${family.id}`}
                            </p>
                            {family.members.length >= 4 && (
                              <Badge variant="secondary" className="text-xs mt-1">كبيرة</Badge>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <p className="font-medium text-foreground">{family.residentId}</p>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-sm">
                          {family.members.length} أعضاء
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1 max-h-20 overflow-y-auto">
                          {family.members.slice(0, 2).map((member) => {
                            const memberWithKinship = family.membersWithKinship?.find(m => m.id === member.id);
                            return (
                              <div key={member.id} className="flex items-center gap-2 text-sm">
                                <span className="font-medium text-foreground">{member.fullName}</span>
                                <KinshipBadge relationship={memberWithKinship?.kinship?.relationship || 'غير محدد'} />
                              </div>
                            );
                          })}
                          {family.members.length > 2 && (
                            <p className="text-xs text-muted-foreground">و {family.members.length - 2} آخرين...</p>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <p className="text-sm text-muted-foreground">
                          {new Date(family.updatedAt).toLocaleDateString('ar-IQ')}
                        </p>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewFamily(family);
                            }}
                          >
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditFamily(family);
                            }}
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddMember(family.id);
                            }}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="hover:bg-red-50 hover:text-red-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteFamily(family);
                            }}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="min-w-[40px]"
              >
                {page}
              </Button>
            ))}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* No Results */}
      {filteredData.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <UsersRound className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium text-foreground mb-2">
              لا توجد عوائل تطابق معايير البحث
            </h3>
            <p className="text-muted-foreground">
              حاول تغيير معايير البحث أو إعادة تعيين الفلاتر للعثور على البيانات المطلوبة
            </p>
          </CardContent>
        </Card>
      )}


      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-foreground">إضافة عضو جديد</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddMemberModal(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="memberName" className="text-sm font-semibold text-foreground">الاسم الكامل *</Label>
                  <Input
                    id="memberName"
                    placeholder="اسم العضو الكامل"
                    value={newMember.fullName}
                    onChange={(e) => setNewMember({...newMember, fullName: e.target.value})}
                    className="mt-1 h-11 border-2 focus:border-primary"
                  />
                </div>
                
                <div>
                  <Label htmlFor="memberBirthDate" className="text-sm font-semibold text-foreground">تاريخ الميلاد</Label>
                  <Input
                    id="memberBirthDate"
                    type="date"
                    value={newMember.dateOfBirth ? newMember.dateOfBirth.toISOString().split('T')[0] : ''}
                    onChange={(e) => setNewMember({...newMember, dateOfBirth: new Date(e.target.value)})}
                    className="mt-1 h-11 border-2 focus:border-primary"
                  />
                </div>
                
                <div>
                  <Label htmlFor="memberGender" className="text-sm font-semibold text-foreground">الجنس</Label>
                  <select
                    id="memberGender"
                    value={newMember.gender ? 'true' : 'false'}
                    onChange={(e) => setNewMember({...newMember, gender: e.target.value === 'true'})}
                    className="w-full mt-1 px-3 py-3 border-2 border-border rounded-md bg-background text-foreground focus:border-primary"
                  >
                    <option value="true">ذكر</option>
                    <option value="false">أنثى</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="memberKinship" className="text-sm font-semibold text-foreground">صلة القرابة *</Label>
                  <select
                    id="memberKinship"
                    value={newMember.kinship || ''}
                    onChange={(e) => setNewMember({...newMember, kinship: e.target.value})}
                    className="w-full mt-1 px-3 py-3 border-2 border-border rounded-md bg-background text-foreground focus:border-primary"
                  >
                    <option value="">اختر صلة القرابة</option>
                    {kinships.map(kinship => {
                      // Use the smart kinship mapper
                      const displayName = getKinshipDisplayName(kinship);
                      
                      return (
                        <option key={kinship.id} value={kinship.id}>{displayName}</option>
                      );
                    })}
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="memberMaritalStatus" className="text-sm font-semibold text-foreground">الحالة الاجتماعية</Label>
                  <select
                    id="memberMaritalStatus"
                    value={newMember.maritalStatus || 'single'}
                    onChange={(e) => setNewMember({...newMember, maritalStatus: e.target.value})}
                    className="w-full mt-1 px-3 py-3 border-2 border-border rounded-md bg-background text-foreground focus:border-primary"
                  >
                    <option value="single">أعزب</option>
                    <option value="married">متزوج</option>
                    <option value="divorced">مطلق</option>
                    <option value="widowed">أرمل</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="memberPhone" className="text-sm font-semibold text-foreground">رقم الهاتف</Label>
                  <Input
                    id="memberPhone"
                    placeholder="07XXXXXXXXX"
                    type="tel"
                    value={newMember.phoneNumber || ''}
                    onChange={(e) => setNewMember({...newMember, phoneNumber: e.target.value})}
                    className="mt-1 h-11 border-2 focus:border-primary"
                  />
                </div>
                
                <div>
                  <Label htmlFor="memberNotes" className="text-sm font-semibold text-foreground">ملاحظات</Label>
                  <Input
                    id="memberNotes"
                    placeholder="ملاحظات إضافية (اختياري)"
                    value={newMember.notes || ''}
                    onChange={(e) => setNewMember({...newMember, notes: e.target.value})}
                    className="mt-1 h-11 border-2 focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => setShowAddMemberModal(false)}
              >
                إلغاء
              </Button>
              <Button onClick={saveNewMember}>
                <Save className="w-4 h-4 mr-2" />
                إضافة العضو
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Family Modal */}
      {showEditFamilyModal && editingFamily && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-foreground">تعديل العائلة</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowEditFamilyModal(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <Label htmlFor="editResidentId">معرف المنتسب *</Label>
                <Input
                  id="editResidentId"
                  placeholder="معرف المنتسب"
                  value={editingFamily.residentId}
                  onChange={(e) => setEditingFamily({...editingFamily, residentId: e.target.value})}
                />
              </div>
              
              <div>
                <Label className="text-sm font-medium text-muted-foreground">
                  رقم العائلة: #{editingFamily.id}
                </Label>
              </div>
              
              <div>
                <Label className="text-sm font-medium text-muted-foreground">
                  عدد الأعضاء: {editingFamily.members.length}
                </Label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => setShowEditFamilyModal(false)}
              >
                إلغاء
              </Button>
              <Button onClick={async () => {
                try {
                  await updateFamily(editingFamily.id, { residentId: editingFamily.residentId });
                  await refetch();
                  setShowEditFamilyModal(false);
                  setEditingFamily(null);
                } catch (error) {
                  console.error('Error updating family:', error);
                  alert('فشل في تحديث العائلة');
                }
              }}>
                <Save className="w-4 h-4 mr-2" />
                حفظ التغييرات
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Member Modal */}
      {showEditMemberModal && editingMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-foreground">تعديل عضو العائلة</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowEditMemberModal(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <Label htmlFor="editMemberName">الاسم الكامل *</Label>
                <Input
                  id="editMemberName"
                  placeholder="اسم العضو"
                  value={editingMember.member.fullName}
                  onChange={(e) => setEditingMember({
                    ...editingMember,
                    member: { ...editingMember.member, fullName: e.target.value }
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="editMemberBirthDate">تاريخ الميلاد</Label>
                <Input
                  id="editMemberBirthDate"
                  type="date"
                  value={editingMember.member.birthDate}
                  onChange={(e) => setEditingMember({
                    ...editingMember,
                    member: { ...editingMember.member, birthDate: e.target.value }
                  })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="editMemberGender">الجنس</Label>
                  <select
                    id="editMemberGender"
                    value={editingMember.member.gender}
                    onChange={(e) => setEditingMember({
                      ...editingMember,
                      member: { ...editingMember.member, gender: e.target.value as 'male' | 'female' }
                    })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="editMemberKinship">صلة القرابة *</Label>
                  <select
                    id="editMemberKinship"
                    value={editingMember.member.kinshipId}
                    onChange={(e) => setEditingMember({
                      ...editingMember,
                      member: { ...editingMember.member, kinshipId: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="">اختر صلة القرابة</option>
                    {kinships.map(kinship => {
                      // Use the smart kinship mapper
                      const displayName = getKinshipDisplayName(kinship);
                      
                      return (
                        <option key={kinship.id} value={kinship.id}>{displayName}</option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="editMemberNationalId">الرقم الوطني</Label>
                <Input
                  id="editMemberNationalId"
                  placeholder="رقم الهوية (اختياري)"
                  value={editingMember.member.nationalId || ''}
                  onChange={(e) => setEditingMember({
                    ...editingMember,
                    member: { ...editingMember.member, nationalId: e.target.value }
                  })}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => setShowEditMemberModal(false)}
              >
                إلغاء
              </Button>
              <Button onClick={saveEditedMember}>
                <Save className="w-4 h-4 mr-2" />
                حفظ التغييرات
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && deletingFamily && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">تأكيد الحذف</h3>
                  <p className="text-sm text-muted-foreground">هذا الإجراء لا يمكن التراجع عنه</p>
                </div>
              </div>
              
              <p className="text-sm text-foreground mb-6">
                هل أنت متأكد من حذف العائلة <strong>#{deletingFamily.id}</strong>؟
                سيتم حذف جميع أعضاء العائلة نهائياً.
              </p>
              
              <div className="flex items-center justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  إلغاء
                </Button>
                <Button 
                  onClick={confirmDeleteFamily}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  حذف نهائي
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}