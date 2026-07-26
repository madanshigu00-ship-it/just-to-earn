import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

import {
  Eye,
  DollarSign,
  Globe,
  Smartphone
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


export default function Statistics() {


  const { data, isLoading } = useQuery({

    queryKey:["statistics"],

    queryFn: async()=>{

      const res = await api.get(
        "/analytics/statistics"
      );

      return res.data;

    },

  });



  if(isLoading){

    return (

      <div className="
      text-white/50
      p-5
      ">

        Loading statistics...

      </div>

    );

  }



  return (

    <div className="
    space-y-5
    ">



      {/* SUMMARY CARDS */}

      <div className="
      grid
      grid-cols-2
      lg:grid-cols-4
      gap-4
      ">


        <StatCard
          icon={<Eye size={18}/>}
          title="Total Views"
          value={data?.totalViews || 0}
        />


        <StatCard
          icon={<DollarSign size={18}/>}
          title="Revenue"
          value={`$${data?.earnings?.toFixed(4) || "0.0000"}`}
        />


        <StatCard
          icon={<Globe size={18}/>}
          title="Countries"
          value={data?.countries?.length || 0}
        />


        <StatCard
          icon={<Smartphone size={18}/>}
          title="Devices"
          value={data?.devices?.length || 0}
        />


      </div>





      {/* ANALYTICS GRAPH */}


      <div className="
      rounded-2xl
      border
      border-white/10
      bg-gradient-to-br
      from-slate-900
      to-slate-800
      p-5
      ">



        <div className="
        flex
        justify-between
        items-center
        mb-5
        ">


          <h2 className="
          font-semibold
          text-lg
          ">

            📊 Statistics

          </h2>



          <select
          className="
          bg-black/30
          border
          border-white/10
          rounded-xl
          px-4
          py-2
          text-sm
          "
          >

            <option>
              July 2026
            </option>

          </select>



        </div>




        <ResponsiveContainer
        width="100%"
        height={300}
        >


          <LineChart
          data={data?.chart || []}
          >


            <CartesianGrid
            strokeDasharray="3 3"
            strokeOpacity={0.15}
            />


            <XAxis
            dataKey="date"
            tickFormatter={(v)=>v.slice(5)}
            />


            <YAxis
            allowDecimals={false}
            />


            <Tooltip />



            <Line

            type="monotone"

            dataKey="views"

            stroke="#22c55e"

            strokeWidth={3}

            dot={{
              r:4
            }}

            />


          </LineChart>



        </ResponsiveContainer>




        <p className="
        text-xs
        text-white/40
        text-center
        mt-3
        ">

          Data is reported in Asia/Kathmandu timezone

        </p>


      </div>







      {/* COUNTRY + DEVICE */}



      <div className="
      grid
      md:grid-cols-2
      gap-5
      ">



        {/* COUNTRIES */}


        <div className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-5
        ">


          <div className="
          flex
          items-center
          gap-2
          mb-4
          ">

            <Globe size={18}/>

            <h3 className="font-semibold">

              🌍 Top Countries

            </h3>

          </div>



          {
            data?.countries?.length ? (

              data.countries.map(
                (c:any)=>(

                <div
                key={c.name}
                className="
                flex
                justify-between
                bg-black/20
                rounded-lg
                px-3
                py-2
                mb-2
                "
                >

                  <span>
                    {c.name}
                  </span>


                  <span className="
                  text-green-400
                  font-bold
                  ">

                    {c.value}

                  </span>


                </div>

              ))

            ):(

              <p className="text-white/40">
                No country data
              </p>

            )
          }


        </div>







        {/* DEVICES */}


        <div className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-5
        ">


          <div className="
          flex
          items-center
          gap-2
          mb-4
          ">

            <Smartphone size={18}/>


            <h3 className="font-semibold">

              📱 Devices

            </h3>


          </div>




          {
            data?.devices?.length ? (

              data.devices.map(
                (d:any)=>(


                <div
                key={d.name}
                className="mb-4"
                >


                  <div className="
                  flex
                  justify-between
                  text-sm
                  ">


                    <span>
                      {d.name}
                    </span>


                    <span>
                      {d.value}%
                    </span>


                  </div>



                  <div className="
                  h-2
                  bg-white/10
                  rounded-full
                  mt-2
                  overflow-hidden
                  ">


                    <div
                    className="
                    h-full
                    bg-green-500
                    "
                    style={{
                      width:`${d.value}%`
                    }}
                    />


                  </div>


                </div>


              ))

            ):(

              <p className="text-white/40">
                No device data
              </p>

            )
          }



        </div>



      </div>



    </div>

  );

}





function StatCard({

icon,
title,
value

}:{

icon:any;
title:string;
value:any;

}){


return (

<div className="
rounded-2xl
border
border-white/10
bg-gradient-to-br
from-white/10
to-white/5
p-4
">


<div className="
flex
items-center
gap-2
text-white/50
text-sm
">

{icon}

{title}

</div>



<h2 className="
text-2xl
font-bold
mt-3
">

{value}

</h2>


</div>


);


}