import { Link } from "react-router-dom";
import Day from "./Day.jsx";

function SmallMonth({ year, monthIndex }) {

    const { monthData, allDays } =
        window.generateMonthData(year, monthIndex);

    const today = new Date();

    const isCurrentMonth =
        year === today.getFullYear() &&
        monthIndex === today.getMonth();

    const monthNumber = String(
        monthIndex + 1
    ).padStart(2, "0");

    return (
        <div className={`month ${isCurrentMonth ? "current-month" : ""}`}>

            <Link
                to={`/month/${year}/${monthIndex + 1}`}
                className="mhead month-link"
            >

                <span className="mname">
                    {monthData.longName}
                </span>

                <span className="mnum">
                    {monthNumber}
                </span>

            </Link>

            <div className="dow">

                <div>S</div>
                <div>M</div>
                <div>T</div>
                <div>W</div>
                <div>T</div>
                <div>F</div>
                <div>S</div>

            </div>

            <div className="days">

                {allDays.map((day, index) => (
                    <Day key={index} data={day} />
                ))}

            </div>

        </div>
    );
}

export default SmallMonth;