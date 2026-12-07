export function getStringDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function isToday(date) {
    return date === getStringDate(new Date());
}

export function generateMonthData(year, monthIndex) {

    const originalDate = new Date(year, monthIndex, 1);

    year = originalDate.getFullYear();
    monthIndex = originalDate.getMonth();

    const monthData = {
        longName: originalDate.toLocaleString("en-US", {
            month: "long"
        }),
        shortName: originalDate.toLocaleString("en-US", {
            month: "short"
        }),
        year: year,
        month: monthIndex
    };

    const firstDay = originalDate.getDay();

    const totalDays = new Date(
        year, monthIndex + 1, 0
    ).getDate();

    const allDays = new Array(firstDay).fill(null);

    for (let i = 1; i <= totalDays; i++) {

        const date = new Date(year, monthIndex, i);

        allDays.push({
            no: i,
            date: getStringDate(date),
            isWeekend:
                date.getDay() === 0 ||
                date.getDay() === 6
        });
    }

    while (allDays.length < 42) {
        allDays.push(null);
    }

    return {
        year,
        month: monthIndex,
        monthData,
        allDays,
        totalDays,
        firstDay,
        date: originalDate
    };
}

export function getNextMonth(config = {}) {

    const today = new Date();

    const year = config.year ?? today.getFullYear();
    const month = config.month ?? today.getMonth();

    const date = new Date(year, month, 1);

    return generateMonthData(
        date.getFullYear(),
        date.getMonth()
    );
}

window.generateMonthData = generateMonthData;
window.getNextMonth = getNextMonth;
window.getStringDate = getStringDate;