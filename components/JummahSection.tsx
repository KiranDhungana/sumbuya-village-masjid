import { jummahTimes } from "@/data/prayer-times";

export default function JummahSection() {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 shadow-md sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-200">
          <svg className="h-6 w-6 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-amber-900 sm:text-2xl">
            Jummah (Friday) Prayer
          </h2>
          <p className="mt-1 text-xs text-amber-700">
            Weekly congregational prayer with sermon (Khutbah)
          </p>
        </div>
      </div>
      
      <div className="mb-4 rounded-lg bg-amber-100/50 p-3">
        <p className="text-sm text-amber-900">
          <strong>What is Jummah?</strong> Jummah is the special Friday prayer that replaces the regular Dhuhr prayer. It consists of a sermon (Khutbah) followed by congregational prayer. It is obligatory for Muslim men and highly recommended for women.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-amber-200 bg-white p-4">
          <div className="mb-2 flex items-center gap-2">
            <svg className="h-5 w-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <span className="text-sm font-medium text-amber-700">
              First Khutbah
            </span>
          </div>
          <p className="text-lg font-semibold text-amber-900">
            {jummahTimes.firstKhutbah}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-white p-4">
          <div className="mb-2 flex items-center gap-2">
            <svg className="h-5 w-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
            <span className="text-sm font-medium text-amber-700">
              Second Khutbah
            </span>
          </div>
          <p className="text-lg font-semibold text-amber-900">
            {jummahTimes.secondKhutbah}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-white p-4">
          <div className="mb-2 flex items-center gap-2">
            <svg className="h-5 w-5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-amber-700">Salah</span>
          </div>
          <p className="text-lg font-semibold text-amber-900">
            {jummahTimes.salah}
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm text-amber-800">{jummahTimes.note}</p>
    </div>
  );
}
