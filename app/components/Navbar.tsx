"use client"

import Image from "next/image"
import React, { useState } from "react"

const Navbar = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const navMenus = [
        {
            title: "SECURITY SERVICES",
            items: [
                "Security Guard",
                "Mobile Patrol",
                "EXECUTIVE PROTECTION TORONTO",
                "PARKING ENFORCEMENT SERVICES",
                "EVENT SECURITY SERVICES",
                "HOME PROTECTION PROGAMS",
                "RESIDENTIAL AND COMMERCIAL ALARM RESPONSE",
                "SECURITY CONSULTING SERVICES TORONTO",
                "THREAT AND RISK ASSESSMENT",
                "CRIMINAL BACKGROUND CHECKS",

            ],
        },
        {
            title: "CONDOMINIUM SERVICES",
            items: [
                "CONDOUR Concierge",
                "CONDOMINIUM CONCIERGE",
                "SECURITY AUDITS",
                "COMMUNITY CENTER SEMINARS",
                "SECURITY CONTRACTOR PERFORMANCE EVALUATION",
                "CONTRACTOR EVALUTATION FORM",
            ],
        },
        {
            title: "SECURITY SYSTEMS",
            items: [
                "ACCESS CONTROL SYSTEM AND SOLUTIONS",
                "SECURITY ALARM SYSTEM",
                "SECURITY SYSTEM INSTALLATION AND PROJECT MANAGEMENT",
                "CUSTOM SECURITY SYSTEM",
                "CONTRACTOR EVALUATION FORM",
                "CONDOUR TECHNOLOGIES",
            ],
        },
        {
            title: "SECURITY TRAINING",
            items: [
                "SECURITY LICENSE TRAINING",
                "LEVEL 1 SECURITY TRAINING",
                "LEVEL 2 SECURITY TRAINING",
                "LEVEL 3 SECURITY TRAINING",
                "FIRST SAFE TRAINING",
                "FIRST AID & CPR TRAINING",
                "TACTICAL AWARENESS TRAINING",
                "ASP USE OF FORCE TRAINING",
                "VERBAL JUDO TRAINING",
                "CUSTOMER SERVICE TRAINING",
            ],
        },
        {
            title: "CAREERS",
            items: [
                "SECURITY CAREER - JOIN OUR TEAM",
                "HIRING PROCESS",
                "JOB INTERVIEW TIPS",
                "CAREER ADVANCEMENT",
                "SECURITY LICENCE",
                "HOW TO BECOME A SECURITY GUARD IN TORONTO",
                "SECURITY SUPERVISOR NOC 6316 | RESOURCE GUIDE",
            ],
        },
        {
            title: "ABOUT",
            items: [
                "WHY CONDOUR",
                "STATEMENT OF PURPOSE",
                "AWARDS AND CERTIFICATIONS",
                "CONDOR SECURITY SOCIAL COMMITMENTS",
                "AFFILIATION CONDOR SECURITY",
                "CONDOR BLOG",
                "CONDOR ASCENT",
            ],
        },
    ]

    return (
        <header className="w-full border-b text-[#121E6A] ">
            <div className="max-w-7xl mx-auto px-4 py-4 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium tracking-wide">
                    <span className="w-6 h-6 flex items-center justify-center rounded-full border border-[#121E6A]">
                        ⦿
                    </span>
                    EMPLOYEE PORTAL
                </div>

                <Image
                    src="/home/logo.png"
                    alt="Condor Security"
                    width={90}
                    height={90}
                    className="object-contain"
                />

                <div className="flex gap-3 right-4">
                    <button className="border border-[#121E6A] px-4 py-2 text-sm tracking-wide hover:bg-[#121E6A] hover:text-white transition">
                        GET A QUOTE
                    </button>
                    <button className="bg-[#121E6A] text-white px-4 py-2 text-sm tracking-wide hover:opacity-90 transition">
                        JOIN OUR TEAM
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-7">
                <ul className="flex flex-wrap justify-center gap-8 text-sm tracking-widest font-medium">
                    {navMenus.map((menu, index) => (
                        <li
                            key={index}
                            className="relative"
                            onClick={() => setOpenIndex(index)}
                            
                        >
                            <button className="hover:underline cursor-pointer">
                                {menu.title}
                            </button>

                            {openIndex === index && (
                                <ul className="absolute left-0 top-full mt-3 w-56 bg-white border shadow-md z-50" onMouseLeave={() => setOpenIndex(null)}>
                                    {menu.items.map((item, i) => (
                                        <li
                                            key={i}
                                            className="px-4 py-2 hover:bg-[#121E6A] hover:text-white cursor-pointer"
                                            
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                    <li className="hover:underline cursor-pointer">CONTACT US</li>
                </ul>
            </div>
        </header>
    )
}

export default Navbar
