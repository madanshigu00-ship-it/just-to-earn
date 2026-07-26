import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

export default function TopLinks() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["top-links"],
    queryFn: async () => {
      const res = await api.get("/analytics/dashboard");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white p-6 text-black shadow-xl">
        Loading top links...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl bg-white p-6 text-red-500 shadow-xl">
        Failed to load top links.
      </div>
    );
  }

  return (
    <div
      className="
        rounded-2xl
        bg-white
        text-black
        p-6
        shadow-xl
      "
    >
      <h2
        className="
          text-blue-700
          font-bold
          text-xl
          mb-5
        "
      >
        🔗 Top 10 Links
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr
              className="
                border-b
                bg-slate-100
                text-left
              "
            >
              <th className="p-3">Alias</th>
              <th className="p-3">Views</th>
              <th className="p-3">Earnings</th>
            </tr>
          </thead>

          <tbody>
            {data.topLinks?.length ? (
              data.topLinks.map((link: any) => (
                <tr
                  key={link._id}
                  className="
                    border-b
                    hover:bg-slate-50
                  "
                >
                  <td className="p-3">
                    {link.shortCode}
                  </td>

                  <td className="p-3">
                    {link.clicks}
                  </td>

                  <td className="p-3">
                    ${((link.clicks * 2) / 1000).toFixed(4)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="p-5 text-center text-gray-500"
                >
                  No links found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}