
import React, { useState, useEffect } from "react";
import Tours from "./tours";
import Loading from "./loading";
import "../styles/App.css";

const url = "https://course-api.com/react-tours-project";

const App = () => {
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTours = async () => {
        setLoading(true);

        try {
            const response = await fetch(url);
            const data = await response.json();
            setTours(data);
        } catch (error) {
            console.error("Error fetching tours:", error);
            setTours([]);
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchTours();
    }, []);

    const removeTour = (id) => {
        const updatedTours = tours.filter((tour) => tour.id !== id);
        setTours(updatedTours);
    };

    if (loading) {
        return <Loading />;
    }

    if (tours.length === 0) {
        return (
            <main>
                <h2>No tours left</h2>
                <button className="refresh-btn" onClick={fetchTours}>
                    Refresh
                </button>
            </main>
        );
    }

    return (
        <main>
            <h1 className="title">Our Tours</h1>
            <Tours tours={tours} removeTour={removeTour} />
        </main>
    );
};

export default App;
