import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa";

const Navbar = () => {
    return (
        <nav className='flex justify-around items-center h-16 bg-white shadow-sm z-50 px-4'>
            <Link to='/home' className='flex items-center'>
                <img 
                    className='w-20 hover:scale-105 transition-transform' 
                    src="Online learning illustration _ Free Vector_files/online-education-resources-vector-line-icon-online-learning-courses-distant-education-e-learning-tutorials_175838-3022.jpg" 
                    alt="QuizWhiz Logo" 
                />
            </Link>
            <div className='flex gap-4'>
                <Link to='/login'>
                    <button className='bg-blue-400 px-6 py-2 rounded-md text-white font-medium hover:bg-blue-500 transition-colors'>
                        Login
                    </button>
                </Link>
                <Link to='/signup'>
                    <button className='flex items-center gap-2 border-2 border-blue-400 rounded-md px-6 py-2 font-medium hover:bg-blue-50 transition-colors'>
                        Signup <FaArrowRight className='transition-transform hover:translate-x-1' />
                    </button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
