import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

export default function Reports() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["daily-reports"],
    queryFn: async () => {
      const res = await api.get("/analytics/daily-reports");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white p-6 text-black shadow-xl">
        Loading reports...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl bg-white p-6 text-red-500 shadow-xl">
        Failed to load reports.
      </div>
    );
  }

  const reports = data.reports || data || [];

  return (
    <div className="rounded-2xl bg-white text-black p-6 shadow-xl">
      <h2 className="text-blue-700 font-bold text-xl mb-5">
        📄 Daily Reports
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left bg-slate-100">
              <th className="p-3">Date</th>
              <th className="p-3">Views</th>
              <th className="p-3">Earnings</th>
              <th className="p-3">CPM</th>
              <th className="p-3">Referral</th>
            </tr>
          </thead>

          <tbody>
            {reports.length ? (
              reports.map((item: any, index: number) => (
                <tr
                  key={item._id || index}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-3">
                    {item.date || item._id}
                  </td>

                  <td className="p-3">
                    {item.views || 0}
                  </td>

                  <td className="p-3">
                    ${(item.earnings || 0).toFixed(4)}
                  </td>

                  <td className="p-3">
                    {item.cpm
                      ? item.cpm.toFixed(2)
                      : item.views
                      ? (((item.earnings || 0) / item.views) * 1000).toFixed(2)
                      : "0.00"}
                  </td>

                  <td className="p-3">
                    ${(item.referralEarnings || 0).toFixed(4)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-5 text-center text-gray-500"
                >
                  No reports available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}