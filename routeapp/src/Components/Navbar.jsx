import { Link } from 'react-router-dom'

function Navbar({cart}){

    // Räknar ihop alla produkters quantity
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    )

    return(
        <>
        <nav id="nav">
            <div className='nav-link-div'>
            <Link className="nav-link" to="/home">Home</Link>
            {" "}
            <Link className="nav-link" to="/products">Products</Link>
            {" "}
            <Link className="nav-link" to="/cart">Cart</Link>
            ({totalItems})
            {" "}
            <Link className="nav-link" to="/contact">Contact</Link>        
            </div>

            <div>
            <img src="https://static.vecteezy.com/system/resources/previews/019/660/726/original/shopping-cart-icon-on-transparent-background-free-png.png" alt="" />
            </div>
        </nav>
        </>
    )
}
export default Navbar