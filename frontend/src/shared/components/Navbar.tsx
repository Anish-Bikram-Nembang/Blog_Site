import { NavLink } from "react-router";

export default function Navbar() {
    return (
        <div className="w-full sticky top-0 z-50 bg-light-bg flex justify-between items-center px-2 py-1 border-b-1 border-border-light md:hidden">
            <div className="font-serif text-[18px]"><strong>Lungma</strong></div>
            <div className="flex items-center gap-2">
                <div><NavLink to="/" className={({ isActive }) => isActive ? 'border-b-2 border-accent' : ''}>Home</NavLink></div>
                <div><NavLink to="/about" className={({ isActive }) => isActive ? 'border-b-2 border-accent' : ''}>About</NavLink></div>
            </div>
        </div>
    )
}
