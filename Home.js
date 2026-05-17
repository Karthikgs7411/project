import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          {/* HERO */}

          <div
            style={{
              padding: '90px 0',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                fontSize: 72,
                marginBottom: 20
              }}
            >
              💸
            </div>

            <h1
              style={{
                fontSize: 68,
                lineHeight: 1.1,
                marginBottom: 20
              }}
            >
              Split Expenses <br />
              Without The Chaos
            </h1>

            <p
              className="muted"
              style={{
                maxWidth: 780,
                margin: '0 auto',
                fontSize: 18,
                lineHeight: 1.8
              }}
            >
              Manage trips, parties,
              roommates, travel groups,
              and shared expenses with
              automatic settlement tracking.
            </p>

            <div
              style={{
                marginTop: 35,
                display: 'flex',
                justifyContent: 'center',
                gap: 15,
                flexWrap: 'wrap'
              }}
            >
              <Link
                to="/dashboard"
                className="btn btn-primary"
              >
                Open Dashboard
              </Link>

              <Link
                to="/create-group"
                className="btn btn-dark"
              >
                Create Group
              </Link>
            </div>
          </div>

          {/* FEATURES */}

          <div className="grid grid-3">

            <div className="card">
              <div style={{ fontSize: 40 }}>
                👥
              </div>

              <h2
                style={{
                  marginTop: 15,
                  marginBottom: 12
                }}
              >
                Group Management
              </h2>

              <p className="muted">
                Create separate groups
                for trips, rent, events,
                food outings, and more.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: 40 }}>
                🧾
              </div>

              <h2
                style={{
                  marginTop: 15,
                  marginBottom: 12
                }}
              >
                Expense Tracking
              </h2>

              <p className="muted">
                Track who paid, split
                amounts fairly, and
                manage shared costs easily.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: 40 }}>
                ⚡
              </div>

              <h2
                style={{
                  marginTop: 15,
                  marginBottom: 12
                }}
              >
                Smart Settlement
              </h2>

              <p className="muted">
                Automatically calculate
                balances and simplify
                settlements between members.
              </p>
            </div>

          </div>

          {/* ABOUT */}

          <div
            className="card"
            style={{
              marginTop: 40
            }}
          >
            <h2
              style={{
                marginBottom: 18
              }}
            >
              Why use this app?
            </h2>

            <p
              className="muted"
              style={{
                lineHeight: 1.9
              }}
            >
              This app helps groups avoid
              confusion while managing
              shared expenses.
              Instead of manually calculating
              who owes money, the app
              automatically tracks balances,
              settlements, expenses,
              and contribution history.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}