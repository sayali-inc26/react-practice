
import { useEffect, useMemo, useState } from "react";

import {
    ChevronLeft,
    ChevronRight,
    Sun,
    Sunset
} from "lucide-react";

import { APPOINTMENT_SLOTS } from "../../../../../components/common/data/appointmentSlots";
import { listenBookedSlots } from "../../../../../services/appointmentService";

import "./CommonSlotBooking.css";


// Generate upcoming dates
function getUpcomingDates() {

    const dates = [];

    for (let i = 0; i < 14; i++) {

        const date = new Date();

        date.setDate(date.getDate() + i);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        dates.push({
            value: `${year}-${month}-${day}`,

            day: date.toLocaleDateString("en-IN", {
                weekday: "short"
            }),

            date: date.getDate(),

            month: date.toLocaleDateString("en-IN", {
                month: "short"
            }),

            monthName: date.toLocaleDateString("en-IN", {
                month: "long"
            })
        });

    }

    return dates;
}


export default function CommonSlotBooking({
    doctorId,
    doctorName,
    selectedDate,
    selectedTime,
    onDateChange,
    onTimeChange,
    onContinue
}) {

    const dates = useMemo(() => getUpcomingDates(), []);

    const [startIndex, setStartIndex] = useState(0);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [slotError, setSlotError] = useState("");

    const visibleDates = dates.slice(startIndex, startIndex + 7);

    // Select first date automatically
    useEffect(() => {

        if (!selectedDate && dates.length > 0) {
            onDateChange(dates[0].value);
        }

    }, [dates, selectedDate, onDateChange]);


    // Listen to booked slots for selected doctor and date
    useEffect(() => {

        if (!doctorId || !selectedDate) return;

        setLoading(true);
        setSlotError("");
        setBookedSlots([]);

        const unsubscribe = listenBookedSlots(
            doctorId,
            selectedDate,
            (slots) => {
                setBookedSlots(slots);
                setLoading(false);
            },
            (error) => {
                console.error("Slot loading error:", error);
                setSlotError("Unable to load available slots.");
                setLoading(false);
            }
        );

        return () => unsubscribe();

    }, [doctorId, selectedDate]);


    const getAvailableCount = (slots) => {

        return slots.filter(
            (time) => !bookedSlots.includes(time)
        ).length;

    };


    const handlePreviousDates = () => {

        setStartIndex((previous) => Math.max(0, previous - 7));

    };


    const handleNextDates = () => {

        setStartIndex((previous) => Math.min(7, previous + 7));

    };


    return (

        <div className="commonSlotCard">

            <h2>Select A Slot</h2>

            <div className="consultationLabel">
                Consultation
            </div>

            <p className="selectedDoctorName">
                {doctorName}
            </p>


            {/* Month Navigation */}

            <div className="monthNavigation">

                <button
                    onClick={handlePreviousDates}
                    disabled={startIndex === 0}
                    aria-label="Previous dates"
                >
                    <ChevronLeft />
                </button>

                <h3>
                    {visibleDates[0]?.monthName}
                    {visibleDates[0]?.month !== visibleDates[6]?.month
                        ? ` - ${visibleDates[6]?.monthName}`
                        : ""}
                </h3>

                <button
                    onClick={handleNextDates}
                    disabled={startIndex >= 7}
                    aria-label="Next dates"
                >
                    <ChevronRight />
                </button>

            </div>


            {/* Date Selection */}

            <div className="dateNavigation">

                <button
                    className="dateArrow"
                    onClick={handlePreviousDates}
                    disabled={startIndex === 0}
                >
                    <ChevronLeft />
                </button>

                <div className="dateList">

                    {visibleDates.map((item) => (

                        <button
                            key={item.value}
                            className={
                                selectedDate === item.value
                                    ? "dateOption selectedDate"
                                    : "dateOption"
                            }
                            onClick={() => {
                                onDateChange(item.value);
                                onTimeChange("");
                            }}
                        >

                            <span>{item.day}</span>

                            <span>
                                {item.month} {item.date}
                            </span>

                        </button>

                    ))}

                </div>

                <button
                    className="dateArrow"
                    onClick={handleNextDates}
                    disabled={startIndex >= 7}
                >
                    <ChevronRight />
                </button>

            </div>


            {loading ? (

                <p className="slotMessage">
                    Loading available slots...
                </p>

            ) : slotError ? (

                <p className="slotError">
                    {slotError}
                </p>

            ) : (

                <>
                    {/* Afternoon Slots */}

                    <div className="slotGroup">

                        <div className="slotGroupTitle">

                            <div>
                                <Sun size={29} />
                                <h3>Afternoon</h3>
                            </div>

                            <span>
                                {getAvailableCount(
                                    APPOINTMENT_SLOTS.Afternoon
                                )} Slots
                            </span>

                        </div>


                        <div className="slotList">

                            {APPOINTMENT_SLOTS.Afternoon.map((time) => {

                                const isBooked = bookedSlots.includes(time);

                                return (

                                    <button
                                        key={time}
                                        disabled={isBooked}
                                        className={`
                                            slotOption
                                            ${selectedTime === time ? "selectedSlot" : ""}
                                            ${isBooked ? "bookedSlot" : ""}
                                        `}
                                        onClick={() => onTimeChange(time)}
                                    >
                                        {time}

                                    </button>

                                );

                            })}

                        </div>

                    </div>


                    {/* Evening Slots */}

                    <div className="slotGroup">

                        <div className="slotGroupTitle">

                            <div>
                                <Sunset size={29} />
                                <h3>Evening</h3>
                            </div>

                            <span>
                                {getAvailableCount(
                                    APPOINTMENT_SLOTS.Evening
                                )} Slots
                            </span>

                        </div>


                        <div className="slotList">

                            {APPOINTMENT_SLOTS.Evening.map((time) => {

                                const isBooked = bookedSlots.includes(time);

                                return (

                                    <button
                                        key={time}
                                        disabled={isBooked}
                                        className={`
                                            slotOption
                                            ${selectedTime === time ? "selectedSlot" : ""}
                                            ${isBooked ? "bookedSlot" : ""}
                                        `}
                                        onClick={() => onTimeChange(time)}
                                    >
                                        {time}

                                    </button>

                                );

                            })}

                        </div>

                    </div>

                </>

            )}


            {/* Continue */}

            <button
                className="slotContinueBtn"
                disabled={!selectedDate || !selectedTime || loading || !!slotError}
                onClick={onContinue}
            >
                Book Appointment
            </button>

        </div>

    );

}
