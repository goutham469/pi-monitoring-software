import React, { useEffect, useState } from "react";
import {
    Thermometer,
    TrendingUp,
    TrendingDown,
    Activity
} from "lucide-react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from "recharts";

import { API } from "../utils/API";

function TemperatureAnalysis()
{
    const [data, setData] = useState(null);

    async function fetchData()
    {
        try
        {
            const response =
                await API.temperatureAnalysis();

            setData(response.data);
        }
        catch (err)
        {
            console.log(err);
        }
    }

    useEffect(() =>
    {
        fetchData();

        const interval =
            setInterval(
                fetchData,
                10000
            );

        return () =>
            clearInterval(interval);

    }, []);

    if (!data)
    {
        return (
            <div className="min-h-screen bg-zinc-950 text-white flex justify-center items-center">
                Loading...
            </div>
        );
    }

    const { metadata, hourly_forecast } = data;

    const cards = [
        {
            title: "Minimum",
            value: `${metadata.min}°C`,
            icon: TrendingDown
        },
        {
            title: "Average",
            value: `${metadata.avg}°C`,
            icon: Activity
        },
        {
            title: "Maximum",
            value: `${metadata.max}°C`,
            icon: TrendingUp
        },
        {
            title: "Samples",
            value: metadata.samples,
            icon: Thermometer
        }
    ];

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">

            <h1 className="text-5xl font-black mb-10">
                🌡 Temperature Analysis
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {
                    cards.map((card, idx) =>
                    {
                        const Icon =
                            card.icon;

                        return (
                            <div
                                key={idx}
                                className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800"
                            >

                                <div className="flex justify-between items-center">

                                    <p className="text-zinc-400">
                                        {card.title}
                                    </p>

                                    <Icon className="text-orange-400" />

                                </div>

                                <h2 className="text-4xl font-bold mt-5">
                                    {card.value}
                                </h2>

                            </div>
                        );
                    })
                }

            </div>

            <div className="mt-10 bg-zinc-900 rounded-3xl p-6">

                <h2 className="text-2xl font-bold mb-6">
                    Temperature Trend
                </h2>

                <div className="h-[450px]">

                    <ResponsiveContainer>

                        <LineChart data={hourly_forecast}>

                            <CartesianGrid stroke="#333" />

                            <XAxis dataKey="hour" />

                            <YAxis unit="°C" />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="avg_temp"
                                stroke="#fb923c"
                                strokeWidth={4}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>
    );
}

export default TemperatureAnalysis;