import { Link, useParams } from "react-router-dom";
import { isToday, getNextMonth } from "./DateUtils.js";
import "./BigMonth.css";

function BigMonth() {

    const { year, month } = useParams();

    const monthIndex = Number(month) - 1;

    const {
        monthData,
        allDays,
        totalDays,
        firstDay
    } = getNextMonth({
        year: Number(year),
        month: monthIndex
    });

    const events = {
        "2026-01-01": "New Year's Day",
        "2026-01-19": "Martin Luther King Jr. Day",
        "2026-02-14": "Valentine's Day",
        "2026-02-16": "Presidents' Day",
        "2026-05-25": "Memorial Day",
        "2026-06-19": "Juneteenth",
        "2026-07-04": "Independence Day",
        "2026-09-07": "Labor Day",
        "2026-10-12": "Columbus Day",
        "2026-10-31": "Halloween",
        "2026-11-01": "Daylight Saving Time Ends",
        "2026-11-03": "Election Day",
        "2026-11-11": "Veterans Day",
        "2026-11-26": "Thanksgiving Day",
        "2026-11-30": "Cyber Monday",
        "2026-12-25": "Christmas Day",
        "2026-12-31": "New Year's Eve"
    };

    function monthLink(offset) {

        const result = getNextMonth({
            year: Number(year),
            month: monthIndex + offset
        });

        return `/month/${result.year}/${result.month + 1}`;
    }

    const totalCells =
        Math.ceil((firstDay + totalDays) / 7) * 7;

    const visibleDays = allDays.slice(0, totalCells);

    const weekendDays = visibleDays.filter(
        day => day && day.isWeekend
    ).length;

    return (
        <div className="wrap big-month">

            <Link className="back-link" to="/">
                Back to Full Calendar
            </Link>

            <div className="big-month-header">

                <div>

                    <div className="eyebrow">
                        Monthly Calendar / Developer: Shahariar Fahim
                    </div>

                    <div className="year-navigation">

                        <Link
                            className="month-nav"
                            to={monthLink(-1)}
                            title="Previous Month"
                            aria-label="Previous Month"
                        />

                        <h1>
                            {monthData.longName}{" "}
                            <span>{monthData.year}</span>
                        </h1>

                        <Link
                            className="month-nav"
                            to={monthLink(1)}
                            title="Next Month"
                            aria-label="Next Month"
                        />

                    </div>

                    <div className="month-quote">
                        To everything there is a season,
                        <br />
                        and a time to every purpose under heaven.
                    </div>

                </div>

                <div className="leaves" aria-hidden="true">

                    <svg viewBox="0 0 64 64">
                        <path
                            d="M32 4 L40 18 L54 16 L48 30 L60 38 L40 42 L32 58 L24 42 L4 38 L16 30 L10 16 L24 18 Z"
                            fill="#b5502b"
                        />
                        <path
                            d="M32 18 V62"
                            stroke="#5a2d16"
                            strokeWidth="2"
                        />
                    </svg>

                    <svg viewBox="0 0 64 64">
                        <path
                            d="M32 6 C18 18 14 34 32 58 C50 34 46 18 32 6 Z"
                            fill="#d98c2b"
                        />
                        <path
                            d="M32 14 V62"
                            stroke="#8b5a20"
                            strokeWidth="2"
                        />
                    </svg>

                    <svg viewBox="0 0 64 64">
                        <path
                            d="M32 4 C8 18 12 44 32 58 C52 44 56 18 32 4 Z"
                            fill="#78865b"
                        />
                        <path
                            d="M32 14 V62"
                            stroke="#465638"
                            strokeWidth="2"
                        />
                    </svg>

                </div>

            </div>

            <div className="big-dow">

                {[
                    "SUN", "MON", "TUE", "WED",
                    "THU", "FRI", "SAT"
                ].map(day => (

                    <div key={day}>{day}</div>

                ))}

            </div>

            <div className="big-days">

                {visibleDays.map((day, index) => (

                    <div
                        key={index}
                        className={[
                            "big-day",
                            day?.isWeekend ? "big-weekend" : "",
                            day && isToday(day.date)
                                ? "big-today" : ""
                        ].filter(Boolean).join(" ")}
                    >

                        {day && (
                            <>
                                <div className="big-day-heading">

                                    <Link
                                        className="big-day-number"
                                        to={`/day/${day.date}`}
                                    >
                                        {day.no}
                                    </Link>

                                    {isToday(day.date) && (
                                        <span className="today-label">
                                            TODAY
                                        </span>
                                    )}

                                </div>

                                {events[day.date] && (
                                    <div className="calendar-event">
                                        {events[day.date]}
                                    </div>
                                )}

                            </>
                        )}

                    </div>

                ))}

            </div>

            <footer className="month-footer">

                {totalDays} days in month ·{" "}
                {totalDays - weekendDays} weekdays ·{" "}
                {weekendDays} weekend days

            </footer>

        </div>
    );
}

export default BigMonth;