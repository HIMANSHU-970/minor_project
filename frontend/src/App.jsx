import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Todo from "./pages/Todo";
import Weather from "./pages/Weather";
import Expenses from "./pages/Expenses";
import MovieSearch from "./pages/Movie";
import HabitTracker from "./pages/HabitTracker"; // ✅ already imported (good)
import Dictionary from "./pages/Dictionary";

import AccountSettings from "./pages/AccountSettings";

function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* PROFILE */}
        <Route path="/profile" element={<Profile />} />

        {/* APPS */}
        <Route path="/todo" element={<Todo />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/movies" element={<MovieSearch />} />

        {/* 🆕 HABIT TRACKER (ADDED) */}
        <Route path="/habits" element={<HabitTracker />} />

       { /* 🆕 DICTIONARY (ADDED) */ }
        <Route
            path="/dictionary"
            element={<Dictionary />}
           />

        {/* SETTINGS */}
        <Route path="/account-settings" element={<AccountSettings />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;