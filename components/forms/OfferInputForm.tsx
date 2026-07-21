"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, DollarSign, FileText, Shield, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  OfferFormSchema,
  DEFAULT_OFFER_VALUES,
  DELIVERABLE_TYPES,
  USAGE_SCOPES,
  COMPENSATION_TYPES,
  PAYMENT_TIMINGS,
  type OfferFormValues,
} from "@/lib/brandalyze/form";
import { EXAMPLES, type BrandalyzeExample } from "@/lib/brandalyze/examples";

function formatOption(v: string): string {
  if (v === "tiktok") return "TikTok";
  if (v === "ugc") return "UGC";
  if (v === "unspecified") return "Not specified";
  return v
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Pill selector matching the profile step's look. */
function PillGroup({
  options,
  value,
  onChange,
}: {
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={[
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              active
                ? "border-[#1B6B6D] bg-[#1B6B6D] text-white"
                : "border-[#D4D0CA] bg-white text-[#2D2D3F] hover:border-[#1B6B6D]/50",
            ].join(" ")}
          >
            {formatOption(opt)}
          </button>
        );
      })}
    </div>
  );
}

const cardClass = "rounded-2xl border border-[#D4D0CA] bg-[#F5F0EB] p-8";
const sectionHeadClass =
  "mb-6 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-[#1A1A2E]";
const iconWrap =
  "flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B6B6D]/10 text-[#1B6B6D]";
const labelClass =
  "text-xs font-medium uppercase tracking-wide text-[#999999]";
const inputClass = "bg-white border-[#D4D0CA] rounded-lg";

interface OfferInputFormProps {
  onSubmitOffer: (offer: OfferFormValues) => void;
  onLoadExample: (example: BrandalyzeExample) => void;
}

export function OfferInputForm({
  onSubmitOffer,
  onLoadExample,
}: OfferInputFormProps) {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OfferFormValues>({
    resolver: zodResolver(OfferFormSchema),
    defaultValues: DEFAULT_OFFER_VALUES,
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "deliverables",
  });

  const compType = watch("compensation_type");
  const usageScope = watch("usage_scope");
  const paymentTiming = watch("payment_timing");
  const isExclusive = watch("is_exclusive");

  return (
    <div className="space-y-6">
      {/* Examples */}
      <div className={cardClass}>
        <div className={sectionHeadClass}>
          <div className={iconWrap}>
            <Sparkles className="h-4 w-4" />
          </div>
          Try an example
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              title={ex.description}
              onClick={() => onLoadExample(ex)}
              className="rounded-full border border-[#1B6B6D]/40 bg-white px-4 py-1.5 text-sm font-medium text-[#1B6B6D] transition-colors hover:bg-[#1B6B6D] hover:text-white"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmitOffer)}
        noValidate
        className="space-y-6"
      >
        {/* Brand */}
        <div className={cardClass}>
          <div className={sectionHeadClass}>
            <div className={iconWrap}>
              <Shield className="h-4 w-4" />
            </div>
            Brand
          </div>
          <div className="space-y-6">
            <div className="space-y-1.5">
              <Label htmlFor="brand_name" className={labelClass}>
                Brand Name
              </Label>
              <Input
                id="brand_name"
                placeholder="e.g. GlowLab"
                className={inputClass}
                {...register("brand_name")}
              />
              {errors.brand_name && (
                <p className="text-xs text-destructive">
                  {errors.brand_name.message}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="brand_url" className={labelClass}>
                  Brand URL{" "}
                  <span className="normal-case font-normal">(optional)</span>
                </Label>
                <Input
                  id="brand_url"
                  placeholder="https://…"
                  className={inputClass}
                  {...register("brand_url")}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="brand_handle" className={labelClass}>
                  Brand Handle{" "}
                  <span className="normal-case font-normal">(optional)</span>
                </Label>
                <Input
                  id="brand_handle"
                  placeholder="@brand"
                  className={inputClass}
                  {...register("brand_handle")}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Compensation + deliverables */}
        <div className={cardClass}>
          <div className={sectionHeadClass}>
            <div className={iconWrap}>
              <DollarSign className="h-4 w-4" />
            </div>
            Compensation
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="compensation_amount" className={labelClass}>
                  Amount (USD)
                </Label>
                <Input
                  id="compensation_amount"
                  type="number"
                  min={0}
                  className={inputClass}
                  {...register("compensation_amount", { valueAsNumber: true })}
                />
                {errors.compensation_amount && (
                  <p className="text-xs text-destructive">
                    {errors.compensation_amount.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label className={labelClass}>Type</Label>
                <PillGroup
                  options={COMPENSATION_TYPES}
                  value={compType}
                  onChange={(v) =>
                    setValue(
                      "compensation_type",
                      v as OfferFormValues["compensation_type"],
                      { shouldValidate: true },
                    )
                  }
                />
              </div>
            </div>

            {/* Deliverables */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className={labelClass}>Deliverables</Label>
                <button
                  type="button"
                  onClick={() => append({ type: "reel", quantity: 1 })}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#1B6B6D] hover:underline"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
              <div className="space-y-2">
                {fields.map((f, i) => (
                  <div key={f.id} className="flex items-center gap-2">
                    <select
                      className="flex-1 rounded-lg border border-[#D4D0CA] bg-white px-3 py-2 text-sm text-[#2D2D3F]"
                      {...register(`deliverables.${i}.type` as const)}
                    >
                      {DELIVERABLE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {formatOption(t)}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="number"
                      min={1}
                      aria-label="Quantity"
                      className={`w-20 ${inputClass}`}
                      {...register(`deliverables.${i}.quantity` as const, {
                        valueAsNumber: true,
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => fields.length > 1 && remove(i)}
                      aria-label="Remove deliverable"
                      disabled={fields.length <= 1}
                      className="rounded-md p-2 text-[#999999] hover:bg-[#D4D0CA]/40 disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              {errors.deliverables && (
                <p className="text-xs text-destructive">
                  {errors.deliverables.message ?? "Check deliverables"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className={cardClass}>
          <div className={sectionHeadClass}>
            <div className={iconWrap}>
              <FileText className="h-4 w-4" />
            </div>
            Terms
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className={labelClass}>Usage Rights</Label>
              <PillGroup
                options={USAGE_SCOPES}
                value={usageScope}
                onChange={(v) =>
                  setValue("usage_scope", v as OfferFormValues["usage_scope"], {
                    shouldValidate: true,
                  })
                }
              />
              {usageScope !== "unspecified" && usageScope !== "none" && (
                <div className="max-w-xs space-y-1.5 pt-2">
                  <Label htmlFor="usage_duration_months" className={labelClass}>
                    Usage Duration (months)
                  </Label>
                  <Input
                    id="usage_duration_months"
                    type="number"
                    min={0}
                    className={inputClass}
                    {...register("usage_duration_months", {
                      setValueAs: (v) =>
                        v === "" || v == null ? undefined : Number(v),
                    })}
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-[#2D2D3F]">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[#1B6B6D]"
                  {...register("is_exclusive")}
                />
                Requires exclusivity
              </label>
              {isExclusive && (
                <div className="max-w-xs space-y-1.5">
                  <Label
                    htmlFor="exclusivity_duration_months"
                    className={labelClass}
                  >
                    Exclusivity Duration (months)
                  </Label>
                  <Input
                    id="exclusivity_duration_months"
                    type="number"
                    min={0}
                    className={inputClass}
                    {...register("exclusivity_duration_months", {
                      setValueAs: (v) =>
                        v === "" || v == null ? undefined : Number(v),
                    })}
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label className={labelClass}>Payment Timing</Label>
              <PillGroup
                options={PAYMENT_TIMINGS}
                value={paymentTiming}
                onChange={(v) =>
                  setValue(
                    "payment_timing",
                    v as OfferFormValues["payment_timing"],
                    { shouldValidate: true },
                  )
                }
              />
            </div>
          </div>
        </div>

        <Button type="submit" className="w-full hover:bg-[#155456]">
          Evaluate Offer →
        </Button>
      </form>
    </div>
  );
}
