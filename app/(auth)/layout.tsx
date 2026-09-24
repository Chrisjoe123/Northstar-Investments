import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const layout = ({children}: {children : React.ReactNode}) => {
  return (
    <main className="auth-layout">
        <section className="auth-left-section scrollbar-hide-default">
            <Link href="/" className = "auth-logo">
                <Image src="/assets/icons/logo.svg" alt="Signalist Logo" width={140} height={32} className="h-8 w-auto"></Image>
            </Link>

            <div className="pb-6 lg:pb-8 flex-1">
                {children}
            </div>
        </section>

        <section className = "auth-right-section">
            <div className="z-10 relative lg:mt-4 lg:mb-16">
                <blockquote className="auth-blockquote">
                    "One of the most powerful shifts in wealth isn’t just in income — it’s in mindset. While the wealthy often think in terms of long-term value, growth, and opportunity, those stuck in survival mode are forced to focus on risk, fear, and just getting through the day."
                </blockquote>
                <div className="flex items-center justify-between">
                    <div>
                        <cite className="auth-testimonial-author">- Unknown.</cite>
                        <p className ="max-md:text-xs text-gray-500">Retail Investor</p>
                    </div>
                    <div className ="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Image src="/assets/icons/star.svg" alt="Star" key={star} width={20} height={20} className="w-5 h-5" />
                    ))}
                    </div>
                </div>
            </div>
            <div className="flex-1 relative mt-4 lg:mt-8 w-full min-h-0">
                <Image src="https://i.insider.com/65f349e9857f90b71522b47e?width=640&format=jpeg" alt='Dashboard Preview' fill className="object-contain hidden lg:block rounded-xl border-6 border-gray-800 shadow-2xl" />
            </div>
        </section>
    </main>
  )
}

export default layout