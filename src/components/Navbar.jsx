
import Link from "next/link";
import logo from "../../public/assets/icons/logo.svg"
import Image from "next/image";


const NavBar = () => {
    const navItems = <>
        <li><Link href="/">Home</Link> </li>
        <li> <Link href="/about">About</Link> </li>
        <li> <Link href="/service">Services</Link> </li>
        <li> <Link href="/blogs">Blogs</Link> </li>
        <li> <Link href="/contact">Contact</Link> </li>
    </>
    return (
        <div className="navbar bg-base-100 h-28 mb-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </label>
                    <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                        {navItems}
                    </ul>
                </div>
                <Link href="/" className="btn btn-ghost normal-case text-xl">
                    <Image src={logo} alt="image" width={107} height={90}></Image>
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navItems}
                </ul>
            </div>
            <div className="navbar-end">
            <button className="btn btn-outline btn-warning">Appointment</button>
            </div>
        </div>
    );
};

export default NavBar;