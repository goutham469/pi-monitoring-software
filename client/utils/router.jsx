import { createBrowserRouter } from "react-router-dom";

import Dashboard from "../components/Dashboard";

import TemperatureAnalysis from "../components/TemperatureAnalysis";

import CPUAnalysis from "../components/CPUAnalysis";

import RAMAnalysis from "../components/RAMAnalysis";

import NetworkAnalysis from "../components/NetworkAnalysis";

import DiskAnalysis from "../components/DiskAnalysis";

import ProcessAnalysis from "../components/ProcessAnalysis";

import ServiceAnalysis from "../components/ServiceAnalysis";

export const router =
createBrowserRouter([

{
    path: "/",

    element:
    <Dashboard />
},

{
    path:
    "/temperature-analysis",

    element:
    <TemperatureAnalysis />
},

{
    path:
    "/cpu-analysis",

    element:
    <CPUAnalysis />
},

{
    path:
    "/ram-analysis",

    element:
    <RAMAnalysis />
},

{
    path:
    "/network-analysis",

    element:
    <NetworkAnalysis />
},

{
    path:
    "/disk-analysis",

    element:
    <DiskAnalysis />
},

{
    path:
    "/process-analysis",

    element:
    <ProcessAnalysis />
},

{
    path:
    "/service-analysis",

    element:
    <ServiceAnalysis />
}

]);