import { useState, useEffect, useRef } from 'react';
import './AISandbox.css';

// ── MOCK DATABASES ──
const STUDENTS = [
  { name: 'Adhira Sen', grade: 'Grade 10-A', math: 92, science: 88, english: 95 },
  { name: 'Kabir Mehta', grade: 'Grade 10-B', math: 64, science: 72, english: 68 },
  { name: 'Riya Sharma', grade: 'Grade 10-A', math: 78, science: 94, english: 82 }
];

const EXAMS_DB = {
  Math: {
    Algebra: {
      Easy: `### SECTION A: MULTIPLE CHOICE (5 Marks)
1. What is the value of x if 2x + 5 = 15?
   a) 5  b) 10  c) 15  d) 20
2. Simplify: 3(a + 2b) - 2(a - b).
   a) a + 4b  b) a + 8b  c) 5a + 4b  d) a + 6b

### SECTION B: SHORT ANSWER (10 Marks)
3. Solve the quadratic equation: x² - 5x + 6 = 0.
4. If the sum of three consecutive integers is 72, find the integers.

### SECTION C: DETAILED EXPLANATION (10 Marks)
5. Explain the steps of solving a system of linear equations using the elimination method. Provide a detailed proof with y = 2x and 3x + y = 10.`,
      Hard: `### SECTION A: ADVANCED FORMULAS (5 Marks)
1. If log(x) + log(x-3) = 1, find the value of x.
   a) 5  b) 2  c) -2  d) 10
2. Express the roots of ax² + bx + c = 0 in terms of determinants.

### SECTION B: INTERMEDIATE PROBLEMS (10 Marks)
3. Solve: 3^(2x+1) - 10 * 3^x + 3 = 0.
4. Prove that the sum of the squares of the diagonals of a parallelogram is equal to the sum of the squares of its sides.

### SECTION C: RIGOROUS PROOF (10 Marks)
5. Derive the quadratic formula using the completing the square method. Detail every mathematical axiom applied in each line.`
    }
  },
  Chemistry: {
    Organic: {
      Medium: `### SECTION A: NOMENCLATURE (5 Marks)
1. What is the IUPAC name for CH3-CH2-CH(OH)-CH3?
   a) Butan-1-ol  b) Butan-2-ol  c) Propan-2-ol  d) Propanoic acid
2. Which functional group is present in aldehydes?
   a) -OH  b) -CHO  c) -COOH  d) -CO-

### SECTION B: CHEMICAL REACTIONS (10 Marks)
3. Write the chemical equation for the combustion of ethanol.
4. Explain what happens during the esterification reaction between acetic acid and ethanol.

### SECTION C: REACTION MECHANISMS (10 Marks)
5. Describe the Sn1 and Sn2 reaction mechanisms. Outline key differences regarding stereochemistry, solvent effects, and rate laws.`
    }
  }
};

const CHAT_PROMPTS = [
  {
    tag: 'Vacation Email',
    prompt: 'Draft an announcement email for parents regarding summer vacations.',
    response: `Subject: Upcoming Summer Vacation Announcement ☀️

Dear Parents & Guardians,

Please be informed that EduNexon Academy will remain closed for the annual Summer Vacation starting from Monday, June 22, 2026, to Friday, July 31, 2026. 

Key details:
- **Classes Resume:** Monday, August 3, 2026.
- **Summer Assignments:** Homework modules have been uploaded to the Student Portal. Please check the LMS 'Holiday Homework' tab.
- **Administrative Office:** Will operate on reduced hours (9:00 AM - 1:00 PM on weekdays).

We wish our students a restful, safe, and productive summer!

Warm regards,
Academic Administration Office
EduNexon Academy`
  },
  {
    tag: 'Class Performance',
    prompt: 'Calculate the average performance score of Class 10 science subjects.',
    response: `### 📊 Class 10 Science - Academic Analytics Report

Based on the latest term exams, here is the performance breakdown for Class 10 Science (Biology, Chemistry, Physics):

- **Class Size:** 64 Students
- **Average Biology Score:** 84.2%
- **Average Chemistry Score:** 78.6%
- **Average Physics Score:** 72.8%
- **Combined Science Average:** **78.5%**

**AI Operational Diagnostics:**
1. *Strengths:* Exceptional conceptual understanding in Genetics (Biology) and Carbon Compounds (Chemistry).
2. *Improvement Area:* Physics numerical questions (Kinematics) showed a 15% drop compared to theory questions.
3. *Recommendation:* Administer two remedial numerical quizzes on the LMS this week.`
  },
  {
    tag: 'Sports Schedule',
    prompt: 'Generate a schedule template for annual sports week.',
    response: `### 🏆 Annual Sports Week Schedule Template

Here is a 3-day schedule framework generated for your upcoming sports meet:

#### Day 1: October 12, 2026 - Athletics & Inaugural
- **08:30 AM:** Opening Ceremony & March Past
- **09:30 AM:** 100m & 200m Track Heats (Boys/Girls)
- **11:30 AM:** Shot Put & Long Jump Finals
- **02:00 PM:** Inter-House Tug-of-War Prelims

#### Day 2: October 13, 2026 - Team Sports
- **09:00 AM:** Football Finals (Senior Division)
- **11:00 AM:** Basketball Finals (Junior Division)
- **02:00 PM:** Badminton & Table Tennis Singles

#### Day 3: October 14, 2026 - Closing & Relays
- **09:00 AM:** 4x100m Relay Finals (Mixed)
- **11:00 AM:** Exhibition Cricket Match (Staff vs. Students)
- **02:00 PM:** Award Ceremony & Closing Remarks`
  }
];

export default function AISandbox() {
  const [activeTab, setActiveTab] = useState('report'); // 'report' | 'exam' | 'chat'
  
  // ── 1. REPORT GENERATOR STATE ──
  const [selectedStudent, setSelectedStudent] = useState(0);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportOutput, setReportOutput] = useState(null);
  const [reportProgress, setReportProgress] = useState(0);
  const [reportStatusText, setReportStatusText] = useState('');

  // ── 2. EXAM BUILDER STATE ──
  const [examSubject, setExamSubject] = useState('Math');
  const [examTopic, setExamTopic] = useState('Algebra');
  const [examDiff, setExamDiff] = useState('Easy');
  const [examLoading, setExamLoading] = useState(false);
  const [examOutput, setExamOutput] = useState('');

  // ── 3. CHATBOT STATE ──
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello Administrator. I am the EduNexon AI Operational Assistant. Choose a command or prompt me to draft memos, query student database logs, or create schedules.' }
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatLoading]);

  // ── 1. TRIGGER REPORT ANALYSIS ──
  const handleGenerateReport = () => {
    setReportLoading(true);
    setReportOutput(null);
    setReportProgress(0);
    setReportStatusText('Initializing student database query...');

    const student = STUDENTS[selectedStudent];
    const steps = [
      { p: 25, t: 'Fetching term grades & attendance history...' },
      { p: 50, t: 'Evaluating qualitative subject matrices...' },
      { p: 75, t: 'Applying deep diagnostic performance modules...' },
      { p: 100, t: 'Compiling final executive analytics sheet...' }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setReportProgress(step.p);
        setReportStatusText(step.t);
        
        if (index === steps.length - 1) {
          setTimeout(() => {
            setReportLoading(false);
            setReportOutput({
              student: student.name,
              grade: student.grade,
              average: Math.round((student.math + student.science + student.english) / 3),
              analysis: `### 🤖 AI Cognitive Report Card Diagnostics

**Academic Summary for ${student.name}:**
${student.name} is performing at an **Executive Average of ${Math.round((student.math + student.science + student.english) / 3)}%**.

**Subject Breakdown:**
- **Mathematics:** ${student.math}% (${student.math >= 90 ? 'Exceptional Mastery' : student.math >= 75 ? 'Competent Understanding' : 'Requires Reinforcement'})
- **Natural Sciences:** ${student.science}% (${student.science >= 90 ? 'Exceptional Mastery' : student.science >= 75 ? 'Competent Understanding' : 'Requires Reinforcement'})
- **English Language:** ${student.english}% (${student.english >= 90 ? 'Exceptional Mastery' : student.english >= 75 ? 'Competent Understanding' : 'Requires Reinforcement'})

**Diagnostic Review:**
${student.math < 70 
  ? `- ⚠️ **Mathematics Focus Required:** Conceptual gaps identified in calculus and quadratic graphs. Recommend enrolling in the LMS "Math Foundations" remediation track.` 
  : `- 📈 **Analytical Strengths:** Demonstrates strong quantitative logic. Excellent velocity and precision in mathematics assessments.`
}
${student.english >= 90 
  ? `- 📝 **Advanced Communications:** Outstanding verbal composition and textual synthesis. Recommend mentoring peers in writing groups.`
  : `- ✍️ **Verbal Composition:** Competent vocabulary; however, focus is needed on thesis structure and essay lengths.`
}

**Action Plan:**
1. Allocate 2 hours of structured self-paced training in ${student.math < 75 ? 'Mathematics' : 'Science'} modules on the EduNexon portal.
2. Schedule a 1-on-1 advisor review session via the scheduling dashboard.`
            });
          }, 800);
        }
      }, (index + 1) * 800);
    });
  };

  // ── 2. TRIGGER EXAM GENERATION ──
  const handleGenerateExam = () => {
    setExamLoading(true);
    setExamOutput('');

    setTimeout(() => {
      setExamLoading(false);
      // Fetch from DB or fallback
      const match = EXAMS_DB[examSubject]?.[examTopic]?.[examDiff];
      if (match) {
        setExamOutput(match);
      } else {
        setExamOutput(`### 📝 MOCK EXAM: ${examSubject.toUpperCase()} (${examTopic.toUpperCase()} - ${examDiff.toUpperCase()})
Generate standard assessment parameters:

### SECTION A: MULTIPLE CHOICE (5 Marks)
1. Sample Question regarding ${examTopic}?
   a) Answer Option A  b) Option B  c) Option C  d) Option D

### SECTION B: SHORT QUESTIONS (10 Marks)
2. Explain the basic concepts of ${examTopic} in the context of ${examSubject}.

### SECTION C: DETAILED EXPLANATION (10 Marks)
3. Detail the real-world applications of ${examTopic}. Describe at least two distinct scenarios.`);
      }
    }, 1500);
  };

  // ── 3. TRIGGER CHATBOT CONVO ──
  const handleSendPrompt = (promptObj) => {
    if (chatLoading) return;

    // Add User Message
    setChatMessages((prev) => [...prev, { sender: 'user', text: promptObj.prompt }]);
    setChatLoading(true);

    setTimeout(() => {
      setChatLoading(false);
      // Add AI Response
      setChatMessages((prev) => [...prev, { sender: 'ai', text: promptObj.response }]);
    }, 1800);
  };

  return (
    <div className="sandbox-page">
      {/* Page Header */}
      <header className="sandbox-header">
        <div className="sandbox-header__glow" aria-hidden="true" />
        <div className="section-inner sandbox-header__inner">
          <span className="eyebrow">COGNITIVE SANDBOX</span>
          <h1 className="sandbox-header__title">
            Interactive AI Workspace
          </h1>
          <p className="sandbox-header__desc">
            Test drive EduNexon's core AI algorithms. Interact with our grading engines, examination builders, and chatbot handlers.
          </p>
        </div>
      </header>

      {/* Main Sandbox Section */}
      <section className="sandbox-content">
        <div className="section-inner sandbox-content__inner">
          
          {/* Navigation Tabs */}
          <div className="sandbox-tabs" role="tablist">
            <button
              className={`sandbox-tab ${activeTab === 'report' ? 'active' : ''}`}
              onClick={() => setActiveTab('report')}
              role="tab"
              aria-selected={activeTab === 'report'}
            >
              <span className="sandbox-tab__icon">🤖</span>
              <span className="sandbox-tab__text">AI Report Diagnostics</span>
            </button>
            <button
              className={`sandbox-tab ${activeTab === 'exam' ? 'active' : ''}`}
              onClick={() => setActiveTab('exam')}
              role="tab"
              aria-selected={activeTab === 'exam'}
            >
              <span className="sandbox-tab__icon">📝</span>
              <span className="sandbox-tab__text">AI Exam Builder</span>
            </button>
            <button
              className={`sandbox-tab ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
              role="tab"
              aria-selected={activeTab === 'chat'}
            >
              <span className="sandbox-tab__icon">💬</span>
              <span className="sandbox-tab__text">Admin AI Copilot</span>
            </button>
          </div>

          {/* Interactive Workspace Panel */}
          <div className="sandbox-panel">
            
            {/* ── TAB 1: REPORT GENERATOR ── */}
            {activeTab === 'report' && (
              <div className="sandbox-panel__item">
                <div className="sandbox-grid">
                  {/* Left Form */}
                  <div className="sandbox-form">
                    <h3 className="sandbox-panel__title">Select Student Log</h3>
                    <p className="sandbox-panel__subtitle">Select a student profile from the database registry to analyze.</p>
                    
                    <div className="sandbox-field">
                      <label htmlFor="student-select">Active Student</label>
                      <select 
                        id="student-select"
                        value={selectedStudent} 
                        onChange={(e) => setSelectedStudent(Number(e.target.value))}
                        disabled={reportLoading}
                      >
                        {STUDENTS.map((student, i) => (
                          <option key={i} value={i}>{student.name} ({student.grade})</option>
                        ))}
                      </select>
                    </div>

                    <div className="sandbox-student-preview">
                      <div className="student-metric-grid">
                        <div className="student-metric">
                          <span className="student-metric__num">{STUDENTS[selectedStudent].math}%</span>
                          <span className="student-metric__label">Math</span>
                        </div>
                        <div className="student-metric">
                          <span className="student-metric__num">{STUDENTS[selectedStudent].science}%</span>
                          <span className="student-metric__label">Science</span>
                        </div>
                        <div className="student-metric">
                          <span className="student-metric__num">{STUDENTS[selectedStudent].english}%</span>
                          <span className="student-metric__label">English</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      className="btn-primary w-full justify-center"
                      onClick={handleGenerateReport}
                      disabled={reportLoading}
                    >
                      {reportLoading ? 'Processing Metrics...' : 'Generate AI Diagnostics'}
                    </button>
                  </div>

                  {/* Right Display Output */}
                  <div className="sandbox-output">
                    {reportLoading && (
                      <div className="sandbox-loader">
                        <div className="progress-bar-container">
                          <div className="progress-bar-fill" style={{ width: `${reportProgress}%` }} />
                        </div>
                        <div className="loader-status-text">{reportStatusText}</div>
                      </div>
                    )}

                    {!reportLoading && !reportOutput && (
                      <div className="sandbox-empty">
                        <div className="sandbox-empty__icon">🤖</div>
                        <p>Configure student parameters and click "Generate AI Diagnostics" to simulate cognitive card reviews.</p>
                      </div>
                    )}

                    {!reportLoading && reportOutput && (
                      <div className="report-results">
                        <div className="report-results__header">
                          <div>
                            <h4 className="report-results__student">{reportOutput.student}</h4>
                            <span className="report-results__grade">{reportOutput.grade}</span>
                          </div>
                          <div className="report-results__average">
                            <span className="avg-num">{reportOutput.average}%</span>
                            <span className="avg-lbl">Avg Score</span>
                          </div>
                        </div>
                        <div className="report-results__content">
                          <pre>{reportOutput.analysis}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 2: EXAM BUILDER ── */}
            {activeTab === 'exam' && (
              <div className="sandbox-panel__item">
                <div className="sandbox-grid">
                  {/* Left Form */}
                  <div className="sandbox-form">
                    <h3 className="sandbox-panel__title">Exam Configuration</h3>
                    <p className="sandbox-panel__subtitle">Establish subject bounds and complexity scores for the exam paper.</p>
                    
                    <div className="sandbox-field">
                      <label htmlFor="subject-select">Subject</label>
                      <select 
                        id="subject-select"
                        value={examSubject} 
                        onChange={(e) => {
                          setExamSubject(e.target.value);
                          if (e.target.value === 'Chemistry') setExamTopic('Organic');
                          else setExamTopic('Algebra');
                        }}
                        disabled={examLoading}
                      >
                        <option value="Math">Mathematics</option>
                        <option value="Chemistry">Chemistry</option>
                      </select>
                    </div>

                    <div className="sandbox-field">
                      <label htmlFor="topic-select">Topic</label>
                      <select 
                        id="topic-select"
                        value={examTopic}
                        onChange={(e) => setExamTopic(e.target.value)}
                        disabled={examLoading}
                      >
                        {examSubject === 'Math' ? (
                          <>
                            <option value="Algebra">Algebra & Quadratics</option>
                            <option value="Trigonometry">Trigonometry & Ratios</option>
                          </>
                        ) : (
                          <>
                            <option value="Organic">Organic Carbon Chains</option>
                            <option value="Inorganic">Inorganic Periodic Trends</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="sandbox-field">
                      <label htmlFor="diff-select">Difficulty Tier</label>
                      <select 
                        id="diff-select"
                        value={examDiff}
                        onChange={(e) => setExamDiff(e.target.value)}
                        disabled={examLoading}
                      >
                        <option value="Easy">Easy (Grade 9-10 Foundations)</option>
                        <option value="Medium">Medium (Grade 10 Standard)</option>
                        <option value="Hard">Hard (Grade 11 College Prep)</option>
                      </select>
                    </div>

                    <button 
                      className="btn-primary w-full justify-center"
                      onClick={handleGenerateExam}
                      disabled={examLoading}
                    >
                      {examLoading ? 'Assembling Paper...' : 'Compile Exam Paper'}
                    </button>
                  </div>

                  {/* Right Display Output */}
                  <div className="sandbox-output">
                    {examLoading && (
                      <div className="sandbox-loader">
                        <div className="spinner" />
                        <div className="loader-status-text">Drafting structural syllabus questions...</div>
                      </div>
                    )}

                    {!examLoading && !examOutput && (
                      <div className="sandbox-empty">
                        <div className="sandbox-empty__icon">📝</div>
                        <p>Configure parameters on the left and click "Compile Exam Paper" to review the generated questions.</p>
                      </div>
                    )}

                    {!examLoading && examOutput && (
                      <div className="exam-results">
                        <div className="exam-results__title-bar">
                          <span>📄 Compiled Exam Sheet</span>
                          <button 
                            className="copy-btn"
                            onClick={() => {
                              navigator.clipboard.writeText(examOutput);
                              alert('Exam Paper copied to clipboard!');
                            }}
                          >
                            Copy Paper
                          </button>
                        </div>
                        <div className="exam-results__content">
                          <pre>{examOutput}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 3: ADMIN COPILOT ── */}
            {activeTab === 'chat' && (
              <div className="sandbox-panel__item">
                <div className="chat-container">
                  
                  {/* Messages Box */}
                  <div className="chat-messages">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`chat-bubble ${msg.sender}`}>
                        <div className="chat-bubble__avatar">
                          {msg.sender === 'ai' ? '🤖' : '👤'}
                        </div>
                        <div className="chat-bubble__content">
                          <pre>{msg.text}</pre>
                        </div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="chat-bubble ai">
                        <div className="chat-bubble__avatar">🤖</div>
                        <div className="chat-bubble__content">
                          <div className="typing-dots">
                            <span />
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Suggestion Prompts */}
                  <div className="chat-suggestions">
                    <span className="chat-suggestions__label">Quick Commands:</span>
                    <div className="chat-suggestions__list">
                      {CHAT_PROMPTS.map((p, i) => (
                        <button
                          key={i}
                          className="chat-suggestion-btn"
                          onClick={() => handleSendPrompt(p)}
                          disabled={chatLoading}
                        >
                          {p.tag}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>
      </section>
    </div>
  );
}
