import MetricAnalysis from "./MetricAnalysis";
import { Server } from "lucide-react";
import { API } from "../utils/API";

export default function ()
{
    return (
        <MetricAnalysis
            title="Service Analysis"
            icon={Server}
            api={API.serviceAnalysis}
        />
    );
}