
import React from "react";
import Tour from "./tour";

const Tours = ({ tours, removeTour }) => {
    return (
        <div className="tours-container">
            {tours.map((tour) => {
                return (
                    <Tour
                        key={tour.id}
                        {...tour}
                        removeTour={removeTour}
                    />
                );
            })}
        </div>
    );
};

export default Tours;
