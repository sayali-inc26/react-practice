
export function exportReport(data) {

    // Prepare Report Data
    const rows = [
        ["Cloudnine Healthcare - Admin Report"],
        ["Generated", new Date().toLocaleString()],
        [],
        ["Metric", "Count"],
        ["Hospitals", data.hospitals.length],
        ["Doctors", data.doctors.length],
        ["Patients", data.patients.length],
        ["Appointments", data.appointments.length],
        [],
        ["Pending application", "Type", "Status"],

        // Pending Doctor Applications
        ...data.doctors
            .filter(x => x.status === "pending")
            .map(x => [
                x.name || x.fullName || "Doctor",
                "Doctor",
                x.status
            ]),

        // Pending Hospital Applications
        ...data.hospitals
            .filter(x => x.status === "pending")
            .map(x => [
                x.name || "Hospital",
                "Hospital",
                x.status
            ])
    ];

    // Convert Data into CSV Format
    const csv = rows
        .map(r =>
            r.map(v =>
                `"${String(v ?? "").replaceAll('"', '""')}"`
            ).join(",")
        )
        .join("\n");

    // Create CSV File
    const url = URL.createObjectURL(
        new Blob([csv], {
            type: "text/csv;charset=utf-8"
        })
    );

    // Download CSV File
    const a = document.createElement("a");

    a.href = url;

    a.download = `cloudnine-report-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    a.click();

    // Release Object URL
    URL.revokeObjectURL(url);
}
