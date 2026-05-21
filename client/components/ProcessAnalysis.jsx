import MetricAnalysis from "./MetricAnalysis";
import { Activity } from "lucide-react";
import { API } from "../utils/API";

export default function ()
{
    return (
        <MetricAnalysis
            title="Process Analysis"
            icon={Activity}
            api={API.processAnalysis}
        />
    );
}