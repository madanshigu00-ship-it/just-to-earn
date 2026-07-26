import logo from "@/assets/logo.png";

export default function Logo() {
  return (
    <img
      src={logo}
      alt="Logo"
      className="w-12 h-12 object-contain"
    />
  );
}