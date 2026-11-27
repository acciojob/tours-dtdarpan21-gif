
import React, { useState } from "react";

const Tour = ({ id, name, info, image, price, removeTour }) => {
    const [readMore, setReadMore] = useState(false);

    const description = readMore
        ? info
        : `${info.substring(0, 200)}...`;

    return (
        <div className="single-tour">
            <img src={image} alt={name} className="tour-image" />

            <div className="tour-info">
                <div className="tour-price">
                    <h4>{name}</h4>
                    <h4 className="price">${price}</h4>
                </div>

                <p className="tour-description">
                    {description}

                    {info.length > 200 && (
                        <button
                            className="read-more-btn"
                            onClick={() => setReadMore(!readMore)}
                        >
                            {readMore ? "See less" : "Show more"}
                        </button>
                    )}
                </p>

                <button
                    className="delete-btn"
                    onClick={() => removeTour(id)}
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

export default Tour;
