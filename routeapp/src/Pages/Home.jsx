
import { useNavigate } from 'react-router-dom'

function Home() {

  const navigate = useNavigate()

  return (
    <div className="wide-div">

        <h1>Welcome to Mini Shopping Cart!</h1>

        <p>Find your favourite products here.</p>

        <button onClick={() => navigate('/products')}>
          Shop Now
        </button>

    </div>
  )
}

export default Home
