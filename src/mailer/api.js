// GoEvent API Service
// All backend calls are centralized here using the env-based host.
import { APIs, EventApi } from './routers.js';

// ─── Auth ────────────────────────────────────────────────────────────────────

/** Send OTP to email for verification */
export async function sendOtpByEmail(email) {
  const res = await fetch(APIs.sendOtpByEmail, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ EMAIL: email }),
  });
  if (!res.ok) throw new Error('Failed to send OTP');
  return res.json();
}

/** Create a new user account */
export async function createUser({ name, email, phone, password }) {
  const res = await fetch(APIs.createUserOnline, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, number: phone, password }),
  });
  if (!res.ok) throw new Error('Signup failed');
  return res.json();
}

/** Login with email and password */
export async function loginUser({ email, password }) {
  const res = await fetch(APIs.getUserByEmail_Password, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

/** Get user by email */
export async function getUserByEmail(email) {
  const res = await fetch(`${APIs.getUserByEmail}?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
}

/** Update email or password */
export async function updateEmailPassword({ email, password }) {
  const res = await fetch(APIs.updateEmailPassword, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

// ─── Events ──────────────────────────────────────────────────────────────────

/** Get all events */
export async function getEvents() {
  const res = await fetch(EventApi.getEvent);
  if (!res.ok) throw new Error('Failed to fetch events');
  return res.json();
}

/** Get all data */
export async function getAllData() {
  const res = await fetch(APIs.getAllData);
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

// ─── Invitations ─────────────────────────────────────────────────────────────

/**
 * Send event invitations via email
 * @param {Array} users - [{name, email, number}]
 * @param {Object} event - {EVENT_ID, EVENT_NAME, EVENT_DATE, EVENT_LOCATION, EVENT_TIME}
 */
export async function sendInvitation({ users, event }) {
  const res = await fetch(APIs.sendInvitation, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ users, event }),
  });
  if (!res.ok) throw new Error('Failed to send invitations');
  return res.json(); // { STATUS: 200, QR_SEND_DATA, SEND, UNSEND }
}
