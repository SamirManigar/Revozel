'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function AccountCoursesPage() {
  return (
    <div className="rounded-xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-10 text-center">
      <BookOpen className="mx-auto h-8 w-8 text-[#17645F]" />
      <h1 className="mt-3 font-heading text-xl font-bold text-[#244C3B]">Enrolled Courses</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#657367]">
        Course modules, lesson playback, and student progress tracking schema are prepared in Supabase migrations. Enrollments require live authentication.
      </p>
      <Link
        href="/marketplace/courses-learning"
        className="mt-5 inline-block rounded-lg bg-[#17645F] px-4 py-2 text-sm font-semibold text-white"
      >
        Browse Courses
      </Link>
    </div>
  );
}
