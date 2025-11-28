const statusStyles = {
  available: 'bg-green-50 border-green-200 text-green-900',
  booked: 'bg-red-50 border-red-200 text-red-900',
};

const SlotCard = ({ slot, onBook, isBookingDisabled }) => {
  const isBooked = slot.isBooked;
  const status = isBooked ? 'booked' : 'available';

  return (
    <div
      className={`border rounded-lg p-4 shadow-sm ${statusStyles[status]}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm text-slate-500">Slot</p>
          <p className="text-2xl font-semibold">#{slot.slotNumber}</p>
        </div>
        <span className="text-xs font-medium uppercase tracking-wide">
          {isBooked ? 'Booked' : 'Available'}
        </span>
      </div>
      {isBooked && slot.bookedBy && (
        <p className="text-sm text-slate-600 mb-3">
          Reserved by <span className="font-semibold">{slot.bookedBy.name}</span>
        </p>
      )}
      {!isBooked && (
        <button
          onClick={() => onBook(slot._id)}
          disabled={isBookingDisabled}
          className="w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-500 transition-colors"
        >
          Book Slot
        </button>
      )}
    </div>
  );
};

export default SlotCard;

