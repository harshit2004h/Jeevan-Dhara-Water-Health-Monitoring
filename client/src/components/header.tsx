"use client";

import { Button } from "@/components/ui/button"

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

interface HeaderProps {

    textClasses: {
        primary: string
        secondary: string
        muted: string
    }
    cardClasses: string
    onSignIn?: () => void
    onGetStarted?: () => void
}

export default function Header({ textClasses, cardClasses, onSignIn, onGetStarted }: HeaderProps) {
    return (
        <header className={`${cardClasses} border-b sticky top-0 z-50 transition-all duration-300`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">

                        <span className={`text-2xl font-bold ${textClasses.primary}`}>Jeevan Dhara</span>
                    </div>
                    <div className="flex items-center space-x-4">


                        {/* If signed out → show sign in button */}
                        <SignedOut>
                            <SignInButton mode="modal">
                                <Button
                                    variant="ghost"
                                    className={`${textClasses.secondary} hover:${textClasses.primary} transition-all duration-300 hover:bg-amber-100 dark:hover:bg-slate-700 hover:scale-105`}
                                >
                                    Sign In
                                </Button>
                            </SignInButton>
                        </SignedOut>

                        {/* If signed in → show user avatar */}
                        <SignedIn>
                            <UserButton afterSignOutUrl="/" />
                        </SignedIn>

                        <Button
                            onClick={onGetStarted}
                            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-medium px-6 py-2 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                        >
                            Get Started
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}
