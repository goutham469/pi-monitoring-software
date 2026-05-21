import React, { useEffect, useState } from "react";
import {useNavigate} from 'react-router-dom'

import {
    Cpu,
    Thermometer,
    MemoryStick,
    HardDrive,
    Wifi,
    Clock,
    Activity,
    Server
} from "lucide-react";

import { API } from "../utils/API";

function Dashboard()
{
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    async function fetchData()
    {
        try
        {
            const response = await API.health();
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
            setInterval(fetchData, 5000);

        return () =>
            clearInterval(interval);

    }, []);

    function gb(bytes)
    {
        return (
            bytes /
            1024 /
            1024 /
            1024
        ).toFixed(2);
    }

    function percent(used, total)
    {
        return (
            used /
            total *
            100
        ).toFixed(1);
    }

    function MetricCard({
    title,
    value,
    subtitle,
    progress,
    Icon,
    onClick
})
{
    return (
        <div
            onClick={onClick}
            className="
                bg-zinc-900
                rounded-3xl
                p-6
                border
                border-zinc-800
                hover:border-green-500
                transition
                cursor-pointer
            "
        >
            <div className="flex justify-between items-start">

                <div>

                    <p className="text-zinc-400">
                        {title}
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {value}
                    </h2>

                    {
                        subtitle &&
                        <p className="text-zinc-500 mt-2">
                            {subtitle}
                        </p>
                    }

                </div>

                <Icon
                    size={30}
                    className="text-green-400"
                />

            </div>

        </div>
    );
}

    if (!data)
    {
        return (
            <div className="min-h-screen bg-zinc-950 text-white flex justify-center items-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8">

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-5xl font-black">
                        🍓 Pi Monitor
                    </h1>

                    <p className="text-zinc-500 mt-2">
                        {data.hostname}
                    </p>

                </div>

                <div className="px-4 py-2 rounded-full bg-green-500/20 text-green-400">
                    Live
                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

    <MetricCard
        onClick={() =>
            navigate("/cpu-analysis")
        }
        title="CPU"
        value={`${data.cpu_usage.toFixed(1)}%`}
        progress={data.cpu_usage}
        Icon={Cpu}
    />

    <MetricCard
        onClick={() =>
            navigate("/temperature-analysis")
        }
        title="Temperature"
        value={`${data.cpu_temp.toFixed(1)}°C`}
        progress={data.cpu_temp}
        Icon={Thermometer}
    />

    <MetricCard
        onClick={() =>
            navigate("/ram-analysis")
        }
        title="RAM"
        value={`${percent(
            data.ram_used,
            data.ram_total
        )}%`}
        subtitle={`${gb(
            data.ram_used
        )} / ${gb(
            data.ram_total
        )} GB`}
        progress={
            percent(
                data.ram_used,
                data.ram_total
            )
        }
        Icon={MemoryStick}
    />

    <MetricCard
        onClick={() =>
            navigate("/disk-analysis")
        }
        title="Disk"
        value={`${percent(
            data.disk_used,
            data.disk_total
        )}%`}
        subtitle={`${gb(
            data.disk_used
        )} / ${gb(
            data.disk_total
        )} GB`}
        progress={
            percent(
                data.disk_used,
                data.disk_total
            )
        }
        Icon={HardDrive}
    />

    <MetricCard
        onClick={() =>
            navigate("/network-analysis")
        }
        title="Network"
        value={`${(
            data.network_rx_sec /
            1024
        ).toFixed(1)} KB/s`}
        Icon={Wifi}
    />

    <MetricCard
        onClick={() =>
            navigate("/process-analysis")
        }
        title="Processes"
        value={data.process_count}
        Icon={Activity}
    />

    <MetricCard
        onClick={() =>
            navigate("/service-analysis")
        }
        title="Services"
        value={data.service_count}
        Icon={Server}
    />

    <MetricCard
        title="Uptime"
        value={`${Math.floor(
            data.uptime /
            3600
        )} hrs`}
        Icon={Clock}
    />

</div>

            <div className="mt-10 bg-zinc-900 rounded-3xl p-8">

                <h2 className="text-2xl font-bold mb-6">
                    System Load
                </h2>

                <div className="grid grid-cols-3 gap-6">

                    <div>
                        <p className="text-zinc-400">
                            1m
                        </p>

                        <h2 className="text-3xl font-bold">
                            {data.load_1}
                        </h2>
                    </div>

                    <div>
                        <p className="text-zinc-400">
                            5m
                        </p>

                        <h2 className="text-3xl font-bold">
                            {data.load_5}
                        </h2>
                    </div>

                    <div>
                        <p className="text-zinc-400">
                            15m
                        </p>

                        <h2 className="text-3xl font-bold">
                            {data.load_15}
                        </h2>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;