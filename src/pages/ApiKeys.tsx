import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Copy, Trash2, Plus, Code2 } from "lucide-react";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface ApiKeyItem {
  _id: string;
  key: string;
  label: string;
  isActive: boolean;
  lastUsedAt?: string;
  createdAt: string;
}

export default function ApiKeys() {
  const queryClient = useQueryClient();
  const [label, setLabel] = useState("");

  const { data, isLoading } = useQuery<{ keys: ApiKeyItem[] }>({
    queryKey: ["api-keys"],
    queryFn: async () => (await api.get("/keys")).data,
  });

  const createMutation = useMutation({
    mutationFn: () => api.post("/keys", { label: label || undefined }),
    onSuccess: () => {
      toast.success("API key created");
      setLabel("");
      queryClient.invalidateQueries({ queryKey: ["api-keys"] });
    },
    onError: (err: any) => toast.error(err.message),
  });

  const revokeMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/keys/${id}`),
    onSuccess: () => {
      toast.success("Key revoked");
      queryClient.invalidateQueries({ queryKey: ["api-keys"] });
    },
  });

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    createMutation.mutate();
  };

  return (
    <div className="text-white">
      <h1 className="font-display text-2xl font-semibold">API Keys</h1>
      <p className="mt-1 text-sm text-white/50">Use a key to shorten links from your own code.</p>

      <Card className="mt-6">
        <div className="mb-3 flex items-center gap-2 text-white/70">
          <Code2 size={16} />
          <span className="text-sm font-medium">Quick start</span>
        </div>
        <pre className="overflow-x-auto rounded-xl bg-black/40 p-4 text-xs text-white/70">
{`curl -X POST ${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/shorten \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://example.com"}'`}
        </pre>
      </Card>

      <Card className="mt-4">
        <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              label="Key label (optional)"
              placeholder="e.g. Production server"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>
          <Button type="submit" isLoading={createMutation.isPending}>
            <Plus size={16} /> Generate key
          </Button>
        </form>
      </Card>

      <Card className="mt-4">
        {isLoading ? (
          <p className="py-6 text-center text-sm text-white/40">Loading keys…</p>
        ) : !data?.keys?.length ? (
          <p className="py-6 text-center text-sm text-white/40">No API keys yet.</p>
        ) : (
          <ul className="divide-y divide-white/5">
            {data.keys.map((k) => (
              <li key={k._id} className="flex items-center justify-between py-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium">{k.label}</div>
                  <div className="truncate font-mono text-xs text-white/40">{k.key}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      k.isActive ? "bg-accent/15 text-accent-light" : "bg-white/10 text-white/40"
                    }`}
                  >
                    {k.isActive ? "Active" : "Revoked"}
                  </span>
                  <button onClick={() => copy(k.key)} title="Copy">
                    <Copy size={16} className="text-white/50 hover:text-white" />
                  </button>
                  {k.isActive && (
                    <button onClick={() => revokeMutation.mutate(k._id)} title="Revoke">
                      <Trash2 size={16} className="text-white/50 hover:text-red-400" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
