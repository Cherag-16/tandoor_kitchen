"use client";

import React, { useId, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Clock,
  ImagePlus,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import {
  formatPromoSchedule,
  PROMO_BADGE_OPTIONS,
  PromoScheduleConfig,
  WEEKDAY_ORDER,
} from "@/data/promotionsData";

export interface PromoFormState {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  domain: "kitchen" | "bar" | "both";
  offerPrice: string;
  scheduleConfig: PromoScheduleConfig;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  terms: string;
  active: boolean;
  featured: boolean;
  displayOrder: number;
}

interface PromotionFormProps {
  form: PromoFormState;
  editingPromoId: string | null;
  onChange: React.Dispatch<React.SetStateAction<PromoFormState>>;
  onSubmit: (e: React.FormEvent) => Promise<void> | void;
  onCancelEdit: () => void;
}

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB raw guard before compression
const TARGET_DATA_URL_CHARS = 280_000;

async function decodeImageDimensions(file: File): Promise<{
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  cleanup: () => void;
}> {
  if (typeof createImageBitmap === "function") {
    const bitmap = await createImageBitmap(file);
    return {
      width: bitmap.width,
      height: bitmap.height,
      draw: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
      cleanup: () => bitmap.close(),
    };
  }

  const objectUrl = URL.createObjectURL(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Could not decode the selected image file."));
    el.src = objectUrl;
  });

  return {
    width: img.naturalWidth,
    height: img.naturalHeight,
    draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
    cleanup: () => URL.revokeObjectURL(objectUrl),
  };
}

async function compressPromotionPhoto(file: File): Promise<{
  dataUrl: string;
  width: number;
  height: number;
  sizeKb: number;
}> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, WebP, or AVIF).");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Please choose a photo smaller than 15 MB.");
  }

  const decoded = await decodeImageDimensions(file);
  try {
    const attempts = [
      { maxDim: 1200, quality: 0.84 },
      { maxDim: 1000, quality: 0.76 },
      { maxDim: 840, quality: 0.68 },
    ];

    let bestDataUrl = "";
    let outW = decoded.width;
    let outH = decoded.height;

    for (const attempt of attempts) {
      const scale = Math.min(1, attempt.maxDim / Math.max(decoded.width, decoded.height));
      outW = Math.max(1, Math.round(decoded.width * scale));
      outH = Math.max(1, Math.round(decoded.height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas image processing is unavailable in this browser.");

      ctx.fillStyle = "#FAF6F0";
      ctx.fillRect(0, 0, outW, outH);
      decoded.draw(ctx, outW, outH);

      let dataUrl = canvas.toDataURL("image/webp", attempt.quality);
      if (!dataUrl.startsWith("data:image/webp")) {
        dataUrl = canvas.toDataURL("image/jpeg", attempt.quality);
      }
      bestDataUrl = dataUrl;
      if (dataUrl.length <= TARGET_DATA_URL_CHARS) break;
    }

    const base64Part = bestDataUrl.split(",")[1] || "";
    const approxBytes = Math.round((base64Part.length * 3) / 4);
    return {
      dataUrl: bestDataUrl,
      width: outW,
      height: outH,
      sizeKb: Math.max(1, Math.round(approxBytes / 1024)),
    };
  } finally {
    decoded.cleanup();
  }
}

export const PromotionForm: React.FC<PromotionFormProps> = ({
  form,
  editingPromoId,
  onChange,
  onSubmit,
  onCancelEdit,
}) => {
  const formId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [photoMeta, setPhotoMeta] = useState<string | null>(null);
  const [rangeFrom, setRangeFrom] = useState<string>("Mon");
  const [rangeTo, setRangeTo] = useState<string>("Fri");

  const selectedDays = form.scheduleConfig.days || [];
  const formattedSchedulePreview = useMemo(
    () => formatPromoSchedule(form.scheduleConfig),
    [form.scheduleConfig]
  );

  const badgeOptions = useMemo(() => {
    if (
      form.badge &&
      !PROMO_BADGE_OPTIONS.some((opt) => opt.value === form.badge)
    ) {
      return [{ label: form.badge, value: form.badge }, ...PROMO_BADGE_OPTIONS];
    }
    return PROMO_BADGE_OPTIONS;
  }, [form.badge]);

  const updateSchedule = (patch: Partial<PromoScheduleConfig>) => {
    onChange((prev) => ({
      ...prev,
      scheduleConfig: {
        ...prev.scheduleConfig,
        ...patch,
      },
    }));
  };

  const applyDayRange = (fromDay: string, toDay: string) => {
    const startIdx = WEEKDAY_ORDER.indexOf(fromDay as (typeof WEEKDAY_ORDER)[number]);
    const endIdx = WEEKDAY_ORDER.indexOf(toDay as (typeof WEEKDAY_ORDER)[number]);
    if (startIdx === -1 || endIdx === -1) return;
    const picked =
      startIdx <= endIdx
        ? WEEKDAY_ORDER.slice(startIdx, endIdx + 1)
        : [...WEEKDAY_ORDER.slice(startIdx), ...WEEKDAY_ORDER.slice(0, endIdx + 1)];
    setRangeFrom(fromDay);
    setRangeTo(toDay);
    updateSchedule({ days: [...picked] });
  };

  const toggleSingleDay = (day: string) => {
    const next = selectedDays.includes(day)
      ? selectedDays.filter((d) => d !== day)
      : WEEKDAY_ORDER.filter((d) => d === day || selectedDays.includes(d));
    updateSchedule({ days: [...next] });
  };

  const handlePhotoFile = async (file: File | undefined | null) => {
    if (!file) return;
    setPhotoError(null);
    setPhotoBusy(true);
    try {
      const processed = await compressPromotionPhoto(file);
      onChange((prev) => ({ ...prev, image: processed.dataUrl }));
      setPhotoMeta(
        `${file.name} (${processed.width}×${processed.height} • ${processed.sizeKb} KB)`
      );
    } catch (err) {
      setPhotoError(
        err instanceof Error ? err.message : "Could not process selected photo."
      );
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handlePhotoFile(file);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    if (!form.image) {
      e.preventDefault();
      setPhotoError("Please upload or drop a promotion photo from your device.");
      fileInputRef.current?.focus();
      return;
    }
    setPhotoError(null);
    void onSubmit(e);
  };

  const normalizedSection = form.domain === "bar" ? "bar" : "kitchen";

  return (
    <form
      onSubmit={handleFormSubmit}
      className="p-5 sm:p-6 rounded-3xl bg-cream-50 border border-cream-300 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-xl text-espresso-900">
          {editingPromoId ? "Edit Promotion" : "Create New Promotion"}
        </h3>
        {editingPromoId && (
          <button
            type="button"
            onClick={() => {
              setPhotoMeta(null);
              setPhotoError(null);
              onCancelEdit();
            }}
            className="text-xs text-terracotta-700 underline font-semibold"
          >
            Cancel Editing
          </button>
        )}
      </div>

      {/* Row 1: Title, Offer Price, Badge Dropdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label
            htmlFor={`${formId}-title`}
            className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
          >
            Offer Title <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-title`}
            name="title"
            type="text"
            required
            placeholder="e.g. Weekend Biryani Feature"
            value={form.title}
            onChange={(e) => onChange({ ...form, title: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-price`}
            className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
          >
            Offer Price / Highlight
          </label>
          <input
            id={`${formId}-price`}
            name="offerPrice"
            type="text"
            placeholder="e.g. Veg $8.99 • Murg $9.99"
            value={form.offerPrice}
            onChange={(e) => onChange({ ...form, offerPrice: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
          />
        </div>

        <div>
          <label
            htmlFor={`${formId}-badge`}
            className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
          >
            Badge Level
          </label>
          <select
            id={`${formId}-badge`}
            name="badge"
            value={form.badge}
            onChange={(e) => onChange({ ...form, badge: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
          >
            {badgeOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 2: Section Dropdown, Subtitle */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label
            htmlFor={`${formId}-section`}
            className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
          >
            Section <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${formId}-section`}
            name="section"
            value={normalizedSection}
            onChange={(e) => {
              const nextSection = e.target.value as "kitchen" | "bar";
              onChange((prev) => ({
                ...prev,
                domain: nextSection,
                ctaHref:
                  !editingPromoId && prev.ctaHref.startsWith("#reserve")
                    ? nextSection === "bar"
                      ? "#reserve-bar"
                      : "#reserve"
                    : prev.ctaHref,
                ctaLabel:
                  !editingPromoId &&
                  (prev.ctaLabel === "Reserve Dining Table" ||
                    prev.ctaLabel === "Reserve at Bar & Kitchen")
                    ? nextSection === "bar"
                      ? "Reserve at Bar & Kitchen"
                      : "Reserve Dining Table"
                    : prev.ctaLabel,
              }));
            }}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 font-medium"
          >
            <option value="kitchen">Tandùr Kitchen</option>
            <option value="bar">Tandùr Bar</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${formId}-subtitle`}
            className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
          >
            Subtitle
          </label>
          <input
            id={`${formId}-subtitle`}
            name="subtitle"
            type="text"
            placeholder="e.g. Subz Dum Biryani & Murg Dum Biryani"
            value={form.subtitle}
            onChange={(e) => onChange({ ...form, subtitle: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
          />
        </div>
      </div>

      {/* Row 3: Structured Schedule & Dates Fieldset */}
      <fieldset className="rounded-2xl border border-cream-300 bg-white/80 p-4 space-y-4">
        <legend className="px-2 text-[10px] uppercase tracking-wider font-bold text-espresso-800 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-terracotta-600" aria-hidden="true" />
          <span>Schedule &amp; Dates</span>
        </legend>

        {/* Day-of-Week Range Picker + Toggles */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-wider font-bold text-espresso-700">
              Weekly Day Range
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: "Mon – Fri", days: ["Mon", "Tue", "Wed", "Thu", "Fri"], from: "Mon", to: "Fri" },
                { label: "Mon – Thu", days: ["Mon", "Tue", "Wed", "Thu"], from: "Mon", to: "Thu" },
                { label: "Fri – Sun", days: ["Fri", "Sat", "Sun"], from: "Fri", to: "Sun" },
                { label: "Daily", days: [...WEEKDAY_ORDER], from: "Mon", to: "Sun" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setRangeFrom(preset.from);
                    setRangeTo(preset.to);
                    updateSchedule({ days: preset.days });
                  }}
                  className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-[10px] font-semibold text-espresso-800 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
              {selectedDays.length > 0 && (
                <button
                  type="button"
                  onClick={() => updateSchedule({ days: [] })}
                  className="px-2.5 py-1 rounded-full bg-red-50 hover:bg-red-100 text-[10px] font-semibold text-red-700"
                >
                  Clear Days
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-5 flex items-center gap-2">
              <label htmlFor={`${formId}-day-from`} className="text-[11px] font-semibold text-espresso-600 shrink-0">
                From
              </label>
              <select
                id={`${formId}-day-from`}
                value={rangeFrom}
                onChange={(e) => applyDayRange(e.target.value, rangeTo)}
                className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-cream-300 text-xs"
              >
                {WEEKDAY_ORDER.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <label htmlFor={`${formId}-day-to`} className="text-[11px] font-semibold text-espresso-600 shrink-0">
                to
              </label>
              <select
                id={`${formId}-day-to`}
                value={rangeTo}
                onChange={(e) => applyDayRange(rangeFrom, e.target.value)}
                className="flex-1 px-2.5 py-2 rounded-xl bg-white border border-cream-300 text-xs"
              >
                {WEEKDAY_ORDER.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => applyDayRange(rangeFrom, rangeTo)}
                className="px-3 py-2 rounded-xl bg-espresso-900 hover:bg-terracotta-600 text-white text-[10px] font-semibold uppercase tracking-wider shrink-0 transition-colors"
              >
                Apply
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-1.5" role="group" aria-label="Toggle active days">
              {WEEKDAY_ORDER.map((day) => {
                const isSelected = selectedDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleSingleDay(day)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                      isSelected
                        ? "bg-terracotta-600 text-white border-terracotta-700 shadow-sm"
                        : "bg-cream-50 text-espresso-700 border-cream-300 hover:border-terracotta-400"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Calendar Start/End Date + Time Start/End Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label
              htmlFor={`${formId}-start-date`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-700"
            >
              Calendar Start Date
            </label>
            <input
              id={`${formId}-start-date`}
              name="startDate"
              type="date"
              value={form.scheduleConfig.startDate || ""}
              onChange={(e) => {
                const startDate = e.target.value;
                const endDate =
                  form.scheduleConfig.endDate && startDate && form.scheduleConfig.endDate < startDate
                    ? startDate
                    : form.scheduleConfig.endDate || "";
                updateSchedule({ startDate, endDate });
              }}
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>

          <div>
            <label
              htmlFor={`${formId}-end-date`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-700"
            >
              Calendar End Date
            </label>
            <input
              id={`${formId}-end-date`}
              name="endDate"
              type="date"
              min={form.scheduleConfig.startDate || undefined}
              value={form.scheduleConfig.endDate || ""}
              onChange={(e) => updateSchedule({ endDate: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>

          <div>
            <label
              htmlFor={`${formId}-start-time`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-700"
            >
              Start Time
            </label>
            <input
              id={`${formId}-start-time`}
              name="startTime"
              type="time"
              value={form.scheduleConfig.startTime || ""}
              onChange={(e) => updateSchedule({ startTime: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>

          <div>
            <label
              htmlFor={`${formId}-end-time`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-700"
            >
              End Time
            </label>
            <input
              id={`${formId}-end-time`}
              name="endTime"
              type="time"
              value={form.scheduleConfig.endTime || ""}
              onChange={(e) => updateSchedule({ endTime: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>
        </div>

        {/* Time Helpers + Computed Schedule Preview */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-cream-200">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateSchedule({ startTime: "15:00", endTime: "18:00" })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-[10px] font-semibold text-espresso-800"
            >
              <Clock className="w-3 h-3 text-terracotta-600" />
              Happy Hour (3–6 PM)
            </button>
            <button
              type="button"
              onClick={() => updateSchedule({ startTime: "12:00", endTime: "22:00" })}
              className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-[10px] font-semibold text-espresso-800"
            >
              All Day (12–10 PM)
            </button>
            {(form.scheduleConfig.startDate || form.scheduleConfig.endDate) && (
              <button
                type="button"
                onClick={() => updateSchedule({ startDate: "", endDate: "" })}
                className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-red-50 border border-cream-300 text-[10px] font-semibold text-espresso-700 hover:text-red-700"
              >
                Clear Dates
              </button>
            )}
            {(form.scheduleConfig.startTime || form.scheduleConfig.endTime) && (
              <button
                type="button"
                onClick={() => updateSchedule({ startTime: "", endTime: "" })}
                className="px-2.5 py-1 rounded-full bg-cream-100 hover:bg-red-50 border border-cream-300 text-[10px] font-semibold text-espresso-700 hover:text-red-700"
              >
                Clear Time
              </button>
            )}
          </div>

          <div className="text-[11px] text-espresso-700">
            <span className="uppercase tracking-wider text-[10px] font-bold text-espresso-500 mr-1.5">
              Preview:
            </span>
            <span className="font-semibold text-terracotta-700">
              {formattedSchedulePreview || "Ongoing • Available anytime"}
            </span>
          </div>
        </div>
      </fieldset>

      {/* Row 4: Drag & Drop / Device Photo Upload + Button CTA & Order */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-6 space-y-2">
          <span className="text-[10px] uppercase tracking-wider font-bold block text-espresso-800">
            Promotion Photo <span aria-hidden="true">*</span>
          </span>

          <div
            onDragEnter={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(false);
            }}
            onDrop={handleDrop}
            className={`rounded-2xl border-2 border-dashed p-4 transition-colors ${
              isDragging
                ? "border-terracotta-600 bg-terracotta-50/70"
                : photoError
                ? "border-red-400 bg-red-50/40"
                : "border-cream-300 bg-white hover:border-terracotta-400"
            }`}
          >
            <input
              ref={fileInputRef}
              id={`${formId}-photo`}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(e) => {
                void handlePhotoFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            {form.image ? (
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative w-full sm:w-40 aspect-[16/10] rounded-xl overflow-hidden bg-cream-200 border border-cream-300 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image}
                    alt={form.title || "Uploaded promotion preview"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
                  <p className="text-xs font-semibold text-espresso-900 truncate">
                    {photoBusy
                      ? "Optimizing image..."
                      : photoMeta || "Current Promotion Photo"}
                  </p>
                  <p className="text-[11px] text-espresso-500">
                    Drag &amp; drop a replacement image here, or choose from your device.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <label
                      htmlFor={`${formId}-photo`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-espresso-900 hover:bg-terracotta-600 text-white text-[11px] font-semibold cursor-pointer transition-colors"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>Replace Photo</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onChange((prev) => ({ ...prev, image: "" }));
                        setPhotoMeta(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-semibold"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <label
                htmlFor={`${formId}-photo`}
                className="flex flex-col items-center justify-center text-center py-5 px-4 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full bg-cream-100 border border-cream-300 text-terracotta-600 flex items-center justify-center mb-2.5">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-espresso-900">
                  {photoBusy
                    ? "Processing and optimizing photo..."
                    : "Drag & drop a photo here, or click to browse"}
                </span>
                <span className="text-[11px] text-espresso-500 mt-1">
                  JPG, PNG, WebP, or AVIF from your computer or phone (auto-resized for web)
                </span>
              </label>
            )}
          </div>

          {photoError && (
            <p role="alert" className="text-[11px] text-red-700 flex items-center gap-1 font-medium">
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>{photoError}</span>
            </p>
          )}
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${formId}-cta-action`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
            >
              Button Action
            </label>
            <select
              id={`${formId}-cta-action`}
              name="ctaHref"
              value={form.ctaHref}
              onChange={(e) => onChange({ ...form, ctaHref: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            >
              <option value="#reserve">Open Kitchen Reservation</option>
              <option value="#reserve-bar">Open Bar Reservation</option>
              <option value="/menu">Link to Kitchen Menu</option>
              <option value="/bar/menu">Link to Bar Menu</option>
              <option value="/group-dining">Link to Group Dining</option>
              <option value="/catering">Link to Catering</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-cta-label`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
            >
              Button Label &amp; Order
            </label>
            <div className="flex gap-2">
              <input
                id={`${formId}-cta-label`}
                name="ctaLabel"
                type="text"
                value={form.ctaLabel}
                onChange={(e) => onChange({ ...form, ctaLabel: e.target.value })}
                placeholder="CTA Label"
                className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
              />
              <input
                id={`${formId}-order`}
                name="displayOrder"
                type="number"
                min={0}
                max={999}
                value={form.displayOrder}
                onChange={(e) =>
                  onChange({ ...form, displayOrder: Number(e.target.value) })
                }
                aria-label="Display Order"
                className="w-16 px-2.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-description`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
            >
              Description <span aria-hidden="true">*</span>
            </label>
            <textarea
              id={`${formId}-description`}
              name="description"
              rows={2}
              required
              value={form.description}
              onChange={(e) => onChange({ ...form, description: e.target.value })}
              placeholder="Describe this offer accurately..."
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={`${formId}-terms`}
              className="text-[10px] uppercase tracking-wider font-bold block mb-1 text-espresso-800"
            >
              Terms / Conditions (Optional)
            </label>
            <textarea
              id={`${formId}-terms`}
              name="terms"
              rows={2}
              value={form.terms}
              onChange={(e) => onChange({ ...form, terms: e.target.value })}
              placeholder="e.g. Valid Monday–Friday during Happy Hour."
              className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-cream-200">
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <label className="inline-flex items-center gap-2 font-medium accent-terracotta-600 cursor-pointer">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => onChange({ ...form, active: e.target.checked })}
            />
            <span>Visible on /promotions</span>
          </label>
          <label className="inline-flex items-center gap-2 font-medium accent-terracotta-600 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => onChange({ ...form, featured: e.target.checked })}
            />
            <span>Featured Highlight</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={photoBusy}
          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold disabled:opacity-60 cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{editingPromoId ? "Save Changes" : "Publish Promotion"}</span>
        </button>
      </div>
    </form>
  );
};
