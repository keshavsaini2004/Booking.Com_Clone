import React, { useState } from "react";
import { FaBed, FaCalendar, FaCar, FaPlane, FaSuitcaseRolling, FaTaxi, FaUser } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const items = [
        { icon: <FaBed />, label: "Stays", active: true },
        { icon: <FaPlane />, label: "Flights" },
        { icon: <FaSuitcaseRolling />, label: "Flight + Hotel" },
        { icon: <FaCar />, label: "Car rental" },
        { icon: <FaPeopleGroup />, label: "Attractions" },
        { icon: <FaTaxi />, label: "Airport taxis" },
    ];

    const [openGuest, setOpenGuest] = useState(false);

    const [guests, setGuests] = useState({
        adults: 2,
        children: 0,
        rooms: 1,
    });

    const handleCount = (type, operation) => {
        setGuests(prev => {
            let value = prev[type];

            if (operation === "inc") value += 1;
            if (operation === "dec" && value > (type === "adults" || type === "rooms" ? 1 : 0)) {
                value -= 1;
            }

            return { ...prev, [type]: value };
        });
    };


    const [location, setLocation] = useState("")

    const navigate = useNavigate();
    function handleClick() {
        if (!location.trim()) {
            alert('Please enter a location')
            return;
        }
        navigate(`/list/${location.trim()}`)
    }

    return (
        <header className="bg-[#003B95] pb-25">
            {/* ------ TOP NAVBAR ------ */}
            <div className="flex flex-wrap justify-between items-center px-4 md:px-16 lg:px-40 py-4 text-white">
                <h1 className="text-2xl font-bold">Booking.com</h1>

                <div className="flex items-center gap-4 mt-4 md:mt-0">
                    <button className="hover:bg-white/20 px-3 py-2 rounded-lg transition">INR</button>
                    <h3 className="hidden md:block">List Your Property</h3>

                    <button className="text-blue-500 bg-white px-4 py-2 rounded-lg">
                        Register
                    </button>
                    <button className="text-blue-500 bg-white px-4 py-2 rounded-lg">
                        Sign In
                    </button>
                </div>
            </div>

            {/* ------ ICON MENU ------ */}
            <div className="flex flex-wrap gap-3 px-4 md:px-16 lg:px-40 py-3 text-white">
                {items.map((item, i) => (
                    <div
                        key={i}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer hover:bg-white/20 transition 
                        ${item.active ? "border border-white bg-white/20" : ""}`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                    </div>
                ))}
            </div>

            {/* ------ HEADER TEXT ------ */}
            <div className="text-white px-4 md:px-16 lg:px-40 py-8">
                <h1 className="text-3xl md:text-5xl font-extrabold">Find your next stay</h1>
                <h3 className="text-lg md:text-2xl mt-4">
                    Search deals on hotels, homes, and much more...
                </h3>
            </div>

            {/* ------ SEARCH BAR ------ */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-[100%] max-w-[1200px] mt-17 
                flex flex-wrap md:flex-nowrap items-center justify-center gap-3 shadow-lg rounded-xl p-1 bg-[#FFB700]">

                {/* LOCATION */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white flex-1 min-w-[250px]">
                    <FaBed className="text-gray-500 text-xl" />
                    <input
                        type="text"
                        placeholder="Where are you going?"
                        onChange={(e) => { setLocation(e.target.value) }}
                        value={location}
                        className="w-full outline-none text-gray-700"
                    />
                </div>

                {/* DATE PICKER */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white flex-1 min-w-[250px]">
                    <FaCalendar className="text-gray-500 text-xl" />
                    <input type="date" className="outline-none text-gray-700" />
                    <span>—</span>
                    <input type="date" className="outline-none text-gray-700" />
                </div>

                {/* GUESTS */}
                <div className="relative flex items-center gap-3 px-4 py-3 bg-white flex-1 min-w-[250px]">
                    <FaUser className="text-gray-500 text-lg" />

                    {/* SUMMARY TEXT */}
                    <div
                        className="cursor-pointer w-full text-gray-700"
                        onClick={() => setOpenGuest(!openGuest)}
                    >
                        {guests.adults} adults · {guests.children} children · {guests.rooms} room
                    </div>

                    {/* POPUP */}
                    {openGuest && (
                        <div className="absolute top-[60px] left-0 z-50 w-[300px] bg-white rounded-xl shadow-xl p-4 space-y-4">

                            {/* Adults */}
                            <div className="flex justify-between items-center">
                                <span>Adults</span>
                                <div className="flex items-center gap-3 border rounded-lg px-3 py-1">
                                    <button onClick={() => handleCount("adults", "dec")} className="text-xl">−</button>
                                    <span>{guests.adults}</span>
                                    <button onClick={() => handleCount("adults", "inc")} className="text-xl">+</button>
                                </div>
                            </div>

                            {/* Children */}
                            <div className="flex justify-between items-center">
                                <span>Children</span>
                                <div className="flex items-center gap-3 border rounded-lg px-3 py-1">
                                    <button onClick={() => handleCount("children", "dec")} className="text-xl">−</button>
                                    <span>{guests.children}</span>
                                    <button onClick={() => handleCount("children", "inc")} className="text-xl">+</button>
                                </div>
                            </div>

                            {/* Rooms */}
                            <div className="flex justify-between items-center">
                                <span>Rooms</span>
                                <div className="flex items-center gap-3 border rounded-lg px-3 py-1">
                                    <button onClick={() => handleCount("rooms", "dec")} className="text-xl">−</button>
                                    <span>{guests.rooms}</span>
                                    <button onClick={() => handleCount("rooms", "inc")} className="text-xl">+</button>
                                </div>
                            </div>

                            <button
                                onClick={() => setOpenGuest(false)}
                                className="w-full mt-2 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50"
                            >
                                Done
                            </button>
                        </div>
                    )}
                </div>


                {/* SEARCH BUTTON */}
                <button onClick={handleClick} className="bg-blue-600 text-white px-6 md:px-10 py-3 md:py-4 text-lg font-medium hover:bg-blue-700 w-full md:w-auto">
                    Search
                </button>
            </div>
        </header>
    );
};

export default Navbar;
