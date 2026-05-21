require("dotenv").config();
const si =
require(
    "systeminformation"
);

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", async (req, res) =>
{
    try
    {
        const [rows] = await db.execute(`
            SELECT *
            FROM metrics
            ORDER BY id DESC
            LIMIT 1
        `);

        if (rows.length === 0)
        {
            return res.status(404).json({
                success: false,
                message: "No metrics found"
            });
        }

        res.json({
            success: true,
            data: rows[0]
        });
    }
    catch (err)
    {
        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

app.get("/api/temperature-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT
                    MIN(cpu_temp) AS min,
                    MAX(cpu_temp) AS max,
                    AVG(cpu_temp) AS avg,
                    COUNT(*) AS samples
                FROM metrics
            `);





        const [hourly_forecast] =
            await db.execute(`
                SELECT

                    DATE_FORMAT(
                        created_at,
                        '%Y-%m-%d %H:00'
                    ) AS hour,

                    AVG(cpu_temp) AS avg_temp,

                    MIN(cpu_temp) AS min_temp,

                    MAX(cpu_temp) AS max_temp

                FROM metrics

                GROUP BY hour

                ORDER BY hour DESC

                LIMIT 24
            `);





        return res.json({
            success: true,

            data:
            {
                metadata:
                {
                    min:
                        Number(
                            metadata[0].min
                        ).toFixed(1),

                    max:
                        Number(
                            metadata[0].max
                        ).toFixed(1),

                    avg:
                        Number(
                            metadata[0].avg
                        ).toFixed(1),

                    samples:
                        metadata[0].samples
                },

                hourly_forecast:
                    hourly_forecast.reverse()
            }
        });
    }

    catch(err)
    {
        console.log(err);

        return res
        .status(500)
        .json({
            success:false,

            error:
                err.message
        });
    }
});

app.get("/api/cpu-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT
                    MIN(cpu_usage) min,
                    MAX(cpu_usage) max,
                    AVG(cpu_usage) avg,
                    COUNT(*) samples
                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT
                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(cpu_usage) avg

                FROM metrics

                GROUP BY hour

                ORDER BY hour
            `);

        res.json({
            success: true,
            data: {
                metadata: metadata[0],
                hourly_forecast
            }
        });
    }
    catch (err)
    {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

app.get("/api/ram-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT
                    MIN(ram_used) min,
                    MAX(ram_used) max,
                    AVG(ram_used) avg
                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT
                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(
                        ram_used
                    ) avg

                FROM metrics

                GROUP BY hour
            `);

        res.json({
            success:true,
            data:{
                metadata:
                    metadata[0],

                hourly_forecast
            }
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            error:
                err.message
        });
    }
});

app.get("/api/network-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT
                    MAX(network_rx) rx,
                    MAX(network_tx) tx,
                    AVG(network_rx_sec) avg_rx,
                    AVG(network_tx_sec) avg_tx
                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT

                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(
                        network_rx_sec
                    ) rx,

                    AVG(
                        network_tx_sec
                    ) tx

                FROM metrics

                GROUP BY hour
            `);

        res.json({
            success:true,
            data:{
                metadata:
                    metadata[0],

                hourly_forecast
            }
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            error:
                err.message
        });
    }
});

app.get("/api/disk-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT
                    MAX(disk_used) used,
                    MAX(disk_total) total,
                    AVG(disk_io_read) read_avg,
                    AVG(disk_io_write) write_avg
                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT
                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(
                        disk_used
                    ) avg

                FROM metrics

                GROUP BY hour
            `);

        res.json({
            success:true,
            data:{
                metadata:
                    metadata[0],

                hourly_forecast
            }
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            error:
                err.message
        });
    }
});

app.get("/api/process-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT

                    MIN(
                        process_count
                    ) min,

                    MAX(
                        process_count
                    ) max,

                    AVG(
                        process_count
                    ) avg

                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT

                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(
                        process_count
                    ) avg

                FROM metrics

                GROUP BY hour
            `);

        res.json({
            success:true,
            data:{
                metadata:
                    metadata[0],

                hourly_forecast
            }
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            error:
                err.message
        });
    }
});

app.get("/api/service-analysis", async (req, res) =>
{
    try
    {
        const [metadata] =
            await db.execute(`
                SELECT

                    MIN(
                        service_count
                    ) min,

                    MAX(
                        service_count
                    ) max,

                    AVG(
                        service_count
                    ) avg

                FROM metrics
            `);

        const [hourly_forecast] =
            await db.execute(`
                SELECT

                    DATE_FORMAT(
                        created_at,
                        '%H:00'
                    ) hour,

                    AVG(
                        service_count
                    ) avg

                FROM metrics

                GROUP BY hour
            `);

        res.json({
            success:true,
            data:{
                metadata:
                    metadata[0],

                hourly_forecast
            }
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            error:
                err.message
        });
    }
});

app.get(
    "/api/processes/ram",
    async (
        req,
        res
    ) =>
    {
        try
        {
            const processes =
                await si.processes();

            const totalRam =
                (
                    await si.mem()
                ).total;

            const data =
                processes.list

                .map(
                    process =>
                    ({
                        pid:
                            process.pid,

                        name:
                            process.name,

                        user:
                            process.user,

                        ram:
                            process.memRss,

                        ram_percent:
                            (
                                process.memRss
                                /
                                totalRam
                                *
                                100
                            )
                            .toFixed(2),

                        cpu:
                            process.cpu
                    })
                )

                .sort(
                    (
                        a,
                        b
                    ) =>

                    b.ram
                    -
                    a.ram
                )

                .slice(
                    0,
                    100
                );

            return res.json(
            {
                success:
                    true,

                total:
                    data.length,

                data
            });

        }
        catch(err)
        {
            return res
            .status(500)
            .json({
                success:
                    false,

                error:
                    err.message
            });
        }
    }
);




app.listen(process.env.PORT, () =>
{
    console.log(
        `API running at http://localhost:${process.env.PORT}`
    );
});