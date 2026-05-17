// src/pages/Settings.js

import { useState } from 'react';
import {
  useNavigate,
  useParams
} from 'react-router-dom';

import Navbar from '../components/Navbar';

export default function Settings() {
  const navigate = useNavigate();
  const { id } = useParams();

  const groups = JSON.parse(
    localStorage.getItem('groups') || '[]'
  );

  const group = groups.find(
    (g) => g.id === Number(id)
  );

  const [name, setName] = useState(
    group?.name || ''
  );

  const [description, setDescription] =
    useState(group?.description || '');

  const [icon, setIcon] = useState(
    group?.icon || '💰'
  );

  const icons = [
    '💰',
    '✈️',
    '🏠',
    '🍔',
    '🎉',
    '🚗',
    '🏖️',
    '🎬',
    '📚',
    '🏋️'
  ];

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

  const saveSettings = () => {
    if (!name.trim()) {
      alert('Group name required');
      return;
    }

    const updated = groups.map((g) => {
      if (g.id === Number(id)) {
        return {
          ...g,
          name: name.trim(),
          description: description.trim(),
          icon
        };
      }

      return g;
    });

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    alert('Group updated successfully');
  };

  const clearExpenses = () => {
    const confirmClear = window.confirm(
      'Clear all expenses?'
    );

    if (!confirmClear) return;

    const updated = groups.map((g) => {
      if (g.id === Number(id)) {
        return {
          ...g,
          expenses: []
        };
      }

      return g;
    });

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    alert('Expenses cleared');
  };

  const deleteGroup = () => {
    const confirmDelete = window.confirm(
      'Delete this group permanently?'
    );

    if (!confirmDelete) return;

    const updated = groups.filter(
      (g) => g.id !== Number(id)
    );

    localStorage.setItem(
      'groups',
      JSON.stringify(updated)
    );

    navigate('/dashboard');
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div
          className="container"
          style={{ maxWidth: 850 }}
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
              Group Settings
            </h1>

            <p className="muted">
              Manage group information and
              settings
            </p>
          </div>

          {/* MAIN CARD */}

          <div className="card">
            {/* GROUP NAME */}

            <label className="label">
              Group Name
            </label>

            <input
              className="input"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Group name"
            />

            {/* DESCRIPTION */}

            <label
              className="label"
              style={{ marginTop: 20 }}
            >
              Description
            </label>

            <textarea
              className="input"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              placeholder="Description"
              style={{
                minHeight: 120,
                resize: 'vertical'
              }}
            />

            {/* ICON */}

            <label
              className="label"
              style={{ marginTop: 20 }}
            >
              Group Icon
            </label>

            <div style={iconGrid}>
              {icons.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setIcon(item)}
                  style={{
                    ...iconBtn,
                    border:
                      icon === item
                        ? '2px solid #2563eb'
                        : '1px solid rgba(255,255,255,0.08)'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* PREVIEW */}

            <div
              className="card"
              style={{
                marginTop: 25,
                textAlign: 'center'
              }}
            >
              <div
                style={{
                  fontSize: 50
                }}
              >
                {icon}
              </div>

              <h2
                style={{
                  marginTop: 12
                }}
              >
                {name || 'Group Name'}
              </h2>

              <p className="muted">
                {description ||
                  'Description preview'}
              </p>
            </div>

            {/* SAVE */}

            <button
              className="btn btn-primary"
              style={{
                width: '100%',
                marginTop: 25
              }}
              onClick={saveSettings}
            >
              Save Changes
            </button>
          </div>

          {/* DANGER ZONE */}

          <div
            className="card"
            style={{
              marginTop: 30,
              border:
                '1px solid rgba(239,68,68,0.3)'
            }}
          >
            <h2
              style={{
                color: '#ef4444',
                marginBottom: 10
              }}
            >
              Danger Zone
            </h2>

            <p
              className="muted"
              style={{
                marginBottom: 25
              }}
            >
              These actions cannot be undone.
            </p>

            <div
              style={{
                display: 'flex',
                gap: 14,
                flexWrap: 'wrap'
              }}
            >
              <button
                className="btn btn-danger"
                onClick={clearExpenses}
                style={{ flex: 1 }}
              >
                Clear Expenses
              </button>

              <button
                className="btn btn-danger"
                onClick={deleteGroup}
                style={{
                  flex: 1,
                  background: '#b91c1c'
                }}
              >
                Delete Group
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* STYLES */

const iconGrid = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(auto-fit,minmax(70px,1fr))',
  gap: 12,
  marginTop: 12
};

const iconBtn = {
  padding: 14,
  fontSize: 28,
  borderRadius: 18,
  background: 'rgba(255,255,255,0.05)',
  cursor: 'pointer',
  color: 'white'
};