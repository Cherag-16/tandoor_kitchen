import React from "react";

export const KitchenPageSkeleton: React.FC<{ variant?: "kitchen" | "bar" }> = ({
  variant = "kitchen",
}) => {
  const isBar = variant === "bar";
  return (
    <div
      className={`min-h-screen flex flex-col ${
        isBar ? "bg-bar-obsidian text-bar-parchment" : "bg-cream-100 text-espresso-900"
      }`}
    >
      <p role="status" className="sr-only">
        Loading tandùr Kitchen &amp; Bar experience...
      </p>

      {/* Topbar Skeleton */}
      <div
        className={`h-16 border-b px-4 sm:px-8 flex items-center justify-between tandur-skeleton ${
          isBar
            ? "tandur-skeleton-bar border-bar-brass/20 bg-bar-obsidian"
            : "border-cream-300 bg-cream-50"
        }`}
        aria-busy="true"
        aria-hidden="true"
        inert
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="sk-media w-9 h-10 rounded-lg" />
            <div className="space-y-1.5">
              <div className="sk-bar h-4 w-20 rounded-full" />
              <div className="sk-bar h-2 w-24 rounded-full" />
            </div>
          </div>
          <div className="hidden md:block sk-chip h-8 w-44 rounded-full" />
          <div className="flex items-center gap-3">
            <div className="sk-chip h-8 w-24 rounded-full" />
            <div className="lg:hidden sk-chip h-9 w-9 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Hero + Grid Skeleton */}
      <main
        className={`flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-16 tandur-skeleton ${
          isBar ? "tandur-skeleton-bar" : ""
        }`}
        aria-busy="true"
        aria-hidden="true"
        inert
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="sk-chip h-6 w-52 rounded-full" />
            <div className="sk-bar h-12 sm:h-14 w-4/5 rounded-2xl" />
            <div className="sk-bar h-12 sm:h-14 w-3/5 rounded-2xl" />
            <div className="space-y-2 pt-2">
              <div className="sk-bar h-4 w-full max-w-md rounded-full" />
              <div className="sk-bar h-4 w-5/6 max-w-sm rounded-full" />
            </div>
            <div className="flex gap-3 pt-4">
              <div className="sk-chip h-11 w-40 rounded-full" />
              <div className="sk-chip h-11 w-40 rounded-full" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`sk-media w-full max-w-md mx-auto aspect-[3/4] rounded-t-full rounded-b-3xl border ${
                isBar ? "border-bar-brass/25" : "border-cream-300"
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`rounded-3xl border overflow-hidden ${
                isBar
                  ? "bg-bar-espresso border-bar-brass/20"
                  : "bg-cream-50 border-cream-300"
              }`}
            >
              <div className="sk-media w-full aspect-[16/10]" />
              <div className="p-5 space-y-3">
                <div className="sk-bar h-5 w-2/3 rounded-full" />
                <div className="sk-bar h-3.5 w-full rounded-full" />
                <div className="sk-bar h-3.5 w-4/5 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export const MenuRouteSkeleton: React.FC<{ variant?: "kitchen" | "bar" }> = ({
  variant = "kitchen",
}) => {
  const isBar = variant === "bar";
  return (
    <div
      className={`min-h-screen flex flex-col ${
        isBar ? "bg-bar-obsidian text-bar-parchment" : "bg-cream-100 text-espresso-900"
      }`}
    >
      <p role="status" className="sr-only">
        Loading {isBar ? "Bar & Lounge" : "Kitchen"} menu...
      </p>

      <div
        className={`h-16 border-b ${
          isBar ? "border-bar-brass/20 bg-bar-obsidian" : "border-cream-300 bg-cream-50"
        }`}
        aria-hidden="true"
      />

      <main
        className={`flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-16 tandur-skeleton ${
          isBar ? "tandur-skeleton-bar" : ""
        }`}
        aria-busy="true"
        aria-hidden="true"
        inert
      >
        <div className="max-w-2xl space-y-3 mb-8">
          <div className="sk-chip h-4 w-44 rounded-full" />
          <div className="sk-bar h-11 w-3/4 rounded-2xl" />
          <div className="sk-bar h-4 w-full max-w-lg rounded-full" />
        </div>

        {/* Sticky Filter Bar Placeholder */}
        <div
          className={`rounded-2xl border p-4 mb-8 space-y-3 ${
            isBar
              ? "bg-bar-espresso border-bar-brass/20"
              : "bg-cream-50 border-cream-300"
          }`}
        >
          <div className="flex flex-wrap gap-2">
            {[110, 96, 120, 88, 108, 92].map((w, i) => (
              <div key={i} className="sk-chip h-8 rounded-full" style={{ width: `${w}px` }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {[84, 96, 82, 105].map((w, i) => (
              <div key={i} className="sk-chip h-6 rounded-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className={`rounded-2xl border overflow-hidden ${
                isBar
                  ? "bg-bar-espresso border-bar-brass/20"
                  : "bg-cream-50 border-cream-300"
              }`}
            >
              <div className="sk-media w-full aspect-[16/10]" />
              <div className="p-5 space-y-2.5">
                <div className="flex justify-between items-center gap-3">
                  <div className="sk-bar h-5 w-3/5 rounded-full" />
                  <div className="sk-bar h-5 w-14 rounded-full" />
                </div>
                <div className="sk-bar h-3.5 w-full rounded-full" />
                <div className="sk-bar h-3.5 w-4/5 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export const AdminDashboardSkeleton: React.FC<{
  mode?: "portal" | "tab";
  tab?: string;
}> = ({ mode = "portal", tab = "overview" }) => {
  const skeletonContent = (
    <div
      className="tandur-skeleton space-y-6"
      aria-busy="true"
      aria-hidden="true"
      inert
    >
      {tab === "overview" && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-cream-50 border border-cream-300 shadow-sm space-y-3"
            >
              <div className="sk-bar h-3 w-24 rounded-full" />
              <div className="sk-bar h-8 w-14 rounded-xl" />
            </div>
          ))}
        </div>
      )}

      <div className="bg-cream-50 rounded-3xl border border-cream-300 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-cream-200">
          <div className="sk-bar h-6 w-48 rounded-full" />
          <div className="sk-chip h-8 w-32 rounded-full" />
        </div>
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="p-4 rounded-2xl bg-cream-100/70 border border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <div className="sk-chip h-4 w-24 rounded-full" />
                <div className="sk-chip h-4 w-16 rounded-full" />
              </div>
              <div className="sk-bar h-5 w-60 max-w-full rounded-full" />
              <div className="sk-bar h-3.5 w-80 max-w-full rounded-full" />
            </div>
            <div className="flex gap-2">
              <div className="sk-chip h-7 w-20 rounded-full" />
              <div className="sk-chip h-7 w-20 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (mode === "tab") {
    return (
      <div>
        <p role="status" className="sr-only">
          Loading {tab} data...
        </p>
        {skeletonContent}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      <p role="status" className="sr-only">
        Loading tandùr staff portal...
      </p>

      <header
        className="bg-espresso-900 border-b border-spice-500/25 px-4 sm:px-8 py-4 flex items-center justify-between gap-4"
        aria-hidden="true"
      >
        <span className="font-serif text-2xl text-cream-50">
          tandùr{" "}
          <span className="text-xs font-sans uppercase tracking-widest text-spice-400">
            Admin
          </span>
        </span>
        <div className="flex items-center gap-3">
          <div className="h-8 w-20 rounded-full bg-white/10" />
          <div className="h-8 w-24 rounded-full bg-terracotta-600/60" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex-1 space-y-6">
        <div
          className="tandur-skeleton flex items-center gap-2 overflow-hidden pb-4 border-b border-cream-300"
          aria-busy="true"
          aria-hidden="true"
          inert
        >
          {[104, 128, 100, 134, 124, 96].map((w, i) => (
            <div
              key={i}
              className="sk-chip h-9 rounded-full shrink-0"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>

        {skeletonContent}
      </div>
    </div>
  );
};
