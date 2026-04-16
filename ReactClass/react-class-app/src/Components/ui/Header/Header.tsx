import './header.css'
function header() {
    return (
        <header>
            <nav>
                <ul className='flex'>
                    <li> <a href="#"> Home </a> </li>
                    <li> <a href="#"> About </a> </li>
                    <li> <a href="#"> Contact </a> </li>
                </ul>
            </nav>
        </header>
    )
}

export default header;