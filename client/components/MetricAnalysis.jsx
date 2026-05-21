import React, { useEffect, useState } from "react";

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

function MetricAnalysis({
    title,
    icon: Icon,
    api
})
{
    const [data, setData] =
        useState(null);

    async function load()
    {
        const response =
            await api();

        if(
            response.success
        )
        {
            setData(
                response.data
            );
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

    if (!data)
    {
        return (
            <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
                Loading...
            </div>
        );
    }

    const {
        metadata,
        hourly_forecast
    } =
    data;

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

<Icon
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

{
title
}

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
Number(
metadata.min
).toFixed(1)
}
</p>
</div>

<div className="bg-zinc-900 rounded-3xl p-6">
<h3>Average</h3>
<p className="text-4xl font-bold">
{
Number(
metadata.avg
).toFixed(1)
}
</p>
</div>

<div className="bg-zinc-900 rounded-3xl p-6">
<h3>Max</h3>
<p className="text-4xl font-bold">
{
Number(
metadata.max
).toFixed(1)
}
</p>
</div>

</div>





<div
className="
bg-zinc-900
rounded-3xl
p-6
h-[500px]
"
>

<ResponsiveContainer>

<LineChart
data={
hourly_forecast
}
>

<CartesianGrid
stroke="#333"
/>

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

</div>

);

}

export default MetricAnalysis;