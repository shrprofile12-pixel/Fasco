"use client";

import React, { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminSettingsPage() {
  const [storeName, setStoreName] = useState("FASCO");
  const [supportEmail, setSupportEmail] = useState("support@fasco.store");
  const [currency, setCurrency] = useState("USD");
  const [lowStockThreshold, setLowStockThreshold] = useState(10);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [autoArchiveOutOfStock, setAutoArchiveOutOfStock] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 text-base">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Store Settings
          </h1>
          <p className="text-sm text-neutral-400 sm:text-base">
            Configure general storefront preferences, currency, and inventory alerts.
          </p>
        </div>

        <Button
          type="submit"
          size="lg"
          className="h-10 w-fit cursor-pointer gap-2 bg-white px-4 text-sm font-semibold text-black hover:bg-neutral-200"
        >
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </Button>
      </div>

      {savedBanner && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Store settings updated successfully.</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* General Store Information */}
        <section
          aria-labelledby="general-settings-heading"
          className="space-y-5 rounded-xl border border-neutral-800/90 bg-[#18181d] p-6 lg:col-span-7"
        >
          <div className="space-y-1">
            <h2
              id="general-settings-heading"
              className="text-xl font-semibold tracking-tight text-white"
            >
              General Information
            </h2>
            <p className="text-sm text-neutral-400">
              Basic brand details used across invoices, admin headers, and emails.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-300">
                Store Name
              </label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="h-10 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 text-sm text-white focus:border-neutral-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-300">
                Support Email
              </label>
              <input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="h-10 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 text-sm text-white focus:border-neutral-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-300">
                Default Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="h-10 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 text-sm text-white focus:border-neutral-600 focus:outline-none"
              >
                <option value="USD">USD ($) — US Dollar</option>
                <option value="EUR">EUR (€) — Euro</option>
                <option value="GBP">GBP (£) — British Pound</option>
                <option value="PKR">PKR (₨) — Pakistani Rupee</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-300">
                Low Stock Threshold
              </label>
              <input
                type="number"
                min={1}
                value={lowStockThreshold}
                onChange={(e) =>
                  setLowStockThreshold(Math.max(1, Number(e.target.value) || 1))
                }
                className="h-10 w-full rounded-lg border border-neutral-800 bg-[#121215] px-3 font-mono text-sm text-white focus:border-neutral-600 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Storefront Controls */}
        <section
          aria-labelledby="storefront-controls-heading"
          className="space-y-5 rounded-xl border border-neutral-800/90 bg-[#18181d] p-6 lg:col-span-5"
        >
          <div className="space-y-1">
            <h2
              id="storefront-controls-heading"
              className="text-xl font-semibold tracking-tight text-white"
            >
              Storefront Controls
            </h2>
            <p className="text-sm text-neutral-400">
              Toggle catalog visibility and checkout availability.
            </p>
          </div>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-neutral-800/80 bg-[#121215] p-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-white">
                  Hide Out-of-Stock Items
                </p>
                <p className="text-xs text-neutral-400">
                  Automatically hide products when stock reaches 0.
                </p>
              </div>
              <input
                type="checkbox"
                checked={autoArchiveOutOfStock}
                onChange={(e) => setAutoArchiveOutOfStock(e.target.checked)}
                className="mt-1 h-4 w-4 accent-amber-400"
              />
            </label>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-neutral-800/80 bg-[#121215] p-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-white">
                  Maintenance Mode
                </p>
                <p className="text-xs text-neutral-400">
                  Temporarily pause public storefront browsing.
                </p>
              </div>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="mt-1 h-4 w-4 accent-amber-400"
              />
            </label>
          </div>
        </section>
      </div>
    </form>
  );
}