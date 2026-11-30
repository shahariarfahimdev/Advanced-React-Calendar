import { useParams, Link } from "react-router-dom";
import { isToday } from "./DateUtils.js";

function BigDay() {

    const { date } = useParams();

    const selectedDate = new Date(date + "T00:00:00");

    return (
        <div className="wrap">

            <Link to="/">Back to Calendar</Link>

            <h1>
                {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                })}
            </h1>

            {isToday(date) && <h2>Today</h2>}

        </div>
    );
}

export default BigDay;