"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  User,
  Users,
  Briefcase,
  Home,
  FileText,
  X,
} from "lucide-react";
import { useFamiliesData } from "@/hooks/use-families-data";
import { CreateFamilyWithMembersDto, CreateFamilyMemberDto } from "@/types/api";
import { getKinshipDisplayName } from "@/utils/kinship-mapper";
import { useRouter } from "next/navigation";

export default function NewFamilyPage() {
  const router = useRouter();
  const { createFamily, kinships, loading: hookLoading } = useFamiliesData();
  const [loading, setLoading] = useState(false);

  // Debug kinships data
  console.log('Kinships in NewFamilyPage:', kinships);
  console.log('Hook loading status:', hookLoading);
  console.log('Kinships length:', kinships?.length);
  
  // Debug individual kinship objects to see their structure
  if (kinships && kinships.length > 0) {
    console.log('First kinship object structure:', kinships[0]);
    console.log('Available kinship fields:', Object.keys(kinships[0]));
  }

  // Form data for complete family with resident
  const [formData, setFormData] = useState<CreateFamilyWithMembersDto>({
    // Resident details
    fullName: '',
    birthDate: '',
    gender: 'male',
    maritalStatus: 'single',
    phoneNumber: '',
    notes: '',
    // Academic Achievement
    academicAchievement: '',
    // Job Information
    jobTitle: '',
    department: '',
    division: '',
    unit: '',
    startDate: '',
    // Housing Information
    housingDate: null,
    currentHousingAddress: null,
    previousHousingAddress: '',
    propertyType: null,
    propertyNumber: null,
    distributionArea: null,
    nearestLandmark: null,
    // Family members
    members: []
  });

  // Handle form field updates
  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle family member operations
  const addFamilyMember = () => {
    const newMember: CreateFamilyMemberDto = {
      fullName: '',
      dateOfBirth: new Date(),
      gender: true, // true for male, false for female
      kinship: '',
      phoneNumber: '',
      maritalStatus: 'single',
      notes: '',
    };
    setFormData(prev => ({
      ...prev,
      members: [...prev.members, newMember]
    }));
  };

  const removeFamilyMember = (index: number) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index)
    }));
  };

  const updateFamilyMember = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.map((member, i) =>
        i === index ? { ...member, [field]: value } : member
      )
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    try {
      setLoading(true);

      // Validate required fields
      if (!formData.fullName.trim()) {
        alert('يرجى إدخال اسم المنتسب');
        return;
      }
      if (!formData.phoneNumber.trim()) {
        alert('يرجى إدخال رقم الهاتف');
        return;
      }
      if (!formData.jobTitle.trim()) {
        alert('يرجى إدخال المنصب الوظيفي');
        return;
      }

      // Validate family members
      for (let i = 0; i < formData.members.length; i++) {
        const member = formData.members[i];
        if (!member.fullName.trim()) {
          alert(`يرجى إدخال اسم العضو رقم ${i + 1}`);
          return;
        }
        if (!member.kinship || member.kinship === 0 || member.kinship === '') {
          alert(`يرجى اختيار صلة القرابة للعضو رقم ${i + 1}`);
          return;
        }
      }

      await createFamily(formData);
      alert('تم حفظ المنتسب والعائلة بنجاح');
      router.push('/residents-families');
    } catch (error) {
      console.error('Error creating family:', error);
      
      // More detailed error handling
      let errorMessage = 'فشل في إضافة المنتسب والعائلة';
      
      if (error instanceof Error) {
        if (error.message.includes('Internal server error')) {
          errorMessage = 'خطأ في الخادم - يرجى إبلاغ فريق التطوير. البيانات آمنة ولم يتم فقدانها.';
        } else if (error.message.includes('Network')) {
          errorMessage = 'مشكلة في الاتصال - يرجى التحقق من الإنترنت والمحاولة مرة أخرى.';
        } else if (error.message.includes('Authentication')) {
          errorMessage = 'انتهت جلسة الدخول - يرجى تسجيل الدخول مرة أخرى.';
        } else {
          errorMessage = `خطأ: ${error.message}`;
        }
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/residents-families');
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header - matching main page style */}
      <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
              className="gap-2 border-2 hover:bg-primary/10"
            >
              <ArrowLeft className="w-4 h-4" />
              العودة للقائمة
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <Users className="w-8 h-8 text-primary" />
                إضافة منتسب وعائلة جديدة
              </h1>
              <p className="text-muted-foreground mt-2">أدخل جميع بيانات المنتسب وأفراد عائلته</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              إلغاء
            </Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              حفظ المنتسب والعائلة
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Personal Information */}
          <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
            <CardHeader className="border-b border-border/50 bg-accent/20">
              <CardTitle className="text-lg font-bold text-foreground flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center shadow-sm">
                  <User className="w-6 h-6 text-white" />
                </div>
                المعلومات الشخصية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="fullName">الاسم الكامل *</Label>
                  <Input
                    id="fullName"
                    placeholder="اسم المنتسب الكامل"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="birthDate">تاريخ الميلاد</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => updateField('birthDate', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="gender">الجنس</Label>
                  <select
                    id="gender"
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="maritalStatus">الحالة الاجتماعية</Label>
                  <select
                    id="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={(e) => updateField('maritalStatus', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="single">أعزب</option>
                    <option value="married">متزوج</option>
                    <option value="divorced">مطلق</option>
                    <option value="widowed">أرمل</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="phoneNumber">رقم الهاتف *</Label>
                  <Input
                    id="phoneNumber"
                    placeholder="07XXXXXXXXX"
                    value={formData.phoneNumber}
                    onChange={(e) => updateField('phoneNumber', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="academicAchievement">التحصيل الدراسي</Label>
                  <Input
                    id="academicAchievement"
                    placeholder="بكالوريوس، ماجستير، دكتوراه..."
                    value={formData.academicAchievement}
                    onChange={(e) => updateField('academicAchievement', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Information */}
          <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
            <CardHeader className="border-b border-border/50 bg-accent/20">
              <CardTitle className="text-lg font-bold text-foreground flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shadow-sm">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                معلومات العمل
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="jobTitle">المنصب الوظيفي *</Label>
                  <Input
                    id="jobTitle"
                    placeholder="الرتبة أو المنصب"
                    value={formData.jobTitle}
                    onChange={(e) => updateField('jobTitle', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="department">القسم</Label>
                  <Input
                    id="department"
                    placeholder="اسم القسم"
                    value={formData.department}
                    onChange={(e) => updateField('department', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="division">الشعبة</Label>
                  <Input
                    id="division"
                    placeholder="اسم الشعبة"
                    value={formData.division}
                    onChange={(e) => updateField('division', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="unit">الوحدة</Label>
                  <Input
                    id="unit"
                    placeholder="اسم الوحدة"
                    value={formData.unit}
                    onChange={(e) => updateField('unit', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="startDate">تاريخ المباشرة</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => updateField('startDate', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Housing Information */}
          <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
            <CardHeader className="border-b border-border/50 bg-accent/20">
              <CardTitle className="text-lg font-bold text-foreground flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center shadow-sm">
                  <Home className="w-6 h-6 text-white" />
                </div>
                معلومات السكن
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="currentHousingAddress">العنوان السكني الحالي</Label>
                  <Input
                    id="currentHousingAddress"
                    placeholder="العنوان التفصيلي للسكن"
                    value={formData.currentHousingAddress || ''}
                    onChange={(e) => updateField('currentHousingAddress', e.target.value || null)}
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="previousHousingAddress">العنوان السكني السابق</Label>
                  <Input
                    id="previousHousingAddress"
                    placeholder="العنوان السكني السابق"
                    value={formData.previousHousingAddress}
                    onChange={(e) => updateField('previousHousingAddress', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="propertyType">نوع العقار</Label>
                  <select
                    id="propertyType"
                    value={formData.propertyType || ''}
                    onChange={(e) => updateField('propertyType', e.target.value || null)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="">اختر نوع العقار</option>
                    <option value="ايجار">ايجار</option>
                    <option value="عتبة">عتبة</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="propertyNumber">رقم العقار</Label>
                  <Input
                    id="propertyNumber"
                    placeholder="A-101"
                    value={formData.propertyNumber || ''}
                    onChange={(e) => updateField('propertyNumber', e.target.value || null)}
                  />
                </div>

                <div>
                  <Label htmlFor="distributionArea">المنطقة التوزيعية</Label>
                  <Input
                    id="distributionArea"
                    placeholder="اسم المنطقة"
                    value={formData.distributionArea || ''}
                    onChange={(e) => updateField('distributionArea', e.target.value || null)}
                  />
                </div>

                <div>
                  <Label htmlFor="nearestLandmark">أقرب معلم</Label>
                  <Input
                    id="nearestLandmark"
                    placeholder="أقرب معلم مميز"
                    value={formData.nearestLandmark || ''}
                    onChange={(e) => updateField('nearestLandmark', e.target.value || null)}
                  />
                </div>

                <div>
                  <Label htmlFor="housingDate">تاريخ السكن</Label>
                  <Input
                    id="housingDate"
                    type="date"
                    value={formData.housingDate || ''}
                    onChange={(e) => updateField('housingDate', e.target.value || null)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
            <CardHeader className="border-b border-border/50 bg-accent/20">
              <CardTitle className="text-lg font-bold text-foreground flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-500 flex items-center justify-center shadow-sm">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                ملاحظات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Label htmlFor="notes">ملاحظات إضافية</Label>
              <Textarea
                id="notes"
                placeholder="أدخل أي ملاحظات إضافية..."
                value={formData.notes || ''}
                onChange={(e) => updateField('notes', e.target.value)}
                rows={4}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Family Members Section */}
      <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
        <CardHeader className="border-b border-border/50 bg-accent/20">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
                <Users className="w-6 h-6 text-white" />
              </div>
              أفراد العائلة ({formData.members.length})
            </CardTitle>
            <Button onClick={addFamilyMember} size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              إضافة فرد
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {formData.members.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا توجد أفراد عائلة مضافون حتى الآن</p>
              <Button onClick={addFamilyMember} variant="outline" className="mt-4 gap-2">
                <Plus className="w-4 h-4" />
                إضافة أول فرد للعائلة
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.members.map((member, index) => (
                <div key={index} className="p-4 border border-border rounded-lg bg-muted/20">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-foreground">عضو العائلة #{index + 1}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFamilyMember(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <Label>الاسم الكامل *</Label>
                      <Input
                        placeholder="اسم العضو"
                        value={member.fullName}
                        onChange={(e) => updateFamilyMember(index, 'fullName', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label>تاريخ الميلاد</Label>
                      <Input
                        type="date"
                        value={member.dateOfBirth ? member.dateOfBirth.toISOString().split('T')[0] : ''}
                        onChange={(e) => updateFamilyMember(index, 'dateOfBirth', new Date(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label>الجنس</Label>
                      <select
                        value={member.gender ? 'true' : 'false'}
                        onChange={(e) => updateFamilyMember(index, 'gender', e.target.value === 'true')}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                      >
                        <option value="true">ذكر</option>
                        <option value="false">أنثى</option>
                      </select>
                    </div>

                    <div>
                      <Label>صلة القرابة *</Label>
                      <select
                        value={member.kinship || ''}
                        onChange={(e) => updateFamilyMember(index, 'kinship', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                      >
                        <option value="">اختر صلة القرابة</option>
                        {hookLoading ? (
                          <option disabled>جاري تحميل صلات القرابة...</option>
                        ) : Array.isArray(kinships) && kinships.length > 0 ? (
                          kinships.map(kinship => {
                            // Use the smart kinship mapper
                            const displayName = getKinshipDisplayName(kinship);
                            
                            return (
                              <option key={kinship.id} value={kinship.id}>
                                {displayName}
                              </option>
                            );
                          })
                        ) : (
                          <option disabled>لا توجد صلات قرابة متاحة</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <Label>رقم الهاتف</Label>
                      <Input
                        placeholder="07XXXXXXXXX"
                        type="tel"
                        value={member.phoneNumber || ''}
                        onChange={(e) => updateFamilyMember(index, 'phoneNumber', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label>الحالة الاجتماعية</Label>
                      <select
                        value={member.maritalStatus || 'single'}
                        onChange={(e) => updateFamilyMember(index, 'maritalStatus', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                      >
                        <option value="single">أعزب</option>
                        <option value="married">متزوج</option>
                        <option value="divorced">مطلق</option>
                        <option value="widowed">أرمل</option>
                      </select>
                    </div>
                    
                    <div className="md:col-span-3">
                      <Label>ملاحظات</Label>
                      <Input
                        placeholder="ملاحظات إضافية (اختياري)"
                        value={member.notes || ''}
                        onChange={(e) => updateFamilyMember(index, 'notes', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
