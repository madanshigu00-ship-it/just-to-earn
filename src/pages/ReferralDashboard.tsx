import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Copy, Users, Sparkles, Wallet2, Link2, BadgeCheck } from "lucide-react";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";

export default function ReferralDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["referral-dashboard"],
    queryFn: async () => {
      const res = await api.get("/wallet/referrals/dashboard");
      return res.data;
    },
  });

  const stats = useMemo(
    () => [
      { label: "Referral link", value: data?.referralLink || "—", icon: Link2, isLink: true },
      { label: "Total referrals", value: data?.totalReferrals ?? 0, icon: Users },
      { label: "Active referrals", value: data?.activeReferrals ?? 0, icon: BadgeCheck },
      { label: "Referral earnings", value: `$${Number(data?.referralEarnings || 0).toFixed(2)}`, icon: Wallet2 },
    ],
    [data]
  );

  const copyLink = async () => {
    await navigator.clipboard.writeText(data?.referralLink || "");
    toast.success("Referral link copied");
  };

  return (
    <div className="space-y-6 text-white">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-purple-500/15 via-slate-900/70 to-cyan-500/10 p-6 shadow-panel">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-300">
              <Sparkles size={14} />
              Referral engine
            </div>
            <h1 className="mt-4 text-3xl font-semibold">Referral Dashboard</h1>
            <p className="mt-2 text-sm text-white/60">Grow your audience and earn whenever someone joins through your invite.</p>
          </div>
          <button onClick={copyLink} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 hover:bg-white/10">
            <span className="flex items-center gap-2"><Copy size={16} /> Copy invite link</span>
          </button>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, isLink }) => (
          <Card key={label} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-white/50">{label}</p>
                <div className="mt-3 text-lg font-semibold text-white">{isLink ? <span className="break-all text-sm">{value}</span> : value}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-2 text-white/70">
                <Icon size={18} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Referral history</h2>
            <p className="mt-1 text-sm text-white/50">Track who joined through your link and how much you earned.</p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60">{data?.referrals?.length ?? 0} referrals</div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-white/70">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Joined</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {!isLoading && data?.referrals?.length ? (
                data.referrals.map((entry: any) => (
                  <tr key={entry.email} className="border-b border-white/10">
                    <td className="px-3 py-3">{entry.name || "Unnamed"}</td>
                    <td className="px-3 py-3">{entry.email}</td>
                    <td className="px-3 py-3">{new Date(entry.createdAt).toLocaleDateString()}</td>
                    <td className="px-3 py-3">{entry.isVerified ? "Verified" : "Pending"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-sm text-white/40">No referrals yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
