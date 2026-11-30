function Header({ year, updateYear }) {

    return (
        <header>

            <div>

                <div className="eyebrow">
                    Year at a Glance
                </div>

                <div className="year-navigation">

                    <svg
                        height="40"
                        width="40"
                        viewBox="0 0 100 100"
                        onClick={() => updateYear(year - 1)}
                        className="nav-button"
                    >
                        <title>Previous Year</title>

                        <circle
                            r="30"
                            cx="50"
                            cy="50"
                            fill="red"
                        />
                    </svg>

                    <h1>
                        Calendar <span>{year}</span>
                    </h1>

                    <svg
                        height="40"
                        width="40"
                        viewBox="0 0 100 100"
                        onClick={() => updateYear(year + 1)}
                        className="nav-button"
                    >
                        <title>Next Year</title>

                        <circle
                            r="30"
                            cx="50"
                            cy="50"
                            fill="green"
                        />
                    </svg>

                </div>

                <div className="developer">
                    Developer: Shahariar Fahim
                </div>

            </div>

            <div className="header-decoration">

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
                            strokeLinecap="round"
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

                <div className="quote">
                    To everything there is a season,
                    and a time to every purpose under heaven.
                </div>

            </div>

        </header>
    );
}

export default Header;