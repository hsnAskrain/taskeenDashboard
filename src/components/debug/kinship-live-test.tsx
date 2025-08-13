"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useFamiliesData } from '@/hooks/use-families-data';
import { getKinshipDisplayName } from '@/utils/kinship-mapper';
import { AlertCircle, CheckCircle, XCircle, Eye } from 'lucide-react';

export function KinshipLiveTest() {
  const { kinships, loading } = useFamiliesData();
  const [testResults, setTestResults] = useState<any[]>([]);
  const [showRawData, setShowRawData] = useState(false);

  useEffect(() => {
    if (kinships && kinships.length > 0) {
      // Test each kinship through our mapper
      const results = kinships.map((kinship, index) => {
        const displayName = getKinshipDisplayName(kinship);
        const allFields = Object.keys(kinship);
        const stringFields = allFields.filter(key => typeof kinship[key] === 'string');
        
        return {
          index,
          kinship,
          displayName,
          allFields,
          stringFields,
          stringValues: stringFields.map(key => ({ key, value: kinship[key] })),
          isArabic: /[\u0600-\u06FF\u0750-\u077F]/.test(displayName),
          isWeirdName: displayName.includes('kinship') && displayName.match(/\d+/)
        };
      });
      
      setTestResults(results);
    }
  }, [kinships]);

  const getStatusIcon = (result: any) => {
    if (result.isArabic) {
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    } else if (result.isWeirdName) {
      return <XCircle className="w-4 h-4 text-red-500" />;
    } else {
      return <AlertCircle className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusText = (result: any) => {
    if (result.isArabic) {
      return 'Arabic name found ✅';
    } else if (result.isWeirdName) {
      return 'Weird name detected ❌';
    } else {
      return 'Non-Arabic name ⚠️';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-purple-500" />
          Live Kinship Display Test
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          This shows exactly what names will appear in your dropdown
        </p>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowRawData(!showRawData)}
          >
            {showRawData ? 'Hide' : 'Show'} Raw Backend Data
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {loading && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-center gap-2 text-blue-800">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
              <span>Loading kinships from backend...</span>
            </div>
          </div>
        )}

        {!loading && kinships && kinships.length === 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center gap-2 text-red-800">
              <XCircle className="w-4 h-4" />
              <span className="font-medium">No kinships found!</span>
            </div>
            <p className="text-red-700 mt-1">
              Your backend API returned an empty array or failed to load kinships.
            </p>
          </div>
        )}

        {testResults.length > 0 && (
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-200 rounded-md">
              <div className="flex items-center gap-2 text-green-800 mb-2">
                <CheckCircle className="w-4 h-4" />
                <span className="font-medium">
                  Loaded {testResults.length} kinships from backend
                </span>
              </div>
              
              <div className="text-sm text-green-700">
                <div>✅ Arabic names: {testResults.filter(r => r.isArabic).length}</div>
                <div>❌ Weird names: {testResults.filter(r => r.isWeirdName).length}</div>
                <div>⚠️ Other names: {testResults.filter(r => !r.isArabic && !r.isWeirdName).length}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-gray-800">Dropdown Options Preview:</h3>
              {testResults.map((result, index) => (
                <div key={index} className="p-3 border rounded-md bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(result)}
                      <span className="font-medium">
                        Option {index + 1}: "{result.displayName}"
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {getStatusText(result)}
                    </span>
                  </div>

                  {result.isWeirdName && (
                    <div className="p-2 bg-red-50 border border-red-200 rounded text-sm">
                      <div className="font-medium text-red-800 mb-1">🚨 Problem Detected!</div>
                      <p className="text-red-700">
                        This is showing a weird name instead of Arabic text. 
                        Backend ID: {result.kinship.id}
                      </p>
                    </div>
                  )}

                  {showRawData && (
                    <div className="mt-2 p-2 bg-gray-50 border rounded text-xs">
                      <div className="font-medium mb-1">Raw backend object:</div>
                      <pre className="whitespace-pre-wrap text-gray-600">
                        {JSON.stringify(result.kinship, null, 2)}
                      </pre>
                      
                      <div className="mt-2">
                        <div className="font-medium mb-1">String fields found:</div>
                        {result.stringValues.map((sv: any, i: number) => (
                          <div key={i} className="ml-2">
                            <span className="font-mono text-blue-600">{sv.key}:</span> "{sv.value}"
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="text-sm text-blue-800">
            <div className="font-medium mb-1">Expected Arabic Names:</div>
            <div className="text-xs">
              You should see names like: زوجة, ابن, بنت, اخ, اخت, والد, والدة, etc.
            </div>
            <div className="text-xs mt-2">
              If you see "kinship41" or similar, the backend field structure is different than expected.
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}