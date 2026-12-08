'use client';

import { useEffect, useState } from 'react';
import { FaUser } from 'react-icons/fa';

interface CommentItem {
  id: number;
  author_name: string;
  comment_text: string;
}

export default function CommentBox({ campaignId = 'general' }: { campaignId?: string }) {
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    fetch(`/api/comments?campaignId=${encodeURIComponent(campaignId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.comments)) {
          setComments(data.comments);
        }
      })
      .catch(() => null);
  }, [campaignId]);

  const handlePost = async () => {
    const trimmed = commentText.trim();
    if (!trimmed || posting) return;
    setPosting(true);
    try {
      const authorName =
        typeof window !== 'undefined'
          ? localStorage.getItem('userName') || 'Supporter'
          : 'Supporter';
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId, authorName, commentText: trimmed }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.comment) {
          setComments((prev) => [data.comment, ...prev]);
        }
        setCommentText('');
      }
    } catch {
      // Ignore if offline
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 py-4">
      <div className="w-full sm:w-2/3 bg-white rounded-2xl shadow-md p-4 mt-6">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">
          Comment ({comments.length})
        </h2>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shadow-inner">
            <FaUser className="text-gray-600 text-lg" />
          </div>

          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handlePost();
            }}
            placeholder="Share your well wishes here"
            className="flex-1 bg-gray-100 text-gray-700 rounded-lg px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="button"
            onClick={handlePost}
            disabled={posting}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2 rounded-full w-full sm:w-auto cursor-pointer disabled:opacity-60"
          >
            POST
          </button>
        </div>

        {comments.length > 0 && (
          <div className="mt-4 space-y-2 border-t pt-3">
            {comments.map((c) => (
              <div key={c.id} className="text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-2">
                <span className="font-semibold text-gray-900 mr-2">{c.author_name}:</span>
                <span>{c.comment_text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
