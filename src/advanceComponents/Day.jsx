import { Link } from "react-router-dom";
import { isToday } from "./DateUtils.js";

function Day({ data }) {

    if (!data) {
        return <div className="day empty"></div>;
    }

    const classNames = [
        "day",
        data.isWeekend ? "weekend" : "",
        isToday(data.date) ? "current-day" : ""
    ].filter(Boolean).join(" ");

    return (
        <Link
            to={`/day/${data.date}`}
            className={classNames}
            title={data.date}
        >
            {data.no}
        </Link>
    );
}

export default Day;