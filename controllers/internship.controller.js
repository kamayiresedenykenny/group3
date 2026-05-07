import Internship from "../models/internship.js";

/**
 * CREATE INTERNSHIP
 */
export const createInternship = async (req, res) => {
  try {
    const internship = await Internship.create(req.body);

    return res.status(201).json({
      success: true,
      data: internship
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * LIST INTERNSHIPS
 */
export const listInternships = async (req, res) => {
  try {
    const internships = await Internship.findAll();

    return res.status(200).json({
      success: true,
      data: internships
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
export const getInternshipById = async (req, res) => {
  try {
    const { id } = req.params;

    const internship = await Internship.findByPk(id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        error: { message: "Internship not found" }
      });
    }

    return res.status(200).json({
      success: true,
      data: internship
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * UPDATE INTERNSHIP
 */
export const updateInternship = async (req, res) => {
  try {
    const { id } = req.params;

    const internship = await Internship.findByPk(id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        error: { message: "Internship not found" }
      });
    }

    await internship.update(req.body);

    return res.status(200).json({
      success: true,
      data: internship
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * DELETE INTERNSHIP
 */
export const deleteInternship = async (req, res) => {
  try {
    const { id } = req.params;

    const internship = await Internship.findByPk(id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        error: { message: "Internship not found" }
      });
    }

    await internship.destroy();

    return res.status(200).json({
      success: true,
      message: "Internship deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};