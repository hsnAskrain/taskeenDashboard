"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { apiClient } from '@/lib/api-client';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export function KinshipDebugger() {
  const [kinships, setKinships] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rawResponse, setRawResponse] = useState<string>('');

  const testKinshipAPI = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Testing kinship API directly...');
      const response = await apiClient.get('/kinship');
      
      console.log('📡 Raw kinship response:', response);
      setRawResponse(JSON.stringify(response, null, 2));
      
      if (Array.isArray(response)) {
        setKinships(response);
        console.log(`✅ Got ${response.length} kinships from API`);
      } else {
        setKinships([]);
        console.log('⚠️ Response is not an array:', typeof response);
      }
      
    } catch (err: any) {
      console.error('❌ Kinship API error:', err);
      setError(err.message || 'Failed to fetch kinships');
      setKinships([]);
      setRawResponse('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-blue-500" />
          Kinship API Debugger
        </CardTitle>
        <Button onClick={testKinshipAPI} disabled={loading}>
          {loading ? 'Testing...' : 'Test Kinship API'}
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center gap-2 text-red-800">
              <XCircle className="w-4 h-4" />
              <span className="font-medium">Error:</span>
            </div>
            <p className="text-red-700 mt-1">{error}</p>
          </div>
        )}
        
        {kinships.length > 0 && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center gap-2 text-green-800 mb-2">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">Success! Got {kinships.length} kinships</span>
            </div>
            
            <div className="space-y-2">
              {kinships.map((kinship, index) => (
                <div key={index} className="p-2 bg-white border rounded text-sm">
                  <div className="font-medium text-gray-800">Kinship #{index + 1}:</div>
                  <div className="mt-1 font-mono text-xs text-gray-600 whitespace-pre-wrap">
                    {JSON.stringify(kinship, null, 2)}
                  </div>
                  
                  {/* Show all string fields */}
                  <div className="mt-2 text-xs">
                    <span className="font-medium">String fields: </span>
                    {Object.keys(kinship)
                      .filter(key => typeof kinship[key] === 'string')
                      .map(key => (
                        <span key={key} className="inline-block mr-2 px-1 bg-blue-100 text-blue-800 rounded">
                          {key}: "{kinship[key]}"
                        </span>
                      ))
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {rawResponse && (
          <div className="p-3 bg-gray-50 border rounded-md">
            <div className="font-medium text-gray-800 mb-2">Raw API Response:</div>
            <pre className="text-xs text-gray-600 whitespace-pre-wrap overflow-auto max-h-60">
              {rawResponse}
            </pre>
          </div>
        )}
        
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="text-sm text-blue-800">
            <div className="font-medium mb-1">What this tool does:</div>
            <ul className="list-disc list-inside space-y-1">
              <li>Calls your backend API directly: <code>/kinship</code></li>
              <li>Shows the exact JSON structure returned</li>
              <li>Identifies all string fields that could contain names</li>
              <li>Helps us fix the dropdown field mapping</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}