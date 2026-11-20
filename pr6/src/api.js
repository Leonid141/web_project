const API_BASE_URL = 'http://localhost:5269/api';

export const getServices = async (category = '', search = '') => {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search) params.append('search', search);
  
  const response = await fetch(`${API_BASE_URL}/Services?${params.toString()}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке услуг');
  return response.json();
};

export const getBookings = async (userId) => {
  const url = userId ? `${API_BASE_URL}/Bookings?userId=${userId}` : `${API_BASE_URL}/Bookings`;
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке бронирований');
  return response.json();
};

export const createBooking = async (booking) => {
  const response = await fetch(`${API_BASE_URL}/Bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  });
  if (!response.ok) throw new Error('Ошибка при создании бронирования');
  return response.json();
};

export const updateBookingStatus = async (id, status) => {
  const response = await fetch(`${API_BASE_URL}/Bookings/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!response.ok) throw new Error('Ошибка при обновлении статуса');
  return response.json();
};

export const getMechanics = async () => {
  const response = await fetch(`${API_BASE_URL}/Mechanics`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке механиков');
  return response.json();
};

export const getCars = async (userId = 1) => {
  const response = await fetch(`${API_BASE_URL}/Cars?userId=${userId}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке автомобилей');
  return response.json();
};

export const login = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/Auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!response.ok) throw new Error('Неверный email или пароль');
  return response.json();
};

export const register = async (email, login, password) => {
  const response = await fetch(`${API_BASE_URL}/Auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, login, password })
  });
  if (!response.ok) throw new Error('Ошибка при регистрации');
  return response.json();
};

export const getBookingById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/Bookings/${id}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Бронирование не найдено');
  return response.json();
};

export const updateBooking = async (id, booking) => {
  const response = await fetch(`${API_BASE_URL}/Bookings/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  });
  if (!response.ok) throw new Error('Не удалось обновить бронирование');
  return response;
};

export const deleteBooking = async (id) => {
  const response = await fetch(`${API_BASE_URL}/Bookings/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Не удалось удалить бронирование');
  return response;
};

export const getAllServices = async () => {
  const response = await fetch(`${API_BASE_URL}/Services`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке услуг');
  return response.json();
};

export const getUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/Users`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Ошибка при загрузке пользователей');
  return response.json();
};