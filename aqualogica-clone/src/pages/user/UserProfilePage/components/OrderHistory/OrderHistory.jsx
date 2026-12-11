
import "./OrderHistory.css";

import { Package, ChevronRight } from "lucide-react";

export default function OrderHistory() {
    return (
        <div className="account-order-history">

            <h2>Order history</h2>

            <div className="order-history-card">

                <div className="order-product-image">
                    <Package size={35} />
                </div>

                <div className="order-history-details">

                    <p>5 Items</p>

                    <p>
                        Order ID : <strong>#711005218665</strong>
                    </p>

                    <strong>Delivered on Sep 23, 2026</strong>

                </div>

                <button className="order-view-button">
                    <ChevronRight size={24} />
                </button>

            </div>

        </div>
    );
}
