import MetricAnalysis from "./MetricAnalysis";
import { Wifi } from "lucide-react";
import { API } from "../utils/API";

export default function ()
{
    return (
        <MetricAnalysis
            title="Network Analysis"
            icon={Wifi}
            api={API.networkAnalysis}
        />
    );
}