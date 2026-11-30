import React, { useEffect, useRef, useState } from 'react';
import { MEDICINE_DATABASE } from '../data/medicines';
import type { ActiveMedTimer, IntakeLogEntry, MedicineDbItem } from '../types';
import { formatClockTime, formatCountdown } from '../utils/prescriptionUtils';

interface TimersViewProps {
  myMeds: ActiveMedTimer[];
  intakeLogs: IntakeLogEntry[];
  nowMs: number;
  onAddMedication: (medInput: {
    name: string;
    tablets: string;
    note: string;
    description: string;
    intervalHours: number;
  }) => void;
  onFinishTakingDose: (medId: string) => void;
  onEditTimeTaken: (medId: string, referenceMs?: number) => void;
  onTriggerAlarmNow: (medId: string) => void;
  onToggleAlarmEnabled: (medId: string) => void;
  onRemoveMedication: (medId: string) => void;
  onClearAll: () => void;
}

export const TimersView: React.FC<TimersViewProps> = ({
  myMeds,
  intakeLogs,
  nowMs,
  onAddMedication,
  onFinishTakingDose,
  onEditTimeTaken,
  onTriggerAlarmNow,
  onToggleAlarmEnabled,
  onRemoveMedication,
  onClearAll,
}) => {
  const [showManualPanel, setShowManualPanel] = useState(true);
  const [nameInput, setNameInput] = useState('');
  const [tabletsInput, setTabletsInput] = useState('');
  const [intervalHours, setIntervalHours] = useState(8);
  const [noteInput, setNoteInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        e.target !== nameRef.current
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const suggestions = (() => {
    const q = nameInput.trim().toLowerCase();
    if (!q) return [];
    return MEDICINE_DATABASE.filter(
      (item) =>
        item.generic.toLowerCase().includes(q) ||
        item.brands.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    ).slice(0, 6);
  })();

  const handleSelectSuggestion = (item: MedicineDbItem) => {
    setNameInput(`${item.generic} ${item.strength}`);
    setTabletsInput(item.defaultTablets);
    if ([24, 12, 8, 6, 4].includes(item.defaultIntervalHours)) {
      setIntervalHours(item.defaultIntervalHours);
    }
    setNoteInput(item.defaultNote);
    setDescInput(item.description);
    setShowDropdown(false);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    if (!trimmedName) return;

    onAddMedication({
      name: trimmedName,
      tablets: tabletsInput.trim() || '1 tablet per dose',
      note: noteInput.trim() || `Drink this every ${intervalHours} hours`,
      description: descInput.trim(),
      intervalHours,
    });

    setNameInput('');
    setTabletsInput('');
    setIntervalHours(8);
    setNoteInput('');
    setDescInput('');
    setShowDropdown(false);
  };

  return (
    <div className="space-y-6">
      <section className="bg-[#111827] rounded-2xl border border-[#334155] shadow-lg p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155] pb-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-slate-50">
                My Medicine Timers &amp; Alarms
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                {myMeds.length} Active
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              When an alarm goes off,{' '}
              <strong className="text-amber-300 font-semibold">
                the next countdown waits until you click "I Finished Taking It"
              </strong>
              . Drank it late? Click{' '}
              <strong className="text-sky-300 font-semibold">Edit Time Taken</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowManualPanel(true);
                setTimeout(() => nameRef.current?.focus(), 0);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-extrabold transition cursor-pointer shadow-sm"
            >
              <span>+ Add Medicine</span>
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="px-3 py-2 rounded-xl bg-[#1e293b] hover:bg-rose-950/60 text-slate-300 hover:text-rose-300 text-xs font-semibold border border-[#334155] transition cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Inline Manual Add Medicine Form */}
        {showManualPanel && (
          <div className="rounded-2xl border border-emerald-500/35 bg-[#0b1120] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-emerald-300">
                  Add a Medicine to Your Timers
                </h3>
                <p className="text-xs text-slate-400">
                  Type a medicine name below — matching suggestions from our database will appear
                  directly beneath the input.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowManualPanel(false)}
                className="text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg bg-[#1e293b] cursor-pointer"
              >
                Hide
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-4" autoComplete="off">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-6 relative">
                  <label
                    htmlFor="manualMedNameInput"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Medicine Name *
                  </label>
                  <input
                    ref={nameRef}
                    id="manualMedNameInput"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    placeholder="Start typing e.g. Cefuroxime, Paracetamol, Biogesic..."
                    className="w-full rounded-xl border border-[#334155] bg-[#111827] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                  {showDropdown && suggestions.length > 0 && (
                    <div
                      ref={dropdownRef}
                      className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-emerald-500/40 bg-[#111827] shadow-2xl max-h-60 overflow-y-auto divide-y divide-[#334155]"
                    >
                      {suggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectSuggestion(item)}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-emerald-500/15 transition flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-bold text-slate-100">
                              {item.generic}{' '}
                              <span className="text-xs font-semibold text-emerald-300">
                                {item.strength}
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-400">
                              Brands: {item.brands} • Every {item.defaultIntervalHours}h
                            </p>
                          </div>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 shrink-0">
                            Fill
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-3">
                  <label
                    htmlFor="manualMedTabletsInput"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    How Many Tablets *
                  </label>
                  <input
                    id="manualMedTabletsInput"
                    type="text"
                    required
                    value={tabletsInput}
                    onChange={(e) => setTabletsInput(e.target.value)}
                    placeholder="e.g., 1 tablet (14 total)"
                    className="w-full rounded-xl border border-[#334155] bg-[#111827] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-3">
                  <label
                    htmlFor="manualMedIntervalSelect"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Alarm Interval *
                  </label>
                  <select
                    id="manualMedIntervalSelect"
                    value={intervalHours}
                    onChange={(e) => setIntervalHours(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#334155] bg-[#111827] px-3 py-2.5 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none"
                  >
                    <option value={24}>Once a day (Every 24 hrs)</option>
                    <option value={12}>2x a day (Every 12 hrs)</option>
                    <option value={8}>3x a day (Every 8 hrs)</option>
                    <option value={6}>4x a day (Every 6 hrs)</option>
                    <option value={4}>Every 4 hours</option>
                  </select>
                </div>

                <div className="md:col-span-6">
                  <label
                    htmlFor="manualMedNoteInput"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Note / Instruction *
                  </label>
                  <input
                    id="manualMedNoteInput"
                    type="text"
                    required
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="e.g., Drink this every 8 hours after meals"
                    className="w-full rounded-xl border border-[#334155] bg-[#111827] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-6">
                  <label
                    htmlFor="manualMedDescInput"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Description (Optional)
                  </label>
                  <input
                    id="manualMedDescInput"
                    type="text"
                    value={descInput}
                    onChange={(e) => setDescInput(e.target.value)}
                    placeholder="e.g., Pain reliever and fever reducer"
                    className="w-full rounded-xl border border-[#334155] bg-[#111827] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold transition cursor-pointer shadow-sm"
                >
                  <span>+ Start Medicine Timer</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Active Medications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {myMeds.length === 0 ? (
            <div className="lg:col-span-2 rounded-xl border border-dashed border-[#334155] bg-[#0b1120]/60 p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-200">No medicine timers active yet</p>
              <p className="text-xs text-slate-400">
                Add a medicine using the form above, tap{' '}
                <strong className="text-emerald-300">+</strong> on a scanned prescription card, or
                pick one from <strong className="text-sky-300">Medicine Library</strong>.
              </p>
            </div>
          ) : (
            myMeds.map((med) => {
              const isRinging =
                med.status === 'alarm_ringing' || med.status === 'waiting_to_drink';
              const remaining = med.nextDueAt ? Math.max(0, med.nextDueAt - nowMs) : 0;

              return (
                <article
                  key={med.id}
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition ${
                    isRinging
                      ? 'border-amber-400 bg-amber-950/20 alarm-ringing-card'
                      : 'border-[#334155] bg-[#1e293b]/70'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-bold text-slate-50">{med.name}</h3>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              isRinging
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            }`}
                          >
                            {isRinging
                              ? 'ALARM RINGING — WAITING FOR YOU'
                              : `Every ${med.intervalHours}h`}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-emerald-300 mt-1">
                          Tablets: {med.tablets}
                        </p>
                        <p className="text-xs font-medium text-amber-200 mt-0.5">
                          Note: {med.note}
                        </p>
                        {med.description && (
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            {med.description}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveMedication(med.id)}
                        title="Remove timer"
                        className="text-xs text-slate-400 hover:text-rose-300 px-2 py-1 rounded-lg hover:bg-rose-950/40 transition cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="rounded-xl bg-[#0b1120]/85 border border-[#334155] p-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                          {isRinging
                            ? 'Next Timer Paused Until Taken'
                            : 'Next Dose Countdown'}
                        </span>
                        <span
                          className={`text-xl font-extrabold font-mono ${
                            isRinging ? 'text-amber-300' : 'text-emerald-400'
                          }`}
                        >
                          {isRinging ? 'PAUSED (DRINK NOW)' : formatCountdown(remaining)}
                        </span>
                      </div>
                      <div className="text-right text-xs text-slate-400">
                        <div>
                          Last taken:{' '}
                          <strong className="text-slate-200">
                            {formatClockTime(med.lastTakenAt)}
                          </strong>
                        </div>
                        <div>
                          Next due:{' '}
                          <strong className="text-slate-200">
                            {med.nextDueAt ? formatClockTime(med.nextDueAt) : 'Waiting'}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#334155]/70">
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => onFinishTakingDose(med.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs transition cursor-pointer ${
                          isRinging
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold shadow-md'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold'
                        }`}
                      >
                        ✓ I Finished Taking It
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditTimeTaken(med.id)}
                        className="px-3 py-2 rounded-xl bg-[#0b1120] hover:bg-slate-800 text-sky-300 text-xs font-semibold border border-sky-500/30 transition cursor-pointer"
                      >
                        ✎ Edit Time Taken
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isRinging && (
                        <button
                          type="button"
                          onClick={() => onTriggerAlarmNow(med.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-[11px] font-semibold border border-amber-500/30 transition cursor-pointer"
                        >
                          Ring Alarm
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleAlarmEnabled(med.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          med.alarmEnabled
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border-[#334155]'
                        }`}
                      >
                        {med.alarmEnabled ? 'Alarm ON' : 'Alarm OFF'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Recent Intake History Log */}
        <div className="rounded-xl border border-[#334155] bg-[#0b1120]/70 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Recent Intake Log (Editable Timestamps)
            </h3>
            <span className="text-[11px] text-slate-400">
              Updates when you finish taking a dose
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {intakeLogs.length === 0 ? (
              <p className="text-slate-500 italic">
                No doses logged yet. Click "I Finished Taking It" when you take a medication.
              </p>
            ) : (
              intakeLogs.slice(0, 8).map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#111827] border border-[#334155] px-3 py-2"
                >
                  <div>
                    <span className="font-bold text-slate-100">{log.medName}</span>
                    <span className="text-slate-400 ml-2">
                      Taken at{' '}
                      <strong className="text-emerald-300">
                        {new Date(log.takenAt).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEditTimeTaken(log.medId, log.takenAt)}
                    className="text-sky-300 hover:text-sky-200 font-semibold underline cursor-pointer"
                  >
                    Edit time
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
