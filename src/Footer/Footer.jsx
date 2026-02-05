import React from "react";
import world2 from "../assets/world2.png";
import agoda from "../assets/agoda.png";
import Booking from "../assets/BookingLogo.png";
import KayakLogo from "../assets/KayakLogo.png";
import priceline from "../assets/Priceline.png";

const Footer = () => {
    return (
        <footer className="bg-[#F5F5F5] w-full pt-10 mt-[50px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
                {/* Top Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Support */}
                    <div>
                        <h1 className="font-bold mb-4">Support</h1>
                        <ul className="flex flex-col gap-2 text-sm text-gray-700">
                            <li>Manage Your Trips</li>
                            <li>Contact Customer Service</li>
                            <li>Safety Resource Center</li>
                        </ul>
                    </div>

                    {/* Discover */}
                    <div>
                        <h1 className="font-bold mb-4">Discover</h1>
                        <ul className="flex flex-col gap-2 text-sm text-gray-700">
                            <li>Genius Loyalty Program</li>
                            <li>Seasonal and Holiday Deals</li>
                            <li>Travel Articles</li>
                            <li>Booking.com for Business</li>
                            <li>Traveller Review Awards</li>
                            <li>Car Rental</li>
                            <li>Flight Finder</li>
                            <li>Restaurant Reservations</li>
                        </ul>
                    </div>

                    {/* Terms & Settings */}
                    <div>
                        <h1 className="font-bold mb-4">Terms & Settings</h1>
                        <ul className="flex flex-col gap-2 text-sm text-gray-700">
                            <li>Privacy Notice</li>
                            <li>Terms of Service</li>
                            <li>Accessibility Statement</li>
                            <li>Grievance Officer</li>
                            <li>Modern Slavery Statement</li>
                            <li>Human Rights Statement</li>
                        </ul>
                    </div>

                    {/* Partners */}
                    <div>
                        <h1 className="font-bold mb-4">Partners</h1>
                        <ul className="flex flex-col gap-2 text-sm text-gray-700">
                            <li>Extranet Login</li>
                            <li>Partner Help</li>
                            <li>List Your Property</li>
                            <li>Become an Affiliate</li>
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h1 className="font-bold mb-4">About</h1>
                        <ul className="flex flex-col gap-2 text-sm text-gray-700">
                            <li>About Booking.com</li>
                            <li>How We Work</li>
                            <li>Sustainability</li>
                            <li>Press Center</li>
                            <li>Careers</li>
                            <li>Investor Relations</li>
                            <li>Corporate Contact</li>
                            <li>Content Guidelines & Reporting</li>
                        </ul>
                    </div>
                </div>

                {/* Currency Section */}
                <div className="flex items-center gap-2 mt-10">
                    <img src={world2} alt="world" className="w-6 h-6" />
                    <p className="text-lg">INR</p>
                </div>

                {/* Divider */}
                <hr className="border-t border-[#DADADA] my-6" />

                {/* Info Section */}
                <div className="text-gray-600 text-xs space-y-2">
                    <p>
                        Booking.com is part of Booking Holdings Inc., the world leader in online travel
                        and related services.
                    </p>
                    <p>Copyright © 1996-2025 Booking.com™. All rights reserved</p>
                </div>

                {/* Partner Logos */}
                <div className="flex flex-wrap gap-4 items-center mt-6">
                    <img src={Booking} alt="Booking.com" className="w-24" />
                    <img src={priceline} alt="Priceline" className="w-48 h-12 object-contain" />
                    <img src={KayakLogo} alt="Kayak" className="w-24" />
                    <img src={agoda} alt="Agoda" className="w-24" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
