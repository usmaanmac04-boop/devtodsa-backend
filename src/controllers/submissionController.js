const axios = require('axios');
const Submission = require('../models/Submission');
const Problem = require('../models/Problem');

// Language IDs for Judge0
const LANGUAGE_IDS = {
  javascript: 63, // Node.js
  python: 71,     // Python 3
  cpp: 54,        // C++ (GCC 9.2.0)
  java: 62        // Java (OpenJDK 13.0.1)
};

// @desc    Submit code and execute
// @route   POST /api/submissions
// @access  Private (later we'll add auth)
exports.submitCode = async (req, res) => {
  try {
    const { problemId, code, language } = req.body;

    // Validate input
    if (!problemId || !code || !language) {
      return res.status(400).json({
        success: false,
        message: 'Problem ID, code, and language are required'
      });
    }

    // Get problem with test cases
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found'
      });
    }

    // Get language ID
    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return res.status(400).json({
        success: false,
        message: 'Unsupported language'
      });
    }

    // Run code against test cases
    const testResults = [];
    let passedCount = 0;

    for (const testCase of problem.testCases) {
      try {
        // Create submission on Judge0
        const submissionResponse = await axios.post(
          `${process.env.JUDGE0_API_URL}/submissions`,
          {
            source_code: code,
            language_id: languageId,
            stdin: testCase.input,
            expected_output: testCase.expectedOutput
          },
          {
            params: {
              base64_encoded: 'false',
              wait: 'true'
            },
            headers: {
              'Content-Type': 'application/json',
              'X-RapidAPI-Key': process.env.JUDGE0_API_KEY,
              'X-RapidAPI-Host': process.env.RAPIDAPI_HOST || 'judge0-ce.p.rapidapi.com'
            }
          }
        );

        const result = submissionResponse.data;
        
        // Check if test passed
        const passed = result.status.id === 3 && 
                      result.stdout?.trim() === testCase.expectedOutput.trim();
        
        if (passed) passedCount++;

        testResults.push({
          input: testCase.isHidden ? 'Hidden' : testCase.input,
          expectedOutput: testCase.isHidden ? 'Hidden' : testCase.expectedOutput,
          actualOutput: result.stdout?.trim() || '',
          passed: passed,
          status: result.status.description,
          time: result.time,
          memory: result.memory
        });

      } catch (error) {
        console.error('Judge0 error:', error.response?.data || error.message);
        testResults.push({
          passed: false,
          status: 'Error',
          error: error.message
        });
      }
    }

    // Determine overall status
    const allPassed = passedCount === problem.testCases.length;
    const status = allPassed ? 'Accepted' : 'Wrong Answer';

    // Create submission record (optional - for now just return results)
    // const submission = await Submission.create({
    //   user: req.user._id, // We'll add this when auth is ready
    //   problem: problemId,
    //   code,
    //   language,
    //   status,
    //   testCasesPassed: passedCount,
    //   totalTestCases: problem.testCases.length
    // });

    // Update problem stats
    problem.submissions += 1;
    if (allPassed) {
      problem.acceptance += 1;
    }
    await problem.save();

    res.status(200).json({
      success: true,
      status: status,
      passedCount: passedCount,
      totalTests: problem.testCases.length,
      testResults: testResults,
      message: allPassed 
        ? '🎉 All test cases passed! Solution accepted.' 
        : `${passedCount}/${problem.testCases.length} test cases passed.`
    });

  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Error executing code',
      error: error.message
    });
  }
};

// @desc    Run code (without saving submission)
// @route   POST /api/submissions/run
// @access  Public
exports.runCode = async (req, res) => {
  try {
    const { code, language, input } = req.body;

    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return res.status(400).json({
        success: false,
        message: 'Unsupported language'
      });
    }

    // Execute code
    const submissionResponse = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions`,
      {
        source_code: code,
        language_id: languageId,
        stdin: input || ''
      },
      {
        params: {
          base64_encoded: 'false',
          wait: 'true'
        },
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': process.env.JUDGE0_API_KEY,
          'X-RapidAPI-Host': process.env.RAPIDAPI_HOST || 'judge0-ce.p.rapidapi.com'
        }
      }
    );

    const result = submissionResponse.data;

    res.status(200).json({
      success: true,
      output: result.stdout || result.stderr || 'No output',
      status: result.status.description,
      time: result.time,
      memory: result.memory,
      error: result.stderr || null
    });

  } catch (error) {
    console.error('Run code error:', error);
    res.status(500).json({
      success: false,
      message: 'Error running code',
      error: error.message
    });
  }
};