'use client';

import React, { useState } from 'react';
import Appbar from '../components/screens/Appbar';
import Footer from '../components/Footer';
import { mockIssues, CATEGORIES } from '@/app/data/mockIssues';

export default function IssuesPage() {
  const [activeCategory, setActiveCategory] = useState("ALL ISSUES");

  const filteredIssues = activeCategory === "ALL ISSUES" 
    ? mockIssues 
    : mockIssues.filter(issue => issue.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f2f1f9] flex flex-col">
      {/* Spacer for fixed appbar */}
      <div className="pt-20">
        <Appbar />
      </div>

      <main className="flex-grow pb-20">
        {/* Header Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 text-center bg-white shadow-sm border-b border-gray-100">
          <h1 className="text-5xl md:text-6xl font-black text-indigo-900 mb-4 tracking-tight">
            Latest <span className="font-serif italic text-indigo-600 font-light">Issues.</span>
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto font-medium">
            Every issue raised is a small act of rebellion. Browse, vote, comment, or raise your own.
          </p>
        </section>

        {/* Filters Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs md:text-sm font-bold border transition-all shadow-sm ${
                  activeCategory === category
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-50'
                }`}
                style={{ borderRadius: '4px' }}
              >
                {category}
              </button>
            ))}
            <button className="px-5 py-2 text-xs md:text-sm font-bold bg-indigo-900 text-white border border-indigo-900 hover:bg-indigo-800 transition-all shadow-sm rounded">
              + RAISE ISSUE
            </button>
          </div>
        </section>

        {/* Issues Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredIssues.map((issue) => (
              <div 
                key={issue.id} 
                className="break-inside-avoid bg-white border border-indigo-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                {/* Status Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-200">
                  {issue.votesProgress && (
                    <div 
                      className="h-full bg-indigo-500" 
                      style={{ width: `${(issue.votesProgress.current / issue.votesProgress.target) * 100}%` }}
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-4 mt-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {issue.category}
                  </span>
                  
                  {issue.votesProgress && (
                    <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                      {issue.votesProgress.current}/{issue.votesProgress.target}
                    </span>
                  )}

                  {issue.status && (
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded ml-auto">
                      {issue.status}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
                  {issue.title}
                </h2>

                <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                  {issue.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-300/50">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shadow-inner">
                      {issue.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{issue.author}</p>
                      <p className="text-xs text-gray-500">{issue.timeAgo}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-green-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      <span className="font-bold">{issue.upvotes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span className="font-bold">{issue.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredIssues.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900">No issues found</h3>
              <p className="mt-1">Be the first to raise an issue in this category.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
