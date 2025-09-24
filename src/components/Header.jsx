import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <nav>
              <Link to="/">Home</Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header