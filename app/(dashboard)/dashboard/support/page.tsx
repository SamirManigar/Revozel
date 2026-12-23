'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

export default function DashboardSupportPage() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    toast.success('Support request captured locally (demo mode).');
    setSubject('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Help Desk</p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#244C3B]">Seller Support</h1>
        <p className="mt-1 text-sm text-[#657367]">
          Need assistance with storefront setup, payouts, or product moderation?
        </p>
      </div>

      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">Subject</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Custom domain configuration"
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#24352B]">Message</label>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your question or issue..."
            className="mt-1.5 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm focus:border-[#17645F] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#124F4B]"
        >
          <Send className="h-4 w-4" />
          Submit Request
        </button>
      </div>
    </form>
  );
}
