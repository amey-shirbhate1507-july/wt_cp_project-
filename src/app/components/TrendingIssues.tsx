'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function TrendingIssues() {
  const [trendingIssues, setTrendingIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIssues() {
      try {
        const res = await fetch('/api/issues');
        if (res.ok) {
          const data = await res.json();
          // Sort by upvotes (if needed) or just take top 3
          const sorted = data.sort((a: any, b: any) => b.upvotes - a.upvotes).slice(0, 3);
          setTrendingIssues(sorted);
        }
      } catch (error) {
        console.error("Failed to fetch trending issues", error);
      } finally {
        setLoading(false);
      }
    }
    fetchIssues();
  }, []);

  if (loading) {
    return <div className="py-20 text-center">Loading trending issues...</div>;
  }

  return (
    <section className="pt-16 pb-4 bg-[#f2f1f9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 relative flex flex-col items-center">
          <div className="w-full">
            <h2 className="text-3xl sm:text-4xl font-bold text-indigo-800 mb-2">
              Trending Issues
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real problems raised by the community. See what people are talking about and lend your voice.
            </p>
          </div>
          <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2">
            <Link 
              href="/issues"
              className="inline-flex items-center px-4 py-2 border border-indigo-600 text-indigo-600 font-medium rounded-md hover:bg-indigo-50 transition-colors"
            >
              View All Issues &rarr;
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingIssues.map((issue) => (
            <div 
              key={issue.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 uppercase tracking-wider">
                  <svg className="-ml-0.5 mr-1.5 h-3 w-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {issue.category}
                </span>
                {issue.status && (
                  <span className="text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-md font-medium">
                    {issue.status}
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                {issue.title}
              </h3>
              
              <p className="text-gray-600 mb-6 flex-grow line-clamp-3 text-sm">
                {issue.description}
              </p>
              
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                    {issue.author.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-gray-900">{issue.author}</span>
                    <span className="text-xs text-gray-500">
                      {issue.created_at ? new Date(issue.created_at).toLocaleDateString() : issue.timeAgo || 'Just now'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 text-gray-500">
                  <button suppressHydrationWarning className="flex items-center space-x-1 hover:text-indigo-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span className="text-sm font-medium">{issue.upvotes}</span>
                  </button>
                  <button suppressHydrationWarning className="flex items-center space-x-1 hover:text-indigo-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-sm font-medium">{issue.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link 
            href="/issues"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors w-full justify-center"
          >
            View All Issues
          </Link>
        </div>
      </div>
    </section>
  );
}
