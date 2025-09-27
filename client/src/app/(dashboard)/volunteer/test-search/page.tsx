"use client";
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';

export default function TestSearchPage() {
  const [debugInfo, setDebugInfo] = useState<string>('No debug info yet');

  const testSearch = () => {
    // This is just for debugging - we'll check console logs
    setDebugInfo('Check browser console for search debug logs');
  };

  return (
    <DashboardLayout userType="volunteer">
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold mb-4">Search Test Page</h1>
          
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h2 className="text-lg font-semibold text-yellow-800 mb-2">Debug Information</h2>
            <p className="text-yellow-700 text-sm">{debugInfo}</p>
            <button 
              onClick={testSearch}
              className="mt-2 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
            >
              Start Debugging
            </button>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-600">
              This page is for testing the search functionality. Try searching for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>dashboard</strong> - Should show Dashboard navigation</li>
              <li><strong>activities</strong> - Should show Field Activities navigation</li>
              <li><strong>data</strong> - Should show Data Collection navigation</li>
              <li><strong>water</strong> - Should show Water Data Collection navigation</li>
              <li><strong>assignments</strong> - Should show My Assignments navigation</li>
              <li><strong>training</strong> - Should show Training Resources navigation</li>
            </ul>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Instructions:</strong>
              </p>
              <ol className="text-blue-700 text-sm mt-2 space-y-1">
                <li>1. Open browser developer tools (F12)</li>
                <li>2. Go to Console tab</li>
                <li>3. Type in the search bar above</li>
                <li>4. Watch for debug logs in console</li>
                <li>5. Check if dropdown appears</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}