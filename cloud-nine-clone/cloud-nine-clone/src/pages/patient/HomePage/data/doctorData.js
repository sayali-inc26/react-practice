
import doctor1 from "../../../../assets/homePage/doctor1.jpg";
import doctor2 from "../../../../assets/homePage/doctor2.jpg";
import doctor3 from "../../../../assets/homePage/doctor3.jpg";
import doctor4 from "../../../../assets/homePage/doctor4.jpg";

// Demo slots for frontend testing only
const demoSlots = [
    {
        date: "2026-12-01",
        morning: ["10:00", "10:10", "10:20", "10:40", "10:50", "11:00"],
        afternoon: ["12:00", "12:10", "12:20", "12:30", "12:40", "12:50"]
    },
    {
        date: "2026-12-03",
        morning: ["10:00", "10:20", "10:40", "11:00"],
        afternoon: ["12:00", "12:20", "12:40"]
    },
    {
        date: "2026-12-04",
        morning: ["10:10", "10:30", "10:50"],
        afternoon: ["12:10", "12:30", "12:50"]
    }
];

const doctorsData = [

    {
        id: 1,
        name: "Dr. Sowmya Kulkarni",
        speciality: "Obstetrician and Gynecologist",
        qualification: "MBBS, MS",
        languages: "English, Hindi, Kannada, Marathi",
        location: "Pimple Saudaggar, Pune",
        image: doctor1,

        about: "Dr. Sowmya Kulkarni is an Obstetrician and Gynecologist providing women's healthcare and pregnancy-related consultation.",

        education: "MBBS, MS",

        locations: ["Pimple Saudaggar"],

        availableSlots: demoSlots
    },

    {
        id: 2,
        name: "Dr. Manjiri Kulkarni",
        speciality: "Obstetrician and Gynecologist",
        qualification: "MBBS, MD",
        languages: "English, Hindi & Marathi",
        location: "SB Road, Pune",
        image: doctor2,

        about: "Dr. Manjiri Kulkarni specializes in obstetrics and gynecology and provides consultation for women's health.",

        education: "MBBS, MD",

        locations: ["SB Road"],

        availableSlots: demoSlots
    },

    {
        id: 3,
        name: "Dr. Amit Jayasingrao Nigade",
        speciality: "Paediatrician",
        qualification: "MBBS, FCPS (Child Health), MD (Paediatrics), Clinical Fellowship",
        languages: "English, Hindi & Marathi",
        location: "Kalyani Nagar SB Road, Pune",
        image: doctor3,

        about: "Dr. Amit Jayasingrao Nigade is a Paediatrician providing consultation for children's healthcare.",

        education: "MBBS, FCPS (Child Health), MD (Paediatrics), Clinical Fellowship",

        locations: ["Kalyani Nagar", "SB Road"],

        availableSlots: demoSlots
    },

    {
        id: 4,
        name: "Dr. Smita Sanjay Deo",
        speciality: "Obstetrician and Gynecologist",
        qualification: "MBBS, DGO",
        languages: "English, Hindi and Marathi",
        location: "Baner, Pune",
        image: doctor4,

        about: "Dr. Smita Sanjay Deo specializes in obstetrics and gynecology.",

        education: "MBBS, DGO",

        locations: ["Baner"],

        availableSlots: demoSlots
    },

    {
        id: 5,
        name: "Dr. Seema Jain",
        speciality: "Fertility Specialist and Gynecologist",
        qualification: "MBBS, MD(OB/GYN), DNB, MRCOG (London)",
        languages: "English, Hindi, Marathi & Gujarati",
        location: "Pimple Saudaggar, Pune",
        image: doctor1,

        about: "Dr. Seema Jain is a Senior IVF Consultant and Gynecologist with over 25 years of post-qualification experience.",

        education: "MBBS, MD(OB/GYN), DNB, MRCOG (London)",

        locations: ["Pimple Saudaggar", "CheQKmate (Dr Seema Jain Clinic)"],

        availableSlots: demoSlots
    },

    {
        id: 6,
        name: "Dr. Rajeshwari Pawar",
        speciality: "Obstetrician and Gynecologist",
        qualification: "MBBS, MD (Obs/Gyn)",
        languages: "English, Hindi and Marathi",
        location: "Kalyani Nagar, Blooming Buds Clinic, Pune",
        image: doctor2,

        about: "Dr. Rajeshwari Pawar specializes in obstetrics and gynecology.",

        education: "MBBS, MD (Obs/Gyn)",

        locations: ["Kalyani Nagar", "Blooming Buds Clinic"],

        availableSlots: demoSlots
    }

];

export default doctorsData;
