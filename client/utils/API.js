const SERVER =
    "http://localhost:5000";

async function request(endpoint)
{
    try
    {
        const response =
            await fetch(
                `${SERVER}${endpoint}`
            );

        return await response.json();
    }
    catch (err)
    {
        return {
            success: false,
            error: err.message
        };
    }
}

export const API =
{
    health: () =>
        request(
            "/api/health"
        ),

    temperatureAnalysis: () =>
        request(
            "/api/temperature-analysis"
        ),

    cpuAnalysis: () =>
        request(
            "/api/cpu-analysis"
        ),

    ramAnalysis: () =>
        request(
            "/api/ram-analysis"
        ),
    processesRAM: () =>
        request(
            "/api/processes/ram"
        ),

    networkAnalysis: () =>
        request(
            "/api/network-analysis"
        ),

    diskAnalysis: () =>
        request(
            "/api/disk-analysis"
        ),

    processAnalysis: () =>
        request(
            "/api/process-analysis"
        ),

    serviceAnalysis: () =>
        request(
            "/api/service-analysis"
        )
};