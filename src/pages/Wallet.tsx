import { motion } from "framer-motion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import {
  Wallet as WalletIcon,
  TrendingUp,
  ArrowDownCircle,
  ArrowUpCircle,
  Sparkles,
  CreditCard,
  Landmark,
  Smartphone,
  CheckCircle2,
  Clock3,
  XCircle,
} from "lucide-react";

const paymentMethods = [
  { id: "esewa", label: "eSewa", description: "Instant wallet payout", icon: Smartphone },
  { id: "khalti", label: "Khalti", description: "Mobile wallet transfer", icon: CreditCard },
  { id: "bank", label: "Bank Transfer", description: "Direct bank settlement", icon: Landmark },
  { id: "binance", label: "Binance USDT", description: "Crypto wallet transfer", icon: CreditCard },
] as const;

const formatCurrency = (value?: number) => `$${(value ?? 0).toFixed(4)}`;

const statusStyles: Record<string, string> = {
  pending: "border-amber-400/20 bg-amber-500/10 text-amber-300",
  approved: "border-sky-400/20 bg-sky-500/10 text-sky-300",
  rejected: "border-rose-400/20 bg-rose-500/10 text-rose-300",
  paid: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
};

const statusIcons: Record<string, ReactNode> = {
  pending: <Clock3 size={14} className="shrink-0" />,
  approved: <CheckCircle2 size={14} className="shrink-0" />,
  rejected: <XCircle size={14} className="shrink-0" />,
  paid: <CheckCircle2 size={14} className="shrink-0" />,
};

export default function Wallet() {
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState(0);
  const [method, setMethod] = useState("bank");
  const [account, setAccount] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["wallet"],
    queryFn: async () => {
      const res = await api.get("/wallet");
      return res.data;
    },
  });

  const { data: referralStats } = useQuery({
    queryKey: ["referrals"],
    queryFn: async () => {
      const res = await api.get("/wallet/referrals");
      return res.data;
    },
  });

  const { data: profileData } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await api.get("/profile");
      return res.data.profile;
    },
  });

  const { data: withdraws, isLoading: withdrawsLoading } = useQuery({
    queryKey: ["withdraws"],
    queryFn: async () => {
      const res = await api.get("/withdraw");
      return res.data.withdraws;
    },
  });

  const { data: transactionsData } = useQuery({
    queryKey: ["wallet-transactions"],
    queryFn: async () => {
      const res = await api.get("/wallet/transactions");
      return res.data.transactions;
    },
  });

  const withdrawMutation = useMutation({
    mutationFn: async () => {
      const normalizedAmount = Number(amount);
      const normalizedAccount = account.trim();
      const savedWithdrawalInfo = profileData?.withdrawalInfo || {};

      if (!normalizedAmount || normalizedAmount <= 0) {
        throw new Error("Enter a valid withdrawal amount.");
      }

      if (normalizedAmount > Number(wallet?.balance ?? 0)) {
        throw new Error("Amount exceeds the available balance.");
      }

      const resolvedMethod = String(method || savedWithdrawalInfo.paymentMethod || "bank").trim().toLowerCase();
      const resolvedAccount = normalizedAccount || String(
        savedWithdrawalInfo.bankDetails || savedWithdrawalInfo.usdtWallet || savedWithdrawalInfo.binanceDetails || savedWithdrawalInfo.paypalWiseDetails || ""
      ).trim();

      if (!resolvedAccount) {
        throw new Error("No payout details were found in your profile. Please update your withdrawal information first.");
      }

      return api.post("/withdraw", {
        amount: normalizedAmount,
        method: resolvedMethod,
        account: resolvedAccount,
      });
    },
    onSuccess: () => {
      toast.success("Withdrawal request submitted.");
      queryClient.invalidateQueries({ queryKey: ["wallet"] });
      queryClient.invalidateQueries({ queryKey: ["withdraws"] });
      setAmount(0);
      setAccount("");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Unable to submit withdrawal request.");
    },
  });

  const wallet = data?.wallet;

  const items = useMemo(
    () => [
      { title: "Balance", value: wallet?.balance, icon: WalletIcon, isCurrency: true },
      { title: "Total Earned", value: wallet?.totalEarned, icon: TrendingUp, isCurrency: true },
      { title: "Referral Earned", value: wallet?.referralEarnings, icon: ArrowUpCircle, isCurrency: true },
      { title: "Withdrawn", value: wallet?.withdrawn, icon: ArrowDownCircle, isCurrency: true },
      { title: "Referrals", value: referralStats?.referralCount ?? 0, icon: TrendingUp, isCurrency: false },
    ],
    [wallet, referralStats]
  );

  const selectedMethod = paymentMethods.find((item) => item.id === method) ?? paymentMethods[0];
  const maxWithdrawable = Number(wallet?.balance ?? 0);
  const amountExceedsBalance = Number(amount) > maxWithdrawable;
  const savedWithdrawalInfo = profileData?.withdrawalInfo || {};
  const payoutDetails = String(
    savedWithdrawalInfo.bankDetails || savedWithdrawalInfo.usdtWallet || savedWithdrawalInfo.binanceDetails || savedWithdrawalInfo.paypalWiseDetails || ""
  ).trim();

  const resolvedMethodId = String(savedWithdrawalInfo.paymentMethod || "bank").trim().toLowerCase();
  const profileMethod = paymentMethods.find((item) => item.id === resolvedMethodId) ?? paymentMethods[3];

  return (
    <div className="space-y-6 text-white">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-purple-500/15 via-slate-900/70 to-emerald-500/10 p-6 shadow-panel"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-emerald-300">
              <Sparkles size={14} />
              Premium earnings center
            </div>
            <h1 className="mt-4 text-3xl font-semibold">Wallet</h1>
            <p className="mt-2 text-sm text-white/60">
              Track your earnings, referral rewards, and withdraw requests in one elegant workspace.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">Available to withdraw</p>
            <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(wallet?.balance)}</p>
          </div>
        </div>
      </motion.div>

      {wallet?.referralCode && (
        <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-white/50">Your referral code</p>
              <p className="mt-1 text-lg font-semibold text-white">{wallet.referralCode}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/60">
              Share it to grow your passive revenue whenever someone signs up.
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {items.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/50">{item.title}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    {isLoading ? "—" : item.isCurrency ? formatCurrency(item.value) : item.value ?? 0}
                  </h2>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-2 text-white/70">
                  <item.icon size={18} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Request Withdrawal</h2>
            <p className="mt-1 text-sm text-white/50">Choose a payout method and submit your request in seconds.</p>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
            {Number(wallet?.balance ?? 0) > 0 ? "Ready for payout" : "No balance yet"}
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {paymentMethods.map((option) => {
            const Icon = option.icon;
            const active = option.id === method;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setMethod(option.id)}
                className={`rounded-2xl border px-4 py-3 text-left transition ${
                  active
                    ? "border-primary/40 bg-primary/10 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} />
                  <span className="font-medium">{option.label}</span>
                </div>
                <p className="mt-2 text-sm text-white/50">{option.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70 md:col-span-2">
            <p className="font-medium text-white">Saved payout profile</p>
            <p className="mt-1">
              {payoutDetails ? `${profileMethod.label}: ${payoutDetails}` : "No payout details found in your profile yet."}
            </p>
          </div>

          <label className="block">
            <span className="text-sm text-white/50">Amount</span>
            <input
              type="number"
              min={0}
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-white outline-none ring-0"
            />
            {amountExceedsBalance && (
              <p className="mt-2 text-sm text-amber-300">Amount exceeds your available balance.</p>
            )}
          </label>

          <label className="block">
            <span className="text-sm text-white/50">Selected method</span>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-white/80">
              <selectedMethod.icon size={16} />
              <span className="font-medium">{selectedMethod.label}</span>
            </div>
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm text-white/50">Account details</span>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder={
                method === "bank"
                  ? "Bank account / IFSC"
                  : method === "khalti"
                  ? "Khalti mobile number"
                  : method === "binance"
                  ? "Binance USDT wallet address"
                  : "eSewa ID / phone number"
              }
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-white outline-none ring-0"
            />
            <p className="mt-2 text-sm text-white/50">Leave blank to reuse the saved payout details from your profile.</p>
          </label>
        </div>

        <button
          type="button"
          onClick={() => withdrawMutation.mutate()}
          disabled={withdrawMutation.isPending || !amount || !account || amountExceedsBalance}
          className="mt-5 inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {withdrawMutation.isPending ? "Requesting..." : "Submit withdrawal request"}
        </button>
      </Card>

      <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Transaction history</h2>
            <p className="mt-1 text-sm text-white/50">Track earnings, withdrawals, and payout status from one place.</p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60">
            {(transactionsData?.length ?? 0) + (withdraws?.length ?? 0)} entries
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-white/70">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Country / Link</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {withdrawsLoading ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-sm text-white/40">
                    Loading transactions...
                  </td>
                </tr>
              ) : (transactionsData?.length ?? 0) > 0 ? (
                (transactionsData || []).map((transaction: any) => (
                  <tr key={transaction.id} className="border-b border-white/10">
                    <td className="px-3 py-3">{new Date(transaction.date).toLocaleDateString()}</td>
                    <td className="px-3 py-3 capitalize">{transaction.type}</td>
                    <td className="px-3 py-3">${Number(transaction.amount || 0).toFixed(2)}</td>
                    <td className="px-3 py-3">{transaction.country || transaction.link || "—"}</td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs capitalize ${transaction.status ? statusStyles[transaction.status] || "border-white/10 bg-white/5 text-white/70" : "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"}`}>
                        {transaction.status ? statusIcons[transaction.status] : <CheckCircle2 size={14} className="shrink-0" />}
                        {transaction.status || "completed"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-sm text-white/40">
                    No transactions yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
