'use client';

export default function AdminReportsPage() {
  return (
    <div className="space-y-4">
      <h1 className="font-heading text-2xl font-bold text-[#244C3B]">Moderation Reports</h1>
      <div className="rounded-xl border border-[#E0E2D6] bg-[#FFFEFA] p-6 text-sm text-[#657367]">
        No open abuse or copyright reports. Supabase RLS policy gates report review exclusively to admin roles.
      </div>
    </div>
  );
}
