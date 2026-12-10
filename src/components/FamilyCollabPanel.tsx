import React, { useState } from 'react';
import { Users, CheckSquare, Square, Plus, Trash2 } from 'lucide-react';
import { FamilyParticipant } from '../types/brickQuest';

interface FamilyCollabPanelProps {
  participants: FamilyParticipant[];
  onChangeParticipants: (next: FamilyParticipant[]) => void;
}

export const FamilyCollabPanel: React.FC<FamilyCollabPanelProps> = ({
  participants,
  onChangeParticipants,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [objectiveInput, setObjectiveInput] = useState('');

  const doneCount = participants.filter((p) => p.done).length;
  const groupProgress = participants.length
    ? Math.round((doneCount / participants.length) * 100)
    : 0;

  const toggleParticipantDone = (id: string) => {
    onChangeParticipants(
      participants.map((p) => (p.id === id ? { ...p, done: !p.done } : p))
    );
  };

  const updateParticipantName = (id: string, name: string) => {
    onChangeParticipants(
      participants.map((p) => (p.id === id ? { ...p, name } : p))
    );
  };

  const updateParticipantObjective = (id: string, objective: string) => {
    onChangeParticipants(
      participants.map((p) => (p.id === id ? { ...p, objective } : p))
    );
  };

  const removeParticipant = (id: string) => {
    onChangeParticipants(participants.filter((p) => p.id !== id));
  };

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const next: FamilyParticipant = {
      id: `part-${Date.now()}`,
      name: nameInput.trim(),
      role: roleInput.trim() || 'Co-Builder',
      objective:
        objectiveInput.trim() || 'Build a creative section that connects to the main scene.',
      done: false,
    };
    onChangeParticipants([...participants, next]);
    setNameInput('');
    setRoleInput('');
    setObjectiveInput('');
  };

  const addSampleParticipants = () => {
    const samples: FamilyParticipant[] = [
      {
        id: `sample-1-${Date.now()}`,
        name: 'Maya',
        role: 'Central Tower Lead',
        objective: 'Build the main landmark centrepiece.',
        done: false,
      },
      {
        id: `sample-2-${Date.now()}`,
        name: 'Sam',
        role: 'Transport & Bridge',
        objective: 'Connect the scene with roads, rails, or bridges.',
        done: false,
      },
      {
        id: `sample-3-${Date.now()}`,
        name: 'Alex',
        role: 'Park & Details',
        objective: 'Create trees, characters, and hidden surprises.',
        done: false,
      },
    ];
    onChangeParticipants([...participants, ...samples]);
  };

  return (
    <section className="bg-white rounded-2xl border border-[#202020]/12 p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#237841]" />
            <h2 className="font-display font-bold text-lg text-[#202020]">
              Build Together · Group Progress
            </h2>
          </div>
          <p className="text-xs text-[#777777] mt-1">
            Build side by side at the same table—everyone’s roles are saved on this device.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono font-bold text-sm text-[#237841] tabular-nums">
            {doneCount}/{participants.length} roles ({groupProgress}%)
          </span>
        </div>
      </div>

      {/* Group Progress Bar */}
      <div className="w-full h-3 rounded-full bg-[#202020]/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#237841] transition-all duration-300"
          style={{ width: `${groupProgress}%` }}
        />
      </div>

      {/* Participant List */}
      {participants.length === 0 ? (
        <div className="p-5 rounded-xl bg-[#FFFDF5] border border-dashed border-[#202020]/20 text-center space-y-3">
          <p className="text-sm text-[#777777]">
            No builders at the table yet. Add family or friends below, or load sample roles to try building as a team.
          </p>
          <button
            type="button"
            onClick={addSampleParticipants}
            className="px-4 py-2 min-h-[40px] rounded-xl bg-[#202020] text-white text-xs font-display font-bold hover:bg-[#237841] transition-colors cursor-pointer"
          >
            Load Sample Builders
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {participants.map((p) => (
            <div
              key={p.id}
              className={`p-4 rounded-xl border transition-colors ${
                p.done
                  ? 'border-[#237841]/40 bg-[#EFF7F2]/60'
                  : 'border-[#202020]/12 bg-[#FFFDF5]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleParticipantDone(p.id)}
                  className="flex items-start gap-3 text-left flex-1 cursor-pointer min-h-[40px]"
                >
                  {p.done ? (
                    <CheckSquare className="w-5 h-5 text-[#237841] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-[#777777] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-sm text-[#202020]">
                        {p.name}
                      </span>
                      <span className="text-xs font-semibold text-[#0055BF]">
                        · {p.role}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#777777]">{p.objective}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => removeParticipant(p.id)}
                  aria-label={`Remove ${p.name}`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#777777] hover:text-[#E2231A] hover:bg-[#E2231A]/10 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Quick inline rename & task tweak */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 pt-3 border-t border-[#202020]/8">
                <input
                  type="text"
                  value={p.name}
                  onChange={(e) => updateParticipantName(p.id, e.target.value)}
                  aria-label="Participant name"
                  placeholder="Builder name"
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#202020]/15 text-xs font-medium text-[#202020] focus:outline-none focus:border-[#0055BF]"
                />
                <input
                  type="text"
                  value={p.objective}
                  onChange={(e) => updateParticipantObjective(p.id, e.target.value)}
                  aria-label="Participant objective"
                  placeholder="Role objective"
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#202020]/15 text-xs text-[#202020] focus:outline-none focus:border-[#0055BF]"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Participant Form */}
      <form onSubmit={handleAddParticipant} className="pt-2 border-t border-[#202020]/10 space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#777777]">
          Add Builder to Table
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Name (e.g. Leo)"
            className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
          />
          <input
            type="text"
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            placeholder="Role (e.g. Bridge Builder)"
            className="sm:col-span-4 px-3 py-2 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
          />
          <input
            type="text"
            value={objectiveInput}
            onChange={(e) => setObjectiveInput(e.target.value)}
            placeholder="Task (e.g. Build the river crossing)"
            className="sm:col-span-5 px-3 py-2 rounded-xl bg-[#FFFDF5] border border-[#202020]/15 text-sm text-[#202020] focus:outline-none focus:border-[#0055BF]"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!nameInput.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#202020] text-white font-display font-bold text-xs hover:bg-[#237841] disabled:opacity-40 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Builder</span>
          </button>
        </div>
      </form>
    </section>
  );
};
