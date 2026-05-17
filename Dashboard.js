import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = () => {
    const savedGroups = JSON.parse(
      localStorage.getItem('groups') || '[]'
    );

    setGroups(savedGroups);
  };

  const deleteGroup = (id) => {
    const confirmDelete =
      window.confirm(
        'Delete this group permanently?'
      );

    if (!confirmDelete) return;

    const updated = groups.filter(
      (group) => group.id !== id
    );

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    setGroups(updated);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          {/* HEADER */}

          <div className="header">

            <div>
              <h1
                style={{
                  fontSize: 48,
                  marginBottom: 10
                }}
              >
                Your Groups
              </h1>

              <p className="muted">
                Manage all your shared
                expense groups in one place.
              </p>
            </div>

            <Link
              to="/create-group"
              className="btn btn-primary"
            >
              + Create Group
            </Link>

          </div>

          {/* EMPTY STATE */}

          {groups.length === 0 ? (
            <div
              className="card center"
              style={{
                padding: 60
              }}
            >
              <div
                style={{
                  fontSize: 70,
                  marginBottom: 20
                }}
              >
                📂
              </div>

              <h2
                style={{
                  marginBottom: 12
                }}
              >
                No Groups Yet
              </h2>

              <p
                className="muted"
                style={{
                  marginBottom: 25
                }}
              >
                Create your first group
                and start tracking expenses.
              </p>

              <Link
                to="/create-group"
                className="btn btn-primary"
              >
                Create Group
              </Link>
            </div>
          ) : (
            <div className="grid grid-3">

              {groups.map((group) => {
                const totalExpenses =
                  group.expenses?.reduce(
                    (sum, expense) =>
                      sum +
                      Number(
                        expense.amount || 0
                      ),
                    0
                  ) || 0;

                return (
                  <div
                    key={group.id}
                    className="card"
                    style={{
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                  >

                    {/* TOP */}

                    <div
                      style={{
                        display: 'flex',
                        justifyContent:
                          'space-between',
                        alignItems:
                          'flex-start',
                        marginBottom: 20
                      }}
                    >
                      <div>

                        <div
                          style={{
                            fontSize: 50,
                            marginBottom: 10
                          }}
                        >
                          {group.icon}
                        </div>

                        <h2
                          style={{
                            marginBottom: 8
                          }}
                        >
                          {group.name}
                        </h2>

                        <p
                          className="muted"
                          style={{
                            fontSize: 14,
                            lineHeight: 1.7
                          }}
                        >
                          {group.description}
                        </p>

                      </div>
                    </div>

                    {/* STATS */}

                    <div
                      style={{
                        marginTop: 20
                      }}
                    >

                      <div className="info-row">
                        <span className="muted">
                          Members
                        </span>

                        <strong>
                          {group.members?.length || 0}
                        </strong>
                      </div>

                      <div className="info-row">
                        <span className="muted">
                          Expenses
                        </span>

                        <strong>
                          {group.expenses?.length || 0}
                        </strong>
                      </div>

                      <div className="info-row">
                        <span className="muted">
                          Total Spend
                        </span>

                        <strong>
                          ₹{' '}
                          {totalExpenses.toFixed(
                            2
                          )}
                        </strong>
                      </div>

                    </div>

                    {/* ACTION BUTTONS */}

                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        marginTop: 25
                      }}
                    >

                      <Link
                        to={`/group/${group.id}`}
                        className="btn btn-primary"
                        style={{
                          flex: 1,
                          textAlign: 'center'
                        }}
                      >
                        Open
                      </Link>

                      <Link
                        to={`/settings/${group.id}`}
                        className="btn btn-dark"
                        style={{
                          flex: 1,
                          textAlign: 'center'
                        }}
                      >
                        Settings
                      </Link>

                    </div>

                    <button
                      className="btn btn-danger"
                      style={{
                        width: '100%',
                        marginTop: 12
                      }}
                      onClick={() =>
                        deleteGroup(group.id)
                      }
                    >
                      Delete Group
                    </button>

                  </div>
                );
              })}

            </div>
          )}

        </div>
      </div>
    </>
  );
}