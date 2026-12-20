const Application = require('../models/Application');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const notFound = (id) => {
  const err = new Error(`Application not found: ${id}`);
  err.statusCode = 404;
  return err;
};

const createApplication = async (req, res, next) => {
  try {
    const application = await Application.create(req.body);
    res.status(201).json({ success: true, data: application });
  } catch (err) {
    next(err);
  }
};

const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status) filter.status = String(status);

    if (search) {
      const pattern = new RegExp(escapeRegex(String(search)), 'i');
      filter.$or = [{ company: pattern }, { role: pattern }];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: applications.length, data: applications });
  } catch (err) {
    next(err);
  }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return next(notFound(req.params.id));
    res.json({ success: true, data: application });
  } catch (err) {
    next(err);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!application) return next(notFound(req.params.id));
    res.json({ success: true, data: application });
  } catch (err) {
    next(err);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return next(notFound(req.params.id));
    res.json({ success: true, message: 'Application deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
};