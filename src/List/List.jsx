import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaBed, FaCalendar, FaCar, FaPlane, FaSuitcaseRolling, FaTaxi, FaUser } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { useParams } from 'react-router-dom'


const List = () => {


    const items = [
        { icon: <FaBed />, label: "Stays", active: true },
        { icon: <FaPlane />, label: "Flights" },
        { icon: <FaSuitcaseRolling />, label: "Flight + Hotel" },
        { icon: <FaCar />, label: "Car rental" },
        { icon: <FaPeopleGroup />, label: "Attractions" },
        { icon: <FaTaxi />, label: "Airport taxis" },
    ];

    const { loc } = useParams()

    const [list, setList] = useState([]);
    const [page, setPage] = useState(1);
    const limit = 10;

    async function fetchList(loadMore = false) {
        const limit = 10;
        const offset = (page - 1) * limit;

        const url = `https://demohotelsapi.pythonanywhere.com/hotels/?location=${loc}&limit=${limit}&offset=${offset}`;

        const res = await axios.get(url);

        if (loadMore) {
            setList(prev => [...prev, ...res.data.data]); // append
        } else {
            setList(res.data.data); // fresh search
        }
    }

    useEffect(() => {
        if (!loc) return;
        setPage(1);
        fetchList(false);
    }, [loc]);

    console.log(list)

    return (
        <div>
            <header className="bg-[#003B95] pb-10">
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
                {/* ------ SEARCH BAR ------ */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-[100%] max-w-[1200px] mt-2
                                flex flex-wrap md:flex-nowrap items-center justify-center gap-3 shadow-lg rounded-xl p-1 bg-[#FFB700]">

                    {/* LOCATION */}
                    <div className="flex items-center gap-3 px-4 py-3 bg-white flex-1 min-w-[250px]">
                        <FaBed className="text-gray-500 text-xl" />
                        <input
                            type="text"
                            placeholder="Where are you going?"
                            onChange={(e) => { setLocation(e.target.value) }}
                            value={loc}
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
                    <div className="flex items-center gap-3 px-4 py-3 bg-white flex-1 min-w-[250px]">
                        <FaUser className="text-gray-500 text-lg" />
                        <select className="w-full outline-none text-gray-700 bg-white">
                            <option>2 adults · 0 children · 1 room</option>
                            <option>1 adult · 0 children · 1 room</option>
                            <option>2 adults · 1 child · 1 room</option>
                            <option>2 adults · 0 children · 2 rooms</option>
                        </select>
                    </div>

                    {/* SEARCH BUTTON */}
                    <button className="bg-blue-600 text-white px-6 md:px-10 py-3 md:py-4 text-lg font-medium hover:bg-blue-700 w-full md:w-auto">
                        Search
                    </button>
                </div>
            </header>

            <div className="max-w-[1200px] mx-auto px-6 mt-20">
                <h1 className="text-2xl font-semibold mb-6 mx-15">
                    Hotel List for {loc} :
                </h1>

                <div className="flex gap-6">

                   

                    {/* RIGHT HOTEL LIST */}
                    <div className="w-[85%] space-y-4 mx-15">
                        {list.map((el) => (
                            <div
                                key={el.id}
                                className="flex gap-4 border border-gray-200 rounded-lg 
                       bg-white p-4 hover:shadow-md transition"
                            >
                                {/* IMAGE */}
                                <div className="w-[220px] h-[160px] flex-shrink-0">
                                    <img
                                        src={el.thumbnail}
                                        alt={el.name}
                                        className="w-full h-full object-cover rounded-md"
                                    />
                                </div>

                                {/* CONTENT */}
                                <div className="flex justify-between w-full">

                                    {/* LEFT DETAILS */}
                                    <div className="space-y-1">
                                        <h2 className="text-lg font-bold text-blue-700">
                                            {el.name}
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            Located in {el.location}, near popular attractions
                                        </p>

                                        <p className="text-sm text-green-600 font-medium">
                                            Free cancellation available
                                        </p>

                                        <p className="text-sm text-gray-600 max-w-[360px]">
                                            {el.description?.slice(0, 70)}...
                                        </p>
                                    </div>

                                    {/* RIGHT PRICE */}
                                    <div className="flex flex-col items-end justify-between">
                                        <span className="bg-blue-700 text-white text-sm px-2 py-1 rounded">
                                            {el.rating || "7.5"}
                                        </span>

                                        <p className="text-sm text-gray-500">
                                            4 nights, 2 adults
                                        </p>

                                        <p className="text-xl font-bold">
                                            ₹ {el.price}
                                        </p>

                                        <button className="bg-blue-600 hover:bg-blue-700 
                                   text-white px-4 py-2 rounded-md text-sm">
                                            See availability
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}

                        {/* 🔥 LOAD MORE BUTTON */}
                        {list.length >= limit && (
                            <div className="flex justify-center mt-6">
                                <button
                                    onClick={() => {
                                        setPage(prev => prev + 1);
                                        fetchList(true);
                                    }}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                                >
                                    Load More
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );

}

export default List
