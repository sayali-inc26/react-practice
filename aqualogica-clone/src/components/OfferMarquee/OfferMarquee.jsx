
import "./OfferMarquee.css";

const offers = [
    "BUY 2 GET 2 FREE",
    "Your Glow Awaits – Buy 2 @749 + FREE GIFT",
    "BUY 2 GET 2 FREE",
    "Your Glow Awaits – Buy 2 @749 + FREE GIFT",
    "BUY 2 GET 2 FREE",
    "Your Glow Awaits – Buy 2 @749 + FREE GIFT"
];

export default function OfferMarquee() {

    return (
        <div className="offer-marquee">

            <div className="offer-marquee-track">

                {[1, 2].map((item) => (

                    <div className="offer-marquee-content" key={item}>

                        {offers.map((offer, index) => (
                            <div className="offer-marquee-item" key={index}>

                                <span>{offer}</span>

                                <span className="offer-separator">
                                    -
                                </span>

                            </div>
                        ))}

                    </div>

                ))}

            </div>

        </div>
    );
}
