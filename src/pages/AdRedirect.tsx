import { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

type RedirectStatus = "loading" | "countdown" | "ready" | "verifying" | "redirecting" | "error";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const DEFAULT_COUNTDOWN_SECONDS = 5;

export default function AdRedirect() {
  const { code } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSessionId = queryParams.get("sessionId") || "";

  const [seconds, setSeconds] = useState(DEFAULT_COUNTDOWN_SECONDS);
  const [linkType, setLinkType] = useState("normal");
  const [status, setStatus] = useState<RedirectStatus>("loading");
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [destination, setDestination] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const headline = useMemo(() => (linkType === "premium" ? "Premium Link" : "Normal Link"), [linkType]);
  const helperText = useMemo(() => {
    if (status === "ready") return "The countdown is complete. Claim the offer to continue.";
    if (status === "verifying") return "Verifying your completion…";
    if (status === "redirecting") return "Redirecting you to the destination now.";
    if (status === "error") return errorMessage || "We could not verify this visit. Please try again.";
    return "Please wait while the timer completes and the claim is verified.";
  }, [errorMessage, status]);

  useEffect(() => {
    if (!code) return;

    const fetchLink = async () => {
      try {
        const url = new URL(`${API_BASE_URL}/url/resolve/${code}`);
        if (sessionId) {
          url.searchParams.set("sessionId", sessionId);
        }

        const res = await fetch(url.toString());
        const data = await res.json();

        if (data.success) {
          const resolvedSessionId = data.sessionId || sessionId;
          const resolvedLinkType = data.linkType || "normal";
          const nextSeconds = Number(data.countdownSeconds || DEFAULT_COUNTDOWN_SECONDS);

          setLinkType(resolvedLinkType);
          setSessionId(resolvedSessionId);
          setDestination(data.originalUrl || "");
          setSeconds(nextSeconds);
          setStatus(data.completionStatus === "completed" ? "redirecting" : "countdown");
          setErrorMessage("");

          if (data.completionStatus === "completed" && data.originalUrl) {
            window.location.replace(data.originalUrl);
          }
        } else {
          setStatus("error");
          setErrorMessage(data.message || "Unable to load this ad session.");
        }
      } catch (err) {
        console.error("Resolve error:", err);
        setStatus("error");
        setErrorMessage("Unable to connect to the verification service.");
      }
    };

    fetchLink();
  }, [code]);

  useEffect(() => {
    if (status !== "countdown" || seconds <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [seconds, status]);

  useEffect(() => {
    if (status !== "countdown" || seconds > 0 || !code) {
      return;
    }

    setStatus("ready");
  }, [code, seconds, status]);

  const handleClaim = async () => {
    if (!code || !sessionId) return;

    setStatus("verifying");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/url/claim/${code}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId }),
      });

      const data = await res.json();

      if (data.success && data.redirectUrl) {
        setStatus("redirecting");
        window.location.replace(data.redirectUrl);
      } else {
        setStatus("error");
        setErrorMessage(data.message || "We could not verify this visit. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("Unable to complete the offer claim.");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 text-center text-white shadow-2xl shadow-purple-950/20">
        <div className="inline-flex items-center rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-purple-300">
          Just To Earn
        </div>
        <h1 className="mt-4 text-4xl font-semibold">Secure ad view in progress</h1>

        <p className="mt-3 text-white/60">
          Complete the view, claim the offer, and continue to the destination.
        </p>

        <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-purple-300">
          {headline}
        </div>

        <div className="my-10 rounded-[1.75rem] border border-dashed border-white/20 bg-gradient-to-br from-purple-500/10 via-slate-950/70 to-emerald-500/10 p-10">
          <p className="text-lg font-medium">Monetag advertisement space</p>
          <p className="mt-2 text-sm text-white/50">A trusted ad experience is being verified before the destination opens.</p>
        </div>

        {status === "loading" && <div className="text-white/70">Preparing your session…</div>}

        {status === "countdown" && (
          <>
            <div className="text-6xl font-bold text-purple-400">{seconds}</div>
            <p className="mt-4 text-white/60">{helperText}</p>
          </>
        )}

        {status === "ready" && (
          <div className="space-y-4">
            <div className="text-6xl font-bold text-emerald-400">0</div>
            <p className="text-white/60">{helperText}</p>
            <button
              type="button"
              onClick={handleClaim}
              className="rounded-full bg-gradient-to-r from-purple-500 to-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-950/30 transition hover:opacity-90"
            >
              Claim Offer
            </button>
          </div>
        )}

        {(status === "verifying" || status === "redirecting") && (
          <div className="text-xl font-semibold text-emerald-300">{helperText}</div>
        )}

        {status === "error" && <div className="text-xl font-semibold text-red-400">{helperText}</div>}

        {destination && status === "ready" && (
          <p className="mt-4 text-sm text-white/40">The destination will open as soon as the claim is confirmed.</p>
        )}
      </div>
    </div>
  );
}
