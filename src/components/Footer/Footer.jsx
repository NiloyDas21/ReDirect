// import React from 'react';
// import { Link, NavLink } from 'react-router-dom';

// function Footer(){
//     return(
//         <>
//         <footer className='bg-gray-50 w-full m-auto fixed bottom-0'>
//             <div className='flex p-10'>
//             <Link
//             to="/">
//                 <div className='px-10 flex'><span className='text-orange-300 text-[25px] font-semibold' >Follow Us:</span>
//                 <ul className='flex gap-6 mx-5 mt-2 text-blue-500 '>
//                     <li>
//                         <Link
//                         className='hover:text-blue-950'
//                         to="https://www.linkedin.com/in/niloy-das-701152326/"
//                         >Linkedin</Link>
//                     </li>
//                     <li>
//                         <Link
//                         className='hover:text-blue-950'
//                         to="https://github.com/NiloyDas21"
//                         >Github</Link>
//                     </li>
//                 </ul>
//                 </div>

//             </Link>
//             </div>
//         </footer>
//         </>
//     )
// }

// export default Footer

import React from 'react';

function Footer(){
    return(
        <>
        <footer className='bg-gray-50 w-full m-auto '>
            <div className='flex p-10'>
                <div className='px-10 flex'>
                    <span className='text-orange-300 text-[25px] font-semibold'>Follow Us:</span>
                    <ul className='flex gap-6 mx-5 mt-2 text-blue-500'>
                        <li>
                            <a
                                href="https://www.linkedin.com/in/niloy-das-701152326/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-blue-800"
                            >
                                <img src="src\components\LinkedIn.png" alt="Linkedin" height={14} width={28}/>
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://github.com/NiloyDas21"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-blue-800"
                            >
                                <img src="src\components\Github.png" alt="Github" height={14} width={28}
                                />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
        </>
    )
}

export default Footer