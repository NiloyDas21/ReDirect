import React from 'react';

function About(){
    return(
        <>
        <div className='flex w-auto'>
            {/* Tagline with Image*/}
            <div className='text-black w-1/2 mx-15 my-12 px-20 py-10'>
                <h1 className='flex font-semibold justify-center text-2xl py-2'>Why ReDirect?</h1>
            "Don't let assumptions shape your future. Talk to those who've lived it, explore what truly excites you, and make informed choices you'll never regret."
            <div className="mx-10 overflow-hidden flex justify-end">
                <img
                    src="https://i.pinimg.com/736x/70/a6/8b/70a68be041982ca48da98fd56f2894eb.jpg"
                    alt="Education"
                className="max-h-[60vh] w-auto object-contain rounded-xl"
                />
                </div>

            </div>
            {/* Text */}
            <div className="text-black w-1/2 mt-10 ">
                <h1 className='flex font-bold justify-center text-3xl py-2 mt-19'>Our Mission</h1>
                <div className=' m-5 px-9 mr-15'>
                    We believe every student deserves to make informed decisions about their future—not based on societal pressure or misconceptions, but on real insights and genuine passion. Too many 12th-grade students find themselves pushed into JEE or NEET coaching, chasing dreams that aren't truly their own, only to discover that college life rarely matches the expectations they had imagined. The gap between what students think college will be like and the reality of endless theory exams and limited practical exposure can be disheartening. That's why we've created this platform—to bridge the information gap before it's too late. Here, students can connect directly with real college students and industry professionals through chat or video calls, gaining honest perspectives about what truly happens inside the institutions they're considering. Whether you're curious about the actual coursework, campus culture, career prospects, or simply trying to figure out if engineering, medicine, or another path aligns with your genuine interests, our community is here to guide you. We're not just helping you choose a college; we're helping you discover your authentic path and make choices you'll be proud of years down the line.
                </div>
            
            </div>

        </div>
        </>
    )
}

export default About