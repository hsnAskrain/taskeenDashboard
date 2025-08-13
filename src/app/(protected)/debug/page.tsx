"use client";

import { ApiConnectionTester } from '@/components/debug/api-connection-tester';
import { KinshipDebugger } from '@/components/debug/kinship-debugger';
import { KinshipLiveTest } from '@/components/debug/kinship-live-test';
import { DeleteTester } from '@/components/debug/delete-tester';

export default function DebugPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            🔧 صفحة التشخيص والاختبار
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            استخدم هذه الصفحة لاختبار اتصال الفرونت إند مع الباك إند الخاص بصديقك.
            ستساعدك في تحديد ما إذا كان التطبيق يستخدم بيانات حقيقية أم بيانات وهمية.
          </p>
        </div>
        
        <ApiConnectionTester />
        
        <KinshipDebugger />
        
        <KinshipLiveTest />
        
        <DeleteTester />
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-blue-800 mb-4">📋 تعليمات الاستخدام:</h2>
            <div className="space-y-3 text-blue-700">
              <div className="flex items-start gap-3">
                <span className="bg-blue-200 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <p>اضغط على "اختبر جميع النقاط" لفحص جميع اتصالات API</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-blue-200 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <p>إذا ظهر ✅ "نجح" لجميع الاختبارات، فالاتصال يعمل والبيانات حقيقية</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-blue-200 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <p>إذا ظهر ❌ "فشل" لبعض الاختبارات، اتبع الحلول المقترحة أسفل كل اختبار</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="bg-blue-200 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                <p>بعد إصلاح المشاكل، جرب إنشاء عائلة جديدة في صفحة العوائل</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-amber-800 mb-4">⚠️ استكشاف الأخطاء الشائعة:</h2>
            <div className="space-y-4 text-amber-700">
              <div>
                <h3 className="font-semibold mb-2">🌐 مشكلة الشبكة (Network Error):</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>تأكد من أن خادم الباك إند يعمل على العنوان: 192.168.0.100:3000</li>
                  <li>تحقق من أنك وصديقك على نفس الشبكة</li>
                  <li>جرب زيارة http://192.168.0.100:3000 في المتصفح</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">🚫 مشكلة CORS:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>اطلب من صديقك تفعيل CORS للسماح للطلبات من localhost:3000</li>
                  <li>أو اطلب منه إضافة عنوان IP الخاص بك في قائمة CORS المسموحة</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">🔍 مشكلة 404 - المسار غير موجود:</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>تأكد من أن صديقك قد أنشأ جميع المسارات المطلوبة</li>
                  <li>قارن أسماء المسارات مع ما هو موجود في الباك إند</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}