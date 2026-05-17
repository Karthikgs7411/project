import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="navbar">

      {/* LEFT */}
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}
      >
        <div
          className="btn btn-primary"
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 0
          }}
        >
          ₹
        </div>

        <h2>Expense Splitter</h2>
      </Link>

      {/* RIGHT */}
      <div className="nav-links">

        <Link
          to="/"
          className="nav-link"
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          className="nav-link"
        >
          Dashboard
        </Link>

        <Link
          to="/create-group"
          className="btn btn-primary"
        >
          + Create Group
        </Link>

      </div>
    </div>
  );
}