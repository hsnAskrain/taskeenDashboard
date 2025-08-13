"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { apiClient } from '@/lib/api-client';
import { AlertTriangle, Trash2, CheckCircle, XCircle } from 'lucide-react';

export function DeleteTester() {
  const [familyId, setFamilyId] = useState('109'); // Default to the problematic ID
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const testDelete = async () => {
    if (!familyId.trim()) {
      setError('Please enter a family ID');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log(`🗑️ Testing DELETE /family/${familyId}...`);
      
      // First, try to get the family to see if it exists
      console.log(`🔍 First checking if family ${familyId} exists...`);
      const family = await apiClient.get(`/family/${familyId}`);
      console.log(`✅ Family ${familyId} exists:`, family);
      
      // Now try to delete it
      console.log(`🗑️ Now attempting to delete family ${familyId}...`);
      const deleteResponse = await apiClient.delete(`/family/${familyId}`);
      console.log(`✅ Delete response:`, deleteResponse);
      
      setResult({
        success: true,
        message: `Family ${familyId} deleted successfully`,
        deleteResponse
      });

    } catch (err: any) {
      console.error(`❌ Delete error for family ${familyId}:`, err);
      
      let errorMessage = 'Unknown error';
      let errorDetails = {};
      
      if (err.response) {
        // HTTP error response
        errorMessage = `${err.response.status} ${err.response.statusText}`;
        errorDetails = {
          status: err.response.status,
          statusText: err.response.statusText,
          data: err.response.data,
          headers: err.response.headers
        };
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      setResult({
        success: false,
        error: errorMessage,
        details: errorDetails,
        fullError: err
      });
    } finally {
      setLoading(false);
    }
  };

  const testGetFamily = async () => {
    if (!familyId.trim()) {
      setError('Please enter a family ID');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log(`🔍 Testing GET /family/${familyId}...`);
      const family = await apiClient.get(`/family/${familyId}`);
      console.log(`✅ Family ${familyId} found:`, family);
      
      setResult({
        success: true,
        message: `Family ${familyId} found`,
        family
      });

    } catch (err: any) {
      console.error(`❌ Get error for family ${familyId}:`, err);
      
      let errorMessage = 'Unknown error';
      if (err.response) {
        errorMessage = `${err.response.status} ${err.response.statusText}`;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      setResult({
        success: false,
        error: errorMessage,
        details: err.response || err
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          Delete API Diagnostic Tool
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Test the problematic DELETE /family/{'{id}'} endpoint
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="familyId">Family ID to Test</Label>
          <Input
            id="familyId"
            value={familyId}
            onChange={(e) => setFamilyId(e.target.value)}
            placeholder="Enter family ID (e.g., 109)"
          />
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={testGetFamily} 
            disabled={loading}
            variant="outline"
            size="sm"
          >
            {loading ? 'Testing...' : 'Test GET Family'}
          </Button>
          <Button 
            onClick={testDelete} 
            disabled={loading}
            variant="destructive"
            size="sm"
          >
            {loading ? 'Testing...' : 'Test DELETE Family'}
          </Button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center gap-2 text-red-800 mb-2">
              <XCircle className="w-4 h-4" />
              <span className="font-medium">Error: {error}</span>
            </div>
          </div>
        )}

        {result && (
          <div className={`p-3 border rounded-md ${
            result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
          }`}>
            <div className={`flex items-center gap-2 mb-2 ${
              result.success ? 'text-green-800' : 'text-red-800'
            }`}>
              {result.success ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <XCircle className="w-4 h-4" />
              )}
              <span className="font-medium">{result.message || 'Result'}</span>
            </div>

            {result.family && (
              <div className="mt-2">
                <div className="text-sm font-medium mb-1">Family Data:</div>
                <pre className="text-xs bg-white p-2 rounded border overflow-auto max-h-40">
                  {JSON.stringify(result.family, null, 2)}
                </pre>
              </div>
            )}

            {result.details && (
              <div className="mt-2">
                <div className="text-sm font-medium mb-1">Error Details:</div>
                <pre className="text-xs bg-white p-2 rounded border overflow-auto max-h-40">
                  {JSON.stringify(result.details, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="text-sm text-blue-800">
            <div className="font-medium mb-2">🔧 Common Backend Delete Issues:</div>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li><strong>Foreign Key Constraints:</strong> Can't delete family with related family members</li>
              <li><strong>Missing Transaction:</strong> Backend isn't handling cascading deletes properly</li>
              <li><strong>Authorization:</strong> Backend requires authentication/permissions</li>
              <li><strong>Database Locks:</strong> Another process is using the record</li>
              <li><strong>Validation Errors:</strong> Backend has business rules preventing deletion</li>
            </ul>
          </div>
        </div>

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
          <div className="text-sm text-amber-800">
            <div className="font-medium mb-2">💡 Ask Your Backend Friend:</div>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Check backend logs for the 500 error details</li>
              <li>Ensure DELETE /family/{'{id}'} handles family members deletion</li>
              <li>Test the endpoint directly in Swagger/Postman</li>
              <li>Verify database constraints and foreign keys</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}