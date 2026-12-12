
import "./CustomerReviews.css";

export default function CustomerReviews() {

    const reviews = [
        {
            id: 1,
            name: "Fathima Shalula AH",
            date: "18/10/2026",
            rating: 5,
            title: "",
            description: "Glow+ Hydra Melt Gel Moisturizer is really good. It keeps my skin hydrated and gives a fresh, glowing look.",
            verified: true
        },
        {
            id: 2,
            name: "Disviniya Danasekaran",
            date: "16/10/2026",
            rating: 5,
            title: "Excellent Moisturizer for Glowing Skin",
            description: "I really like the Aqualogica Glow+ Hydra Melt Gel Moisturizer. It feels lightweight, keeps my skin hydrated, and gives a fresh, glowing look. I love its smooth texture and how easily it absorbs into my skin. Overall, a good product for daily skincare!",
            verified: true
        },
        {
            id: 3,
            name: "Priya Sharma",
            date: "12/10/2026",
            rating: 4,
            title: "Good Product",
            description: "The moisturizer has a smooth texture and feels comfortable on my skin.",
            verified: true
        }
    ];

    return (
        <div className="reviews">

            <h2>Customer Reviews</h2>

            <div className="review-layout">

                {/* Left Side */}

                <div className="review-summary">

                    <h1>
                        <span>★</span> 4.7
                        <small> 1,317 reviews</small>
                    </h1>

                    <div className="review-images">

                        <img src="https://review-images.judgeme.com/aqualogica/1791547852__1000130148__original.jpg?quality=80&width=240" alt="Customer review" />

                        <img src="https://review-images.judgeme.com/aqualogica/1791547852__1000130148__original.jpg?quality=80&width=240" alt="Customer review" />

                        <img src="https://review-images.judgeme.com/aqualogica/1791547852__1000130148__original.jpg?quality=80&width=240" alt="Customer review" />

                    </div>

                    <button className="write-btn">
                        Write a review
                    </button>

                    {/* Rating Distribution */}

                    <div className="rating-list">

                        {[5, 4, 3, 2, 1].map((star, index) => {

                            const counts = [977, 340, 0, 0, 0];

                            const percentage = (counts[index] / 1317) * 100;

                            return (
                                <div className="rating-row" key={star}>

                                    <span>{star}</span>

                                    <span className="star">★</span>

                                    <div className="rating-line">
                                        <div style={{ width: `${percentage}%` }}></div>
                                    </div>

                                    <span className="count">
                                        {counts[index]}
                                    </span>

                                </div>
                            );
                        })}

                    </div>

                </div>


                {/* Right Side */}

                <div className="review-list">

                    {reviews.map((review) => (

                        <div className="review-card" key={review.id}>

                            <div className="stars">
                                {"★".repeat(review.rating)}
                            </div>

                            <div className="review-user">

                                <div className="user-icon">
                                    {review.name.charAt(0)}
                                </div>

                                <div>

                                    <div className="user-name">
                                        <b>{review.name}</b>

                                        {review.verified && (
                                            <span className="verified">
                                                Verified
                                            </span>
                                        )}
                                    </div>

                                    <p>India • {review.date}</p>

                                </div>

                            </div>

                            {review.title && (
                                <h3>{review.title}</h3>
                            )}

                            <p className="review-description">
                                {review.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}
