"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"

import { useRouter } from "next/navigation";
type ViewType = "home" | "games" | "quiz-contest"


export default function HomePage() {

    const router = useRouter();



    const handleSignIn = async () => {
        router.push("/sign-in");
        console.log("Sign in clicked")
    }

    const handleGetStarted = async () => {
        // TODO: Implement get started flow
        console.log("Get started clicked")
    }

    const handleStartJourney = async () => {
        // TODO: Implement start journey API call
        console.log("Start journey clicked")
    }


    const baseClasses = "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100"

    const cardClasses = "bg-white/80 backdrop-blur-sm border-white/30 shadow-xl"

    const textClasses = { primary: "text-gray-900", secondary: "text-gray-700", muted: "text-gray-600" }



    return (
        <div>
            <Header
                textClasses={textClasses}
                cardClasses={cardClasses}
                onSignIn={handleSignIn}
                onGetStarted={handleGetStarted}
            />

            <div>hello </div>
        </div>

    )
}
