import Company from "../models/company.js";

/**
 * CREATE COMPANY
 */
export const createCompany = async (req, res) => {
  try {
    const company = await Company.create(req.body);

    return res.status(201).json({
      success: true,
      data: company
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * LIST ALL COMPANIES
 */
export const listCompanies = async (req, res) => {
  try {
    const companies = await Company.findAll();

    return res.status(200).json({
      success: true,
      data: companies
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * GET COMPANY BY ID
 */
export const getCompanyById = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findByPk(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        error: { message: "Company not found" }
      });
    }

    return res.status(200).json({
      success: true,
      data: company
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * UPDATE COMPANY
 */
export const updateCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findByPk(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        error: { message: "Company not found" }
      });
    }

    await company.update(req.body);

    return res.status(200).json({
      success: true,
      data: company
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};

/**
 * DELETE COMPANY
 */
export const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findByPk(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        error: { message: "Company not found" }
      });
    }

    await company.destroy();

    return res.status(200).json({
      success: true,
      message: "Company deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};