import { useQuery } from "@tanstack/react-query";
import {
  Link2,
  MousePointerClick,
  Globe2,
  Smartphone,
  Plus,
  TrendingUp,
  Zap,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Logo from "@/components/Logo";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import Statistics from "./Statistics";
import Reports from "@/components/dashboard/Reports";
import TopLinks from "@/components/dashboard/TopLinks";
interface Overview {
  totalLinks: number;
  totalClicks: number;
  totalEarnings: number;
  countries: number;
  devices: {
    name: string;
    value: number;
  }[];
  recentActivity: any[];
}


const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
];


export default function DashboardHome() {

  const { user } = useAuth();


  const { data, isLoading } = useQuery<
    { success: boolean } & Overview
  >({

    queryKey: [
      "analytics-overview",
      user?.id ?? "guest",
    ],
    enabled: Boolean(user?.id),
    queryFn: async () =>
      (
        await api.get(
          "/analytics/overview"
        )
      ).data,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

const { data: walletData } = useQuery({
  queryKey: ["wallet"],
  enabled: Boolean(user?.id),
  queryFn: async () => {
    const res = await api.get("/wallet");
    return res.data;
  },
});

  const stats = [

    {
      title: "Total Links",
      value: data?.totalLinks ?? 0,
      icon: Link2,
      growth: "+12%",
    },

{
  title: "Wallet Balance",
  value: `$${walletData?.wallet?.balance?.toFixed(4) ?? "0.0000"}`,
  icon: TrendingUp,
  growth: "Available",
},

{
  title: "Total Earned",
  value: `$${walletData?.wallet?.totalEarned?.toFixed(4) ?? "0.0000"}`,
  icon: TrendingUp,
  growth: "Lifetime",
},

{
  title: "Pending Earnings",
  value: `$${walletData?.wallet?.pending?.toFixed(4) ?? "0.0000"}`,
  icon: Zap,
  growth: "Pending",
},

    {
      title: "Total Clicks",
      value: data?.totalClicks ?? 0,
      icon: MousePointerClick,
      growth: "+24%",
    },
{
  title: "Countries Reached",
  value: data?.countries ?? 0,
  icon: Globe2,
  growth: "+8%",
},
{
  title: "Estimated Revenue",
  value: `$${(data?.totalEarnings ?? 0).toFixed(2)}`,
  icon: TrendingUp,
  growth: "+12%",
},

  ];



  return (

    <div className="space-y-8 text-white">

<div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

  <div className="flex items-center gap-4">

    <Logo />

    <div>
      <h1 className="text-3xl font-bold tracking-tight">
        Welcome{user ? `, ${user.name.split(" ")[0]}` : ""}
      </h1>

      <p className="mt-2 text-white/50">
        Track your links, clicks and earnings from one place.
      </p>
    </div>

  </div>

  <Link to="/dashboard/create">
    <Button className="flex items-center gap-2">
      <Plus size={18} />
      Create Link
    </Button>
  </Link>

</div>


<div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {stats.map(
          ({
            title,
            value,
            icon: Icon,
            growth
          }) => (
<Card
  key={title}
  className="
  relative overflow-hidden
  rounded-2xl
  border border-white/10
  bg-gradient-to-br
  from-slate-900/80
  to-slate-800/40
  backdrop-blur-xl
  shadow-xl
  hover:border-primary/50
  hover:scale-[1.03]
  hover:shadow-2xl
  transition-all
  duration-300
  "
>


            <div className="flex justify-between">


              <div>


                <p className="text-sm text-white/50">

                  {title}

                </p>


                <h2 className="mt-3 text-3xl font-bold">

                  {
                    isLoading
                    ? "—"
                    : value
                  }

                </h2>



                <p className="mt-2 text-xs text-green-400">

                  {growth}

                </p>


              </div>



              <div className="
              flex h-11 w-11
              items-center justify-center
              rounded-xl
              bg-primary/20
              text-primary-light
              ">

                <Icon size={22}/>

              </div>



            </div>


          </Card>

        ))}


      </div>

<div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-5">

  <h2 className="mb-4 text-xl font-semibold">
    📊 Statistics Overview
  </h2>

  <Statistics />

</div>


<div className="mt-8">
  <Reports />
</div>


<div className="mt-8">
  <TopLinks />
</div>


{/* CHART + ACTIVITY */}

<div className="grid gap-5 lg:grid-cols-2">


<Card
className="
rounded-2xl
border border-white/10
bg-gradient-to-br
from-slate-900/80
to-slate-800/40
backdrop-blur-xl
shadow-xl
"
>

          <div className="mb-5 flex items-center gap-2">


            <Smartphone
            size={20}
            className="text-primary-light"
            />


            <h2 className="font-semibold">



              Device Analytics

            </h2>


          </div>



          {
            data?.devices?.length ? (


              <ResponsiveContainer
              width="100%"
              height={260}
              >

                <PieChart>


                  <Pie

                  data={data.devices}

                  dataKey="value"

                  nameKey="name"

                  innerRadius={60}

                  outerRadius={90}

                  >

                    {
                      data.devices.map(
                        (_,i)=>(

                        <Cell
                        key={i}
                        fill={
                          COLORS[
                            i %
                            COLORS.length
                          ]
                        }
                        />

                      ))
                    }

                  </Pie>


                  <Tooltip/>

                </PieChart>


              </ResponsiveContainer>


            ) : (


              <div className="
              flex h-60 items-center justify-center
              text-white/40
              ">

                No analytics yet


              </div>


            )

          }


        </Card>



<Card
className="
rounded-2xl
border border-white/10
bg-gradient-to-br
from-slate-900/80
to-slate-800/40
backdrop-blur-xl
shadow-xl
"
>
      


          <div className="flex items-center gap-2 mb-5">


            <Zap
            size={20}
            className="text-yellow-400"
            />


            <h2 className="font-semibold">

              Recent Activity

            </h2>


          </div>




          {
            data?.recentActivity?.length ? (


              <div className="space-y-4">


              {
                data.recentActivity.map(
                  (item:any)=>(

                  <div
                  key={item._id}
                  className="
                  flex justify-between
                  rounded-xl
                  bg-black/20
                  p-4
                  "
                  >


                    <span>

                      {item.urlId?.shortCode ||
                      "Link"}

                    </span>


                    <span className="text-xs text-white/40">

                      {
                      new Date(
                        item.timestamp
                      )
                      .toLocaleDateString()
                      }

                    </span>


                  </div>

                ))

              }


              </div>


            ) : (


              <div className="
              flex h-60 items-center justify-center
              text-white/40
              ">

                No activity yet


              </div>


            )

          }



        </Card>



      </div>



    </div>

  );
}