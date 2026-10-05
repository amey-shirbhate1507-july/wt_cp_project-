'use client';

import React, { useState, useEffect } from 'react';
import Appbar from '../components/screens/Appbar';
import Footer from '../components/Footer';
import { CATEGORIES } from '@/app/data/mockIssues';

export default function IssuesPage() {
  const [activeCategory, setActiveCategory] = useState("ALL ISSUES");
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: CATEGORIES[1], // default to first real category
    author: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch issues
  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const res = await fetch('/api/issues');
      if (res.ok) {
        const data = await res.json();
        setIssues(data);
      }
    } catch (error) {
      console.error("Failed to fetch issues", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRaiseIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        // Refresh issues and close modal
        await fetchIssues();
        setIsModalOpen(false);
        setFormData({ title: '', description: '', category: CATEGORIES[1], author: '' });
      } else {
        alert("Failed to raise issue. Please try again.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredIssues = activeCategory === "ALL ISSUES" 
    ? issues 
    : issues.filter(issue => issue.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f2f1f9] flex flex-col relative">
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
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2 text-xs md:text-sm font-bold bg-indigo-900 text-white border border-indigo-900 hover:bg-indigo-800 transition-all shadow-sm rounded"
            >
              + RAISE ISSUE
            </button>
          </div>
        </section>

        {/* Issues Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {loading ? (
            <div className="text-center py-20 text-gray-500 font-medium">Loading issues...</div>
          ) : (
            <>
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
                          <p className="text-xs text-gray-500">
                            {issue.created_at ? new Date(issue.created_at).toLocaleDateString() : 'Just now'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-gray-600 hover:text-green-600 transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                          </svg>
                          <span className="font-bold">{issue.upvotes || 0}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          <span className="font-bold">{issue.comments || 0}</span>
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
            </>
          )}
        </section>
      </main>

      <Footer />

      {/* Modal for Raising Issue */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-xl font-bold text-indigo-900">Raise a New Issue</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleRaiseIssue} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all text-gray-900"
                  placeholder="e.g. Rahul Verma"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Issue Category</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all text-gray-900"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {CATEGORIES.filter(c => c !== "ALL ISSUES").map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Issue Title</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all text-gray-900"
                  placeholder="Short, descriptive title"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all resize-none text-gray-900"
                  placeholder="Describe the issue in detail..."
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 text-sm font-bold text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Issue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
