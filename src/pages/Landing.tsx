import logo from "@/assets/logo.png";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Link2,
  QrCode,
  Lock,
  BarChart3,
  Code2,
  Globe2,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import toast from "react-hot-toast";
import api from "@/services/api";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const features = [
  {
    icon: Link2,
    title: "Custom short links",
    desc: "Pick your own alias, or let us generate a clean, memorable code in one click.",
  },
  {
    icon: QrCode,
    title: "QR codes, built in",
    desc: "Every link ships with a downloadable QR code — perfect for print and packaging.",
  },
  {
    icon: Lock,
    title: "Password-protected links",
    desc: "Gate sensitive links behind a password, and set an expiration date to auto-retire them.",
  },
  {
    icon: BarChart3,
    title: "Real-time analytics",
    desc: "Track clicks, devices, browsers, referrers, and location as they happen.",
  },
  {
    icon: Code2,
    title: "Developer API",
    desc: "Generate an API key and shorten links straight from your own product or scripts.",
  },
  {
    icon: Globe2,
    title: "Custom domains",
    desc: "Brand every link with your own domain on the Pro plan and up.",
  },
];

const stats = [
  { label: "Links Created", value: "2.3M+" },
  { label: "Active Users", value: "34K+" },
  { label: "Countries", value: "120+" },
  { label: "Clicks Tracked", value: "48M+" },
];

const howItWorks = [
  {
    icon: Users,
    title: "Create Account",
    desc: "Sign up free and access the dashboard that puts link creation, analytics, and payout controls in one place.",
  },
  {
    icon: Link2,
    title: "Create Short Links",
    desc: "Paste any URL, choose a memorable alias, and generate a monetized short link in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Share & Earn",
    desc: "Publish short links across socials, ads, or newsletters and earn revenue from every click.",
  },
];

const reasons = [
  {
    icon: Globe2,
    title: "Global CPM",
    desc: "Maximize revenue with optimized payouts for high-value traffic from top locations.",
  },
  {
    icon: BarChart3,
    title: "Real-time analytics",
    desc: "Track clicks, devices, browsers, and referrers instantly with clean visual dashboards.",
  },
  {
    icon: CreditCard,
    title: "Multiple payment methods",
    desc: "Cash out quickly via PayPal, Binance, eSewa, or direct bank transfer whenever you want.",
  },
  {
    icon: ShieldCheck,
    title: "Secure platform",
    desc: "Enterprise-grade security keeps your links and payout details safe round the clock.",
  },
];

const paymentMethods = [
  { label: "PayPal", tag: "PP" },
  { label: "Binance", tag: "BN" },
  { label: "eSewa", tag: "ES" },
  { label: "Bank Transfer", tag: "BT" },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["50 links / month", "Basic analytics", "QR codes", "Standard support"],
    cta: "Start for free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/ month",
    features: [
      "Unlimited links",
      "Advanced analytics",
      "Custom domains",
      "Full API access",
      "Priority support",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Let's talk",
    period: "",
    features: ["Team accounts", "Role-based access", "Dedicated support", "Custom SLAs"],
    cta: "Contact sales",
    highlighted: false,
  },
];

const testimonials = [
  {
    quote:
      "We moved every campaign link to Just To Earn in a week. The analytics alone paid for the Pro plan.",
    name: "Priya Nair",
    role: "Growth Lead, Northloop",
  },
  {
    quote:
      "Custom aliases plus password-protected links solved a real problem for our internal docs sharing.",
    name: "Marco Ferreira",
    role: "Ops Manager, Fielden Co.",
  },
  {
    quote: "The API is the cleanest link-shortening API I've integrated. Two endpoints, done.",
    name: "Sam Okafor",
    role: "Founder, Dispatch",
  },
];

const faqs = [
  {
    q: "Do short links expire?",
    a: "Only if you set an expiration date. By default, links stay active until you disable them.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes — custom domains are available on the Pro and Enterprise plans.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes, the Free plan includes 50 links per month with basic analytics, no credit card required.",
  },
  {
    q: "How does the API work?",
    a: "Create an API key from your dashboard, then POST a URL to /api/shorten to get a short link back.",
  },
];

function ShortenBox() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    if (!url.trim()) return toast.error("Paste a URL first.");
    setLoading(true);
    try {
      const { data } = await api.post("/url/create", { originalUrl: url });
      setResult(data.url.shortUrl);
    } catch (err: any) {
      if (err.message.includes("logged in")) {
        toast.error("Create a free account to generate your first link.");
      } else {
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="glass w-full max-w-xl rounded-2xl p-2 shadow-glow">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a long URL — https://example.com/your-page"
          className="flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
        />
        <Button onClick={handleShorten} isLoading={loading} className="shrink-0">
          Shorten it
        </Button>
      </div>
      {result && (
        <div className="mt-2 flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
          <span className="truncate font-mono text-sm text-accent">{result}</span>
          <button onClick={copy} className="text-white/60 hover:text-white">
            <Copy size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Landing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <img src={logo} alt="Just To Earn" className="h-8 w-8 object-contain" />
            Just To Earn
          </a>
          <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#trust" className="hover:text-white">
              Stats
            </a>
            <a href="#work" className="hover:text-white">
              How it works
            </a>
            <a href="#why" className="hover:text-white">
              Why choose us
            </a>
            <a href="#payments" className="hover:text-white">
              Payments
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-white/70 hover:text-white">
              Log in
            </Link>
            <Link to="/register">
              <Button size="sm">Sign up free</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-grid-glow px-5 pb-24 pt-40">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/20 to-transparent opacity-70" />
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/65">
              Earn more with every click
            </div>
            <div className="space-y-5">
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Shorten Links. Share Anywhere. Earn Money From Every Click.
              </h1>
              <p className="max-w-xl text-base text-white/65 sm:text-lg">
                Build powerful short links, access live analytics, and cash out with PayPal, Binance,
                eSewa or bank transfer — all from one premium dashboard.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="inline-flex w-full justify-center sm:w-auto">
                <Button className="w-full sm:w-auto">Start Earning</Button>
              </Link>
              <Link to="/login" className="inline-flex w-full justify-center sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Login
                </Button>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass rounded-3xl border border-white/10 p-5 shadow-glow">
                <p className="text-sm text-white/50">Monthly Revenue Potential</p>
                <p className="mt-3 text-3xl font-semibold">$18.2K+</p>
              </div>
              <div className="glass rounded-3xl border border-white/10 p-5 shadow-glow">
                <p className="text-sm text-white/50">Average CPM</p>
                <p className="mt-3 text-3xl font-semibold">$7.8</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ delay: 0.1 }} className="space-y-6">
            <div className="glass rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow">
              <div className="flex items-center justify-between gap-4 text-sm text-white/60">
                <span className="font-medium text-white">Link monetization made easy</span>
                <span className="rounded-full bg-white/5 px-3 py-1">No hidden fees</span>
              </div>
              <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-background/80 p-6">
                <ShortenBox />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-4 text-sm text-white/70">
                  <p className="font-semibold text-white">Instant shorten</p>
                  <p className="mt-2">Turn long URLs into branded short links instantly.</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4 text-sm text-white/70">
                  <p className="font-semibold text-white">Click tracking</p>
                  <p className="mt-2">View clicks, location, device and referrer data live.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="trust" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Built for creators, marketers and publishers.
          </h2>
          <p className="mt-4 text-white/60">
            Trusted by ambitious teams who need fast link monetization and transparent payouts.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-3xl border border-white/10 p-8 text-center"
            >
              <p className="text-4xl font-semibold text-white">{stat.value}</p>
              <p className="mt-3 text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-light">How it works</p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Launch your link monetization flow in three simple steps.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {howItWorks.map((step, index) => (
            <motion.div
              key={step.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-3xl border border-white/10 p-8"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary-light">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm text-white/65">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="why" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-light">Why choose us</p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Powerful link monetization without the complexity.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-3xl border border-white/10 p-8"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary-light">
                <item.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm text-white/65">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="payments" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-light">Payment methods</p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Get paid the way you prefer.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/65">
            Choose from a wide range of payout options and receive earnings with confidence.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={method.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-3xl border border-white/10 p-8 text-center"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 text-2xl text-primary-light">
                {method.tag}
              </div>
              <h3 className="text-xl font-semibold">{method.label}</h3>
              <p className="mt-3 text-sm text-white/65">Reliable payout options for local and global earnings.</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-24">
        <div className="mb-14 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Everything a link needs
          </h2>
          <p className="mt-3 text-white/55">Purpose-built tools for links that do real work.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary-light">
                  <Icon size={20} />
                </div>
                <h3 className="mb-2 font-medium">{title}</h3>
                <p className="text-sm text-white/55">{desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="glass rounded-xl">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium"
              >
                {f.q}
                <ChevronDown
                  size={18}
                  className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <p className="px-5 pb-4 text-sm text-white/55">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="/" className="flex items-center gap-2 font-display font-semibold">
            <img src={logo} alt="Just To Earn" className="h-7 w-7 object-contain" />
            Just To Earn
          </a>
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Just To Earn. All rights reserved.
          </p>
          <div className="flex gap-5 text-sm text-white/50">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#why" className="hover:text-white">
              Why Us
            </a>
            <a href="/login" className="hover:text-white">
              Log in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
