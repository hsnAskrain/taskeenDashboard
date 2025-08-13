"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiClient } from '@/lib/api-client';
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

interface TestResult {
  endpoint: string;
  status: 'idle' | 'testing' | 'success' | 'error';
  response?: any;
  error?: string;
  duration?: number;
}

export function ApiConnectionTester() {
  const [tests, setTests] = useState<TestResult[]>([
    { endpoint: '/kinship', status: 'idle' },
    { endpoint: '/family', status: 'idle' },
    { endpoint: '/family-member', status: 'idle' },
    { endpoint: '/department', status: 'idle' },
  ]);

  const [overallStatus, setOverallStatus] = useState<'idle' | 'testing' | 'complete'>('idle');

  const testEndpoint = async (endpoint: string, index: number) => {
    const startTime = Date.now();
    
    setTests(prev => prev.map((test, i) => 
      i === index ? { ...test, status: 'testing' } : test
    ));

    try {
      const response = await apiClient.get(endpoint);
      const duration = Date.now() - startTime;
      
      setTests(prev => prev.map((test, i) => 
        i === index ? { 
          ...test, 
          status: 'success', 
          response, 
          duration 
        } : test
      ));
    } catch (error: any) {
      const duration = Date.now() - startTime;
      
      setTests(prev => prev.map((test, i) => 
        i === index ? { 
          ...test, 
          status: 'error', 
          error: error.message || 'Unknown error',
          duration 
        } : test
      ));
    }
  };

  const testAllEndpoints = async () => {
    setOverallStatus('testing');
    
    // Reset all tests
    setTests(prev => prev.map(test => ({ 
      ...test, 
      status: 'idle', 
      response: undefined, 
      error: undefined, 
      duration: undefined 
    })));

    // Test all endpoints in sequence
    for (let i = 0; i < tests.length; i++) {
      await testEndpoint(tests[i].endpoint, i);
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setOverallStatus('complete');
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'idle':
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
      case 'testing':
        return <Clock className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: TestResult['status']) => {
    switch (status) {
      case 'idle':
        return <Badge variant="outline">لم يتم اختباره</Badge>;
      case 'testing':
        return <Badge className="bg-blue-500">جاري الاختبار...</Badge>;
      case 'success':
        return <Badge className="bg-green-500">نجح</Badge>;
      case 'error':
        return <Badge variant="destructive">فشل</Badge>;
    }
  };

  const successfulTests = tests.filter(test => test.status === 'success').length;
  const totalTests = tests.length;

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-blue-500" />
          اختبار اتصال API
        </CardTitle>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            اختبر الاتصال مع خادم الباك إند الخاص بصديقك
          </p>
          <Button onClick={testAllEndpoints} disabled={overallStatus === 'testing'}>
            {overallStatus === 'testing' ? 'جاري الاختبار...' : 'اختبر جميع النقاط'}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Overall Status */}
        {overallStatus === 'complete' && (
          <Card className={`border-2 ${successfulTests === totalTests ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                {successfulTests === totalTests ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600" />
                )}
                <div>
                  <h3 className="font-semibold">
                    {successfulTests === totalTests 
                      ? '🎉 ممتاز! جميع الاتصالات تعمل بشكل صحيح' 
                      : `⚠️ ${successfulTests}/${totalTests} من الاتصالات تعمل`
                    }
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {successfulTests === totalTests 
                      ? 'يمكنك الآن إنشاء العوائل الحقيقية وستحفظ في قاعدة البيانات!'
                      : 'بعض نقاط الاتصال لا تعمل. تحقق من إعدادات الخادم.'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Individual Test Results */}
        <div className="grid gap-3">
          {tests.map((test, index) => (
            <Card key={test.endpoint} className="border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(test.status)}
                    <div>
                      <h4 className="font-medium">{test.endpoint}</h4>
                      <p className="text-sm text-muted-foreground">
                        {test.endpoint === '/kinship' && 'بيانات صلات القرابة'}
                        {test.endpoint === '/family' && 'بيانات العوائل'}  
                        {test.endpoint === '/family-member' && 'بيانات أعضاء العوائل'}
                        {test.endpoint === '/department' && 'بيانات الأقسام'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {test.duration && (
                      <span className="text-xs text-muted-foreground">
                        {test.duration}ms
                      </span>
                    )}
                    {getStatusBadge(test.status)}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => testEndpoint(test.endpoint, index)}
                      disabled={test.status === 'testing'}
                    >
                      اختبر
                    </Button>
                  </div>
                </div>
                
                {/* Success Details */}
                {test.status === 'success' && test.response && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                    <h5 className="text-sm font-medium text-green-800 mb-2">✅ نجح الاتصال!</h5>
                    <div className="text-xs text-green-700">
                      <p>عدد العناصر: {Array.isArray(test.response) ? test.response.length : 'كائن واحد'}</p>
                      {Array.isArray(test.response) && test.response.length > 0 && (
                        <p className="mt-1">
                          مثال على البيانات: {JSON.stringify(test.response[0]).substring(0, 100)}...
                        </p>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Error Details */}
                {test.status === 'error' && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                    <h5 className="text-sm font-medium text-red-800 mb-2">❌ فشل الاتصال</h5>
                    <p className="text-xs text-red-700">{test.error}</p>
                    
                    {/* Common Error Solutions */}
                    <div className="mt-2 text-xs text-red-600">
                      <p className="font-medium">الحلول المقترحة:</p>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        {test.error?.includes('NETWORK_ERROR') && (
                          <>
                            <li>تأكد من تشغيل خادم الباك إند</li>
                            <li>تحقق من عنوان IP: 192.168.0.100</li>
                            <li>تأكد من رقم المنفذ: 3000</li>
                          </>
                        )}
                        {test.error?.includes('CORS') && (
                          <li>اطلب من صديقك تفعيل CORS للمنفذ 3000</li>
                        )}
                        {test.error?.includes('404') && (
                          <li>تحقق من وجود المسار {test.endpoint} في الباك إند</li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Current API URL */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <h4 className="font-medium text-blue-800 mb-2">إعدادات الاتصال الحالية:</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <p><strong>عنوان API:</strong> {process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'}</p>
              <p><strong>مصدر الطلب:</strong> {typeof window !== 'undefined' ? window.location.origin : 'localhost:3000'}</p>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}