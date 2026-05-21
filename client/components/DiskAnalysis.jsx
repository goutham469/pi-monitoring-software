import MetricAnalysis from "./MetricAnalysis";
import { HardDrive } from "lucide-react";
import { API } from "../utils/API";

export default function ()
{
    return (
        <MetricAnalysis
            title="Disk Analysis"
            icon={HardDrive}
            api={API.diskAnalysis}
        />
    );
}