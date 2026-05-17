// src/pages/Settlement.js

import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Settlement() {
  const { id } = useParams();

  const groups = JSON.parse(
    localStorage.getItem('groups') || '[]'
  );

  const group = groups.find(
    (g) => g.id === Number(id)
  );

  if (!group) {
    return (
      <>
        <Navbar />

        <div className="page">
          <div className="container center">
            <div className="card">
              <h1>Group Not Found</h1>

              <Link
                to="/dashboard"
                className="btn btn-primary"
                style={{ marginTop: 20 }}
              >
                Back To Dashboard
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  group.members = group.members || [];
  group.expenses = group.expenses || [];

  /* =========================
     BALANCE CALCULATION
  ========================== */

  const balances = {};

  group.members.forEach((member) => {
    balances[member] = 0;
  });

  group.expenses.forEach((expense) => {
    const amount = Number(
      expense.amount || 0
    );

    /* MULTIPLE PAYER */

    if (
      expense.multiplePaid &&
      Array.isArray(expense.paidBy)
    ) {
      expense.paidBy.forEach((payer) => {
        const payerName =
          payer.member;

        const payerAmount =
          Number(payer.amount || 0);

        if (
          balances[payerName] !==
          undefined
        ) {
          balances[payerName] +=
            payerAmount;
        }
      });
    }

    /* SINGLE PAYER */

    else {
      if (
        balances[expense.paidBy] !==
        undefined
      ) {
        balances[expense.paidBy] +=
          amount;
      }
    }

    /* SPLITS */

    Object.entries(
      expense.splits || {}
    ).forEach(([member, share]) => {
      if (
        balances[member] !== undefined
      ) {
        balances[member] -= Number(
          share || 0
        );
      }
    });
  });

  /* ROUNDING FIX */

  Object.keys(balances).forEach(
    (member) => {
      balances[member] = Number(
        balances[member].toFixed(2)
      );
    }
  );

  /* =========================
     TOTALS
  ========================== */

  const totalExpenses =
    group.expenses.reduce(
      (acc, curr) =>
        acc + Number(curr.amount || 0),
      0
    );

  /* =========================
     SETTLEMENT LOGIC
  ========================== */

  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(
    ([member, balance]) => {
      if (balance < 0) {
        debtors.push({
          member,
          amount: Math.abs(balance)
        });
      }

      if (balance > 0) {
        creditors.push({
          member,
          amount: balance
        });
      }
    }
  );

  const settlements = [];

  let i = 0;
  let j = 0;

  while (
    i < debtors.length &&
    j < creditors.length
  ) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    const settleAmount = Math.min(
      debtor.amount,
      creditor.amount
    );

    settlements.push({
      from: debtor.member,
      to: creditor.member,
      amount: Number(
        settleAmount.toFixed(2)
      )
    });

    debtor.amount -= settleAmount;
    creditor.amount -= settleAmount;

    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  /* =========================
     TOP SPENDERS
  ========================== */

  const spendingMap = {};

  group.expenses.forEach((expense) => {
    if (
      expense.multiplePaid &&
      Array.isArray(expense.paidBy)
    ) {
      expense.paidBy.forEach((payer) => {
        spendingMap[payer.member] =
          (spendingMap[payer.member] ||
            0) +
          Number(payer.amount || 0);
      });
    } else {
      spendingMap[expense.paidBy] =
        (spendingMap[expense.paidBy] ||
          0) +
        Number(expense.amount || 0);
    }
  });

  const sortedSpenders =
    Object.entries(spendingMap).sort(
      (a, b) => b[1] - a[1]
    );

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
                  fontSize: 42
                }}
              >
                Settlement Summary
              </h1>

              <p className="muted">
                Smart balance calculation
                and optimized settlements
              </p>
            </div>

            <Link
              to={`/group/${id}`}
              className="btn btn-primary"
            >
              Back To Group
            </Link>
          </div>

          {/* STATS */}

          <div className="grid grid-4">

            <div className="card center">
              <h3>Total Expenses</h3>

              <h1
                style={{
                  marginTop: 10
                }}
              >
                ₹{' '}
                {totalExpenses.toFixed(
                  2
                )}
              </h1>
            </div>

            <div className="card center">
              <h3>Members</h3>

              <h1
                style={{
                  marginTop: 10
                }}
              >
                {group.members.length}
              </h1>
            </div>

            <div className="card center">
              <h3>Transactions</h3>

              <h1
                style={{
                  marginTop: 10
                }}
              >
                {group.expenses.length}
              </h1>
            </div>

            <div className="card center">
              <h3>Top Spender</h3>

              <h2
                style={{
                  marginTop: 10
                }}
              >
                {sortedSpenders[0]?.[0] ||
                  'None'}
              </h2>

              <p className="muted">
                ₹{' '}
                {sortedSpenders[0]?.[1]?.toFixed(
                  2
                ) || '0'}
              </p>
            </div>

          </div>

          {/* MEMBER BALANCES */}

          <div
            style={{
              marginTop: 40
            }}
          >
            <h2
              style={{
                marginBottom: 20
              }}
            >
              Member Balances
            </h2>

            <div className="grid grid-3">

              {Object.entries(
                balances
              ).map(
                ([member, balance]) => (
                  <div
                    key={member}
                    className="card"
                    style={{
                      border:
                        balance >= 0
                          ? '1px solid rgba(34,197,94,0.3)'
                          : '1px solid rgba(239,68,68,0.3)'
                    }}
                  >
                    <h2>
                      👤 {member}
                    </h2>

                    <h1
                      style={{
                        color:
                          balance >= 0
                            ? '#22c55e'
                            : '#ef4444',
                        marginTop: 15
                      }}
                    >
                      ₹{' '}
                      {Math.abs(
                        balance
                      ).toFixed(2)}
                    </h1>

                    <p
                      className="muted"
                      style={{
                        marginTop: 10
                      }}
                    >
                      {balance >= 0
                        ? 'Should Receive'
                        : 'Needs To Pay'}
                    </p>
                  </div>
                )
              )}

            </div>
          </div>

          {/* SMART SETTLEMENTS */}

          <div
            style={{
              marginTop: 40
            }}
          >
            <h2
              style={{
                marginBottom: 20
              }}
            >
              Smart Settlement Suggestions
            </h2>

            {settlements.length ===
            0 ? (
              <div className="card center">
                <h2>
                  Everything Settled 🎉
                </h2>

                <p className="muted">
                  Nobody owes anything
                </p>
              </div>
            ) : (
              settlements.map(
                (
                  settlement,
                  index
                ) => (
                  <div
                    key={index}
                    className="card"
                    style={{
                      marginBottom: 16,
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      alignItems:
                        'center',
                      flexWrap: 'wrap',
                      gap: 20
                    }}
                  >
                    <div>
                      <h2>
                        💸{' '}
                        {
                          settlement.from
                        }
                      </h2>

                      <p className="muted">
                        should pay
                      </p>
                    </div>

                    <div>
                      <h1
                        style={{
                          color:
                            '#22c55e'
                        }}
                      >
                        ₹{' '}
                        {settlement.amount.toFixed(
                          2
                        )}
                      </h1>
                    </div>

                    <div
                      style={{
                        textAlign:
                          'right'
                      }}
                    >
                      <h2>
                        🏦{' '}
                        {
                          settlement.to
                        }
                      </h2>

                      <p className="muted">
                        to settle balance
                      </p>
                    </div>
                  </div>
                )
              )
            )}
          </div>

          {/* SPENDING RANKINGS */}

          <div
            style={{
              marginTop: 40
            }}
          >
            <h2
              style={{
                marginBottom: 20
              }}
            >
              Spending Rankings
            </h2>

            {sortedSpenders.map(
              (
                [member, amount],
                index
              ) => (
                <div
                  key={member}
                  className="card"
                  style={{
                    marginBottom: 14,
                    display: 'flex',
                    justifyContent:
                      'space-between',
                    alignItems:
                      'center'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 15,
                      alignItems:
                        'center'
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius:
                          '50%',
                        background:
                          '#2563eb',
                        display: 'flex',
                        justifyContent:
                          'center',
                        alignItems:
                          'center',
                        fontWeight:
                          'bold'
                      }}
                    >
                      #{index + 1}
                    </div>

                    <h2>
                      {member}
                    </h2>
                  </div>

                  <h2
                    style={{
                      color: '#22c55e'
                    }}
                  >
                    ₹{' '}
                    {amount.toFixed(2)}
                  </h2>
                </div>
              )
            )}
          </div>

          {/* EXPENSE HISTORY */}

          <div
            style={{
              marginTop: 40
            }}
          >
            <h2
              style={{
                marginBottom: 20
              }}
            >
              Expense History
            </h2>

            {group.expenses.length ===
            0 ? (
              <div className="card center">
                <p className="muted">
                  No expenses yet
                </p>
              </div>
            ) : (
              group.expenses.map(
                (expense) => (
                  <div
                    key={expense.id}
                    className="card"
                    style={{
                      marginBottom: 16,
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      flexWrap: 'wrap',
                      gap: 20
                    }}
                  >
                    <div>
                      <h2>
                        {expense.title}
                      </h2>

                      <p
                        className="muted"
                        style={{
                          marginTop: 8
                        }}
                      >
                        {
                          expense.description
                        }
                      </p>

                      <p
                        style={{
                          marginTop: 10
                        }}
                      >
                        Paid By:{' '}
                        {expense.multiplePaid
                          ? expense.paidBy
                              ?.map(
                                (
                                  payer
                                ) =>
                                  `${payer.member} (₹${payer.amount})`
                              )
                              .join(
                                ', '
                              )
                          : expense.paidBy}
                      </p>

                      <div
                        style={{
                          display:
                            'flex',
                          gap: 10,
                          marginTop: 10,
                          flexWrap:
                            'wrap'
                        }}
                      >
                        <span className="tag">
                          {
                            expense.expenseType
                          }
                        </span>

                        <span className="tag">
                          {
                            expense.splitType
                          }
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        textAlign:
                          'right'
                      }}
                    >
                      <h1
                        style={{
                          color:
                            '#22c55e'
                        }}
                      >
                        {
                          expense.currency
                        }{' '}
                        {
                          expense.amount
                        }
                      </h1>

                      <p
                        className="muted"
                        style={{
                          marginTop: 10
                        }}
                      >
                        {
                          expense.createdAt
                        }
                      </p>
                    </div>
                  </div>
                )
              )
            )}
          </div>

        </div>
      </div>
    </>
  );
}