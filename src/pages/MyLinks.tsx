import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Copy, QrCode, Trash2, Power, BarChart3, Plus } from "lucide-react";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface UrlItem {
  id: string;
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  clicks: number;
  earnings: number;
  uniqueVisitors: number;
  cpm: number;
  isActive: boolean;
  hasPassword: boolean;
  expiresAt?: string;
  title?: string;
  createdAt: string;
}

export default function MyLinks() {
  const queryClient = useQueryClient();
  const [originalUrl, setOriginalUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [password, setPassword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [qrPreview, setQrPreview] = useState<string | null>(null);

  const { data, isLoading } = useQuery<{ links: UrlItem[] }>({
    queryKey: ["user-links"],
    queryFn: async () => (await api.get("/url/user-links")).data,
  });

  const createMutation = useMutation({
    mutationFn: () =>
      api.post("/url/create", {
        originalUrl,
        customAlias: customAlias || undefined,
        expiresAt: expiresAt || undefined,
        password: password || undefined,
      }),
    onSuccess: () => {
      toast.success("Link created!");
      setOriginalUrl("");
      setCustomAlias("");
      setExpiresAt("");
      setPassword("");
      setShowForm(false);
      queryClient.invalidateQueries({ queryKey: ["user-links"] });
    },
    onError: (err: any) => toast.error(err.message),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      api.patch(`/url/${id}`, { isActive }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user-links"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/url/${id}`),
    onSuccess: () => {
      toast.success("Link deleted");
      queryClient.invalidateQueries({ queryKey: ["user-links"] });
    },
  });

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!originalUrl.trim()) return toast.error("Enter a URL to shorten.");
    createMutation.mutate();
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  const showQr = async (id: string) => {
    const { data } = await api.get(`/url/${id}/qrcode`);
    setQrPreview(data.qrCode);
  };

  return (
    <div className="text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">My Links</h1>
          <p className="mt-1 text-sm text-white/50">Create, manage, and track every short link.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus size={16} /> New link
        </Button>
      </div>

      {showForm && (
        <Card className="mt-5">
          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Input
                label="Destination URL"
                placeholder="https://example.com/my-long-page"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                required
              />
            </div>
            <Input
              label="Custom alias (optional)"
              placeholder="my-campaign"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
            />
            <Input
              label="Expires on (optional)"
              type="date"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
            />
            <Input
              label="Password (optional)"
              type="password"
              placeholder="Protect this link"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex items-end">
              <Button type="submit" isLoading={createMutation.isPending} className="w-full">
                Create link
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="mt-5 overflow-x-auto">
        {isLoading ? (
          <p className="py-10 text-center text-sm text-white/40">Loading links…</p>
        ) : !data?.links?.length ? (
          <p className="py-10 text-center text-sm text-white/40">
            No links yet — create your first one above.
          </p>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-white/40">
                <th className="pb-3 font-normal">Short link</th>
                <th className="pb-3 font-normal">Destination</th>
                <th className="pb-3 font-normal">Clicks</th>
                <th className="pb-3 font-normal">Visitors</th>
                <th className="pb-3 font-normal">Earnings</th>
                <th className="pb-3 font-normal">Created</th>
                <th className="pb-3 font-normal">Status</th>
                <th className="pb-3 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.links.map((link) => (
                <tr key={link.id} className="border-b border-white/5">
                  <td className="py-3 pr-4 font-mono text-accent">{link.shortUrl}</td>
                  <td className="max-w-[220px] truncate py-3 pr-4 text-white/60">
                    {link.originalUrl}
                  </td>
                  <td className="py-3 pr-4">{link.clicks}</td>
                  <td className="py-3 pr-4">{link.uniqueVisitors}</td>
                  <td className="py-3 pr-4">${link.earnings.toFixed(4)}</td>
                  <td className="py-3 pr-4">{new Date(link.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        link.isActive
                          ? "bg-accent/15 text-accent-light"
                          : "bg-white/10 text-white/40"
                      }`}
                    >
                      {link.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3 text-white/50">
                      <button onClick={() => copy(link.shortUrl)} title="Copy">
                        <Copy size={16} className="hover:text-white" />
                      </button>
                      <button onClick={() => showQr(link.id)} title="QR code">
                        <QrCode size={16} className="hover:text-white" />
                      </button>
                      <Link to={`/dashboard/analytics/${link.id}`} title="Analytics">
                        <BarChart3 size={16} className="hover:text-white" />
                      </Link>
                      <button
                        onClick={() => toggleMutation.mutate({ id: link.id, isActive: !link.isActive })}
                        title="Toggle active"
                      >
                        <Power size={16} className="hover:text-white" />
                      </button>
                      <button onClick={() => deleteMutation.mutate(link.id)} title="Delete">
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

      {qrPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5"
          onClick={() => setQrPreview(null)}
        >
          <Card onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-4">
            <img src={qrPreview} alt="QR code" className="h-56 w-56 rounded-lg bg-white p-2" />
            <a href={qrPreview} download="qrcode.png">
              <Button size="sm">Download QR code</Button>
            </a>
          </Card>
        </div>
      )}
    </div>
  );
}
