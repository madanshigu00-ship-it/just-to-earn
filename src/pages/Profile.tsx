import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Camera, CheckCircle2, AlertCircle, Loader2, ShieldCheck, Mail, Globe2, Wallet2, Search, ChevronDown, Check } from "lucide-react";

const planLabel: Record<string, string> = {
  free: "Free",
  pro: "Pro",
  enterprise: "Enterprise",
};

const genderOptions = ["Male", "Female", "Other / Third Gender", "Prefer not to say"];

const countryOptions = [
  { name: "Afghanistan", code: "AF", flag: "🇦🇫" },
  { name: "Åland Islands", code: "AX", flag: "🇦🇽" },
  { name: "Albania", code: "AL", flag: "🇦🇱" },
  { name: "Algeria", code: "DZ", flag: "🇩🇿" },
  { name: "Andorra", code: "AD", flag: "🇦🇩" },
  { name: "Angola", code: "AO", flag: "🇦🇴" },
  { name: "Anguilla", code: "AI", flag: "🇦🇮" },
  { name: "Antigua and Barbuda", code: "AG", flag: "🇦🇬" },
  { name: "Argentina", code: "AR", flag: "🇦🇷" },
  { name: "Armenia", code: "AM", flag: "🇦🇲" },
  { name: "Aruba", code: "AW", flag: "🇦🇼" },
  { name: "Australia", code: "AU", flag: "🇦🇺" },
  { name: "Austria", code: "AT", flag: "🇦🇹" },
  { name: "Azerbaijan", code: "AZ", flag: "🇦🇿" },
  { name: "Bahamas", code: "BS", flag: "🇧🇸" },
  { name: "Bahrain", code: "BH", flag: "🇧🇭" },
  { name: "Bangladesh", code: "BD", flag: "🇧🇩" },
  { name: "Barbados", code: "BB", flag: "🇧🇧" },
  { name: "Belarus", code: "BY", flag: "🇧🇾" },
  { name: "Belgium", code: "BE", flag: "🇧🇪" },
  { name: "Belize", code: "BZ", flag: "🇧🇿" },
  { name: "Benin", code: "BJ", flag: "🇧🇯" },
  { name: "Bermuda", code: "BM", flag: "🇧🇲" },
  { name: "Bhutan", code: "BT", flag: "🇧🇹" },
  { name: "Bolivia", code: "BO", flag: "🇧🇴" },
  { name: "Bosnia and Herzegovina", code: "BA", flag: "🇧🇦" },
  { name: "Botswana", code: "BW", flag: "🇧🇼" },
  { name: "Brazil", code: "BR", flag: "🇧🇷" },
  { name: "British Virgin Islands", code: "VG", flag: "🇻🇬" },
  { name: "Brunei", code: "BN", flag: "🇧🇳" },
  { name: "Bulgaria", code: "BG", flag: "🇧🇬" },
  { name: "Burkina Faso", code: "BF", flag: "🇧🇫" },
  { name: "Burundi", code: "BI", flag: "🇧🇮" },
  { name: "Cabo Verde", code: "CV", flag: "🇨🇻" },
  { name: "Cambodia", code: "KH", flag: "🇰🇭" },
  { name: "Cameroon", code: "CM", flag: "🇨🇲" },
  { name: "Canada", code: "CA", flag: "🇨🇦" },
  { name: "Cayman Islands", code: "KY", flag: "🇰🇾" },
  { name: "Central African Republic", code: "CF", flag: "🇨🇫" },
  { name: "Chad", code: "TD", flag: "🇹🇩" },
  { name: "Chile", code: "CL", flag: "🇨🇱" },
  { name: "China", code: "CN", flag: "🇨🇳" },
  { name: "Colombia", code: "CO", flag: "🇨🇴" },
  { name: "Comoros", code: "KM", flag: "🇰🇲" },
  { name: "Congo (Brazzaville)", code: "CG", flag: "🇨🇬" },
  { name: "Congo (Kinshasa)", code: "CD", flag: "🇨🇩" },
  { name: "Cook Islands", code: "CK", flag: "🇨🇰" },
  { name: "Costa Rica", code: "CR", flag: "🇨🇷" },
  { name: "Côte d'Ivoire", code: "CI", flag: "🇨🇮" },
  { name: "Croatia", code: "HR", flag: "🇭🇷" },
  { name: "Cuba", code: "CU", flag: "🇨🇺" },
  { name: "Curaçao", code: "CW", flag: "🇨🇼" },
  { name: "Cyprus", code: "CY", flag: "🇨🇾" },
  { name: "Czech Republic", code: "CZ", flag: "🇨🇿" },
  { name: "Denmark", code: "DK", flag: "🇩🇰" },
  { name: "Djibouti", code: "DJ", flag: "🇩🇯" },
  { name: "Dominica", code: "DM", flag: "🇩🇲" },
  { name: "Dominican Republic", code: "DO", flag: "🇩🇴" },
  { name: "Ecuador", code: "EC", flag: "🇪🇨" },
  { name: "Egypt", code: "EG", flag: "🇪🇬" },
  { name: "El Salvador", code: "SV", flag: "🇸🇻" },
  { name: "Equatorial Guinea", code: "GQ", flag: "🇬🇶" },
  { name: "Eritrea", code: "ER", flag: "🇪🇷" },
  { name: "Estonia", code: "EE", flag: "🇪🇪" },
  { name: "Eswatini", code: "SZ", flag: "🇸🇿" },
  { name: "Ethiopia", code: "ET", flag: "🇪🇹" },
  { name: "Falkland Islands", code: "FK", flag: "🇫🇰" },
  { name: "Faroe Islands", code: "FO", flag: "🇫🇴" },
  { name: "Fiji", code: "FJ", flag: "🇫🇯" },
  { name: "Finland", code: "FI", flag: "🇫🇮" },
  { name: "France", code: "FR", flag: "🇫🇷" },
  { name: "French Polynesia", code: "PF", flag: "🇵🇫" },
  { name: "Gabon", code: "GA", flag: "🇬🇦" },
  { name: "Gambia", code: "GM", flag: "🇬🇲" },
  { name: "Georgia", code: "GE", flag: "🇬🇪" },
  { name: "Germany", code: "DE", flag: "🇩🇪" },
  { name: "Ghana", code: "GH", flag: "🇬🇭" },
  { name: "Gibraltar", code: "GI", flag: "🇬🇮" },
  { name: "Greece", code: "GR", flag: "🇬🇷" },
  { name: "Greenland", code: "GL", flag: "🇬🇱" },
  { name: "Grenada", code: "GD", flag: "🇬🇩" },
  { name: "Guam", code: "GU", flag: "🇬🇺" },
  { name: "Guatemala", code: "GT", flag: "🇬🇹" },
  { name: "Guinea", code: "GN", flag: "🇬🇳" },
  { name: "Guinea-Bissau", code: "GW", flag: "🇬🇼" },
  { name: "Guyana", code: "GY", flag: "🇬🇾" },
  { name: "Haiti", code: "HT", flag: "🇭🇹" },
  { name: "Honduras", code: "HN", flag: "🇭🇳" },
  { name: "Hong Kong", code: "HK", flag: "🇭🇰" },
  { name: "Hungary", code: "HU", flag: "🇭🇺" },
  { name: "Iceland", code: "IS", flag: "🇮🇸" },
  { name: "India", code: "IN", flag: "🇮🇳" },
  { name: "Indonesia", code: "ID", flag: "🇮🇩" },
  { name: "Iran", code: "IR", flag: "🇮🇷" },
  { name: "Iraq", code: "IQ", flag: "🇮🇶" },
  { name: "Ireland", code: "IE", flag: "🇮🇪" },
  { name: "Israel", code: "IL", flag: "🇮🇱" },
  { name: "Italy", code: "IT", flag: "🇮🇹" },
  { name: "Jamaica", code: "JM", flag: "🇯🇲" },
  { name: "Japan", code: "JP", flag: "🇯🇵" },
  { name: "Jordan", code: "JO", flag: "🇯🇴" },
  { name: "Kazakhstan", code: "KZ", flag: "🇰🇿" },
  { name: "Kenya", code: "KE", flag: "🇰🇪" },
  { name: "Kiribati", code: "KI", flag: "🇰🇮" },
  { name: "Kosovo", code: "XK", flag: "🇽🇰" },
  { name: "Kuwait", code: "KW", flag: "🇰🇼" },
  { name: "Kyrgyzstan", code: "KG", flag: "🇰🇬" },
  { name: "Laos", code: "LA", flag: "🇱🇦" },
  { name: "Latvia", code: "LV", flag: "🇱🇻" },
  { name: "Lebanon", code: "LB", flag: "🇱🇧" },
  { name: "Lesotho", code: "LS", flag: "🇱🇸" },
  { name: "Liberia", code: "LR", flag: "🇱🇷" },
  { name: "Libya", code: "LY", flag: "🇱🇾" },
  { name: "Liechtenstein", code: "LI", flag: "🇱🇮" },
  { name: "Lithuania", code: "LT", flag: "🇱🇹" },
  { name: "Luxembourg", code: "LU", flag: "🇱🇺" },
  { name: "Macao", code: "MO", flag: "🇲🇴" },
  { name: "Madagascar", code: "MG", flag: "🇲🇬" },
  { name: "Malawi", code: "MW", flag: "🇲🇼" },
  { name: "Malaysia", code: "MY", flag: "🇲🇾" },
  { name: "Maldives", code: "MV", flag: "🇲🇻" },
  { name: "Mali", code: "ML", flag: "🇲🇱" },
  { name: "Malta", code: "MT", flag: "🇲🇹" },
  { name: "Marshall Islands", code: "MH", flag: "🇲🇭" },
  { name: "Mauritania", code: "MR", flag: "🇲🇷" },
  { name: "Mauritius", code: "MU", flag: "🇲🇺" },
  { name: "Mexico", code: "MX", flag: "🇲🇽" },
  { name: "Micronesia", code: "FM", flag: "🇫🇲" },
  { name: "Moldova", code: "MD", flag: "🇲🇩" },
  { name: "Monaco", code: "MC", flag: "🇲🇨" },
  { name: "Mongolia", code: "MN", flag: "🇲🇳" },
  { name: "Montenegro", code: "ME", flag: "🇲🇪" },
  { name: "Montserrat", code: "MS", flag: "🇲🇸" },
  { name: "Morocco", code: "MA", flag: "🇲🇦" },
  { name: "Mozambique", code: "MZ", flag: "🇲🇿" },
  { name: "Myanmar", code: "MM", flag: "🇲🇲" },
  { name: "Namibia", code: "NA", flag: "🇳🇦" },
  { name: "Nauru", code: "NR", flag: "🇳🇷" },
  { name: "Nepal", code: "NP", flag: "🇳🇵" },
  { name: "Netherlands", code: "NL", flag: "🇳🇱" },
  { name: "New Caledonia", code: "NC", flag: "🇳🇨" },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿" },
  { name: "Nicaragua", code: "NI", flag: "🇳🇮" },
  { name: "Niger", code: "NE", flag: "🇳🇪" },
  { name: "Nigeria", code: "NG", flag: "🇳🇬" },
  { name: "North Macedonia", code: "MK", flag: "🇲🇰" },
  { name: "Northern Mariana Islands", code: "MP", flag: "🇲🇵" },
  { name: "Norway", code: "NO", flag: "🇳🇴" },
  { name: "Oman", code: "OM", flag: "🇴🇲" },
  { name: "Pakistan", code: "PK", flag: "🇵🇰" },
  { name: "Palau", code: "PW", flag: "🇵🇼" },
  { name: "Palestine", code: "PS", flag: "🇵🇸" },
  { name: "Panama", code: "PA", flag: "🇵🇦" },
  { name: "Papua New Guinea", code: "PG", flag: "🇵🇬" },
  { name: "Paraguay", code: "PY", flag: "🇵🇾" },
  { name: "Peru", code: "PE", flag: "🇵🇪" },
  { name: "Philippines", code: "PH", flag: "🇵🇭" },
  { name: "Poland", code: "PL", flag: "🇵🇱" },
  { name: "Portugal", code: "PT", flag: "🇵🇹" },
  { name: "Puerto Rico", code: "PR", flag: "🇵🇷" },
  { name: "Qatar", code: "QA", flag: "🇶🇦" },
  { name: "Romania", code: "RO", flag: "🇷🇴" },
  { name: "Russia", code: "RU", flag: "🇷🇺" },
  { name: "Rwanda", code: "RW", flag: "🇷🇼" },
  { name: "Saint Kitts and Nevis", code: "KN", flag: "🇰🇳" },
  { name: "Saint Lucia", code: "LC", flag: "🇱🇨" },
  { name: "Saint Vincent and the Grenadines", code: "VC", flag: "🇻🇨" },
  { name: "Samoa", code: "WS", flag: "🇼🇸" },
  { name: "San Marino", code: "SM", flag: "🇸🇲" },
  { name: "Sao Tome and Principe", code: "ST", flag: "🇸🇹" },
  { name: "Saudi Arabia", code: "SA", flag: "🇸🇦" },
  { name: "Senegal", code: "SN", flag: "🇸🇳" },
  { name: "Serbia", code: "RS", flag: "🇷🇸" },
  { name: "Seychelles", code: "SC", flag: "🇸🇨" },
  { name: "Sierra Leone", code: "SL", flag: "🇸🇱" },
  { name: "Singapore", code: "SG", flag: "🇸🇬" },
  { name: "Sint Maarten", code: "SX", flag: "🇸🇽" },
  { name: "Slovakia", code: "SK", flag: "🇸🇰" },
  { name: "Slovenia", code: "SI", flag: "🇸🇮" },
  { name: "Solomon Islands", code: "SB", flag: "🇸🇧" },
  { name: "Somalia", code: "SO", flag: "🇸🇴" },
  { name: "South Africa", code: "ZA", flag: "🇿🇦" },
  { name: "South Korea", code: "KR", flag: "🇰🇷" },
  { name: "South Sudan", code: "SS", flag: "🇸🇸" },
  { name: "Spain", code: "ES", flag: "🇪🇸" },
  { name: "Sri Lanka", code: "LK", flag: "🇱🇰" },
  { name: "Sudan", code: "SD", flag: "🇸🇩" },
  { name: "Suriname", code: "SR", flag: "🇸🇷" },
  { name: "Sweden", code: "SE", flag: "🇸🇪" },
  { name: "Switzerland", code: "CH", flag: "🇨🇭" },
  { name: "Syria", code: "SY", flag: "🇸🇾" },
  { name: "Taiwan", code: "TW", flag: "🇹🇼" },
  { name: "Tajikistan", code: "TJ", flag: "🇹🇯" },
  { name: "Tanzania", code: "TZ", flag: "🇹🇿" },
  { name: "Thailand", code: "TH", flag: "🇹🇭" },
  { name: "Timor-Leste", code: "TL", flag: "🇹🇱" },
  { name: "Togo", code: "TG", flag: "🇹🇬" },
  { name: "Tonga", code: "TO", flag: "🇹🇴" },
  { name: "Trinidad and Tobago", code: "TT", flag: "🇹🇹" },
  { name: "Tunisia", code: "TN", flag: "🇹🇳" },
  { name: "Turkey", code: "TR", flag: "🇹🇷" },
  { name: "Turkmenistan", code: "TM", flag: "🇹🇲" },
  { name: "Turks and Caicos Islands", code: "TC", flag: "🇹🇨" },
  { name: "Tuvalu", code: "TV", flag: "🇹🇻" },
  { name: "Uganda", code: "UG", flag: "🇺🇬" },
  { name: "Ukraine", code: "UA", flag: "🇺🇦" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧" },
  { name: "United States", code: "US", flag: "🇺🇸" },
  { name: "Uruguay", code: "UY", flag: "🇺🇾" },
  { name: "Uzbekistan", code: "UZ", flag: "🇺🇿" },
  { name: "Vanuatu", code: "VU", flag: "🇻🇺" },
  { name: "Vatican City", code: "VA", flag: "🇻🇦" },
  { name: "Venezuela", code: "VE", flag: "🇻🇪" },
  { name: "Vietnam", code: "VN", flag: "🇻🇳" },
  { name: "Virgin Islands (US)", code: "VI", flag: "🇻🇮" },
  { name: "Western Sahara", code: "EH", flag: "🇪🇭" },
  { name: "Yemen", code: "YE", flag: "🇾🇪" },
  { name: "Zambia", code: "ZM", flag: "🇿🇲" },
  { name: "Zimbabwe", code: "ZW", flag: "🇿🇼" },
];

const emptyProfile = {
  personalInfo: {
    profileImage: "",
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    country: "",
    countryCode: "",
    language: "",
    timezone: "",
  },
  billingAddress: {
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  },
  withdrawalInfo: {
    paymentMethod: "",
    bankDetails: "",
    usdtWallet: "",
    binanceDetails: "",
    paypalWiseDetails: "",
  },
};

export default function Profile() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(emptyProfile);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [previewImage, setPreviewImage] = useState<string>("");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: response } = await api.get("/profile");
      return response.profile;
    },
    enabled: Boolean(user),
  });

  useEffect(() => {
    if (data) {
      const profileData = {
        personalInfo: {
          profileImage: data.personalInfo?.profileImage || "",
          firstName: data.personalInfo?.firstName || "",
          lastName: data.personalInfo?.lastName || "",
          username: data.personalInfo?.username || "",
          email: data.personalInfo?.email || data.email || "",
          phone: data.personalInfo?.phone || "",
          dateOfBirth: data.personalInfo?.dateOfBirth || "",
          gender: data.personalInfo?.gender || "",
          country: data.personalInfo?.country || "",
          countryCode: data.personalInfo?.countryCode || "",
          language: data.personalInfo?.language || "",
          timezone: data.personalInfo?.timezone || "",
        },
        billingAddress: {
          address: data.billingAddress?.address || "",
          city: data.billingAddress?.city || "",
          state: data.billingAddress?.state || "",
          zip: data.billingAddress?.zip || "",
          country: data.billingAddress?.country || "",
        },
        withdrawalInfo: {
          paymentMethod: data.withdrawalInfo?.paymentMethod || "",
          bankDetails: data.withdrawalInfo?.bankDetails || "",
          usdtWallet: data.withdrawalInfo?.usdtWallet || "",
          binanceDetails: data.withdrawalInfo?.binanceDetails || "",
          paypalWiseDetails: data.withdrawalInfo?.paypalWiseDetails || "",
        },
      };
      setForm(profileData);
      setPreviewImage(profileData.personalInfo.profileImage || "");
      const existingCountry = countryOptions.find((country) => country.name === profileData.personalInfo.country || country.code === profileData.personalInfo.countryCode);
      setCountrySearch(existingCountry ? `${existingCountry.flag} ${existingCountry.name} (${existingCountry.code})` : profileData.personalInfo.country || "");
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: async (payload: typeof form) => api.put("/profile", payload),
    onSuccess: async () => {
      setStatus({ type: "success", message: "Profile updated successfully." });
      await queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (error: any) => {
      setStatus({ type: "error", message: error?.message || "Unable to save profile changes." });
    },
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus({ type: "error", message: "Please upload an image file." });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setStatus({ type: "error", message: "Image must be smaller than 2MB." });
      return;
    }

    const fileReader = new FileReader();
    fileReader.onload = () => {
      const result = fileReader.result as string;
      setPreviewImage(result);
      setForm((current) => ({
        ...current,
        personalInfo: {
          ...current.personalInfo,
          profileImage: result,
        },
      }));
    };
    fileReader.readAsDataURL(file);
  };

  const handleCountrySelect = (country: { name: string; code: string; flag: string }) => {
    setForm((current) => ({
      ...current,
      personalInfo: {
        ...current.personalInfo,
        country: country.name,
        countryCode: country.code,
      },
    }));
    setCountrySearch(`${country.flag} ${country.name} (${country.code})`);
    setCountryOpen(false);
  };

  const handleSubmit = () => {
    let payload = form;
    const trimmedSearch = countrySearch.trim();

    if (trimmedSearch) {
      const matchedCountry = countryOptions.find((country) => {
        const label = `${country.flag} ${country.name} (${country.code})`;
        const search = trimmedSearch.toLowerCase();
        return label.toLowerCase().includes(search) || country.name.toLowerCase().includes(search) || country.code.toLowerCase().includes(search);
      });

      if (!matchedCountry) {
        setStatus({ type: "error", message: "Please select a valid country from the list." });
        return;
      }

      payload = {
        ...form,
        personalInfo: {
          ...form.personalInfo,
          country: matchedCountry.name,
          countryCode: matchedCountry.code,
        },
      };
    }

    setForm(payload);
    setStatus(null);
    updateMutation.mutate(payload);
  };

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return countryOptions;
    const search = countrySearch.toLowerCase();
    return countryOptions.filter((country) => {
      const label = `${country.flag} ${country.name} (${country.code})`.toLowerCase();
      return label.includes(search) || country.name.toLowerCase().includes(search) || country.code.toLowerCase().includes(search);
    });
  }, [countrySearch]);

  const personalSummary = useMemo(() => [
    { label: "Name", value: [form.personalInfo.firstName, form.personalInfo.lastName].filter(Boolean).join(" ") || user?.name || "—" },
    { label: "Username", value: form.personalInfo.username || "—" },
    { label: "Email", value: form.personalInfo.email || user?.email || "—" },
    { label: "Phone", value: form.personalInfo.phone || "—" },
    { label: "DOB", value: form.personalInfo.dateOfBirth || "—" },
    { label: "Country", value: form.personalInfo.country || "—" },
  ], [form.personalInfo, user]);

  if (!user) return null;

  return (
    <div className="space-y-6 text-white">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/15 via-slate-900/70 to-purple-500/10 p-6 shadow-panel">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-sky-300">
              <ShieldCheck size={14} />
              Secure account workspace
            </div>
            <h1 className="mt-4 text-3xl font-semibold">Personal Information</h1>
            <p className="mt-2 text-sm text-white/60">Manage your profile, payout details, and global account preferences from one premium dashboard.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">Account status</p>
            <div className="mt-2 flex items-center gap-2 text-white">
              {user.isEmailVerified ? <CheckCircle2 size={16} className="text-emerald-300" /> : <AlertCircle size={16} className="text-amber-300" />}
              <span>{user.isEmailVerified ? "Email verified" : "Verification pending"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Profile photo</h2>
              <p className="mt-1 text-sm text-white/50">Upload a new image for a more polished identity across the platform.</p>
            </div>
            <label className="cursor-pointer rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:bg-white/10">
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              <span className="flex items-center gap-2">
                <Camera size={16} />
                Upload image
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 text-white/50">
              {previewImage ? <img src={previewImage} alt="Profile preview" className="h-full w-full object-cover" /> : <span className="text-sm">Photo</span>}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
              Supported formats: PNG, JPG, JPEG, WEBP. Max size: 2MB.
            </div>
          </div>
        </Card>

        <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-white/70">
            <Mail size={16} className="text-sky-300" />
            Account overview
          </div>
          <div className="mt-4 grid gap-3">
            {personalSummary.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-white/35">{item.label}</p>
                <p className="mt-1 font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Personal Information</h2>
            <p className="mt-1 text-sm text-white/50">Keep your identity aligned with your global earning account.</p>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
            Live profile
          </div>
        </div>

        {isLoading ? (
          <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-8 text-sm text-white/60">
            <Loader2 size={16} className="animate-spin" />
            Loading profile...
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Input label="First Name" value={form.personalInfo.firstName} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, firstName: e.target.value } }))} />
            <Input label="Last Name" value={form.personalInfo.lastName} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, lastName: e.target.value } }))} />
            <Input label="Username" value={form.personalInfo.username} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, username: e.target.value } }))} />
            <Input label="Email Address" value={form.personalInfo.email} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, email: e.target.value } }))} />
            <Input label="Phone Number" value={form.personalInfo.phone} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, phone: e.target.value } }))} />
            <Input label="Date of Birth" type="date" value={form.personalInfo.dateOfBirth} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, dateOfBirth: e.target.value } }))} />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/70">Gender</label>
              <select
                value={form.personalInfo.gender}
                onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, gender: e.target.value } }))}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all duration-200 focus:border-primary/60 focus:ring-1 focus:ring-primary/60"
              >
                <option value="" className="bg-slate-900">Select gender</option>
                {genderOptions.map((option) => (
                  <option key={option} value={option} className="bg-slate-900">
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/70">Country</label>
              <div className="relative">
                <input
                  value={countrySearch}
                  onFocus={() => setCountryOpen(true)}
                  onChange={(e) => {
                    setCountrySearch(e.target.value);
                    setCountryOpen(true);
                  }}
                  placeholder="Search country"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pr-10 text-sm text-white placeholder:text-white/40 outline-none transition-all duration-200 focus:border-primary/60 focus:ring-1 focus:ring-primary/60"
                />
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/50" />
              </div>
              {countryOpen && filteredCountries.length > 0 && (
                <div className="absolute z-20 mt-14 max-h-60 w-full overflow-auto rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl">
                  {filteredCountries.map((country) => {
                    const isSelected = form.personalInfo.country === country.name || form.personalInfo.countryCode === country.code;
                    return (
                      <button
                        key={country.code}
                        type="button"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => handleCountrySelect(country)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${isSelected ? "bg-primary/15 text-white" : "text-white/70 hover:bg-white/10"}`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{country.flag}</span>
                          <span>{country.name}</span>
                        </span>
                        <span className="text-white/45">{country.code}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <Input label="Language" value={form.personalInfo.language} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, language: e.target.value } }))} />
            <Input label="Timezone" value={form.personalInfo.timezone} onChange={(e) => setForm((current) => ({ ...current, personalInfo: { ...current.personalInfo, timezone: e.target.value } }))} />
          </div>
        )}

        {status && (
          <div className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${status.type === "success" ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" : "border-red-400/20 bg-red-500/10 text-red-300"}`}>
            {status.message}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-white/50">Email changes require verification before they take effect.</div>
          <button type="button" onClick={handleSubmit} disabled={updateMutation.isPending} className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
            {updateMutation.isPending ? <><Loader2 size={16} className="mr-2 animate-spin" />Saving...</> : "Save Changes"}
          </button>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Globe2 size={18} className="text-sky-300" />
            Billing Address
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label="Address" value={form.billingAddress.address} onChange={(e) => setForm((current) => ({ ...current, billingAddress: { ...current.billingAddress, address: e.target.value } }))} />
            <Input label="City" value={form.billingAddress.city} onChange={(e) => setForm((current) => ({ ...current, billingAddress: { ...current.billingAddress, city: e.target.value } }))} />
            <Input label="State" value={form.billingAddress.state} onChange={(e) => setForm((current) => ({ ...current, billingAddress: { ...current.billingAddress, state: e.target.value } }))} />
            <Input label="ZIP" value={form.billingAddress.zip} onChange={(e) => setForm((current) => ({ ...current, billingAddress: { ...current.billingAddress, zip: e.target.value } }))} />
            <Input className="md:col-span-2" label="Country" value={form.billingAddress.country} onChange={(e) => setForm((current) => ({ ...current, billingAddress: { ...current.billingAddress, country: e.target.value } }))} />
          </div>
        </Card>

        <Card className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Wallet2 size={18} className="text-emerald-300" />
            Withdrawal Information
          </div>
          <div className="mt-5 grid gap-4">
            <Input label="Payment Method" value={form.withdrawalInfo.paymentMethod} onChange={(e) => setForm((current) => ({ ...current, withdrawalInfo: { ...current.withdrawalInfo, paymentMethod: e.target.value } }))} />
            <Input label="Bank Details" value={form.withdrawalInfo.bankDetails} onChange={(e) => setForm((current) => ({ ...current, withdrawalInfo: { ...current.withdrawalInfo, bankDetails: e.target.value } }))} />
            <Input label="USDT Wallet" value={form.withdrawalInfo.usdtWallet} onChange={(e) => setForm((current) => ({ ...current, withdrawalInfo: { ...current.withdrawalInfo, usdtWallet: e.target.value } }))} />
            <Input label="Binance Details" value={form.withdrawalInfo.binanceDetails} onChange={(e) => setForm((current) => ({ ...current, withdrawalInfo: { ...current.withdrawalInfo, binanceDetails: e.target.value } }))} />
            <Input label="PayPal / Wise Details" value={form.withdrawalInfo.paypalWiseDetails} onChange={(e) => setForm((current) => ({ ...current, withdrawalInfo: { ...current.withdrawalInfo, paypalWiseDetails: e.target.value } }))} />
          </div>
        </Card>
      </div>
    </div>
  );
}
