import React from 'react';

function Home(){
        
return (
  <div className="flex items-start px-5 pt-5 gap-12 w-auto mx-5 h-auto">
    {/* Text Section */}
    <div className="w-1/2">
      <div className="flex flex-col p-5 mx-5">
        <h1 className="text-6xl uppercase text-blue-300 font-bold tracking-tight mt-20 drop-shadow-lg">
          let your mind <br />
          <span className="text-pink-400">Explore</span> What Education really is
        </h1>

        <p className="text-black mt-10 hover:font-semibold hover:text-blue-400 transition-all">
          We cut through the noise of rankings, ads, and hype. Get unfiltered truths
          about colleges, courses, and careers — straight from students, alumni, and
          industry experts.
        </p>

        <p className="text-fuchsia-300 text-xl mt-7">
          Schedule a Meet Now
        </p>

        <button className="bg-green-500 rounded-full w-fit px-6 py-3 text-white hover:bg-green-700 transition-colors font-medium">
          Call Now
        </button>
      </div>
    </div>

    {/* Image Section */}
    <div className="w-1/2">
      <div className="my-15 overflow-hidden flex justify-center">
        <img
          src="src\components\Homepagephoto.png"
          alt="Education"
          className="max-h-[60vh] w-auto object-contain rounded-xl"
        />
      </div>
    </div>
  </div>
);
      
}

export default Home