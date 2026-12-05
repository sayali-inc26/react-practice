
import { useState } from "react";
import BranchCard from "../../../../../components/common/BranchCard/BranchCard";
import "./BranchOverview.css";

const branches = [
    {
        id: "BR-001",
        name: "Cloudnine Pune - Baner",
        code: "BR-001 · CN-PUN-BNR",
        address: "Survey No. 110/11, Baner Road, Baner, Pune",
        phone: "+91 20 5550 0111",
        doctors: 5,
        appointments: 389,
        status: "Active"
    },
    {
        id: "BR-002",
        name: "Cloudnine Pune - Kalyani Nagar",
        code: "BR-002 · CN-PUN-KLN",
        address: "Plot 14, North Avenue, Kalyani Nagar, Pune",
        phone: "+91 20 5550 0122",
        doctors: 4,
        appointments: 378,
        status: "Active"
    },
    {
        id: "BR-003",
        name: "Cloudnine Mumbai - Malad",
        code: "BR-003 · CN-MUM-MLD",
        address: "Link Road, Mindspace, Malad West, Mumbai",
        phone: "+91 22 5550 0133",
        doctors: 4,
        appointments: 266,
        status: "Active"
    },
    {
        id: "BR-004",
        name: "Cloudnine Bengaluru - Whitefield",
        code: "BR-004 · CN-BLR-WTF",
        address: "ITPL Main Road, Whitefield, Bengaluru",
        phone: "+91 80 5550 0144",
        doctors: 2,
        appointments: 0,
        status: "Inactive"
    }
];

export default function BranchOverview({ search, setActive,onViewBranch  }) {

    const [showAll, setShowAll] = useState(false);

    const filteredBranches = branches.filter((branch) =>
        branch.name.toLowerCase().includes(search.toLowerCase()) ||
        branch.address.toLowerCase().includes(search.toLowerCase())
    );

    const visibleBranches = showAll
        ? filteredBranches
        : filteredBranches.slice(0, 4);

    return (
        <section className="branch-overview">

            <div className="branch-overview-heading">

                <div>
                    <h2>Branch Overview</h2>
                    <p>Each branch has its own doctors.</p>
                </div>

                <button onClick={() => setShowAll(!showAll)}>
                    {showAll ? "Show Less" : "View All Branches"}
                </button>

            </div>

            <div className="branch-list">

                {visibleBranches.length > 0 ? (
                    visibleBranches.map((branch) => (
                        <BranchCard
                            key={branch.id}
                            branch={branch}
                            onViewBranch={onViewBranch}
                        />
                    ))
                ) : (
                    <p className="no-branches">No branches found.</p>
                )}

            </div>

        </section>
    );
}
