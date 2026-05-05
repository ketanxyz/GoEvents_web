// Mailer API calls and route definitions.
// 🔧 Change the backend host in your .env file: VITE_BACKEND_HOST=https://your-backend.com
const HOST_NETWORK_PATH = import.meta.env.VITE_BACKEND_HOST || 'https://goeventserver.onrender.com';

const APIs = {
  sendOtpByEmail: `${HOST_NETWORK_PATH}/goevent/sendemail`,
  getUserByEmail: `${HOST_NETWORK_PATH}/goevent/user`,
  getAllData: `${HOST_NETWORK_PATH}/goevent/all/data`,
  createUserOnline: `${HOST_NETWORK_PATH}/goevent/create/user`,
  getUserByEmail_Password: `${HOST_NETWORK_PATH}/goevent/user/account/login`,
  updateEmailPassword: `${HOST_NETWORK_PATH}/goevent/update/user/account`,
  sendInvitation: `${HOST_NETWORK_PATH}/goevent/send/invitation`,
};

const EventApi = {
  getEvent: `${HOST_NETWORK_PATH}/goevent/events`,
};

export { APIs, EventApi };
