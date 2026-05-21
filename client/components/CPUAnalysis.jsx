import MetricAnalysis from "./MetricAnalysis";
import { Cpu } from "lucide-react";
import { API } from "../utils/API";

export default function ()
{
    return (
        <MetricAnalysis
            title="CPU Analysis"
            icon={Cpu}
            api={API.cpuAnalysis}
        />
    );
}