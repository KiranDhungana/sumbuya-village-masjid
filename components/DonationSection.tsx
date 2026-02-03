"use client";

import { useState } from "react";
import { donationDetails } from "@/data/contact";

export default function DonationSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const bankDetails = [
    {
      label: "Bank Name",
      value: donationDetails.bankName,
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      label: "Account Name",
      value: donationDetails.accountName,
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      label: "Sort Code",
      value: donationDetails.sortCode,
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
        </svg>
      ),
      field: "sortCode",
    },
    {
      label: "Account Number",
      value: donationDetails.accountNumber,
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      field: "accountNumber",
    },
    {
      label: "Reference",
      value: donationDetails.reference,
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h10m-7 4h7" />
        </svg>
      ),
      field: "reference",
    },
  ];

  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
          <svg className="h-6 w-6 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-emerald-800 sm:text-2xl">
            Bank Transfer Details
          </h2>
          <p className="mt-1 text-sm text-emerald-600">
            Click any detail to copy to clipboard
          </p>
        </div>
      </div>

      <div className="mb-6 rounded-xl bg-emerald-50/50 p-4">
        <p className="text-sm leading-relaxed text-emerald-800">
          {donationDetails.note}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {bankDetails.map((detail, index) => (
          <div
            key={index}
            onClick={() => detail.field && copyToClipboard(detail.value, detail.field)}
            className={`group flex items-center justify-between rounded-xl border p-4 transition-all ${
              detail.field
                ? "cursor-pointer border-emerald-200 bg-emerald-50/50 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md"
                : "border-emerald-100 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                {detail.icon}
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-600">{detail.label}</p>
                <p
                  className={`mt-1 font-semibold text-emerald-900 ${
                    detail.label === "Sort Code" || detail.label === "Account Number"
                      ? "font-mono"
                      : ""
                  }`}
                >
                  {detail.value}
                </p>
              </div>
            </div>
            {detail.field && (
              <button
                className="ml-4 rounded-lg p-2 text-emerald-600 transition hover:bg-emerald-100"
                aria-label={`Copy ${detail.label}`}
              >
                {copiedField === detail.field ? (
                  <svg className="h-5 w-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-emerald-100/30 p-8">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg className="h-8 w-8 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-emerald-700">
          QR Code Coming Soon
        </p>
        <p className="mt-1 text-xs text-emerald-600">
          Scan to donate directly from your mobile banking app
        </p>
      </div>
    </div>
  );
}
