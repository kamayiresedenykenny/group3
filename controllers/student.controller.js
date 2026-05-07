import Student from "../models/student.js";

/**
 * CREATE STUDENT
 */
export const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);

    return res.status(201).json({
      success: true,
      data: student
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * LIST STUDENTS
 */
export const listStudents = async (req, res) => {
  try {
    const students = await Student.findAll();

    return res.status(200).json({
      success: true,
      data: students
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * GET STUDENT BY ID
 */
export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: { message: "Student not found" }
      });
    }

    return res.status(200).json({
      success: true,
      data: student
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * UPDATE STUDENT
 */
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: { message: "Student not found" }
      });
    }

    await student.update(req.body);

    return res.status(200).json({
      success: true,
      data: student
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * DELETE STUDENT
 */
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        error: { message: "Student not found" }
      });
    }

    await student.destroy();

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};