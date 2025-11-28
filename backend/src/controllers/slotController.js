const Slot = require('../models/Slot');
const User = require('../models/User');

const ensureSlotsInitialized = async () => {
  const count = await Slot.countDocuments();
  if (count === 0) {
    const slots = Array.from({ length: 50 }, (_, index) => ({
      slotNumber: index + 1,
    }));
    await Slot.insertMany(slots);
    console.log('Seeded 50 parking slots');
  }
};

exports.ensureSlotsInitialized = ensureSlotsInitialized;

exports.getSlots = async (req, res) => {
  try {
    await ensureSlotsInitialized();
    const slots = await Slot.find().sort({ slotNumber: 1 }).populate('bookedBy', 'name email');
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch slots', error: error.message });
  }
};

exports.bookSlot = async (req, res) => {
  const { slotId } = req.params;

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.bookedSlot) {
      return res.status(400).json({ message: 'You have already booked a slot' });
    }

    const slot = await Slot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    if (slot.isBooked) {
      return res.status(400).json({ message: 'Slot already booked' });
    }

    slot.isBooked = true;
    slot.bookedBy = user._id;
    slot.bookedAt = new Date();
    user.bookedSlot = slot._id;

    await Promise.all([slot.save(), user.save()]);

    res.json({ message: 'Slot booked successfully', slotId: slot._id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to book slot', error: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.bookedSlot) {
      return res.status(400).json({ message: 'You have no active booking' });
    }

    const slot = await Slot.findById(user.bookedSlot);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    slot.isBooked = false;
    slot.bookedBy = null;
    slot.bookedAt = null;
    user.bookedSlot = null;

    await Promise.all([slot.save(), user.save()]);

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to cancel booking', error: error.message });
  }
};

exports.getMySlot = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'bookedSlot',
      populate: { path: 'bookedBy', select: 'name email' },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ bookedSlot: user.bookedSlot });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch booking', error: error.message });
  }
};

