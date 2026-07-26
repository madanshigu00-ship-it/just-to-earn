import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Users, Link2, MousePointerClick, Ban, ShieldCheck, Trash2, DollarSign, Globe2, Sparkles, BadgeDollarSign, WalletCards } from "lucide-react";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "enterprise";
  isBlocked: boolean;
  role: "user" | "admin";
  createdAt: string;
}

const tabs = [
  { key: "users", label: "Users" },
  { key: "links", label: "All Links" },
  { key: "withdraws", label: "Withdrawals" },
  { key: "cpm", label: "CPM Rates" },
] as const;

export default function AdminPanel() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"users" | "links" | "withdraws" | "cpm">("users");
  const [countryInput, setCountryInput] = useState("");
  const [cpmInput, setCpmInput] = useState("");
  const [signupBonusInput, setSignupBonusInput] = useState("1");
  const [commissionInput, setCommissionInput] = useState("10");
  const [referralEnabled, setReferralEnabled] = useState(true);

  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => (await api.get("/admin/stats")).data,
  });

  const { data: usersData, isLoading: usersLoading } = useQuery<{ users: AdminUser[] }>({
    queryKey: ["admin-users"],
    queryFn: async () => (await api.get("/admin/users")).data,
    enabled: tab === "users",
  });

  const { data: linksData, isLoading: linksLoading } = useQuery<{ links: any[] }>({
    queryKey: ["admin-links"],
    queryFn: async () => (await api.get("/admin/links")).data,
    enabled: tab === "links",
  });

  const { data: countryRatesData, isLoading: ratesLoading } = useQuery<{ rates: Array<{ country: string; cpm: number }> }>({
    queryKey: ["admin-country-rates"],
    queryFn: async () => (await api.get("/admin/country-rates")).data,
    enabled: tab === "cpm",
  });

  const { data: withdrawsData, isLoading: withdrawsLoading } = useQuery<{ withdraws: any[] }>({
    queryKey: ["admin-withdraws"],
    queryFn: async () => (await api.get("/admin/withdraws")).data,
    enabled: tab === "withdraws",
  });

  const { data: referralSettingsData } = useQuery({
    queryKey: ["admin-referral-settings"],
    queryFn: async () => (await api.get("/admin/referral-settings")).data,
  });

  const withdrawStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.patch(`/admin/withdraws/${id}`, { status }),
    onSuccess: () => {
      toast.success("Withdrawal updated");
      queryClient.invalidateQueries({ queryKey: ["admin-withdraws"] });
      queryClient.invalidateQueries({ queryKey: ["wallet"] });
      queryClient.invalidateQueries({ queryKey: ["withdraws"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Unable to update withdrawal");
    },
  });

  const blockMutation = useMutation({
    mutationFn: ({ id, block }: { id: string; block: boolean }) => api.patch(`/admin/users/${id}/${block ? "block" : "unblock"}`),
    onSuccess: () => {
      toast.success("Updated");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/users/${id}`),
    onSuccess: () => {
      toast.success("User deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const planMutation = useMutation({
    mutationFn: ({ id, plan }: { id: string; plan: string }) => api.patch(`/admin/users/${id}/plan`, { plan }),
    onSuccess: () => {
      toast.success("Plan updated");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const rateMutation = useMutation({
    mutationFn: ({ country, cpm }: { country: string; cpm: number }) => api.patch("/admin/country-rates", { country, cpm }),
    onSuccess: () => {
      toast.success("CPM updated");
      queryClient.invalidateQueries({ queryKey: ["admin-country-rates"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
  });

  const deleteRateMutation = useMutation({
    mutationFn: (country: string) => api.delete(`/admin/country-rates/${country}`),
    onSuccess: () => {
      toast.success("CPM rate deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-country-rates"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Unable to delete CPM rate");
    },
  });

  const referralSettingsMutation = useMutation({
    mutationFn: (payload: { signupBonusAmount: number; commissionPercentage: number; enabled: boolean }) => api.patch("/admin/referral-settings", payload),
    onSuccess: () => {
      toast.success("Referral settings updated");
      queryClient.invalidateQueries({ queryKey: ["admin-referral-settings"] });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Unable to update referral settings");
    },
  });

  const statCards = useMemo(
    () => [
      { label: "Total Users", value: stats?.totalUsers ?? "—", icon: Users },
      { label: "Total Links", value: stats?.totalLinks ?? "—", icon: Link2 },
      { label: "Total Clicks", value: stats?.totalClicks ?? "—", icon: MousePointerClick },
      { label: "Completed Visits", value: stats?.completedVisits ?? "—", icon: Globe2 },
      { label: "Earnings", value: `$${(stats?.totalEarnings ?? 0).toFixed(4)}`, icon: DollarSign },
    ],
    [stats]
  );

  return (
    <div className="space-y-6 text-white">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/15 via-slate-900/70 to-purple-500/10 p-6 shadow-panel"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-sky-300">
              <Sparkles size={14} />
              Command center
            </div>
            <h1 className="mt-4 text-3xl font-semibold">Admin Panel</h1>
            <p className="mt-2 text-sm text-white/60">Manage users, payouts, links, and CPM rates from one premium dashboard.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">Platform pulse</p>
            <p className="mt-2 text-2xl font-semibold text-white">{stats?.totalUsers ?? 0} users</p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/50">{label}</span>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-2 text-white/70">
                <Icon size={16} />
              </div>
            </div>
            <div className="mt-3 text-2xl font-semibold text-white">{value}</div>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key as typeof tab)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              tab === item.key ? "bg-primary/20 text-primary-light" : "bg-white/5 text-white/60 hover:bg-white/10"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "users" && (
        <Card className="mt-4 overflow-x-auto rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-0">
          {usersLoading ? (
            <p className="py-8 text-center text-sm text-white/40">Loading users…</p>
          ) : (
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-white/40">
                  <th className="px-4 pb-3 pt-4 font-normal">Name</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Email</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Plan</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Status</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersData?.users.map((u) => (
                  <tr key={u._id} className="border-b border-white/5">
                    <td className="px-4 py-3">{u.name}</td>
                    <td className="px-4 py-3 text-white/60">{u.email}</td>
                    <td className="px-4 py-3">
                      <select
                        value={u.plan}
                        onChange={(e) => planMutation.mutate({ id: u._id, plan: e.target.value })}
                        className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs"
                      >
                        <option value="free">Free</option>
                        <option value="pro">Pro</option>
                        <option value="enterprise">Enterprise</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs ${u.isBlocked ? "bg-red-500/15 text-red-400" : "bg-emerald-500/15 text-emerald-300"}`}>
                        {u.isBlocked ? "Blocked" : "Active"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 text-white/50">
                        <button onClick={() => blockMutation.mutate({ id: u._id, block: !u.isBlocked })} title={u.isBlocked ? "Unblock" : "Block"}>
                          {u.isBlocked ? <ShieldCheck size={16} className="hover:text-emerald-300" /> : <Ban size={16} className="hover:text-red-400" />}
                        </button>
                        <button onClick={() => deleteMutation.mutate(u._id)} title="Delete">
                          <Trash2 size={16} className="hover:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}

      {tab === "withdraws" && (
        <Card className="mt-4 overflow-x-auto rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-0">
          {withdrawsLoading ? (
            <p className="py-8 text-center text-sm text-white/40">Loading withdrawals…</p>
          ) : (
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-white/40">
                  <th className="px-4 pb-3 pt-4 font-normal">User</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Amount</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Method</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Account</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Status</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Requested</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {withdrawsData?.withdraws.map((withdraw) => (
                  <tr key={withdraw._id} className="border-b border-white/5">
                    <td className="px-4 py-3">{withdraw.user?.name || withdraw.user?.email}</td>
                    <td className="px-4 py-3">${withdraw.amount.toFixed(2)}</td>
                    <td className="px-4 py-3 capitalize">{withdraw.method}</td>
                    <td className="px-4 py-3">{withdraw.account}</td>
                    <td className="px-4 py-3 capitalize">{withdraw.status}</td>
                    <td className="px-4 py-3">{new Date(withdraw.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {withdraw.status === "pending" && (
                          <>
                            <button onClick={() => withdrawStatusMutation.mutate({ id: withdraw._id, status: "approved" })} className="rounded-lg bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                              Approve
                            </button>
                            <button onClick={() => withdrawStatusMutation.mutate({ id: withdraw._id, status: "rejected" })} className="rounded-lg bg-red-500/10 px-3 py-1 text-xs text-red-300">
                              Reject
                            </button>
                          </>
                        )}
                        {withdraw.status === "approved" && (
                          <button onClick={() => withdrawStatusMutation.mutate({ id: withdraw._id, status: "paid" })} className="rounded-lg bg-sky-500/10 px-3 py-1 text-xs text-sky-300">
                            Mark Paid
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}

      {tab === "cpm" && (
        <Card className="mt-4 rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm text-white/50">Signup bonus</label>
              <input value={signupBonusInput} onChange={(e) => setSignupBonusInput(e.target.value)} type="number" step="0.01" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-white/50">Commission %</label>
              <input value={commissionInput} onChange={(e) => setCommissionInput(e.target.value)} type="number" step="0.01" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm" />
            </div>
            <div className="flex items-end gap-3">
              <label className="flex items-center gap-2 text-sm text-white/60">
                <input type="checkbox" checked={referralEnabled} onChange={(e) => setReferralEnabled(e.target.checked)} className="rounded border-white/10 bg-slate-950/70" />
                Enable referrals
              </label>
              <Button onClick={() => referralSettingsMutation.mutate({ signupBonusAmount: Number(signupBonusInput), commissionPercentage: Number(commissionInput), enabled: referralEnabled })} isLoading={referralSettingsMutation.isPending}>
                Save referral settings
              </Button>
            </div>
          </div>

          <div className="mt-4 text-sm text-white/50">Current referral settings: bonus {referralSettingsData?.settings?.signupBonusAmount ?? "1"}, commission {referralSettingsData?.settings?.commissionPercentage ?? "10"}%, enabled {String(referralSettingsData?.settings?.enabled ?? true)}</div>
          <div className="flex flex-col gap-3 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="mb-1 block text-sm text-white/50">Country</label>
              <input value={countryInput} onChange={(e) => setCountryInput(e.target.value.toUpperCase())} placeholder="US" className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm" />
            </div>
            <div className="flex-1">
              <label className="mb-1 block text-sm text-white/50">CPM</label>
              <input value={cpmInput} onChange={(e) => setCpmInput(e.target.value)} placeholder="6.5" type="number" step="0.01" className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm" />
            </div>
            <Button onClick={() => { const parsed = Number(cpmInput); if (!countryInput.trim() || Number.isNaN(parsed)) { toast.error("Enter a valid country and CPM"); return; } rateMutation.mutate({ country: countryInput.trim(), cpm: parsed }); setCountryInput(""); setCpmInput(""); }} isLoading={rateMutation.isPending}>
              Save CPM
            </Button>
          </div>

          <div className="mt-6 overflow-x-auto">
            {ratesLoading ? (
              <p className="py-6 text-center text-sm text-white/40">Loading CPM rates…</p>
            ) : (
              <table className="w-full min-w-[420px] text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-white/40">
                    <th className="pb-3 font-normal">Country</th>
                    <th className="pb-3 font-normal">CPM</th>
                  </tr>
                </thead>
                <tbody>
                  {countryRatesData?.rates.map((rate) => (
                    <tr key={rate.country} className="border-b border-white/5">
                      <td className="py-3 pr-4">{rate.country}</td>
                      <td className="py-3">{rate.cpm.toFixed(2)}</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => deleteRateMutation.mutate(rate.country)}
                          className="rounded-lg bg-red-500/10 px-3 py-1 text-xs text-red-300"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
      )}

      {tab === "links" && (
        <Card className="mt-4 overflow-x-auto rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-0">
          {linksLoading ? (
            <p className="py-8 text-center text-sm text-white/40">Loading links…</p>
          ) : (
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-white/40">
                  <th className="px-4 pb-3 pt-4 font-normal">Short code</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Owner</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Destination</th>
                  <th className="px-4 pb-3 pt-4 font-normal">Clicks</th>
                </tr>
              </thead>
              <tbody>
                {linksData?.links.map((l: any) => (
                  <tr key={l._id} className="border-b border-white/5">
                    <td className="px-4 py-3 font-mono text-accent">{l.shortCode}</td>
                    <td className="px-4 py-3 text-white/60">{l.owner?.email || "—"}</td>
                    <td className="max-w-[240px] truncate px-4 py-3 text-white/60">{l.originalUrl}</td>
                    <td className="px-4 py-3">{l.clicks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}
    </div>
  );
}
