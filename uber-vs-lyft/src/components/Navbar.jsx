import './Navbar.scss'

export default function Navbar (){
    return(
        <nav className='navbar-wrapper'>
            <ul className="navbar">
                <li><a href="#">About Us</a></li>
                <li>Contact</li>
                <li>Q&amp;A's</li>
            </ul>
        </nav>
    );
}