import apiClient from './axios';

export const fetchSlots = async () => {
  const { data } = await apiClient.get('/slots');
  return data;
};

export const fetchMyBooking = async () => {
  const { data } = await apiClient.get('/slots/my');
  return data.bookedSlot;
};

export const bookSlot = async (slotId) => {
  const { data } = await apiClient.post(`/slots/book/${slotId}`);
  return data;
};

export const cancelBooking = async () => {
  const { data } = await apiClient.post('/slots/cancel');
  return data;
};

