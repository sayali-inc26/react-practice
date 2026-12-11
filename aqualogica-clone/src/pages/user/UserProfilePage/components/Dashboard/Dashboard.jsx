
import "./Dashboard.css";

export default function Dashboard() {
    return (
        <div className="account-dashboard">

            <p className="account-greeting">
                Hello <strong>Sayali Gulabaro Yelgandharwar</strong>
                (not <strong>Sayali Gulabaro Yelgandharwar</strong>?
                <a href="#">Log out</a>)
            </p>

            <h3>Account details</h3>

            <div className="account-details-table">

                <div className="account-detail-row">
                    <strong>Name</strong>
                    <span>Sayali Gulabaro Yelgandharwar</span>
                </div>

                <div className="account-detail-row">
                    <strong>E-mail</strong>
                    <span>sayaliyel26@gmail.com</span>
                </div>

                <div className="account-detail-row">
                    <strong>Address 1</strong>
                    <span>
                        Core2web Technology, 3rd floor Walhekar Properties
                        Hdfc Bank Narhe Pune
                    </span>
                </div>

                <div className="account-detail-row">
                    <strong>Address 2</strong>
                    <span></span>
                </div>

                <div className="account-detail-row">
                    <strong>Country/region</strong>
                    <span>PUNE, India</span>
                </div>

                <div className="account-detail-row">
                    <strong>Postal/ZIP code</strong>
                    <span>411041</span>
                </div>

                <div className="account-detail-row">
                    <strong>Phone</strong>
                    <span>8080929738</span>
                </div>

            </div>
        </div>
    );
}
