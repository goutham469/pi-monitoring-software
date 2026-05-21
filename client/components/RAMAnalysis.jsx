import React, { useEffect, useState } from "react";

import {
    MemoryStick
}
from "lucide-react";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
}
from "recharts";

import { API } from "../utils/API";

function RAMAnalysis()
{
    const [stats, setStats] =
        useState(null);

    const [processes, setProcesses] =
        useState([]);





    async function load()
    {
        try
        {
            const [
                ram,
                proc
            ]
            =
            await Promise.all([
                API.ramAnalysis(),
                API.processesRAM()
            ]);

            setStats(
                ram.data
            );

            setProcesses(
                proc.data
            );
        }
        catch(err)
        {
            console.log(err);
        }
    }





    useEffect(() =>
    {
        load();

        const interval =
            setInterval(
                load,
                10000
            );

        return () =>
            clearInterval(
                interval
            );

    }, []);






    if(
        !stats
    )
    {
        return (
            <div className="min-h-screen bg-zinc-950 text-white flex justify-center items-center">
                Loading...
            </div>
        );
    }






    return (

<div
className="
min-h-screen
bg-zinc-950
text-white
p-8
"
>

<div
className="
flex
items-center
gap-4
mb-10
"
>

<MemoryStick
size={40}
className="
text-green-400
"
/>

<h1
className="
text-5xl
font-black
"
>

RAM Analysis

</h1>

</div>






<div
className="
grid
grid-cols-3
gap-6
mb-10
"
>

<div className="bg-zinc-900 rounded-3xl p-6">
<h3>Min</h3>
<p className="text-4xl font-bold">
{
(
stats.metadata.min
/
1024
/
1024
/
1024
)
.toFixed(2)
}
GB
</p>
</div>

<div className="bg-zinc-900 rounded-3xl p-6">
<h3>Avg</h3>
<p className="text-4xl font-bold">
{
(
stats.metadata.avg
/
1024
/
1024
/
1024
)
.toFixed(2)
}
GB
</p>
</div>

<div className="bg-zinc-900 rounded-3xl p-6">
<h3>Max</h3>
<p className="text-4xl font-bold">
{
(
stats.metadata.max
/
1024
/
1024
/
1024
)
.toFixed(2)
}
GB
</p>
</div>

</div>






<div
className="
bg-zinc-900
rounded-3xl
p-6
h-[450px]
"
>

<h2
className="
text-2xl
font-bold
mb-6
"
>

RAM Usage History

</h2>

<ResponsiveContainer>

<LineChart
data={
stats.hourly_forecast
}
>

<CartesianGrid stroke="#333"/>

<XAxis
dataKey="hour"
/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="avg"
stroke="#22c55e"
strokeWidth={4}
/>

</LineChart>

</ResponsiveContainer>

</div>






<div
className="
mt-10
bg-zinc-900
rounded-3xl
p-6
"
>

<h2
className="
text-2xl
font-bold
mb-6
"
>

Top RAM Consumers

</h2>

<div
className="
overflow-x-auto
"
>

<table
className="
w-full
"
>

<thead>

<tr
className="
text-zinc-400
border-b
border-zinc-800
"
>

<th className="p-3 text-left">
PID
</th>

<th className="p-3 text-left">
Process
</th>

<th className="p-3 text-left">
User
</th>

<th className="p-3 text-left">
RAM
</th>

<th className="p-3 text-left">
RAM %
</th>

<th className="p-3 text-left">
CPU %
</th>

</tr>

</thead>

<tbody>

{

processes.map(
p =>

<tr
key={
p.pid
}

className="
border-b
border-zinc-800
hover:bg-zinc-800
"
>

<td className="p-3">
{
p.pid
}
</td>

<td className="p-3">
{
p.name
}
</td>

<td className="p-3">
{
p.user
}
</td>

<td className="p-3">

{
(
p.ram
/
1024
/
1024
)
.toFixed(1)
}

MB

</td>

<td className="p-3">

{
p.ram_percent
}

%

</td>

<td className="p-3">

{
p.cpu
}

%

</td>

</tr>

)

}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default RAMAnalysis;