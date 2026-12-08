// Handles public fitting enquiries (with honeypot) and admin enquiry inbox management.
import { enquiryStatusSchema, enquirySubmitSchema } from '../middleware/validate.js';
import { Enquiry } from '../models/Enquiry.js';

export async function submitEnquiry(req, res, next) {
  try {
    const data = enquirySubmitSchema.parse(req.body);
    if (data.company && data.company.trim().length > 0) {
      return res.status(201).json({ message: 'Thank you. We have received your enquiry.' });
    }

    await Enquiry.create({
      name: data.name,
      contact: data.contact,
      serviceInterest: data.serviceInterest,
      preferredDate: data.preferredDate,
      message: data.message,
      status: 'new',
    });

    res.status(201).json({
      message: 'Thank you. Your fitting request has been sent to our studio.',
    });
  } catch (err) {
    next(err);
  }
}

export async function listEnquiries(_req, res, next) {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ enquiries });
  } catch (err) {
    next(err);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    const data = enquiryStatusSchema.parse(req.body);
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: data.status },
      { new: true }
    );
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ enquiry });
  } catch (err) {
    next(err);
  }
}

export async function deleteEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ message: 'Enquiry deleted' });
  } catch (err) {
    next(err);
  }
}
