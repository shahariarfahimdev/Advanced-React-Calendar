import { Routes, Route } from "react-router-dom";
import FullYear from "./advanceComponents/FullYear.jsx";
import BigMonth from "./advanceComponents/BigMonth.jsx";
import BigDay from "./advanceComponents/BigDay.jsx";

function App() {

    return (
        <Routes>

            <Route path="/" element={<FullYear />} />

            <Route
                path="/month/:year/:month"
                element={<BigMonth />}
            />

            <Route
                path="/day/:date"
                element={<BigDay />}
            />

        </Routes>
    );
}

export default App;