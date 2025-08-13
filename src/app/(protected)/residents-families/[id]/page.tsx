"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  User,
  Building2,
  Users,
  FileText,
  Edit,
  Save,
  X,
  Plus,
  Trash2,
  MapPin,
  Phone,
  Calendar,
  GraduationCap,
  Heart,
  Briefcase,
  Home,
  UserCheck,
  Baby,
  AlertCircle,
  Mail,
  CheckCircle,
  Clock,
  Building,
  Award,
  CreditCard,
  History,
} from "lucide-react";

// Enhanced type definitions based on API structure
interface AcademicAchievement {
  id: string;
  name: string;
}

interface Department {
  id: string;
  name: string;
}

interface Division {
  id: string;
  name: string;
  departmentId: string;
}

interface Unit {
  id: string;
  name: string;
  divisionId: string;
}

interface JobInformation {
  id: string;
  title: string;
  startDate: string;
  departmentId: string;
  divisionId: string;
  unitId: string;
}

interface PreviousResidentialAddress {
  id: string;
  address: string;
  city: string;
  governorate: string;
  residentId: string;
}

interface Kinship {
  id: string;
  relationship: string;
}

interface FamilyMember {
  id: string;
  fullName: string;
  birthDate: string;
  gender: string;
  kinshipId: string;
  nationalId?: string;
  familyId: string;
}

interface Family {
  id: string;
  residentId: string;
  members: FamilyMember[];
}

interface Resident {
  id: string;
  fullName: string;
  birthDate: string;
  nationalId: string;
  gender: string;
  maritalStatus: string;
  phoneNumber: string;
  email?: string;
  academicAchievementId: string;
  notes?: string;
  formUpdateDate: string;
  
  // Housing information
  currentHousingAddress?: string;
  housingDate?: string;
  propertyType?: string;
  propertyNumber?: string;
  distributionArea?: string;
  nearestLandmark?: string;
  
  // Relations
  jobInformation?: JobInformation;
  family?: Family;
  previousResidentialAddresses?: PreviousResidentialAddress[];
  academicAchievement?: AcademicAchievement;
  department?: Department;
  division?: Division;
  unit?: Unit;
}

// Mock data enhanced to match API structure
const mockResident: Resident = {
  id: "1",
  fullName: "أحمد محمد علي حسن الكاظمي",
  birthDate: "1985-03-15",
  nationalId: "198503151234567",
  gender: "ذكر",
  maritalStatus: "متزوج",
  phoneNumber: "07801234567",
  email: "ahmed.hassan@shrine.gov.iq",
  academicAchievementId: "1",
  notes: "منتسب متميز ومتفاني في العمل، يتمتع بسمعة طيبة وأداء متميز في المهام الموكلة إليه",
  formUpdateDate: "2024-01-15",
  currentHousingAddress: "مجمع السكن العسكري - المنطقة أ - الشارع الثالث - البناية رقم 5",
  housingDate: "2015-06-20",
  propertyType: "شقة",
  propertyNumber: "A-101",
  distributionArea: "المنطقة الشمالية",
  nearestLandmark: "مسجد النور",
  
  jobInformation: {
    id: "1",
    title: "رائد",
    startDate: "2010-01-15",
    departmentId: "1",
    divisionId: "1",
    unitId: "1"
  },
  
  department: {
    id: "1",
    name: "قسم الأمن والحماية"
  },
  
  division: {
    id: "1",
    name: "شعبة الحراسة والمراقبة",
    departmentId: "1"
  },
  
  unit: {
    id: "1",
    name: "وحدة البوابة الرئيسية",
    divisionId: "1"
  },
  
  academicAchievement: {
    id: "1",
    name: "بكالوريوس في العلوم العسكرية"
  },
  
  previousResidentialAddresses: [
    {
      id: "1",
      address: "حي الكرادة - شارع الفالوجة - مجمع السكني رقم 12",
      city: "بغداد",
      governorate: "بغداد",
      residentId: "1"
    },
    {
      id: "2", 
      address: "حي الجادرية - منطقة الأساتذة - دار رقم 45",
      city: "بغداد",
      governorate: "بغداد", 
      residentId: "1"
    }
  ],
  
  family: {
    id: "1",
    residentId: "1",
    members: [
      {
        id: "1",
        fullName: "فاطمة أحمد محمود الزهراوي",
        birthDate: "1990-08-22",
        gender: "أنثى",
        kinshipId: "1",
        nationalId: "199008221234567",
        familyId: "1"
      },
      {
        id: "2",
        fullName: "علي أحمد محمد الكاظمي",
        birthDate: "2015-03-10",
        gender: "ذكر",
        kinshipId: "2",
        nationalId: "201503101234567",
        familyId: "1"
      },
      {
        id: "3",
        fullName: "زينب أحمد محمد الكاظمي",
        birthDate: "2018-07-05",
        gender: "أنثى",
        kinshipId: "2",
        nationalId: "201807051234567",
        familyId: "1"
      },
      {
        id: "4",
        fullName: "محمد أحمد محمد الكاظمي",
        birthDate: "2020-12-15",
        gender: "ذكر",
        kinshipId: "2",
        nationalId: "202012151234567",
        familyId: "1"
      }
    ]
  }
};

const mockKinships = [
  { id: "1", relationship: "زوجة" },
  { id: "2", relationship: "ابن/ابنة" },
  { id: "3", relationship: "والد" },
  { id: "4", relationship: "والدة" },
  { id: "5", relationship: "أخ" },
  { id: "6", relationship: "أخت" }
];

const mockDepartments = [
  { id: "1", name: "قسم الأمن والحماية" },
  { id: "2", name: "قسم الإدارة والمالية" },
  { id: "3", name: "قسم التدريب والتطوير" }
];

const mockAcademicAchievements = [
  { id: "1", name: "بكالوريوس في العلوم العسكرية" },
  { id: "2", name: "ماجستير في الإدارة العامة" },
  { id: "3", name: "دكتوراه في العلوم الأمنية" },
  { id: "4", name: "دبلوم فني" }
];

export default function EnhancedResidentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const residentId = params.id as string;
  
  const [resident, setResident] = useState<Resident>(mockResident);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [newFamilyMember, setNewFamilyMember] = useState<Partial<FamilyMember>>({});
  const [showAddFamily, setShowAddFamily] = useState(false);

  useEffect(() => {
    // In real app, fetch resident data based on ID
    // fetchResident(residentId);
  }, [residentId]);

  const handleBack = () => {
    router.push('/residents-families');
  };

  const handleSave = async (section: string) => {
    setLoading(true);
    try {
      // In real app, make API call to update specific section
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveSuccess(true);
      setEditingSection(null);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditingSection(null);
    setShowAddFamily(false);
    setNewFamilyMember({});
    // Reset to original data if needed
  };

  const getKinshipName = (kinshipId: string) => {
    return mockKinships.find(k => k.id === kinshipId)?.relationship || 'غير محدد';
  };

  const addFamilyMember = () => {
    if (newFamilyMember.fullName && newFamilyMember.birthDate && newFamilyMember.kinshipId) {
      const member: FamilyMember = {
        id: Date.now().toString(),
        fullName: newFamilyMember.fullName,
        birthDate: newFamilyMember.birthDate,
        gender: newFamilyMember.gender || 'ذكر',
        kinshipId: newFamilyMember.kinshipId,
        nationalId: newFamilyMember.nationalId,
        familyId: resident.family?.id || '1'
      };

      setResident(prev => ({
        ...prev,
        family: {
          ...prev.family!,
          members: [...(prev.family?.members || []), member]
        }
      }));

      setNewFamilyMember({});
      setShowAddFamily(false);
    }
  };

  const removeFamilyMember = (memberId: string) => {
    setResident(prev => ({
      ...prev,
      family: {
        ...prev.family!,
        members: prev.family?.members.filter(m => m.id !== memberId) || []
      }
    }));
  };

  const MaritalStatusBadge = ({ status }: { status: string }) => {
    const getStatusInfo = (status: string) => {
      switch (status) {
        case "متزوج":
          return { label: "متزوج", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700" };
        case "أعزب":
          return { label: "أعزب", className: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700" };
        case "مطلق":
          return { label: "مطلق", className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-700" };
        case "أرمل":
          return { label: "أرمل", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-700" };
        default:
          return { label: "غير محدد", className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700" };
      }
    };

    const statusInfo = getStatusInfo(status);
    return (
      <Badge className={`text-xs font-medium border ${statusInfo.className}`}>
        {statusInfo.label}
      </Badge>
    );
  };

  const SectionCard = ({ 
    title, 
    description, 
    icon: Icon, 
    children, 
    sectionKey,
    iconColor = "bg-blue-500"
  }: {
    title: string;
    description: string;
    icon: any;
    children: React.ReactNode;
    sectionKey: string;
    iconColor?: string;
  }) => (
    <Card className="border-2 border-border/50 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg">
      <CardHeader className="border-b border-border/50 bg-accent/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${iconColor} flex items-center justify-center shadow-sm`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-foreground">{title}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground mt-1">{description}</CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saveSuccess && editingSection === sectionKey && (
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">تم الحفظ</span>
              </div>
            )}
            {editingSection === sectionKey ? (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancel}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  إلغاء
                </Button>
                <Button
                  onClick={() => handleSave(sectionKey)}
                  disabled={loading}
                  size="sm"
                  className="gap-2"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  حفظ
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditingSection(sectionKey)}
                className="gap-2 hover:bg-primary/10"
              >
                <Edit className="w-4 h-4" />
                تعديل
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {children}
      </CardContent>
    </Card>
  );

  const FieldDisplay = ({ 
    label, 
    value, 
    icon: Icon,
    type = "text",
    isEditing = false,
    onChange,
    options = [],
    placeholder = "",
    className = ""
  }: {
    label: string;
    value: any;
    icon?: any;
    type?: string;
    isEditing?: boolean;
    onChange?: (value: any) => void;
    options?: { value: string; label: string }[];
    placeholder?: string;
    className?: string;
  }) => (
    <div className={`space-y-2 ${className}`}>
      <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
        {label}
      </Label>
      {isEditing ? (
        type === "select" ? (
          <select
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className="w-full px-3 py-3 border-2 border-border rounded-lg bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          >
            {options.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <Textarea
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            rows={4}
            className="w-full border-2 border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          />
        ) : (
          <Input
            type={type}
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            className="w-full border-2 border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors h-12"
          />
        )
      ) : (
        <div className="p-3 bg-accent/30 border border-border rounded-lg">
          <p className="text-sm font-medium text-foreground flex items-center gap-2">
            {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
            {type === "date" && value ? new Date(value).toLocaleDateString('ar-IQ') : value || 'غير محدد'}
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBack}
                className="gap-2 border-2 hover:bg-primary/10"
              >
                <ArrowLeft className="w-4 h-4" />
                العودة للقائمة
              </Button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16  ">
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">{resident.fullName}</h1>
                  <div className="flex items-center gap-4 mt-2">
                    <p className="text-lg font-semibold text-primary">{resident.jobInformation?.title}</p>
                    <span className="text-muted-foreground">•</span>
                    <p className="text-muted-foreground">{resident.department?.name}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <MaritalStatusBadge status={resident.maritalStatus} />
                    {resident.family && (
                      <Badge className="bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border border-rose-200 dark:border-rose-700">
                        عائلة من {resident.family.members.length} أفراد
                      </Badge>
                    )}
                    {resident.currentHousingAddress && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border border-green-200 dark:border-green-700">
                        سكن مخصص
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span>آخر تحديث: {new Date(resident.formUpdateDate).toLocaleDateString('ar-IQ')}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                رقم الملف: {resident.id}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Left Column - Personal & Contact */}
          <div className="space-y-8">
            
            {/* Personal Information */}
            <SectionCard
              title="المعلومات الشخصية"
              description="البيانات الأساسية والهوية"
              icon={User}
              sectionKey="personal"
              iconColor="bg-blue-500"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FieldDisplay
                  label="الاسم الكامل"
                  value={resident.fullName}
                  icon={User}
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, fullName: value})}
                  placeholder="الاسم الكامل"
                  className="md:col-span-2"
                />
                
                <FieldDisplay
                  label="الرقم الوطني"
                  value={resident.nationalId}
                  icon={CreditCard}
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, nationalId: value})}
                  placeholder="رقم الهوية الوطنية"
                />
                
                <FieldDisplay
                  label="تاريخ الميلاد"
                  value={resident.birthDate}
                  icon={Calendar}
                  type="date"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, birthDate: value})}
                />
                
                <FieldDisplay
                  label="الجنس"
                  value={resident.gender}
                  type="select"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, gender: value})}
                  options={[
                    { value: "ذكر", label: "ذكر" },
                    { value: "أنثى", label: "أنثى" }
                  ]}
                />
                
                <FieldDisplay
                  label="الحالة الاجتماعية"
                  value={resident.maritalStatus}
                  icon={Heart}
                  type="select"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, maritalStatus: value})}
                  options={[
                    { value: "متزوج", label: "متزوج" },
                    { value: "أعزب", label: "أعزب" },
                    { value: "مطلق", label: "مطلق" },
                    { value: "أرمل", label: "أرمل" }
                  ]}
                />
                
                <FieldDisplay
                  label="رقم الهاتف"
                  value={resident.phoneNumber}
                  icon={Phone}
                  type="tel"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, phoneNumber: value})}
                  placeholder="07XXXXXXXXX"
                />
                
                <FieldDisplay
                  label="البريد الإلكتروني"
                  value={resident.email}
                  icon={Mail}
                  type="email"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => setResident({...resident, email: value})}
                  placeholder="example@email.com"
                />
                
                <FieldDisplay
                  label="التحصيل الدراسي"
                  value={resident.academicAchievement?.name}
                  icon={GraduationCap}
                  type="select"
                  isEditing={editingSection === 'personal'}
                  onChange={(value) => {
                    const achievement = mockAcademicAchievements.find(a => a.id === value);
                    setResident({
                      ...resident, 
                      academicAchievementId: value,
                      academicAchievement: achievement
                    });
                  }}
                  options={mockAcademicAchievements.map(a => ({ value: a.id, label: a.name }))}
                />
              </div>
            </SectionCard>

            {/* Previous Addresses */}
            <SectionCard
              title="العناوين السابقة"
              description="تاريخ أماكن الإقامة"
              icon={MapPin}
              sectionKey="addresses"
              iconColor="bg-amber-500"
            >
              <div className="space-y-4">
                {resident.previousResidentialAddresses?.map((address, index) => (
                  <div key={address.id} className="p-4 rounded-xl border-2 border-amber-200/50 dark:border-amber-700/50 bg-amber-50/30 dark:bg-amber-900/10">
                    {editingSection === 'addresses' ? (
                      <div className="space-y-3">
                        <Input
                          value={address.address}
                          onChange={(e) => {
                            const updated = [...(resident.previousResidentialAddresses || [])];
                            updated[index] = { ...address, address: e.target.value };
                            setResident({ ...resident, previousResidentialAddresses: updated });
                          }}
                          placeholder="العنوان التفصيلي"
                          className="border-2"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <Input
                            value={address.city}
                            onChange={(e) => {
                              const updated = [...(resident.previousResidentialAddresses || [])];
                              updated[index] = { ...address, city: e.target.value };
                              setResident({ ...resident, previousResidentialAddresses: updated });
                            }}
                            placeholder="المدينة"
                            className="border-2"
                          />
                          <Input
                            value={address.governorate}
                            onChange={(e) => {
                              const updated = [...(resident.previousResidentialAddresses || [])];
                              updated[index] = { ...address, governorate: e.target.value };
                              setResident({ ...resident, previousResidentialAddresses: updated });
                            }}
                            placeholder="المحافظة"
                            className="border-2"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className="font-semibold text-black dark:text-white mb-1">{address.address}</p>
                        <p className="text-sm text-black dark:text-white">{address.city} - {address.governorate}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Middle Column - Work & Housing */}
          <div className="space-y-8">
            
            {/* Job Information */}
            <SectionCard
              title="معلومات العمل"
              description="الوظيفة والتسلسل الإداري"
              icon={Briefcase}
              sectionKey="job"
              iconColor="bg-green-500"
            >
              <div className="space-y-6">
                <FieldDisplay
                  label="الرتبة/العنوان الوظيفي"
                  value={resident.jobInformation?.title}
                  icon={Award}
                  isEditing={editingSection === 'job'}
                  onChange={(value) => setResident({
                    ...resident,
                    jobInformation: { ...resident.jobInformation!, title: value }
                  })}
                  placeholder="الرتبة أو المنصب"
                />
                
                <FieldDisplay
                  label="تاريخ المباشرة"
                  value={resident.jobInformation?.startDate}
                  icon={Calendar}
                  type="date"
                  isEditing={editingSection === 'job'}
                  onChange={(value) => setResident({
                    ...resident,
                    jobInformation: { ...resident.jobInformation!, startDate: value }
                  })}
                />
                
                <FieldDisplay
                  label="القسم"
                  value={resident.department?.name}
                  icon={Building}
                  type="select"
                  isEditing={editingSection === 'job'}
                  onChange={(value) => {
                    const dept = mockDepartments.find(d => d.id === value);
                    setResident({
                      ...resident,
                      department: dept,
                      jobInformation: { ...resident.jobInformation!, departmentId: value }
                    });
                  }}
                  options={mockDepartments.map(d => ({ value: d.id, label: d.name }))}
                />
                
                <FieldDisplay
                  label="الشعبة"
                  value={resident.division?.name}
                  isEditing={editingSection === 'job'}
                  onChange={(value) => setResident({
                    ...resident,
                    division: { ...resident.division!, name: value }
                  })}
                  placeholder="اسم الشعبة"
                />
                
                <FieldDisplay
                  label="الوحدة"
                  value={resident.unit?.name}
                  isEditing={editingSection === 'job'}
                  onChange={(value) => setResident({
                    ...resident,
                    unit: { ...resident.unit!, name: value }
                  })}
                  placeholder="اسم الوحدة"
                />
              </div>
            </SectionCard>

            {/* Housing Information */}
            <SectionCard
              title="معلومات السكن"
              description="تفاصيل الوحدة السكنية"
              icon={Home}
              sectionKey="housing"
              iconColor="bg-purple-500"
            >
              {resident.currentHousingAddress ? (
                <div className="space-y-6">
                  <FieldDisplay
                    label="العنوان السكني الحالي"
                    value={resident.currentHousingAddress}
                    icon={MapPin}
                    isEditing={editingSection === 'housing'}
                    onChange={(value) => setResident({...resident, currentHousingAddress: value})}
                    placeholder="العنوان التفصيلي للسكن"
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FieldDisplay
                      label="نوع العقار"
                      value={resident.propertyType}
                      icon={Building2}
                      type="select"
                      isEditing={editingSection === 'housing'}
                      onChange={(value) => setResident({...resident, propertyType: value})}
                      options={[
                        { value: "شقة", label: "شقة" },
                        { value: "فيلا", label: "فيلا" },
                        { value: "دار", label: "دار" },
                        { value: "غرفة", label: "غرفة" }
                      ]}
                    />
                    
                    <FieldDisplay
                      label="رقم العقار"
                      value={resident.propertyNumber}
                      isEditing={editingSection === 'housing'}
                      onChange={(value) => setResident({...resident, propertyNumber: value})}
                      placeholder="A-101"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FieldDisplay
                      label="المنطقة التوزيعية"
                      value={resident.distributionArea}
                      isEditing={editingSection === 'housing'}
                      onChange={(value) => setResident({...resident, distributionArea: value})}
                      placeholder="المنطقة"
                    />
                    
                    <FieldDisplay
                      label="أقرب معلم"
                      value={resident.nearestLandmark}
                      isEditing={editingSection === 'housing'}
                      onChange={(value) => setResident({...resident, nearestLandmark: value})}
                      placeholder="أقرب معلم مميز"
                    />
                  </div>
                  
                  <FieldDisplay
                    label="تاريخ السكن"
                    value={resident.housingDate}
                    icon={Calendar}
                    type="date"
                    isEditing={editingSection === 'housing'}
                    onChange={(value) => setResident({...resident, housingDate: value})}
                  />
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="w-10 h-10 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">لا يوجد سكن مخصص</h3>
                  <p className="text-muted-foreground mb-6">المنتسب في قائمة انتظار السكن</p>
                  {editingSection === 'housing' && (
                    <Button
                      onClick={() => setResident({
                        ...resident,
                        currentHousingAddress: '',
                        propertyType: 'شقة',
                        propertyNumber: '',
                        distributionArea: '',
                        nearestLandmark: '',
                        housingDate: new Date().toISOString().split('T')[0]
                      })}
                      className="gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      تخصيص سكن
                    </Button>
                  )}
                </div>
              )}
            </SectionCard>
          </div>

          {/* Right Column - Family & Notes */}
          <div className="space-y-8">
            
            {/* Family Members */}
            <SectionCard
              title="أفراد العائلة"
              description={`${resident.family?.members.length || 0} أفراد مسجلين`}
              icon={Users}
              sectionKey="family"
              iconColor="bg-rose-500"
            >
              <div className="space-y-6">
                {resident.family?.members.map((member) => (
                  <div key={member.id} className="p-5 rounded-xl border-2 border-rose-200/50 dark:border-rose-700/50 bg-rose-50/30 dark:bg-rose-900/10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                          {member.gender === 'ذكر' ? 
                            <User className="w-6 h-6 text-rose-600" /> : 
                            <UserCheck className="w-6 h-6 text-rose-600" />
                          }
                        </div>
                        <div>
                          {editingSection === 'family' ? (
                            <Input
                              value={member.fullName}
                              onChange={(e) => {
                                const updated = resident.family!.members.map(m => 
                                  m.id === member.id ? { ...m, fullName: e.target.value } : m
                                );
                                setResident({
                                  ...resident,
                                  family: { ...resident.family!, members: updated }
                                });
                              }}
                              className="font-semibold mb-2 border-2"
                            />
                          ) : (
                            <p className="font-bold text-foreground text-lg">{member.fullName}</p>
                          )}
                          <div className="flex items-center gap-3 mt-2">
                            <Badge variant="secondary" className="text-xs font-medium">
                              {getKinshipName(member.kinshipId)}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {member.gender}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {editingSection === 'family' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFamilyMember(member.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-semibold text-muted-foreground">تاريخ الميلاد</Label>
                        {editingSection === 'family' ? (
                          <Input
                            type="date"
                            value={member.birthDate}
                            onChange={(e) => {
                              const updated = resident.family!.members.map(m => 
                                m.id === member.id ? { ...m, birthDate: e.target.value } : m
                              );
                              setResident({
                                ...resident,
                                family: { ...resident.family!, members: updated }
                              });
                            }}
                            className="mt-1 border-2"
                          />
                        ) : (
                          <p className="text-foreground flex items-center gap-2 mt-1 font-medium">
                            <Calendar className="w-4 h-4" />
                            {new Date(member.birthDate).toLocaleDateString('ar-IQ')}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-muted-foreground">الرقم الوطني</Label>
                        {editingSection === 'family' ? (
                          <Input
                            value={member.nationalId || ''}
                            onChange={(e) => {
                              const updated = resident.family!.members.map(m => 
                                m.id === member.id ? { ...m, nationalId: e.target.value } : m
                              );
                              setResident({
                                ...resident,
                                family: { ...resident.family!, members: updated }
                              });
                            }}
                            placeholder="رقم الهوية"
                            className="mt-1 border-2"
                          />
                        ) : (
                          <p className="text-foreground mt-1 font-medium">{member.nationalId || 'غير محدد'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Add New Family Member */}
                {editingSection === 'family' && (
                  <div className="space-y-4">
                    {showAddFamily ? (
                      <div className="p-5 rounded-xl border-2 border-dashed border-primary/50 bg-primary/5">
                        <h4 className="font-bold text-foreground mb-4">إضافة فرد جديد</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input
                            placeholder="الاسم الكامل"
                            value={newFamilyMember.fullName || ''}
                            onChange={(e) => setNewFamilyMember({...newFamilyMember, fullName: e.target.value})}
                            className="border-2"
                          />
                          <Input
                            type="date"
                            value={newFamilyMember.birthDate || ''}
                            onChange={(e) => setNewFamilyMember({...newFamilyMember, birthDate: e.target.value})}
                            className="border-2"
                          />
                          <select
                            value={newFamilyMember.kinshipId || ''}
                            onChange={(e) => setNewFamilyMember({...newFamilyMember, kinshipId: e.target.value})}
                            className="w-full px-3 py-3 border-2 border-border rounded-lg bg-background text-foreground"
                          >
                            <option value="">اختر صلة القرابة</option>
                            {mockKinships.map(k => (
                              <option key={k.id} value={k.id}>{k.relationship}</option>
                            ))}
                          </select>
                          <select
                            value={newFamilyMember.gender || 'ذكر'}
                            onChange={(e) => setNewFamilyMember({...newFamilyMember, gender: e.target.value})}
                            className="w-full px-3 py-3 border-2 border-border rounded-lg bg-background text-foreground"
                          >
                            <option value="ذكر">ذكر</option>
                            <option value="أنثى">أنثى</option>
                          </select>
                          <Input
                            placeholder="الرقم الوطني (اختياري)"
                            value={newFamilyMember.nationalId || ''}
                            onChange={(e) => setNewFamilyMember({...newFamilyMember, nationalId: e.target.value})}
                            className="border-2 md:col-span-2"
                          />
                        </div>
                        <div className="flex gap-3 mt-4">
                          <Button onClick={addFamilyMember} className="gap-2">
                            <Plus className="w-4 h-4" />
                            إضافة
                          </Button>
                          <Button variant="outline" onClick={() => setShowAddFamily(false)}>
                            إلغاء
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setShowAddFamily(true)}
                        className="w-full gap-2 border-2 border-dashed border-primary/50 hover:bg-primary/5 py-4"
                      >
                        <Plus className="w-5 h-5" />
                        إضافة فرد جديد للعائلة
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </SectionCard>

            {/* Notes */}
            <SectionCard
              title="الملاحظات"
              description="ملاحظات إضافية ومعلومات مهمة"
              icon={FileText}
              sectionKey="notes"
              iconColor="bg-slate-500"
            >
              <FieldDisplay
                label="الملاحظات"
                value={resident.notes}
                type="textarea"
                isEditing={editingSection === 'notes'}
                onChange={(value) => setResident({...resident, notes: value})}
                placeholder="أدخل الملاحظات والمعلومات الإضافية..."
              />
            </SectionCard>

            {/* Update History */}
            <Card className="border-2 border-border/50">
              <CardHeader className="border-b border-border/50 bg-accent/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-500 flex items-center justify-center shadow-sm">
                    <History className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-foreground">سجل التحديثات</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground mt-1">تاريخ آخر التعديلات</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-accent/20 border border-border/50">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold text-foreground">آخر تحديث للملف</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(resident.formUpdateDate).toLocaleDateString('ar-IQ', {
                        weekday: 'long',
                        year: 'numeric', 
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}