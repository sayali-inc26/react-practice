
import { Search } from "lucide-react";
import "./AppointmentFilter.css";

export default function AppointmentFilters({
    filters,
    onFilterChange,
    counts
}) {

    function updateFilter(name, value) {
        onFilterChange({
            ...filters,
            [name]: value
        });
    }

    return (
        <div className="filter-box">

            {/* Tabs */}
            <div className="filter-tabs">

                {["All", "Upcoming", "Completed", "Cancelled"].map((tab) => (

                    <button
                        key={tab}
                        className={filters.tab === tab ? "selected" : ""}
                        onClick={() => updateFilter("tab", tab)}
                    >
                        {tab} ({counts[tab] || 0})
                    </button>

                ))}

            </div>

            {/* Filters */}
            <div className="filter-options">

                <div className="search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search patient name or appointment ID..."
                        value={filters.search}
                        onChange={(e) =>
                            updateFilter("search", e.target.value)
                        }
                    />
                </div>

                <select
                    value={filters.status}
                    onChange={(e) =>
                        updateFilter("status", e.target.value)
                    }
                >
                    <option value="All">All Statuses</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <select
                    value={filters.type}
                    onChange={(e) =>
                        updateFilter("type", e.target.value)
                    }
                >
                    <option value="All">All Types</option>
                    <option value="In-clinic">In-clinic</option>
                    <option value="Online">Online</option>
                </select>

                <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                        updateFilter("startDate", e.target.value)
                    }
                />

                <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                        updateFilter("endDate", e.target.value)
                    }
                />

            </div>

        </div>
    );
}
