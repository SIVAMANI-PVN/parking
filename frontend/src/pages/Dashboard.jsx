import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import {
  fetchSlots,
  fetchMyBooking,
  bookSlot,
  cancelBooking,
} from '../api/slotApi';
import SlotCard from '../components/SlotCard';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const {
    data: slots,
    isLoading: isSlotsLoading,
    isError: isSlotsError,
  } = useQuery({
    queryKey: ['slots'],
    queryFn: fetchSlots,
  });

  const {
    data: myBooking,
    isLoading: isMyBookingLoading,
  } = useQuery({
    queryKey: ['myBooking'],
    queryFn: fetchMyBooking,
  });

  const bookMutation = useMutation({
    mutationFn: bookSlot,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['slots'] });
      queryClient.invalidateQueries({ queryKey: ['myBooking'] });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: cancelBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['slots'] });
      queryClient.invalidateQueries({ queryKey: ['myBooking'] });
    },
  });

  const isLoading = isSlotsLoading || isMyBookingLoading;

  const bookedSlotNumber = useMemo(() => {
    if (!myBooking) return null;
    return myBooking.slotNumber;
  }, [myBooking]);

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">Your booking</h2>
        {myBooking ? (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Reserved slot</p>
              <p className="text-3xl font-bold text-indigo-600">
                #{bookedSlotNumber}
              </p>
              {myBooking.bookedAt && (
                <p className="text-sm text-slate-500">
                  Booked at{' '}
                  {new Date(myBooking.bookedAt).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              )}
            </div>
            <button
              onClick={() => cancelMutation.mutate()}
              disabled={cancelMutation.isPending}
              className="rounded-md bg-rose-600 px-4 py-2 text-white font-semibold hover:bg-rose-500 disabled:opacity-50"
            >
              {cancelMutation.isPending ? 'Cancelling...' : 'Cancel booking'}
            </button>
          </div>
        ) : (
          <p className="text-slate-600">
            {isLoading
              ? 'Loading your booking...'
              : 'You do not have an active reservation.'}
          </p>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">All slots</h2>
          {user && (
            <p className="text-sm text-slate-600">
              {myBooking
                ? 'You must cancel before booking another slot.'
                : 'Select any available slot to reserve it.'}
            </p>
          )}
        </div>
        {isSlotsError && (
          <p className="text-red-600">Failed to load slots. Try again later.</p>
        )}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="h-32 bg-slate-200 rounded-lg animate-pulse"
              />
            ))}
          {!isLoading &&
            slots?.map((slot) => (
              <SlotCard
                key={slot._id}
                slot={slot}
                onBook={(slotId) => bookMutation.mutate(slotId)}
                isBookingDisabled={
                  bookMutation.isPending ||
                  Boolean(myBooking) ||
                  cancelMutation.isPending
                }
              />
            ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

