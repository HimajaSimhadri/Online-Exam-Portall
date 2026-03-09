const ExcelJS = require("exceljs");

/* =========================================
   STUDENT SINGLE RESULT EXCEL
========================================= */

const generateResultExcel = async ({ result, student }) => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Online Examination Portal";
  workbook.created = new Date();

  const summary = workbook.addWorksheet("Result Summary");

  summary.columns = [
    { header: "Field", key: "field", width: 25 },
    { header: "Value", key: "value", width: 35 }
  ];

  summary.getRow(1).font = { bold: true };

  summary.addRows([
    { field: "Student Name", value: student?.name || "" },
    { field: "Email", value: student?.email || "" },
    { field: "Exam", value: result?.examId?.subject || "" },
    { field: "Score", value: result?.score ?? 0 },
    { field: "Total Marks", value: result?.total ?? 0 },
    { field: "Percentage", value: `${result?.percentage ?? 0}%` },
    { field: "Correct Answers", value: result?.correct ?? 0 },
    { field: "Wrong Answers", value: result?.wrong ?? 0 },
    { field: "Unanswered", value: result?.unanswered ?? 0 },
    { field: "Negative Deduction", value: result?.negativeDeduction ?? 0 },
    { field: "Status", value: result?.status?.toUpperCase() || "" },
    {
      field: "Attempted On",
      value: result?.createdAt
        ? new Date(result.createdAt).toLocaleString()
        : ""
    }
  ]);

  return workbook;
};


/* =========================================
   ADMIN ALL RESULTS EXCEL
========================================= */

const generateAdminResultsExcel = async (results = []) => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Online Examination Portal";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("All Results");

  sheet.columns = [
    { header: "Student Name", key: "name", width: 20 },
    { header: "Email", key: "email", width: 28 },
    { header: "Exam", key: "exam", width: 22 },
    { header: "Score", key: "score", width: 10 },
    { header: "Total", key: "total", width: 10 },
    { header: "Percentage", key: "percentage", width: 14 },
    { header: "Status", key: "status", width: 12 },
    { header: "Attempted On", key: "date", width: 22 }
  ];

  sheet.getRow(1).font = { bold: true };

  if (!Array.isArray(results) || results.length === 0) {
    sheet.addRow({ name: "No Results Available" });
    return workbook;
  }

  results.forEach((r) => {
    sheet.addRow({
      name: r?.studentId?.name || "",
      email: r?.studentId?.email || "",
      exam: r?.examId?.subject || "",
      score: r?.score ?? 0,
      total: r?.total ?? 0,
      percentage: `${r?.percentage ?? 0}%`,
      status: r?.status ? r.status.toUpperCase() : "",
      date: r?.createdAt
        ? new Date(r.createdAt).toLocaleString()
        : ""
    });
  });

  return workbook;
};


module.exports = {
  generateResultExcel,
  generateAdminResultsExcel
};