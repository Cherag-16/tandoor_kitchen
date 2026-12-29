"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  User,
} from "firebase/auth";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";
import {
  LayoutDashboard,
  Calendar,
  Flame,
  Users,
  UtensilsCrossed,
  Settings,
  LogOut,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Plus,
  Database,
  ShieldAlert,
  ArrowLeft,
  AlertCircle,
  Tag,
  Pencil,
  Trash2,
} from "lucide-react";
import { AdminDashboardSkeleton } from "@/components/common/EditorialSkeletons";
import { allMenuItems } from "@/data/menuData";
import {
  defaultPromotions,
  formatPromoSchedule,
  getSectionDisplayName,
  PromotionItem,
} from "@/data/promotionsData";
import { PromoFormState, PromotionForm } from "@/components/admin/PromotionForm";

type AdminTab = "overview" | "reservations" | "catering" | "private" | "menu" | "promotions" | "settings";

export const AdminDashboard: React.FC = () => {
  const clientReady = isFirebaseClientConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(() => !clientReady);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [overview, setOverview] = useState<{
    stats: Record<string, number>;
    activity: Array<{
      type: string;
      referenceId: string;
      title: string;
      status: string;
      createdAt: string;
    }>;
  } | null>(null);

  const [reservations, setReservations] = useState<Array<Record<string, any>>>([]);
  const [resSearch, setResSearch] = useState("");
  const [resExpFilter, setResExpFilter] = useState("all");

  const [cateringList, setCateringList] = useState<Array<Record<string, any>>>([]);
  const [privateList, setPrivateList] = useState<Array<Record<string, any>>>([]);
  const [menuList, setMenuList] = useState<Array<Record<string, any>>>([]);
  const [menuSource, setMenuSource] = useState<string>("");
  const [promoList, setPromoList] = useState<PromotionItem[]>([]);
  const [promoSource, setPromoSource] = useState<string>("");
  const [editingPromoId, setEditingPromoId] = useState<string | null>(null);
  const [confirmDeletePromoId, setConfirmDeletePromoId] = useState<string | null>(null);
  const [promoForm, setPromoForm] = useState<PromoFormState>({
    title: "",
    subtitle: "",
    description: "",
    badge: "Limited Feature",
    domain: "kitchen",
    offerPrice: "",
    scheduleConfig: {
      startDate: "",
      endDate: "",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      startTime: "",
      endTime: "",
    },
    image: "",
    ctaLabel: "Reserve Dining Table",
    ctaHref: "#reserve",
    terms: "",
    active: true,
    featured: false,
    displayOrder: 5,
  });

  const [newItem, setNewItem] = useState({
    name: "",
    domain: "kitchen",
    category: "appetizers",
    subcategory: "VEG.",
    price: 16,
    description: "",
  });

  const [settingsForm, setSettingsForm] = useState({
    phoneFormatted: "905-582-1253",
    email: "tanduroakville@gmail.com",
    cateringEmail: "tanduroakville@gmail.com",
    hoursDisplay: "Daily: 12:00 PM – 10:00 PM",
    reservationsPaused: false,
    maxOnlinePartySize: 12,
    noticeBanner: "",
  });

  useEffect(() => {
    const auth = getFirebaseClientAuth();
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
    return () => unsub();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      if (!user) throw new Error("Not authenticated");
      const token = await user.getIdToken();
      const res = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
      const rawText = await res.text();
      let json: any = {};
      try {
        json = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error(
          `Server returned non-JSON HTTP ${res.status} from ${url}. Check Vercel Function logs and ensure Node.js 22.x is enabled.`
        );
      }
      if (!res.ok) {
        const err: Error & { status?: number } = new Error(json.error || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return json;
    },
    [user]
  );

  const loadActiveTab = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setApiError(null);
    try {
      if (tab === "overview") {
        const data = await authFetch("/api/admin/overview");
        setOverview(data);
      } else if (tab === "reservations") {
        const params = new URLSearchParams();
        if (resSearch) params.set("search", resSearch);
        if (resExpFilter !== "all") params.set("experience", resExpFilter);
        const data = await authFetch(`/api/admin/reservations?${params.toString()}`);
        setReservations(data.items || []);
      } else if (tab === "catering") {
        const data = await authFetch("/api/admin/catering");
        setCateringList(data.items || []);
      } else if (tab === "private") {
        const data = await authFetch("/api/admin/private-events");
        setPrivateList(data.items || []);
      } else if (tab === "menu") {
        const data = await authFetch("/api/admin/menu");
        setMenuList(data.items || []);
        setMenuSource(data.source || "");
      } else if (tab === "promotions") {
        const data = await authFetch("/api/admin/promotions");
        setPromoList(data.items || []);
        setPromoSource(data.source || "");
      } else if (tab === "settings") {
        const data = await authFetch("/api/admin/settings");
        if (data.settings) setSettingsForm(data.settings);
      }
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  }, [user, tab, resSearch, resExpFilter, authFetch]);

  useEffect(() => {
    if (!user) return;
    const id = requestAnimationFrame(() => {
      void loadActiveTab();
    });
    return () => cancelAnimationFrame(id);
  }, [user, loadActiveTab]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const auth = getFirebaseClientAuth();
    if (!auth) return;
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Invalid sign-in credentials.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const auth = getFirebaseClientAuth();
    if (auth) await signOut(auth);
  };

  const updateReservationStatus = async (referenceId: string, status: string) => {
    try {
      await authFetch("/api/admin/reservations", {
        method: "PATCH",
        body: JSON.stringify({ referenceId, status, sendEmail: true }),
      });
      showToast(`${referenceId} marked ${status}`);
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const updateInquiryStatus = async (
    endpoint: "/api/admin/catering" | "/api/admin/private-events",
    referenceId: string,
    status: string
  ) => {
    try {
      await authFetch(endpoint, {
        method: "PATCH",
        body: JSON.stringify({ referenceId, status }),
      });
      showToast(`${referenceId} updated to ${status}`);
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const handleSeedMenu = async () => {
    try {
      const res = await authFetch("/api/admin/menu", { method: "PUT" });
      showToast(`Seeded ${res.seeded} verified menu items to Firestore`);
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Seed failed");
    }
  };

  const handleToggleMenuField = async (id: string, field: "available" | "featured", val: boolean) => {
    try {
      await authFetch("/api/admin/menu", {
        method: "PATCH",
        body: JSON.stringify({ id, [field]: val }),
      });
      showToast("Menu item updated");
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Update failed — seed catalog to Firestore first if unseeded");
    }
  };

  const handleCreateMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authFetch("/api/admin/menu", {
        method: "POST",
        body: JSON.stringify({
          ...newItem,
          price: Number(newItem.price),
          available: true,
          featured: false,
        }),
      });
      setNewItem({
        name: "",
        domain: "kitchen",
        category: "appetizers",
        subcategory: "VEG.",
        price: 16,
        description: "",
      });
      showToast("Menu item created");
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Create failed");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authFetch("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(settingsForm),
      });
      showToast("Restaurant settings saved");
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to save settings");
    }
  };

  const resetPromoForm = () => {
    setEditingPromoId(null);
    setPromoForm({
      title: "",
      subtitle: "",
      description: "",
      badge: "Limited Feature",
      domain: "kitchen",
      offerPrice: "",
      scheduleConfig: {
        startDate: "",
        endDate: "",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startTime: "",
        endTime: "",
      },
      image: "",
      ctaLabel: "Reserve Dining Table",
      ctaHref: "#reserve",
      terms: "",
      active: true,
      featured: false,
      displayOrder: promoList.length + 1,
    });
  };

  const handleSeedPromotions = async () => {
    try {
      const res = await authFetch("/api/admin/promotions", { method: "PUT" });
      showToast(`Seeded ${res.seeded} verified promotions to Firestore`);
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Seed promotions failed");
    }
  };

  const handleSavePromotion = async (e: React.FormEvent) => {
    e.preventDefault();
    const computedSchedule = formatPromoSchedule(promoForm.scheduleConfig);
    const payload = {
      ...promoForm,
      scheduleText: computedSchedule,
      displayOrder: Number(promoForm.displayOrder),
    };
    try {
      if (editingPromoId) {
        await authFetch("/api/admin/promotions", {
          method: "PATCH",
          body: JSON.stringify({
            id: editingPromoId,
            ...payload,
          }),
        });
        showToast("Promotion updated");
      } else {
        await authFetch("/api/admin/promotions", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast("Promotion published");
      }
      resetPromoForm();
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to save promotion");
    }
  };

  const handleStartEditPromo = (promo: PromotionItem) => {
    setEditingPromoId(promo.id);
    setPromoForm({
      title: promo.title || "",
      subtitle: promo.subtitle || "",
      description: promo.description || "",
      badge: promo.badge ?? "",
      domain: promo.domain === "bar" ? "bar" : "kitchen",
      offerPrice: promo.offerPrice || "",
      scheduleConfig: promo.scheduleConfig || {
        startDate: "",
        endDate: "",
        days: [],
        startTime: "",
        endTime: "",
      },
      image: promo.image || "",
      ctaLabel: promo.ctaLabel || "Reserve Dining Table",
      ctaHref: promo.ctaHref || "#reserve",
      terms: promo.terms || "",
      active: promo.active !== false,
      featured: Boolean(promo.featured),
      displayOrder: promo.displayOrder ?? 1,
    });
  };

  const handleTogglePromoField = async (
    promoId: string,
    field: "active" | "featured",
    value: boolean
  ) => {
    try {
      await authFetch("/api/admin/promotions", {
        method: "PATCH",
        body: JSON.stringify({ id: promoId, [field]: value }),
      });
      showToast(`Promotion ${field} updated`);
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to toggle promotion");
    }
  };

  const handleDeletePromo = async (promoId: string) => {
    if (confirmDeletePromoId !== promoId) {
      setConfirmDeletePromoId(promoId);
      return;
    }
    try {
      await authFetch(`/api/admin/promotions?id=${encodeURIComponent(promoId)}`, {
        method: "DELETE",
      });
      setConfirmDeletePromoId(null);
      if (editingPromoId === promoId) resetPromoForm();
      showToast("Promotion deleted");
      loadActiveTab();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Failed to delete promotion");
    }
  };

  if (!authChecked) {
    return <AdminDashboardSkeleton mode="portal" />;
  }

  if (!clientReady) {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-cream-50 rounded-3xl border border-cream-300 p-8 shadow-luxury space-y-5">
          <div className="flex items-center gap-2 text-terracotta-700 font-semibold text-xs uppercase tracking-luxury">
            <ShieldAlert className="w-4 h-4" />
            <span>Firebase Configuration Required</span>
          </div>
          <h1 className="font-serif text-3xl text-espresso-900">
            Staff Admin Portal
          </h1>
          <p className="text-sm text-espresso-600 leading-relaxed">
            Firebase Authentication and Firestore environment variables are not configured yet. Copy{" "}
            <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">.env.example</code>{" "}
            to <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">.env.local</code>{" "}
            (or add keys in Vercel Environment Variables), populate your{" "}
            <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">NEXT_PUBLIC_FIREBASE_*</code>{" "}
            and server <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">FIREBASE_*</code>{" "}
            credentials, and create an{" "}
            <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">admin_users/{"{uid}"}</code>{" "}
            document with <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">active: true</code>{" "}
            and <code className="px-1.5 py-0.5 rounded bg-cream-200 text-espresso-900 text-xs">role: &quot;owner&quot;</code>.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Public Website
            </Link>
            <Link
              href="/contact"
              className="text-xs uppercase tracking-luxury text-espresso-700 hover:text-terracotta-700 font-semibold"
            >
              Contact Page →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-cream-50 rounded-3xl border border-cream-300 p-8 shadow-luxury">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Site
          </Link>
          <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
            tandùr Staff Portal
          </span>
          <h1 className="font-serif text-3xl text-espresso-900 mb-2">
            Administrator Sign In
          </h1>
          <p className="text-xs text-espresso-600 mb-6">
            Authorized Oakville management accounts only.
          </p>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                Staff Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold disabled:opacity-60"
            >
              {signingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      {/* Header */}
      <header className="bg-espresso-900 text-cream-100 border-b border-spice-500/25 px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-serif text-2xl text-cream-50">
            tandùr <span className="text-xs font-sans uppercase tracking-widest text-spice-400">Admin</span>
          </Link>
          <span className="text-xs text-cream-300 hidden sm:inline">
            Signed in as {user.email}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadActiveTab}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 px-5 py-3 rounded-full bg-espresso-900 text-cream-50 text-xs font-semibold shadow-2xl border border-spice-400 text-center">
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex-1">
        {/* Nav Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-cream-300">
          {[
            { id: "overview", label: "Overview", icon: LayoutDashboard },
            { id: "reservations", label: "Reservations", icon: Calendar },
            { id: "catering", label: "Catering", icon: Flame },
            { id: "private", label: "Group Dining", icon: Users },
            { id: "menu", label: "Menu Catalog", icon: UtensilsCrossed },
            { id: "promotions", label: "Promotions", icon: Tag },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  active
                    ? "bg-terracotta-600 text-white"
                    : "bg-cream-50 text-espresso-700 border border-cream-300 hover:bg-cream-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {apiError && (
          <div className="mb-6 p-5 sm:p-6 rounded-3xl bg-cream-50 border border-terracotta-400/40 shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-terracotta-100 text-terracotta-700 flex items-center justify-center shrink-0 mt-0.5">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div className="space-y-1 text-xs">
                <h2 className="font-serif text-lg text-espresso-900 font-medium leading-snug">
                  Unable to Load Admin Data
                </h2>
                <p className="text-espresso-700 leading-relaxed">
                  {apiError}
                  {apiError.toLowerCase().includes("forbidden") && (
                    <>
                      {" "}
                      (Ensure UID <strong>{user.uid}</strong> exists in Firestore{" "}
                      <code>admin_users</code> with <code>active: true</code>.)
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={loadActiveTab}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-[11px] uppercase tracking-luxury font-semibold transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
              <a
                href="/api/health"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso-800 text-[11px] uppercase tracking-luxury font-semibold transition-colors"
              >
                System Health
              </a>
            </div>
          </div>
        )}

        {loading &&
          ((tab === "overview" && !overview) ||
            (tab === "reservations" && reservations.length === 0) ||
            (tab === "catering" && cateringList.length === 0) ||
            (tab === "private" && privateList.length === 0) ||
            (tab === "menu" && menuList.length === 0) ||
            (tab === "promotions" && promoList.length === 0)) && (
            <AdminDashboardSkeleton mode="tab" tab={tab === "promotions" ? "menu" : tab} />
          )}

        {/* OVERVIEW */}
        {tab === "overview" && overview && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              {[
                { label: "Total Enquiries", val: overview.stats.totalEnquiries },
                { label: "Pending Tables", val: overview.stats.pendingReservations },
                { label: "Confirmed Tables", val: overview.stats.confirmedReservations },
                { label: "Catering Leads", val: overview.stats.cateringCount },
                { label: "Group Events", val: overview.stats.privateDiningCount },
                { label: "Active Promos", val: overview.stats.activePromotions ?? defaultPromotions.length },
              ].map((s) => (
                <div key={s.label} className="p-5 rounded-2xl bg-cream-50 border border-cream-300 shadow-sm">
                  <span className="text-[11px] uppercase tracking-wider text-espresso-500 block mb-1">
                    {s.label}
                  </span>
                  <span className="font-serif text-3xl text-espresso-900 font-semibold">
                    {s.val ?? 0}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-cream-50 rounded-3xl border border-cream-300 p-6">
              <h2 className="font-serif text-2xl mb-4">Recent Activity</h2>
              {overview.activity.length === 0 ? (
                <p className="text-xs text-espresso-500">No requests recorded yet.</p>
              ) : (
                <div className="divide-y divide-cream-200">
                  {overview.activity.map((act) => (
                    <div key={act.referenceId} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-mono font-bold text-terracotta-700 mr-2">
                          {act.referenceId}
                        </span>
                        <span className="text-espresso-900 font-medium">{act.title}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-cream-200 text-espresso-800 uppercase text-[10px] font-semibold">
                        {act.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESERVATIONS */}
        {tab === "reservations" && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <input
                type="search"
                value={resSearch}
                onChange={(e) => setResSearch(e.target.value)}
                placeholder="Search guest, phone, email, or ref ID..."
                className="px-4 py-2 rounded-full bg-white border border-cream-300 text-xs w-full sm:w-64"
              />
              <select
                value={resExpFilter}
                onChange={(e) => setResExpFilter(e.target.value)}
                className="px-4 py-2 rounded-full bg-white border border-cream-300 text-xs"
              >
                <option value="all">All Experiences</option>
                <option value="kitchen">Kitchen Dining</option>
                <option value="bar">Bar &amp; Kitchen</option>
              </select>
            </div>

            <div className="space-y-3">
              {reservations.map((r) => (
                <div
                  key={r.referenceId}
                  className="p-5 rounded-2xl bg-cream-50 border border-cream-300 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-terracotta-700">{r.referenceId}</span>
                      <span className="px-2 py-0.5 rounded-full bg-cream-200 uppercase text-[10px] font-semibold">
                        {r.experience}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-spice-200 text-espresso-900 uppercase text-[10px] font-semibold">
                        {r.status}
                      </span>
                    </div>
                    <p className="font-serif text-lg text-espresso-900">
                      {r.name} — {r.partySize} Guests ({r.seatingPreference})
                    </p>
                    <p className="text-espresso-600 break-words">
                      {r.date} at {r.time} • {r.phone} • <span className="break-all">{r.email}</span>
                    </p>
                    {r.specialRequests && (
                      <p className="italic text-espresso-500">Notes: {r.specialRequests}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(r.referenceId, "confirmed")}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(r.referenceId, "declined")}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-amber-600 text-white text-xs font-semibold"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(r.referenceId, "cancelled")}
                      className="px-3.5 py-1.5 rounded-full bg-cream-200 text-espresso-800 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATERING */}
        {tab === "catering" && (
          <div className="space-y-4">
            {cateringList.map((c) => (
              <div key={c.referenceId} className="p-5 rounded-2xl bg-cream-50 border border-cream-300 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-terracotta-700 mr-2">
                      {c.referenceId}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-spice-200 text-[10px] uppercase font-semibold">
                      {c.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["contacted", "confirmed", "completed"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateInquiryStatus("/api/admin/catering", c.referenceId, st)}
                        className="px-3 py-1 rounded-full bg-cream-200 hover:bg-terracotta-600 hover:text-white text-[11px] uppercase font-semibold transition-colors"
                      >
                        Mark {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-espresso-700 space-y-1">
                  <p className="font-serif text-lg text-espresso-900">
                    {c.name} • {c.guestCount} Guests ({c.serviceType})
                  </p>
                  <p>{c.eventType} on {c.eventDate} at {c.eventTime} • {c.venueAddress}</p>
                  <p>{c.phone} • {c.email}</p>
                  {Array.isArray(c.selectedDishes) && c.selectedDishes.length > 0 && (
                    <p className="pt-1">
                      <strong>Dishes:</strong> {c.selectedDishes.join(", ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GROUP DINING */}
        {tab === "private" && (
          <div className="space-y-4">
            {privateList.map((p) => (
              <div key={p.referenceId} className="p-5 rounded-2xl bg-cream-50 border border-cream-300 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono font-bold text-terracotta-700 mr-2">{p.referenceId}</span>
                    <span className="px-2 py-0.5 rounded-full bg-spice-200 uppercase text-[10px] font-semibold">
                      {p.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["contacted", "confirmed", "declined"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateInquiryStatus("/api/admin/private-events", p.referenceId, st)}
                        className="px-3 py-1 rounded-full bg-cream-200 hover:bg-terracotta-600 hover:text-white text-[11px] uppercase font-semibold transition-colors"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="font-serif text-lg text-espresso-900">
                  {p.name} • {p.preferredSpace} ({p.guestCount} Guests)
                </p>
                <p className="text-espresso-600">
                  {p.eventType} • {p.eventDate} at {p.eventTime} • {p.phone} • {p.email}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* MENU MANAGEMENT */}
        {tab === "menu" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-cream-50 border border-cream-300">
              <div>
                <h2 className="font-serif text-2xl">Menu Catalog ({menuList.length} Items)</h2>
                <p className="text-xs text-espresso-600">
                  Current source: <strong>{menuSource || "verified-static"}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={handleSeedMenu}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-espresso-900 text-white text-xs uppercase tracking-luxury font-semibold"
              >
                <Database className="w-3.5 h-3.5" /> Seed All {allMenuItems.length} Verified Items to Firestore
              </button>
            </div>

            <form onSubmit={handleCreateMenuItem} className="p-5 rounded-2xl bg-cream-50 border border-cream-300 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="text-[10px] uppercase font-bold block mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold block mb-1">Domain</label>
                <select
                  value={newItem.domain}
                  onChange={(e) => setNewItem({ ...newItem, domain: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs"
                >
                  <option value="kitchen">Kitchen</option>
                  <option value="bar">Bar</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold block mb-1">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs"
                >
                  <option value="appetizers">Appetizers</option>
                  <option value="mains">Mains</option>
                  <option value="biryanis">Biryanis</option>
                  <option value="breads">Breads</option>
                  <option value="sides">Sides</option>
                  <option value="desserts">Desserts</option>
                  <option value="drinks">Drinks &amp; Shakes</option>
                  <option value="cocktails">Cocktails</option>
                  <option value="mocktails">Mocktails</option>
                  <option value="small-bites">Small Bites</option>
                  <option value="spirits">Spirits</option>
                  <option value="beer-wine">Beer &amp; Wine</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold block mb-1">Price (CAD)</label>
                <input
                  type="number"
                  step="0.5"
                  required
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-xl bg-terracotta-600 text-white text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {menuList.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-cream-50 border border-cream-300 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-serif text-base text-espresso-900 truncate">
                      {item.name} — <strong className="text-terracotta-700">${item.price}</strong>
                    </p>
                    <span className="text-[10px] uppercase text-espresso-500">
                      {item.domain} • {item.category}
                    </span>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleMenuField(item.id, "available", item.available === false)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                        item.available !== false
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.available !== false ? "Available" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleMenuField(item.id, "featured", !item.featured)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                        item.featured ? "bg-spice-300 text-espresso-900" : "bg-cream-200 text-espresso-600"
                      }`}
                    >
                      {item.featured ? "Featured" : "Standard"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROMOTIONS CMS */}
        {tab === "promotions" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-cream-50 border border-cream-300">
              <div>
                <h2 className="font-serif text-2xl">Promotions &amp; Offers ({promoList.length})</h2>
                <p className="text-xs text-espresso-600">
                  Current source: <strong>{promoSource || "verified-defaults"}</strong> • Managed publicly at{" "}
                  <Link href="/promotions" className="underline text-terracotta-700 font-semibold">
                    /promotions
                  </Link>
                </p>
              </div>
              <button
                type="button"
                onClick={handleSeedPromotions}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-espresso-900 text-white text-xs uppercase tracking-luxury font-semibold"
              >
                <Database className="w-3.5 h-3.5" /> Seed {defaultPromotions.length} Default Promotions to Firestore
              </button>
            </div>

            <PromotionForm
              form={promoForm}
              editingPromoId={editingPromoId}
              onChange={setPromoForm}
              onSubmit={handleSavePromotion}
              onCancelEdit={resetPromoForm}
            />

            <div className="space-y-3">
              {promoList.map((promo) => (
                <div
                  key={promo.id}
                  className="p-4 sm:p-5 rounded-2xl bg-cream-50 border border-cream-300 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    {promo.image && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={promo.image}
                        alt=""
                        className="w-16 h-12 rounded-xl object-cover border border-cream-300 shrink-0 bg-cream-200"
                      />
                    )}
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg text-espresso-900 font-medium">
                          {promo.title}
                        </span>
                        {promo.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-cream-200 text-terracotta-700 font-semibold text-[10px]">
                            {promo.badge}
                          </span>
                        )}
                        {promo.offerPrice && (
                          <span className="px-2.5 py-0.5 rounded-full bg-spice-200 text-espresso-900 font-semibold text-[10px]">
                            {promo.offerPrice}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-espresso-900/10 text-espresso-800 uppercase text-[10px] font-semibold">
                          {getSectionDisplayName(promo.domain)}
                        </span>
                        <span className="text-[10px] text-espresso-500">Order #{promo.displayOrder}</span>
                      </div>
                      {promo.scheduleText && (
                        <p className="text-[11px] font-semibold text-terracotta-700">
                          {promo.scheduleText}
                        </p>
                      )}
                      <p className="text-espresso-600 line-clamp-2">{promo.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        handleTogglePromoField(promo.id, "active", promo.active === false)
                      }
                      className={`px-3 py-1.5 rounded-full text-[10px] font-semibold ${
                        promo.active !== false
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {promo.active !== false ? "Active" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleTogglePromoField(promo.id, "featured", !promo.featured)
                      }
                      className={`px-3 py-1.5 rounded-full text-[10px] font-semibold ${
                        promo.featured
                          ? "bg-spice-300 text-espresso-900"
                          : "bg-cream-200 text-espresso-600"
                      }`}
                    >
                      {promo.featured ? "Featured" : "Standard"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStartEditPromo(promo)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-cream-300 hover:border-espresso-500 text-espresso-800 text-[10px] font-semibold"
                    >
                      <Pencil className="w-3 h-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePromo(promo.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-semibold transition-colors ${
                        confirmDeletePromoId === promo.id
                          ? "bg-red-600 text-white"
                          : "bg-red-50 text-red-700 hover:bg-red-100"
                      }`}
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>
                        {confirmDeletePromoId === promo.id ? "Confirm Delete" : "Delete"}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <form onSubmit={handleSaveSettings} className="max-w-xl p-6 sm:p-8 rounded-3xl bg-cream-50 border border-cream-300 space-y-4">
            <h2 className="font-serif text-2xl">Restaurant Settings</h2>
            <div>
              <label className="block text-[11px] uppercase font-semibold mb-1">Phone Display</label>
              <input
                type="text"
                value={settingsForm.phoneFormatted}
                onChange={(e) => setSettingsForm({ ...settingsForm, phoneFormatted: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-semibold mb-1">
                Restaurant Email (Reservations, Catering &amp; Events)
              </label>
              <input
                type="email"
                value={settingsForm.email}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    email: e.target.value,
                    cateringEmail: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase font-semibold mb-1">Max Online Party Size</label>
              <input
                type="number"
                value={settingsForm.maxOnlinePartySize}
                onChange={(e) => setSettingsForm({ ...settingsForm, maxOnlinePartySize: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                checked={settingsForm.reservationsPaused}
                onChange={(e) => setSettingsForm({ ...settingsForm, reservationsPaused: e.target.checked })}
              />
              <span>Pause online reservations temporarily</span>
            </label>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-terracotta-600 text-white text-xs uppercase tracking-luxury font-semibold"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
