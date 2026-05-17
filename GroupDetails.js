// src/pages/GroupDetails.js

import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function GroupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);

  const [memberName, setMemberName] =
    useState('');

  const [title, setTitle] =
    useState('');

  const [description, setDescription] =
    useState('');

  const [amount, setAmount] =
    useState('');

  const [currency, setCurrency] =
    useState('INR');

  const [expenseType, setExpenseType] =
    useState('Food');

  const [splitType, setSplitType] =
    useState('equal');

  const [paidBy, setPaidBy] =
    useState('');

  const [customSplits, setCustomSplits] =
    useState({});

  const [excludedMembers, setExcludedMembers] =
    useState([]);

  const [
    multiplePaid,
    setMultiplePaid
  ] = useState(false);

  const [
    multiPaidData,
    setMultiPaidData
  ] = useState([]);

  useEffect(() => {
    loadGroup();
  }, [id]);

  const loadGroup = () => {
    const groups = JSON.parse(
      localStorage.getItem('groups') || '[]'
    );

    const found = groups.find(
      (g) => g.id === Number(id)
    );

    if (!found) {
      navigate('/dashboard');
      return;
    }

    found.members = found.members || [];
    found.expenses =
      found.expenses || [];

    setGroup(found);
  };

  /* ADD MEMBER */

  const addMember = (e) => {
    e.preventDefault();

    if (!memberName.trim()) return;

    const groups = JSON.parse(
      localStorage.getItem('groups') || '[]'
    );

    const updated = groups.map((g) => {
      if (g.id === Number(id)) {
        return {
          ...g,
          members: [
            ...(g.members || []),
            memberName.trim()
          ]
        };
      }

      return g;
    });

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    setMemberName('');

    loadGroup();
  };

  /* EXCLUDE MEMBERS */

  const toggleExclude = (member) => {
    if (
      excludedMembers.includes(member)
    ) {
      setExcludedMembers(
        excludedMembers.filter(
          (m) => m !== member
        )
      );
    } else {
      setExcludedMembers([
        ...excludedMembers,
        member
      ]);
    }
  };

  /* MULTI PAID */

  const updateMultiPaid = (
    member,
    value
  ) => {
    const num =
      parseFloat(value) || 0;

    const exists =
      multiPaidData.find(
        (p) => p.member === member
      );

    if (exists) {
      setMultiPaidData(
        multiPaidData.map((p) =>
          p.member === member
            ? {
                ...p,
                amount: num
              }
            : p
        )
      );
    } else {
      setMultiPaidData([
        ...multiPaidData,
        {
          member,
          amount: num
        }
      ]);
    }
  };

  /* ADD EXPENSE */

  const addExpense = (e) => {
    e.preventDefault();

    const totalAmount =
      parseFloat(amount);

    if (
      !title ||
      !totalAmount ||
      totalAmount <= 0
    ) {
      alert(
        'Please enter valid expense'
      );
      return;
    }

    let validMembers =
      group.members.filter(
        (m) =>
          !excludedMembers.includes(m)
      );

    if (validMembers.length === 0) {
      alert(
        'At least one member required'
      );
      return;
    }

    let splits = {};

    /* EQUAL */

    if (splitType === 'equal') {
      const share =
        totalAmount /
        validMembers.length;

      validMembers.forEach((m) => {
        splits[m] = Number(
          share.toFixed(2)
        );
      });
    }

    /* CUSTOM */

    if (splitType === 'custom') {
      let totalCustom = 0;

      validMembers.forEach((m) => {
        const val =
          parseFloat(
            customSplits[m]
          ) || 0;

        splits[m] = val;

        totalCustom += val;
      });

      if (
        Math.abs(
          totalCustom - totalAmount
        ) > 1
      ) {
        alert(
          'Custom split total must match amount'
        );
        return;
      }
    }

    let expensePaidBy = paidBy;

    if (multiplePaid) {
      expensePaidBy = multiPaidData
        .filter((p) => p.amount > 0)
        .map((p) => ({
          member: p.member,
          amount: Number(
            p.amount
          )
        }));

      const totalPaid =
        expensePaidBy.reduce(
          (acc, curr) =>
            acc + curr.amount,
          0
        );

      if (
        Math.abs(
          totalPaid - totalAmount
        ) > 1
      ) {
        alert(
          'Paid amount mismatch'
        );
        return;
      }
    } else {
      if (!paidBy) {
        alert(
          'Select who paid'
        );
        return;
      }
    }

    const newExpense = {
      id: Date.now(),
      title,
      description,
      amount: totalAmount,
      currency,
      expenseType,
      splitType,
      splits,
      excludedMembers,
      paidBy: expensePaidBy,
      multiplePaid,
      createdAt:
        new Date().toLocaleString()
    };

    const groups = JSON.parse(
      localStorage.getItem('groups') || '[]'
    );

    const updated = groups.map((g) => {
      if (g.id === Number(id)) {
        return {
          ...g,
          expenses: [
            ...(g.expenses || []),
            newExpense
          ]
        };
      }

      return g;
    });

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    /* RESET */

    setTitle('');
    setDescription('');
    setAmount('');
    setPaidBy('');
    setCustomSplits({});
    setExcludedMembers([]);
    setMultiplePaid(false);
    setMultiPaidData([]);

    loadGroup();
  };

  if (!group) return null;

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="container">

          {/* HEADER */}

          <div className="header">
            <div>
              <h1>
                {group.icon}{' '}
                {group.name}
              </h1>

              <p className="muted">
                {
                  group.description
                }
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap'
              }}
            >
              <button
                className="btn btn-primary"
                onClick={() =>
                  navigate(
                    `/settlement/${id}`
                  )
                }
              >
                Settlement
              </button>

              <button
                className="btn btn-success"
                onClick={() =>
                  navigate(
                    `/export/${id}`
                  )
                }
              >
                Export
              </button>
            </div>
          </div>

          <div className="grid grid-2">

            {/* MEMBERS */}

            <div className="card">
              <h2>
                Group Members
              </h2>

              <form
                onSubmit={addMember}
                style={{
                  display: 'flex',
                  gap: 10,
                  marginTop: 20
                }}
              >
                <input
                  className="input"
                  placeholder="Add member"
                  value={memberName}
                  onChange={(e) =>
                    setMemberName(
                      e.target.value
                    )
                  }
                />

                <button className="btn btn-primary">
                  Add
                </button>
              </form>

              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  flexWrap: 'wrap',
                  marginTop: 20
                }}
              >
                {group.members.map(
                  (member) => (
                    <div
                      key={member}
                      className="member-chip"
                    >
                      👤 {member}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* ADD EXPENSE */}

            <div className="card">
              <h2>
                Add Expense
              </h2>

              <form
                onSubmit={addExpense}
              >
                <input
                  className="input"
                  placeholder="Expense title"
                  value={title}
                  onChange={(e) =>
                    setTitle(
                      e.target.value
                    )
                  }
                />

                <textarea
                  className="input"
                  placeholder="Description"
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                />

                <div
                  className="grid grid-2"
                >
                  <input
                    type="number"
                    className="input"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) =>
                      setAmount(
                        e.target.value
                      )
                    }
                  />

                  <select
                    className="input"
                    value={currency}
                    onChange={(e) =>
                      setCurrency(
                        e.target.value
                      )
                    }
                  >
                    <option>
                      INR
                    </option>
                    <option>
                      USD
                    </option>
                    <option>
                      EUR
                    </option>
                  </select>
                </div>

                <select
                  className="input"
                  value={expenseType}
                  onChange={(e) =>
                    setExpenseType(
                      e.target.value
                    )
                  }
                >
                  <option>
                    Food
                  </option>

                  <option>
                    Travel
                  </option>

                  <option>
                    Hotel
                  </option>

                  <option>
                    Shopping
                  </option>

                  <option>
                    Other
                  </option>
                </select>

                {/* MULTIPLE PAID */}

                <label
                  style={{
                    display: 'flex',
                    gap: 10,
                    marginBottom: 15
                  }}
                >
                  <input
                    type="checkbox"
                    checked={
                      multiplePaid
                    }
                    onChange={(e) =>
                      setMultiplePaid(
                        e.target.checked
                      )
                    }
                  />

                  Multiple people
                  paid?
                </label>

                {!multiplePaid ? (
                  <select
                    className="input"
                    value={paidBy}
                    onChange={(e) =>
                      setPaidBy(
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select payer
                    </option>

                    {group.members.map(
                      (member) => (
                        <option
                          key={member}
                        >
                          {member}
                        </option>
                      )
                    )}
                  </select>
                ) : (
                  <div
                    className="card"
                    style={{
                      marginBottom: 20
                    }}
                  >
                    <h3>
                      Who Paid How Much
                    </h3>

                    {group.members.map(
                      (member) => (
                        <div
                          key={member}
                          style={{
                            display:
                              'flex',
                            gap: 10,
                            marginTop: 10
                          }}
                        >
                          <div
                            style={{
                              flex: 1
                            }}
                          >
                            {member}
                          </div>

                          <input
                            type="number"
                            className="input"
                            placeholder="0"
                            onChange={(
                              e
                            ) =>
                              updateMultiPaid(
                                member,
                                e.target
                                  .value
                              )
                            }
                          />
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* SPLIT TYPE */}

                <select
                  className="input"
                  value={splitType}
                  onChange={(e) =>
                    setSplitType(
                      e.target.value
                    )
                  }
                >
                  <option value="equal">
                    Equal Split
                  </option>

                  <option value="custom">
                    Custom Split
                  </option>
                </select>

                {/* EXCLUDE */}

                <div
                  className="card"
                  style={{
                    marginBottom: 20
                  }}
                >
                  <h3>
                    Exclude Members
                  </h3>

                  {group.members.map(
                    (member) => (
                      <label
                        key={member}
                        style={{
                          display:
                            'flex',
                          gap: 10,
                          marginTop: 10
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={excludedMembers.includes(
                            member
                          )}
                          onChange={() =>
                            toggleExclude(
                              member
                            )
                          }
                        />

                        {member}
                      </label>
                    )
                  )}
                </div>

                {/* CUSTOM */}

                {splitType ===
                  'custom' && (
                  <div
                    className="card"
                    style={{
                      marginBottom: 20
                    }}
                  >
                    <h3>
                      Custom Split
                    </h3>

                    {group.members
                      .filter(
                        (m) =>
                          !excludedMembers.includes(
                            m
                          )
                      )
                      .map(
                        (member) => (
                          <div
                            key={
                              member
                            }
                            style={{
                              display:
                                'flex',
                              gap: 10,
                              marginTop: 10
                            }}
                          >
                            <div
                              style={{
                                flex: 1
                              }}
                            >
                              {
                                member
                              }
                            </div>

                            <input
                              type="number"
                              className="input"
                              placeholder="0"
                              value={
                                customSplits[
                                  member
                                ] || ''
                              }
                              onChange={(
                                e
                              ) =>
                                setCustomSplits(
                                  {
                                    ...customSplits,
                                    [member]:
                                      e
                                        .target
                                        .value
                                  }
                                )
                              }
                            />
                          </div>
                        )
                      )}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    width: '100%'
                  }}
                >
                  Add Expense
                </button>
              </form>
            </div>
          </div>

          {/* EXPENSES */}

          <div
            className="card"
            style={{
              marginTop: 25
            }}
          >
            <h2>
              Expense History
            </h2>

            {group.expenses.length ===
            0 ? (
              <p className="muted">
                No expenses added
              </p>
            ) : (
              group.expenses.map(
                (expense) => (
                  <div
                    key={expense.id}
                    className="expense-row"
                  >
                    <div>
                      <h3>
                        {
                          expense.title
                        }
                      </h3>

                      <p className="muted">
                        {
                          expense.description
                        }
                      </p>

                      <p
                        style={{
                          marginTop: 8
                        }}
                      >
                        Paid By:{' '}
                        {expense.multiplePaid
                          ? expense.paidBy
                              ?.map(
                                (
                                  p
                                ) =>
                                  `${p.member} (₹${p.amount})`
                              )
                              .join(
                                ', '
                              )
                          : expense.paidBy}
                      </p>
                    </div>

                    <div>
                      <h2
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
                      </h2>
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