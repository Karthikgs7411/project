// src/pages/CreateGroup.js

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function CreateGroup() {
  const navigate = useNavigate();

  const [groupName, setGroupName] =
    useState('');

  const [groupDescription, setGroupDescription] =
    useState('');

  const [groupIcon, setGroupIcon] =
    useState('💰');

  const icons = [
    '💰',
    '✈️',
    '🏠',
    '🍔',
    '🎉',
    '🚗',
    '🎬',
    '🏖️',
    '📚',
    '🏋️'
  ];

  const createGroup = (e) => {
    e.preventDefault();

    if (
      !groupName.trim() ||
      !groupDescription.trim()
    ) {
      alert(
        'Please fill all required fields'
      );
      return;
    }

    const groups = JSON.parse(
      localStorage.getItem('groups') || '[]'
    );

    const newGroup = {
      id: Date.now(),
      name: groupName.trim(),
      description:
        groupDescription.trim(),
      icon: groupIcon,
      members: [],
      expenses: []
    };

    const updatedGroups = [
      ...groups,
      newGroup
    ];

    localStorage.setItem(
      'groups',
      JSON.stringify(updatedGroups)
    );

    navigate(`/group/${newGroup.id}`);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div
          className="container"
          style={{
            maxWidth: 850
          }}
        >
          {/* HEADER */}

          <div
            style={{
              textAlign: 'center',
              marginBottom: 40
            }}
          >
            <div
              style={{
                fontSize: 60,
                marginBottom: 10
              }}
            >
              {groupIcon}
            </div>

            <h1
              style={{
                fontSize: 46,
                marginBottom: 12
              }}
            >
              Create New Group
            </h1>

            <p className="muted">
              Create a group for trips,
              roommates, parties,
              events, office expenses
              and more.
            </p>
          </div>

          {/* FORM */}

          <form
            className="card"
            onSubmit={createGroup}
          >
            {/* GROUP NAME */}

            <div
              style={{
                marginBottom: 22
              }}
            >
              <label className="label">
                Group Name
              </label>

              <input
                type="text"
                className="input"
                placeholder="Goa Trip"
                value={groupName}
                onChange={(e) =>
                  setGroupName(
                    e.target.value
                  )
                }
                maxLength={40}
              />
            </div>

            {/* DESCRIPTION */}

            <div
              style={{
                marginBottom: 22
              }}
            >
              <label className="label">
                Description
              </label>

              <textarea
                className="input"
                placeholder="Trip with friends for 4 days..."
                value={
                  groupDescription
                }
                onChange={(e) =>
                  setGroupDescription(
                    e.target.value
                  )
                }
                style={{
                  minHeight: 120,
                  resize: 'none'
                }}
              />
            </div>

            {/* ICONS */}

            <div
              style={{
                marginBottom: 30
              }}
            >
              <label className="label">
                Choose Icon
              </label>

              <div style={iconGrid}>
                {icons.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() =>
                      setGroupIcon(icon)
                    }
                    style={{
                      ...iconBtn,
                      border:
                        groupIcon ===
                        icon
                          ? '2px solid #2563eb'
                          : '1px solid rgba(255,255,255,0.08)'
                    }}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* PREVIEW */}

            <div
              className="card"
              style={{
                marginBottom: 30,
                background:
                  'rgba(255,255,255,0.03)'
              }}
            >
              <p className="muted">
                Preview
              </p>

              <div
                style={{
                  fontSize: 42,
                  marginTop: 12
                }}
              >
                {groupIcon}
              </div>

              <h2
                style={{
                  marginTop: 12
                }}
              >
                {groupName ||
                  'Group Name'}
              </h2>

              <p className="muted">
                {groupDescription ||
                  'Group description will appear here'}
              </p>
            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: '100%'
              }}
            >
              Create Group
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

const iconGrid = {
  display: 'grid',
  gridTemplateColumns:
    'repeat(auto-fit,minmax(70px,1fr))',
  gap: 14,
  marginTop: 14
};

const iconBtn = {
  height: 70,
  borderRadius: 18,
  background:
    'rgba(255,255,255,0.04)',
  fontSize: 30,
  cursor: 'pointer',
  color: 'white'
};