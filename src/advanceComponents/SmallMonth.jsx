import { Link } from "react-router-dom";
import { generateMonthData, isToday } from "./DateUtils.js";

function SmallMonth(props) {

    const year = Number(
        props.year ?? new Date().getFullYear()
    );

    const monthIndex = Number(
        props.monthIndex ??
        props.month ??
        props.index ??
        new Date().getMonth()
    );

    const {
        monthData,
        allDays
    } = generateMonthData(year, monthIndex);

    return (
        <div className="small-month month">

            <h2 className="month-name month-title">

                <Link
                    to={`/month/${monthData.year}/${monthData.month + 1}`}
                >
                    {monthData.longName}
                </Link>

            </h2>

            <div
                className="dow small-dow"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)"
                }}
            >

                {[
                    "S", "M", "T", "W",
                    "T", "F", "S"
                ].map((day, index) => (

                    <div key={index}>
                        {day}
                    </div>

                ))}

            </div>

            <div
                className="days small-days"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)"
                }}
            >

                {allDays.map((day, index) => (

                    <div
                        key={index}
                        className={[
                            "day",
                            day?.isWeekend ? "weekend" : "",
                            day && isToday(day.date) ? "today" : ""
                        ].filter(Boolean).join(" ")}
                    >

                        {day && (
                            <Link to={`/day/${day.date}`}>
                                {day.no}
                            </Link>
                        )}

                    </div>

                ))}

            </div>

        </div>
    );
}

export default SmallMonth;