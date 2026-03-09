import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

/* =======================
   SINGLE RESULT EXCEL
======================= */

export const downloadSingleResultExcel = (user, data) => {
  if (!data) return;

  const {
    exam,
    score = 0,
    total = 0,
    correct = 0,
    wrong = 0,
    unanswered = 0,
    negativeDeduction = 0,
    percentage,
    passMark = 40,
    createdAt,
  } = data;

  const percent =
    percentage ?? Math.round((score / total) * 100);

  const pass = percent >= passMark;

  const sheetData = [
    {
      "Student Name": user?.name || "Student",
      "Student Email": user?.email || "student@mail.com",
      "Exam Name": exam,
      "Total Questions": total,
      "Score": score,
      "Correct Answers": correct,
      "Wrong Answers": wrong,
      "Unanswered": unanswered,
      "Negative Deduction": negativeDeduction,
      "Final Percentage": percent + "%",
      "Pass Mark": passMark + "%",
      "Result Status": pass ? "PASS" : "FAIL",
      "Attempt Date": new Date(createdAt || Date.now()).toLocaleString(),
    },
  ];

  const worksheet = XLSX.utils.json_to_sheet(sheetData);

  /* Auto Column Width */
  const columnWidths = Object.keys(sheetData[0]).map((key) => ({
    wch: key.length + 5,
  }));
  worksheet["!cols"] = columnWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Exam Result");

  const buffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const fileData = new Blob([buffer], {
    type:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const fileName = `${exam.replace(/\s+/g, "_")}_Result_${Date.now()}.xlsx`;

  saveAs(fileData, fileName);
};