'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General question');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please complete name, email, and message.');
      return;
    }
    try {
      const key = 'revozel_demo_contact_messages_v1';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push({
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(key, JSON.stringify(existing));
    } catch {
      // Local demo capture only; ignore storage errors.
    }
    toast.success('Saved locally in demo mode. No email was sent.');
    setMessage('');
  };

  const inputClass =
    'mt-1.5 min-h-11 w-full rounded-lg border border-[#CDD5C9] bg-[#F7F8F5] px-3.5 py-2.5 text-sm text-[#24352B] focus:border-[#17645F] focus:outline-none focus:ring-2 focus:ring-[#17645F]/20';

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 sm:p-8"
    >
      <div className="rounded-xl border border-[#CDD5C9] bg-[#F3EEE8] px-4 py-3 text-xs leading-relaxed text-[#24352B]">
        Demo build: this form saves your message in this browser only. It does not send email
        until a production support inbox is configured.
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#24352B]">
            Name *
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#24352B]">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#24352B]">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputClass}
        >
          <option>General question</option>
          <option>Seller / storefront help</option>
          <option>Buyer / demo order help</option>
          <option>Report a listing</option>
          <option>Partnership</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#24352B]">
          Message *
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          className={`${inputClass} min-h-0`}
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#17645F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#124F4B]"
      >
        Save demo message
      </button>
    </form>
  );
}
