import { useState } from "react";
import Header from "./Header.jsx";
import SmallMonth from "./SmallMonth.jsx";
import "./FullYear.css";

function FullYear() {

    const [theYear, setTheYear] = useState(
        new Date().getFullYear()
    );

    const months = Array.from(
        { length: 12 },
        (_, index) => index
    );

    return (
        <div className="wrap">

            <Header
                year={theYear}
                updateYear={setTheYear}
            />

            <div className="year">

                {months.map((monthIndex) => (
                    <SmallMonth
                        key={monthIndex}
                        year={theYear}
                        monthIndex={monthIndex}
                    />
                ))}

            </div>

        </div>
    );
}

export default FullYear;