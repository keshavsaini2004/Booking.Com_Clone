import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { FaGlobe, FaHeadset, FaRegCalendarCheck, FaThumbsUp } from "react-icons/fa";
import girl_image from "../assets/girl.jpeg";
import couple_image from "../assets/couple.jpeg";
import Room_image from "../assets/Room.jpeg";
import Room1_image from "../assets/Room1.jpeg";
import Room2_image from "../assets/Room2.jpeg";
import Room3_image from "../assets/Room3.jpeg";
import bengaluru from "../assets/bengaluru.png";
import chennai from "../assets/chennai.png";
import delhi from "../assets/delhi.png";
import hyderbad from "../assets/hyderbad.png";
import mumbai from "../assets/mumbai.png";
import world from "../assets/world.png";
import cat from "../assets/cat.png";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";




const Main = () => {

    const [hotels, setHotels] = useState([]);
    const [startIndex, setStartIndex] = useState(0);

    const visibleCards = 4;

    useEffect(() => {
        axios
            .get("https://demohotelsapi.pythonanywhere.com/hotels/?limit=20")
            .then((res) => {
                setHotels(res.data.data);
            });
    }, []);

    const handleNext = () => {
        if (startIndex + visibleCards < hotels.length) {
            setStartIndex(startIndex + visibleCards);
        }
    };

    const handlePrev = () => {
        if (startIndex - visibleCards >= 0) {
            setStartIndex(startIndex - visibleCards);
        }
    };
    return (
        <div>
            <Navbar />

            <main className="px-6 md:px-20 lg:px-32">
                {/* Flights Input */}
                <div className="mt-12">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" />
                        I'm Looking for Flights
                    </label>
                </div>

                {/* Why Booking */}
                <section className="mt-12">
                    <h1 className="text-2xl font-bold mb-6">Why Booking.com?</h1>
                    <div className="flex flex-wrap gap-6">
                        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md cursor-pointer transition flex-1 min-w-[260px]">
                            <FaRegCalendarCheck size={45} className="text-blue-600 mb-3" />
                            <h3 className="font-semibold text-lg mb-1">Book now, pay at the property</h3>
                            <p className="text-sm text-gray-600">FREE cancellation on most rooms</p>
                        </div>
                        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md cursor-pointer transition flex-1 min-w-[260px]">
                            <FaThumbsUp size={45} className="text-blue-600 mb-3" />
                            <h3 className="font-semibold text-lg mb-1">300M+ reviews from travelers</h3>
                            <p className="text-sm text-gray-600">Trusted information from real guests</p>
                        </div>
                        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md cursor-pointer transition flex-1 min-w-[260px]">
                            <FaGlobe size={45} className="text-blue-600 mb-3" />
                            <h3 className="font-semibold text-lg mb-1">2+ million properties worldwide</h3>
                            <p className="text-sm text-gray-600">Hotels, apartments & more</p>
                        </div>
                        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md cursor-pointer transition flex-1 min-w-[260px]">
                            <FaHeadset size={45} className="text-blue-600 mb-3" />
                            <h3 className="font-semibold text-lg mb-1">Trusted 24/7 customer service you can rely on</h3>
                            <p className="text-sm text-gray-600">We're always here to help you</p>
                        </div>
                    </div>
                </section>

                {/* Offers */}
                <section className="mt-16">
                    <h1 className="text-2xl font-bold mb-2">Offers</h1>
                    <p className="mb-6">Promotions, deals, and special offers for you</p>
                    <div className="flex flex-wrap gap-6">
                        <div className="bg-blue-900 text-white p-6 rounded-xl flex items-center gap-6 w-full md:w-[600px]">
                            <img src={girl_image} alt="" className="w-32 h-32 object-cover rounded-md" />
                            <div>
                                <h3 className="text-2xl font-bold mb-3">Save at least 15% this Singles Day</h3>
                                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">Explore deals</button>
                            </div>
                        </div>
                        <div
                            className="relative bg-cover bg-center text-white p-6 rounded-xl flex flex-col justify-end w-full md:w-[600px] h-64"
                            style={{ backgroundImage: `url(${couple_image})` }}
                        >
                            <span className="text-sm opacity-90">Late Escape Deals</span>
                            <h3 className="text-2xl font-bold">Go for a good time, not a long time</h3>
                            <p className="text-sm opacity-90">Squeeze out the last bit of sun with at least 15% off</p>
                            <button className="mt-3 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded w-fit">Find deals</button>
                        </div>
                    </div>
                </section>

                {/* Unique Properties */}
                <section className="mt-16 relative">
                    <h1 className="text-2xl font-bold mb-2">
                        Stay at our top unique properties
                    </h1>
                    <p className="mb-6">
                        Pick a vibe and explore the top destinations in India
                    </p>

                    {/* LEFT ARROW */}
                    <button
                        onClick={handlePrev}
                        className="absolute left-[-50px] top-[55%] bg-white shadow p-3 rounded-full z-10"
                    >
                        <FaChevronLeft />
                    </button>

                    {/* RIGHT ARROW */}
                    <button
                        onClick={handleNext}
                        className="absolute right-[-50px] top-[55%] bg-white shadow p-3 rounded-full z-10"
                    >
                        <FaChevronRight />
                    </button>

                    {/* CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {hotels
                            .slice(startIndex, startIndex + visibleCards)
                            .map((hotel) => (
                                <div
                                    key={hotel.id}
                                    className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
                                >
                                    <div className="relative">
                                        <img
                                            src={hotel.thumbnail}
                                            alt={hotel.name}
                                            className="w-full h-48 object-cover"
                                        />
                                        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
                                            ♥
                                        </button>
                                    </div>

                                    <div className="p-4 space-y-2">
                                        <p className="text-sm text-gray-600">
                                            Hotel <span className="text-yellow-500">★★★★★</span>
                                        </p>

                                        <h3 className="text-lg font-semibold leading-snug">
                                            {hotel.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            {hotel.location}, India
                                        </p>

                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="bg-blue-900 text-white px-2 py-1 rounded text-sm font-semibold">
                                                {hotel.rating || "8.3"}
                                            </span>

                                            <div className="text-sm">
                                                <span className="font-medium">
                                                    {hotel.rating > 8 ? "Excellent" : "Very Good"}
                                                </span>
                                                <span className="text-gray-500">
                                                    {" "}
                                                    • {hotel.reviews || 500} reviews
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </section>




                {/* Browse By Property Type */}
                <section className="mt-16 max-[1400px]:hidden">

                    <h1 className="text-2xl font-bold mb-2">Browse By Property Type</h1>

                    <div className="flex flex-wrap gap-6">
                        {[Room_image, Room1_image, Room2_image, Room3_image].map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                className="rounded-2xl w-[250px] h-[150px] object-cover"
                            />
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-[220px] mt-2">
                        {["Hotels", "Apartments", "Resorts", "Villas"].map((type, index) => (
                            <h3 key={index} className="font-semibold">
                                {type}
                            </h3>
                        ))}
                    </div>
                </section>

                {/* Trending Destinations */}
                <section className="mt-16">
                    <h1 className="text-2xl font-bold mb-2">Trending destinations</h1>
                    <p className="mb-6">Most popular choices for travelers from India</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[delhi, bengaluru].map((city, index) => (
                            <div key={index} className="relative h-64 rounded-xl overflow-hidden shadow cursor-pointer">
                                <img src={city} alt="" className="w-full h-full object-cover" />
                                <div className="absolute top-4 left-4 text-white font-bold text-2xl flex items-center gap-2">
                                    {["New Delhi", "Bangalore"][index]}
                                    <img src={world} alt="" className="w-10 h-10 rounded-sm" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-3 gap-6 mt-6">
                        {[mumbai, chennai, hyderbad].map((city, index) => (
                            <div key={index} className="relative h-64 rounded-xl overflow-hidden shadow cursor-pointer">
                                <img src={city} alt="" className="w-full h-full object-cover" />
                                <div className="absolute top-4 left-4 text-white font-bold text-2xl flex items-center gap-2">
                                    {["Mumbai", "Chennai", "Hyderabad"][index]}
                                    <img src={world} alt="" className="w-10 h-10 rounded-sm" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Vacation Rentals */}
                <section className="mt-16 bg-white rounded-2xl p-6 shadow relative">
                    <div className="lg:flex lg:items-center lg:justify-between">
                        <div className="relative lg:w-1/2 flex items-center justify-center py-1">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-full h-[220px] bg-blue-600 rounded-full"></div>
                            </div>
                            <div className="relative text-center lg:text-left px-6">
                                <h2 className="text-white text-2xl lg:text-3xl font-bold leading-snug">
                                    Want to feel at home on your<br />next adventure?
                                </h2>
                                <button className="mt-6 bg-white text-blue-600 font-medium rounded-md px-8 py-3 shadow hover:bg-gray-100 transition">
                                    Discover vacation rentals
                                </button>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 flex justify-center py-10">
                            <img src={cat} alt="" className="w-80 h-auto" />
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default Main;
