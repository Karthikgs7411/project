// src/pages/ExportPage.js

import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

import jsPDF from 'jspdf';

export default function ExportPage() {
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
            </div>
          </div>
        </div>
      </>
    );
  }

  group.members = group.members || [];
  group.expenses = group.expenses || [];

  const totalAmount =
    group.expenses.reduce(
      (acc, curr) =>
        acc + Number(curr.amount || 0),
      0
    );

  const generatePDF = () => {
    const doc = new jsPDF();

    let y = 20;

    /* TITLE */

    doc.setFontSize(24);

    doc.text(
      `${group.name} Expense Report`,
      20,
      y
    );

    y += 18;

    doc.setFontSize(12);

    doc.text(
      `Generated: ${new Date().toLocaleString()}`,
      20,
      y
    );

    y += 16;

    /* GROUP INFO */

    doc.setFontSize(18);

    doc.text('Group Details', 20, y);

    y += 12;

    doc.setFontSize(12);

    doc.text(
      `Group Name: ${group.name}`,
      25,
      y
    );

    y += 8;

    doc.text(
      `Description: ${
        group.description || 'N/A'
      }`,
      25,
      y
    );

    y += 8;

    doc.text(
      `Members: ${group.members.length}`,
      25,
      y
    );

    y += 8;

    doc.text(
      `Expenses: ${group.expenses.length}`,
      25,
      y
    );

    y += 8;

    doc.text(
      `Total Amount: ₹ ${totalAmount.toFixed(
        2
      )}`,
      25,
      y
    );

    y += 18;

    /* MEMBERS */

    doc.setFontSize(18);

    doc.text('Members', 20, y);

    y += 12;

    doc.setFontSize(12);

    group.members.forEach((member) => {
      doc.text(`• ${member}`, 28, y);

      y += 8;
    });

    y += 12;

    /* EXPENSES */

    doc.setFontSize(18);

    doc.text('Expense History', 20, y);

    y += 14;

    group.expenses.forEach((expense) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(14);

      doc.text(
        `${expense.title}`,
        22,
        y
      );

      y += 10;

      doc.setFontSize(11);

      doc.text(
        `Amount: ${expense.currency} ${expense.amount}`,
        28,
        y
      );

      y += 8;

      doc.text(
        `Paid By: ${expense.paidBy}`,
        28,
        y
      );

      y += 8;

      doc.text(
        `Type: ${
          expense.expenseType ||
          'General'
        }`,
        28,
        y
      );

      y += 8;

      doc.text(
        `Split Type: ${
          expense.splitType || 'equal'
        }`,
        28,
        y
      );

      y += 8;

      doc.text(
        `Date: ${
          expense.createdAt || 'N/A'
        }`,
        28,
        y
      );

      y += 8;

      if (expense.description) {
        const lines =
          doc.splitTextToSize(
            `Description: ${expense.description}`,
            150
          );

        doc.text(lines, 28, y);

        y += lines.length * 7;
      }

      y += 14;
    });

    doc.save(
      `${group.name}-expense-report.pdf`
    );
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div
          className="container"
          style={{ maxWidth: 950 }}
        >
          {/* HEADER */}

          <div
            style={{
              marginBottom: 35
            }}
          >
            <h1
              style={{
                fontSize: 44,
                marginBottom: 10
              }}
            >
              Export Reports
            </h1>

            <p className="muted">
              Download and print group
              expense reports
            </p>
          </div>

          {/* MAIN CARD */}

          <div className="card">
            <div
              style={{
                display: 'flex',
                justifyContent:
                  'space-between',
                gap: 20,
                flexWrap: 'wrap',
                alignItems: 'center'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 50
                  }}
                >
                  {group.icon}
                </div>

                <h2
                  style={{
                    marginTop: 10
                  }}
                >
                  {group.name}
                </h2>

                <p className="muted">
                  {group.description}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gap: 12,
                  minWidth: 250
                }}
              >
                <button
                  className="btn btn-primary"
                  onClick={generatePDF}
                >
                  Download PDF
                </button>

                <button
                  className="btn btn-dark"
                  onClick={() =>
                    window.print()
                  }
                >
                  Print Report
                </button>

                <Link
                  className="btn btn-success"
                  to={`/settlement/${id}`}
                  style={{
                    textAlign: 'center'
                  }}
                >
                  View Settlement
                </Link>
              </div>
            </div>
          </div>

          {/* SUMMARY */}

          <div
            className="grid grid-3"
            style={{
              marginTop: 25
            }}
          >
            <div className="card center">
              <h3>Total Members</h3>

              <h1
                style={{
                  marginTop: 10
                }}
              >
                {group.members.length}
              </h1>
            </div>

            <div className="card center">
              <h3>Total Expenses</h3>

              <h1
                style={{
                  marginTop: 10
                }}
              >
                {group.expenses.length}
              </h1>
            </div>

            <div className="card center">
              <h3>Total Amount</h3>

              <h1
                style={{
                  marginTop: 10,
                  color: '#22c55e'
                }}
              >
                ₹ {totalAmount.toFixed(2)}
              </h1>
            </div>
          </div>

          {/* PREVIEW */}

          <div
            className="card"
            style={{
              marginTop: 25
            }}
          >
            <h2
              style={{
                marginBottom: 20
              }}
            >
              Expense Preview
            </h2>

            {group.expenses.length === 0 ? (
              <p className="muted">
                No expenses added yet
              </p>
            ) : (
              group.expenses.map(
                (expense) => (
                  <div
                    key={expense.id}
                    style={expenseRow}
                  >
                    <div>
                      <h3>
                        {expense.title}
                      </h3>

                      <p className="muted">
                        Paid by{' '}
                        {expense.paidBy}
                      </p>
                    </div>

                    <h3
                      style={{
                        color: '#22c55e'
                      }}
                    >
                      {expense.currency}{' '}
                      {expense.amount}
                    </h3>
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

const expenseRow = {
  padding: '16px 0',
  borderBottom:
    '1px solid rgba(255,255,255,0.06)',
  display: 'flex',
  justifyContent: 'space-between',
  gap: 20,
  flexWrap: 'wrap',
  alignItems: 'center'
};