import School from "../models/school.js";

/**
 * CREATE SCHOOL
 */
export const createSchool = async (req, res) => {
  try {
    const school = await School.create(req.body);

    return res.status(201).json({
      success: true,
      data: school
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * LIST SCHOOLS
 */
export const listSchools = async (req, res) => {
  try {
    const schools = await School.findAll();

    return res.status(200).json({
      success: true,
      data: schools
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * GET SCHOOL BY ID
 */
export const getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        error: { message: "School not found" }
      });
    }

    return res.status(200).json({
      success: true,
      data: school
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * UPDATE SCHOOL
 */
export const updateSchool = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        error: { message: "School not found" }
      });
    }

    await school.update(req.body);

    return res.status(200).json({
      success: true,
      data: school
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * DELETE SCHOOL
 */
export const deleteSchool = async (req, res) => {
  try {
    const { id } = req.params;

    const school = await School.findByPk(id);

    if (!school) {
      return res.status(404).json({
        success: false,
        error: { message: "School not found" }
      });
    }

    await school.destroy();

    return res.status(200).json({
      success: true,
      message: "School deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};