const axios = require("axios");

// ---------------- LANGUAGE MAP ----------------
const getLanguageById = (lang) => {
  const language = {
    "c++": 54,
    "java": 62,
    "javascript": 63,
  };

  return language[lang.toLowerCase()];
};

// ---------------- SUBMIT BATCH ----------------
const submitBatch = async (submissions) => {
  const options = {
    method: "POST",
    url: "https://ce.judge0.com/submissions/batch",
    params: {
      base64_encoded: "true"
    },
    headers: {
      "Content-Type": "application/json",
    },
    data: {
      submissions: submissions.map((sub) => ({
        ...sub,
        source_code: Buffer.from(sub.source_code).toString("base64"),
        stdin: Buffer.from(sub.stdin || "").toString("base64"),
        expected_output: Buffer.from(sub.expected_output || "").toString("base64"),
      })),
    },
  };

  const response = await axios.request(options);
  return response.data;
};

// ---------------- WAIT FUNCTION ----------------
const waiting = (timer) => {
  return new Promise((resolve) => {
    setTimeout(resolve, timer);
  });
};

// ---------------- GET RESULTS ----------------
const submitToken = async (resultToken) => {
  const options = {
    method: "GET",
    url: "https://ce.judge0.com/submissions/batch",
    params: {
      tokens: resultToken.join(","),
      base64_encoded: "true",
      fields: "*",
    },
    headers: {},
  };

  while (true) {
    const response = await axios.request(options);
    const result = response.data;

    const isResultObtained = result.submissions.every(
      (r) => r.status?.id > 2
    );

    if (isResultObtained) {
      return result.submissions.map((sub) => ({
        ...sub,
        stdout: sub.stdout
          ? Buffer.from(sub.stdout, "base64").toString()
          : null,
        compile_output: sub.compile_output
          ? Buffer.from(sub.compile_output, "base64").toString()
          : null,
      }));
    }

    await waiting(1000);
  }
};

module.exports = { getLanguageById, submitBatch, submitToken };
