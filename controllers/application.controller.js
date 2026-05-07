import Application from "../models/application.js";

/**
 * CREATE APPLICATION
 */
export const createApplication = async (req, res) => {
  try {
    const { studentId, internshipId, cv, coverLetter } = req.body;

    const application = await Application.create({
      studentId,
      internshipId,
      cv,
      coverLetter,
      status: "pending"
    });

    return res.status(201).json({
      success: true,
      data: application
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * LIST ALL APPLICATIONS
 */
export const listApplications = async (req, res) => {
  try {
    const applications = await Application.findAll();

    return res.status(200).json({
      success: true,
      data: applications
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * GET BY ID
 */
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findByPk(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        error: { message: "Application not found" }
      });
    }

    return res.status(200).json({
      success: true,
      data: application
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * UPDATE APPLICATION
 */
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findByPk(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        error: { message: "Application not found" }
      });
    }

    await application.update(req.body);

    return res.status(200).json({
      success: true,
      data: application
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * DELETE APPLICATION
 */
export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findByPk(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        error: { message: "Application not found" }
      });
    }

    await application.destroy();

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};