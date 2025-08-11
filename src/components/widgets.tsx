"use client";

import { useCallback, useMemo, useState } from "react";

export function WidgetCard({ title, description, icon, children }: { title: string; description?: string; icon?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white shadow border border-slate-100 p-6 space-y-3">
      <div className="flex items-start gap-3">
        {icon ? <div className="text-2xl leading-none">{icon}</div> : null}
        <div>
          <h3 className="font-semibold">{title}</h3>
          {description ? <p className="text-xs text-slate-600">{description}</p> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

export function LabeledInput({ label, helper, value, onChange, placeholder, type = "text" }: { label: string; helper?: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-slate-700">{label}</label>
      <input
        type={type}
        className="w-full border rounded p-3"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {helper ? <p className="text-[11px] text-slate-500">{helper}</p> : null}
    </div>
  );
}

export function LabeledTextArea({ label, helper, value, onChange, placeholder, rows = 6, showCount = true }: { label: string; helper?: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number; showCount?: boolean }) {
  const count = value.length;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-700">{label}</label>
        {showCount ? <span className="text-[11px] text-slate-500">{count} chars</span> : null}
      </div>
      <textarea
        className="w-full border rounded p-3"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
      />
      {helper ? <p className="text-[11px] text-slate-500">{helper}</p> : null}
    </div>
  );
}

export function ChipGroup({ label, options, value, onChange, multiple = false }: { label: string; options: string[]; value: string | string[]; onChange: (v: string | string[]) => void; multiple?: boolean }) {
  const selected = useMemo(() => (Array.isArray(value) ? new Set(value) : new Set([value])), [value]);
  const toggle = (opt: string) => {
    if (multiple) {
      const next = new Set(selected);
      if (next.has(opt)) next.delete(opt);
      else next.add(opt);
      onChange(Array.from(next));
    } else {
      onChange(opt);
    }
  };
  return (
    <div className="space-y-1">
      <div className="text-xs font-medium text-slate-700">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = selected.has(opt);
          return (
            <button
              key={opt}
              type="button"
              className={`px-3 py-1.5 text-xs rounded-full border ${isActive ? "bg-slate-900 text-white border-slate-900" : "border-slate-300 hover:bg-slate-100"}`}
              onClick={() => toggle(opt)}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Slider({ label, value, onChange, min = 0, max = 10, step = 1, leftLabel, rightLabel }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; leftLabel?: string; rightLabel?: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-700">{label}</label>
        <span className="text-[11px] text-slate-500">{value}</span>
      </div>
      <div className="flex items-center gap-3">
        {leftLabel ? <span className="text-[11px] text-slate-500 w-24">{leftLabel}</span> : null}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-slate-900"
        />
        {rightLabel ? <span className="text-[11px] text-slate-500 w-24 text-right">{rightLabel}</span> : null}
      </div>
    </div>
  );
}

export function FileDropzone({ onFile, accept }: { onFile: (file: File) => void; accept?: string }) {
  const [isDragging, setIsDragging] = useState(false);
  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f);
  }, [onFile]);
  return (
    <div
      className={`flex items-center justify-center rounded-lg border-2 border-dashed p-4 text-sm ${isDragging ? "border-slate-900 bg-slate-50" : "border-slate-300"}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
    >
      <label className="w-full text-center cursor-pointer">
        <input
          type="file"
          className="hidden"
          accept={accept}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }}
        />
        <span className="block">Drag & drop your file here, or click to browse</span>
        {accept ? <span className="text-[11px] text-slate-500">Accepted: {accept}</span> : null}
      </label>
    </div>
  );
}


