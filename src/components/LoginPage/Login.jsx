import React from 'react';

function Login(onClose){
  return (
    <div className="h-[80vh] flex items-center justify-center w-full bg-blue-50">
      <div className="bg-white shadow-lg rounded-2xl w-[23%] max-w-md p-8">
        <h2 className="text-3xl font-semibold text-center text-blue-800 mb-6">Welcome</h2>

        <form className="space-y-5">
            <div>
                <label className='block text-gray-600'>Username</label>
                <input
                type="name"
                placeholder='Enter your username'
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2  focus:ring-blue-500 focus:outline-none'
                />

            </div>
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-violet-600 transition-all duration-300"
          >
            Login
          </button>
        </form>

        
      </div>
    </div>
  );
}


export default Login