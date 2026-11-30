import React, { useEffect, useState } from 'react';
import type { ActiveMedTimer } from '../types';
import { toDatetimeLocalValue } from '../utils/prescriptionUtils';

interface EditTimeModalProps {
  med: ActiveMedTimer | null;
  initialMs: number | null;
  onClose: () => void;
  onSave: (medId: string, takenAtMs: number) => void;
}

export const EditTimeModal: React.FC<EditTimeModalProps> = ({
  med,
  initialMs,
  onClose,
  onSave,
}) => {
  const [dateInput, setDateInput] = useState('');

  useEffect(() => {
    if (med) {
      setDateInput(toDatetimeLocalValue(initialMs ?? med.lastTakenAt ?? Date.now()));
    }
  }, [med, initialMs]);

  if (!med) return null;

  const handleOffset = (offsetMinutes: number) => {
    const targetMs = Date.now() + offsetMinutes * 60 * 1000;
    setDateInput(toDatetimeLocalValue(targetMs));
  };

  const handleSave = () => {
    if (!dateInput) return;
    const parsedMs = new Date(dateInput).getTime();
    if (Number.isNaN(parsedMs)) return;
    onSave(med.id, parsedMs);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#111827] border border-[#334155] rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#334155] pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-50">
              Edit Time Medicine Was Taken
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {med.name} • Every {med.intervalHours}h
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-sm font-bold px-2 py-1 rounded-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <span className="block font-semibold text-slate-300 mb-1.5">
              Quick Time Offsets (Took it earlier)
            </span>
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => handleOffset(-60)}
                className="py-2 rounded-xl bg-[#1e293b] hover:bg-slate-700 text-slate-200 font-semibold border border-[#334155] cursor-pointer"
              >
                -1 hr
              </button>
              <button
                type="button"
                onClick={() => handleOffset(-30)}
                className="py-2 rounded-xl bg-[#1e293b] hover:bg-slate-700 text-slate-200 font-semibold border border-[#334155] cursor-pointer"
              >
                -30m
              </button>
              <button
                type="button"
                onClick={() => handleOffset(-15)}
                className="py-2 rounded-xl bg-[#1e293b] hover:bg-slate-700 text-slate-200 font-semibold border border-[#334155] cursor-pointer"
              >
                -15m
              </button>
              <button
                type="button"
                onClick={() => handleOffset(0)}
                className="py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/30 cursor-pointer"
              >
                Now
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="editTakenAtInput"
              className="block font-semibold text-slate-300 mb-1"
            >
              Exact Date &amp; Time Taken
            </label>
            <input
              id="editTakenAtInput"
              type="datetime-local"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full rounded-xl border border-[#334155] bg-[#0b1120] px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#334155]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1e293b] hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold cursor-pointer"
          >
            Save &amp; Update Timer
          </button>
        </div>
      </div>
    </div>
  );
};
