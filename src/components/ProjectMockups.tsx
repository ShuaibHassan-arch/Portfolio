import React from 'react';
import { CheckCircle2, Cpu, ListOrdered, Mic, ShieldCheck, Trophy, Volume2 } from 'lucide-react';
import { ProjectItem } from '../config/portfolioConfig';

interface MockupProps {
  type: ProjectItem['mockupType'];
}

export const ProjectMockup: React.FC<MockupProps> = ({ type }) => {
  if (type === 'voice-agent') {
    return (
      <div className="relative mx-auto w-[240px] sm:w-[260px] rounded-[34px] bg-[#0b0d10] border-[3px] border-white/15 p-3 shadow-2xl">
        <div className="w-16 h-4 bg-black rounded-full mx-auto mb-3" />
        <div className="rounded-[24px] bg-[#13171d] border border-white/8 p-4 space-y-4">
          <div className="flex items-center justify-between text-[10px] text-neutral-400">
            <span>Voice Agent</span>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300">
              Concept UI
            </span>
          </div>

          {/* Voice Waveform */}
          <div className="py-5 flex flex-col items-center justify-center rounded-2xl bg-black/40 border border-white/6">
            <div className="w-11 h-11 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center mb-3">
              <Mic className="w-5 h-5 text-blue-300" />
            </div>
            <div className="flex items-center gap-1 h-7">
              {[35, 65, 95, 55, 85, 45, 75, 40, 60, 30].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-blue-400/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <span className="mt-2 text-[10px] text-neutral-400">Listening for prompt…</span>
          </div>

          {/* Chat Bubbles */}
          <div className="space-y-2 text-[11px]">
            <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-blue-600/30 border border-blue-400/20 px-3 py-2 text-neutral-100">
              Summarize today’s study schedule.
            </div>
            <div className="mr-auto max-w-[90%] rounded-xl rounded-bl-sm bg-white/[0.05] border border-white/8 px-3 py-2 text-neutral-300">
              Here is a structured plan with Python lab and IELTS reading practice.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'hospital') {
    return (
      <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 shadow-2xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/8">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] uppercase tracking-wider text-neutral-400">
            Hospital Admin • Concept Preview
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          {[
            { label: 'Records', value: 'Sample' },
            { label: 'Appointments', value: 'Queue' },
            { label: 'Departments', value: 'Active' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white/[0.03] border border-white/8 p-2.5"
            >
              <div className="text-[10px] text-neutral-400">{stat.label}</div>
              <div className="text-xs font-semibold text-white mt-0.5">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white/[0.02] border border-white/8 divide-y divide-white/6 text-[11px]">
          {[
            ['#PT-101 (Sample)', 'General OPD', 'Scheduled'],
            ['#PT-102 (Sample)', 'Diagnostics', 'In Review'],
            ['#PT-103 (Sample)', 'Cardiology', 'Completed'],
          ].map(([id, dept, status]) => (
            <div key={id} className="flex items-center justify-between px-3 py-2">
              <span className="text-neutral-200 font-medium">{id}</span>
              <span className="text-neutral-400">{dept}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/8 text-neutral-200 text-[10px]">
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'devops') {
    return (
      <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 shadow-2xl space-y-3">
        <div className="flex items-center justify-between text-[10px] text-neutral-400 border-b border-white/8 pb-2.5">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pipeline &amp; Security Concept</span>
          </span>
          <span>Stage 4 / 4</span>
        </div>
        {[
          { step: '01. TypeScript & Lint Check', status: 'Verified' },
          { step: '02. Schema & Input Validation', status: 'Verified' },
          { step: '03. Production Bundle Build', status: 'Verified' },
          { step: '04. Rate-Limited API Health', status: 'Active' },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs"
          >
            <span className="text-neutral-200">{item.step}</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{item.status}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'esports') {
    return (
      <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 shadow-2xl space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-white/8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300">
            <Trophy className="w-3.5 h-3.5" />
            <span>Esports Hub • Concept</span>
          </span>
          <span className="text-[10px] text-neutral-400">Unofficial Concept</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-[11px]">
          <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-400/20">
            <div className="text-neutral-400 text-[10px]">Tournament</div>
            <div className="text-white font-semibold mt-0.5">Squad Scrims</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/8">
            <div className="text-neutral-400 text-[10px]">Format</div>
            <div className="text-white font-semibold mt-0.5">Bracket &amp; Points</div>
          </div>
        </div>
        <div className="rounded-xl bg-white/[0.02] border border-white/8 p-3 space-y-2 text-[11px]">
          <div className="flex justify-between text-neutral-400 text-[10px] uppercase">
            <span>Squad</span>
            <span>Schedule</span>
          </div>
          <div className="flex justify-between text-neutral-200">
            <span>Team Alpha (Sample)</span>
            <span className="text-orange-300">Match 01</span>
          </div>
          <div className="flex justify-between text-neutral-200">
            <span>Team Bravo (Sample)</span>
            <span className="text-neutral-400">Match 02</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ghost-voice') {
    return (
      <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-white/8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300">
            <Volume2 className="w-4 h-4" />
            <span>GHOST • Personal Voice Agent</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-[10px]">
            Command Table
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/8 bg-white/[0.02]">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-white/[0.03] text-neutral-400 uppercase text-[10px]">
              <tr>
                <th className="px-3 py-2 font-medium">Module</th>
                <th className="px-3 py-2 font-medium">Trigger / Mode</th>
                <th className="px-3 py-2 font-medium text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-neutral-200">
              <tr>
                <td className="px-3 py-2 font-medium">Wake &amp; Listen</td>
                <td className="px-3 py-2 text-neutral-400">“Hey GHOST”</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px]">
                    Active
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Task Automation</td>
                <td className="px-3 py-2 text-neutral-400">Workflow Trigger</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-[10px]">
                    Routed
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Voice &amp; Text Reply</td>
                <td className="px-3 py-2 text-neutral-400">Conversational</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-neutral-200 text-[10px]">
                    Ready
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Session Context</td>
                <td className="px-3 py-2 text-neutral-400">Follow-up Turn</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-neutral-200 text-[10px]">
                    Synced
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'queue') {
    return (
      <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 sm:p-5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-white/8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-300">
            <ListOrdered className="w-4 h-4" />
            <span>Queue Management System</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 text-[10px]">
            Concept Table
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/8 bg-white/[0.02]">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-white/[0.03] text-neutral-400 uppercase text-[10px]">
              <tr>
                <th className="px-3 py-2 font-medium">Token</th>
                <th className="px-3 py-2 font-medium">Counter</th>
                <th className="px-3 py-2 font-medium">Service</th>
                <th className="px-3 py-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-neutral-200">
              <tr>
                <td className="px-3 py-2 font-semibold text-white">Q-104</td>
                <td className="px-3 py-2 text-neutral-300">Counter 01</td>
                <td className="px-3 py-2 text-neutral-400">Registration</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px]">
                    Serving
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-white">Q-105</td>
                <td className="px-3 py-2 text-neutral-300">Counter 02</td>
                <td className="px-3 py-2 text-neutral-400">Verification</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 text-[10px]">
                    Called
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-white">Q-106</td>
                <td className="px-3 py-2 text-neutral-300">Counter 03</td>
                <td className="px-3 py-2 text-neutral-400">General Desk</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 text-[10px]">
                    Waiting
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold text-white">Q-107</td>
                <td className="px-3 py-2 text-neutral-300">Counter 01</td>
                <td className="px-3 py-2 text-neutral-400">Inquiry</td>
                <td className="px-3 py-2 text-right">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 text-[10px]">
                    Waiting
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // vibe-coding
  return (
    <div className="w-full rounded-2xl bg-[#0b0d10] border border-white/12 p-4 shadow-2xl space-y-3">
      <div className="flex items-center justify-between text-[10px] text-neutral-400 border-b border-white/8 pb-2.5">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-orange-300" />
          <span>Vibe Coding Workflow</span>
        </span>
        <span>Rapid Prototyping</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        {['Idea Prompt', 'AI Pair Build', 'Working UI'].map((stage, i) => (
          <div
            key={stage}
            className="p-3 rounded-xl bg-white/[0.03] border border-white/8"
          >
            <div className="text-[10px] text-neutral-500 mb-1">0{i + 1}</div>
            <div className="text-neutral-200 font-medium">{stage}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white/[0.02] border border-white/8 p-3 text-[11px] text-neutral-400">
        Iterative AI-assisted prototyping focused on turning concepts into testable interfaces.
      </div>
    </div>
  );
};
