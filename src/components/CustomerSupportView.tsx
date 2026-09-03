import React, { useState } from 'react';
import {
  HelpCircle,
  MessageSquare,
  Plus,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertCircle,
  User,
  Headphones
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SupportTicket } from '../types';

export const CustomerSupportView: React.FC = () => {
  const {
    tickets,
    activeTicketId,
    setActiveTicketId,
    createTicket,
    sendTicketMessage,
    currentUser
  } = usePlatform();

  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [newCategory, setNewCategory] = useState<SupportTicket['category']>('Deposit/Withdrawal');
  const [newPriority, setNewPriority] = useState<SupportTicket['priority']>('high');
  const [newSubject, setNewSubject] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const [replyInput, setReplyInput] = useState('');

  const activeTicket = tickets.find((t) => t.id === activeTicketId) || tickets[0];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newMessage) return;

    createTicket(newCategory, newPriority, newSubject, newMessage);
    setNewSubject('');
    setNewMessage('');
    setIsCreatingTicket(false);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim() || !activeTicket) return;

    sendTicketMessage(activeTicket.id, replyInput.trim(), 'user');
    const msg = replyInput.trim();
    setReplyInput('');

    // Simulate realistic auto-response from senior desk agent
    setTimeout(() => {
      sendTicketMessage(
        activeTicket.id,
        `Thank you for following up, ${currentUser.fullName}. Our institutional operations desk has prioritized your ticket (${activeTicket.id}). A dedicated officer has taken ownership of this inquiry.`,
        'agent'
      );
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#080C24] via-[#0F1742] to-[#080C24] border border-[#1A2556] shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">24/7 VIP Support Desk</h1>
          <p className="text-xs text-slate-400">Direct access to BLOCKEXCHANGE institutional liquidity specialists and security officers</p>
        </div>

        <button
          onClick={() => setIsCreatingTicket(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/30 flex items-center space-x-2 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Open Support Ticket</span>
        </button>
      </div>

      {/* New Ticket Modal */}
      {isCreatingTicket && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#090D26] border border-[#1C2B64] rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#141C3E] pb-3">
              <h3 className="text-base font-bold text-white">Create New Support Ticket</h3>
              <button
                onClick={() => setIsCreatingTicket(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-[#050714] border border-[#192452] text-white focus:outline-none focus:border-[#0075FF]"
                  >
                    <option>Deposit/Withdrawal</option>
                    <option>Trading</option>
                    <option>Account Security</option>
                    <option>KYC</option>
                    <option>Bug Report</option>
                    <option>General</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-[#050714] border border-[#192452] text-white focus:outline-none focus:border-[#0075FF]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High (VIP)</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="e.g. Deposit confirmation inquiry"
                  className="w-full px-3 py-2 rounded-xl bg-[#050714] border border-[#192452] text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description / Inquiry</label>
                <textarea
                  required
                  rows={4}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Describe your issue with transaction hashes or details..."
                  className="w-full px-3 py-2 rounded-xl bg-[#050714] border border-[#192452] text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingTicket(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0075FF] hover:bg-[#0060DF] text-white font-bold"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket List and Conversation Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[550px]">
        {/* Left: Ticket List (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#141C3E]">
            <h3 className="text-sm font-bold text-white">Your Support Cases</h3>
            <span className="text-xs font-mono text-slate-400">{tickets.length} Tickets</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {tickets.map((t) => {
              const isSelected = activeTicket?.id === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setActiveTicketId(t.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0075FF]/20 border-[#0075FF] shadow-md'
                      : 'bg-[#050714] border-[#141C3E] hover:border-[#1E2B60]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#00E5FF]">{t.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                        t.status === 'resolved'
                          ? 'bg-[#00FF88]/20 text-[#00FF88]'
                          : t.status === 'open'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-[#0075FF]/20 text-[#00A3FF]'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white truncate">{t.subject}</h4>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                    <span>{t.category}</span>
                    <span>{new Date(t.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Ticket Thread (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-[#080C22] border border-[#16204E] flex flex-col justify-between space-y-4">
          {activeTicket ? (
            <>
              {/* Ticket Top bar */}
              <div className="flex items-start justify-between border-b border-[#141C3E] pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-[#00E5FF]">
                      {activeTicket.id}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-300 font-semibold">
                      {activeTicket.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">{activeTicket.subject}</h3>
                </div>

                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      activeTicket.status === 'resolved'
                        ? 'bg-[#00FF88]/20 text-[#00FF88]'
                        : 'bg-[#0075FF]/20 text-[#00E5FF]'
                    }`}
                  >
                    {activeTicket.status}
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">
                    Priority: <strong className="text-white uppercase">{activeTicket.priority}</strong>
                  </div>
                </div>
              </div>

              {/* Messages Flow */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[360px] p-2">
                {activeTicket.messages.map((msg) => {
                  const isMe = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1`}
                    >
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                        <span>{msg.senderName}</span>
                        <span>•</span>
                        <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div
                        className={`p-3.5 rounded-2xl max-w-lg text-xs leading-relaxed ${
                          isMe
                            ? 'bg-gradient-to-r from-[#0075FF] to-[#00A3FF] text-white rounded-tr-none'
                            : 'bg-[#0E1538] border border-[#1A2552] text-slate-200 rounded-tl-none'
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendReply} className="flex items-center space-x-2 pt-3 border-t border-[#141C3E]">
                <input
                  type="text"
                  value={replyInput}
                  onChange={(e) => setReplyInput(e.target.value)}
                  placeholder="Type your response to the support agent..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#040612] border border-[#192452] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-[#0075FF] hover:bg-[#0060DF] text-white transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500 text-xs">
              No ticket selected.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
