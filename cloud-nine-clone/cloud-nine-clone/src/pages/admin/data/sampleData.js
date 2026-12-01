export const samples = {
    hospitals: [
        { 
            id: "h1", 
            name: "Cloudnine Hospital, Kalyani Nagar", 
            city: "Pune", 
            status: "pending" 
        },
        { 
            id: "h2", 
            name: "Cloudnine Hospital, Whitefield", 
            city: "Bengaluru", 
            status: "active" 
        },
        { 
            id: "h3", 
            name: "Cloudnine Hospital, Jayanagar", 
            city: "Bengaluru", 
            status: "active" 
        },
        { 
            id: "h4", 
            name: "Cloudnine Hospital, Baner", 
            city: "Pune", 
            status: "inactive" 
        }
    ],
    doctors: [
        { 
            id: "d1", 
            name: "Dr. Ananya Sharma", 
            specialty: "Obstetrics & Gynaecology", 
            status: "pending" 
        },
        { 
            id: "d2", 
            name: "Dr. Rahul Mehta", 
            specialty: "Paediatrics", 
            status: "pending" 
        },
        { 
            id: "d3", 
            name: "Dr. Priya Nair", 
            specialty: "Fertility & IVF", 
            status: "approved" 
        },
        { 
            id: "d4", 
            name: "Dr. Vikram Rao", 
            specialty: "Neonatology", 
            status: "approved" 
        }
    ],
    patients: Array.from({ length: 842 }, (_, i) => ({ id: `p${i}` })),
    appointments: Array.from({ length: 8562 }, (_, i) => ({ id: `a${i}` })),
    activities: [
        { 
            id: "r1",
            title: "New hospital registered", 
            description: "Cloudnine Hospital, Kalyani Nagar", 
            time: "10 minutes ago", 
            type: "hospital" 
        },
        { 
            id: "r2", 
            title: "Doctor account approved", 
            description: "Dr. Priya Nair · Fertility & IVF", 
            time: "25 minutes ago", 
            type: "doctor" 
        },
        { 
            id: "r3", 
            title: "New patient registered", 
            description: "Aditi Verma · Bengaluru", 
            time: "42 minutes ago", 
            type: "patient" 
        },
        { 
            id: "r4", 
            title: "Hospital branch activated", 
            description: "Cloudnine Hospital, Whitefield", 
            time: "1 hour ago", 
            type: "branch" 
        }
    ]
};
