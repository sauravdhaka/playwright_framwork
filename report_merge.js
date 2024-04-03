const { mergeHTMLReports } = require("playwright-merge-html-reports");
const fs = require("fs");



const getAllFolders = (directory) => {
  const contents = fs.readdirSync(directory, { withFileTypes: true });

  const folders = contents
    .filter((item) => item.isDirectory())
    .map((item) => item.name);

  return folders;
};

const directoryPath = "./results";

const folders = getAllFolders(directoryPath);

const inputReportPaths = [];

const config = {
  outputFolderName: "merged-html-report", // default value
  outputBasePath: process.cwd(), // default value
};

folders.forEach(element => {
    inputReportPaths.push(process.cwd() + `/results/${element}`)
});

mergeHTMLReports(inputReportPaths, config);
