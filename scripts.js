
const userId = localStorage.getItem('userId');
const userName = localStorage.getItem('userName');
let selectedSubject = localStorage.getItem('selectedSubject') || 'dbms';

if(localStorage.getItem('examCompleted') === 'true') {
    window.location.href = 'result.html';
}

if(!userId || !userName) {
    window.location.href = 'login.html';
}


localStorage.setItem('examInProgress', 'true');


window.addEventListener('beforeunload', function(e) {
    if(localStorage.getItem('examInProgress') === 'true' && localStorage.getItem('examCompleted') !== 'true') {
        e.preventDefault();
        e.returnValue = '⚠️ You have an ongoing exam! Leaving will NOT save your progress. Are you sure?';
        return e.returnValue;
    }
});


window.addEventListener('load', function() {
    if(localStorage.getItem('examInProgress') === 'true' && performance.navigation.type === 1) {
        // Page was reloaded
        alert('⚠️ Page reload detected! Your exam continues from where you left.');
    }
});


const questionBank = {
    dbms: [
        {
            question: "What does DBMS stand for?",
            options: ["Database Management System", "Digital Base Management System", "Data Business Management System", "Database Modeling System"],
            correct: 0
        },
        {
            question: "Which is a type of database model?",
            options: ["Linear Model", "Relational Model", "Circular Model", "Tree Model"],
            correct: 1
        },
        {
            question: "What is SQL?",
            options: ["Simple Query Language", "Structured Query Language", "Standard Query Language", "System Query Language"],
            correct: 1
        },
        {
            question: "What is a primary key?",
            options: ["Foreign key reference", "Unique identifier for a record", "Index key", "Secondary key"],
            correct: 1
        },
        {
            question: "What is normalization?",
            options: ["Making data bigger", "Organizing data to reduce redundancy", "Encrypting data", "Backing up data"],
            correct: 1
        },
        {
            question: "Which is a DDL command?",
            options: ["SELECT", "INSERT", "CREATE", "UPDATE"],
            correct: 2
        },
        {
            question: "What is a foreign key?",
            options: ["A key from another country", "A field that links to primary key of another table", "A duplicate key", "A temporary key"],
            correct: 1
        },
        {
            question: "What does ACID stand for in DBMS?",
            options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Consistency, Isolation, Durability", "Atomicity, Connection, Isolation, Data", "Atomicity, Consistency, Integration, Durability"],
            correct: 0
        },
        {
            question: "Which command is used to remove a table?",
            options: ["DELETE", "REMOVE", "DROP", "ERASE"],
            correct: 2
        },
        {
            question: "What is a transaction in DBMS?",
            options: ["A single query", "A group of operations performed as a single unit", "A database backup", "A user login"],
            correct: 1
        },
        {
            question: "What is indexing in DBMS?",
            options: ["Creating table of contents", "A data structure to speed up data retrieval", "Sorting data", "Grouping data"],
            correct: 1
        },
        {
            question: "Which is a DML command?",
            options: ["CREATE", "ALTER", "INSERT", "DROP"],
            correct: 2
        },
        {
            question: "What is a view in DBMS?",
            options: ["A physical table", "A virtual table", "A backup", "An index"],
            correct: 1
        },
        {
            question: "What is data redundancy?",
            options: ["Unique data", "Duplication of data", "Secure data", "Encrypted data"],
            correct: 1
        },
        {
            question: "What is ER Diagram?",
            options: ["Error Report Diagram", "Entity-Relationship Diagram", "Extended Reality Diagram", "Enhanced Relational Diagram"],
            correct: 1
        }
    ],
    python: [
        {
            question: "Who developed Python?",
            options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"],
            correct: 2
        },
        {
            question: "What is the file extension of Python files?",
            options: [".py", ".python", ".pt", ".pyt"],
            correct: 0
        },
        {
            question: "Which data type is used for text in Python?",
            options: ["Integer", "String", "Float", "Boolean"],
            correct: 1
        },
        {
            question: "How do you create a list in Python?",
            options: ["[]", "{}", "()", "<>"],
            correct: 0
        },
        {
            question: "What is the output of print(2**3)?",
            options: ["6", "8", "5", "9"],
            correct: 1
        },
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "define", "func"],
            correct: 1
        },
        {
            question: "What method is used to add an item to a list?",
            options: ["add()", "insert()", "append()", "push()"],
            correct: 2
        },
        {
            question: "What is a tuple in Python?",
            options: ["Mutable sequence", "Immutable sequence", "A loop", "A function"],
            correct: 1
        },
        {
            question: "Which operator is used for exponent in Python?",
            options: ["^", "**", "*", "//"],
            correct: 1
        },
        {
            question: "What does len() function do?",
            options: ["Converts to lowercase", "Returns length of object", "Creates a list", "Sorts items"],
            correct: 1
        },
        {
            question: "How do you start a comment in Python?",
            options: ["//", "#", "/*", "<!--"],
            correct: 1
        },
        {
            question: "What is the output of type(5.0)?",
            options: ["int", "float", "str", "bool"],
            correct: 1
        },
        {
            question: "Which loop is used when we know the number of iterations?",
            options: ["while", "for", "do-while", "repeat"],
            correct: 1
        },
        {
            question: "What does range(5) generate?",
            options: ["1 to 5", "0 to 4", "0 to 5", "1 to 4"],
            correct: 1
        },
        {
            question: "What is a dictionary in Python?",
            options: ["Ordered collection", "Key-value pair collection", "Sorted list", "Set of numbers"],
            correct: 1
        }
    ],
    java: [
        {
            question: "Who developed Java?",
            options: ["Microsoft", "Sun Microsystems", "Apple", "Google"],
            correct: 1
        },
        {
            question: "What is JVM?",
            options: ["Java Visual Machine", "Java Virtual Machine", "Java Variable Method", "Java Vector Module"],
            correct: 1
        },
        {
            question: "Which keyword is used to create a class in Java?",
            options: ["Class", "class", "struct", "object"],
            correct: 1
        },
        {
            question: "What is the default value of boolean variable?",
            options: ["true", "false", "null", "0"],
            correct: 1
        },
        {
            question: "Which collection allows duplicate elements?",
            options: ["Set", "List", "Map", "Queue"],
            correct: 1
        },
        {
            question: "What is inheritance in Java?",
            options: ["Copying code", "Acquiring properties of parent class", "Creating objects", "Deleting classes"],
            correct: 1
        },
        {
            question: "Which method is called when object is created?",
            options: ["main()", "constructor", "destructor", "init()"],
            correct: 1
        },
        {
            question: "What does 'static' keyword mean?",
            options: ["Dynamic", "Belongs to class not instance", "Private", "Abstract"],
            correct: 1
        },
        {
            question: "Which package is imported by default in Java?",
            options: ["java.util", "java.lang", "java.io", "java.net"],
            correct: 1
        },
        {
            question: "What is method overloading?",
            options: ["Same method name, different parameters", "Different class, same method", "Changing method at runtime", "Deleting method"],
            correct: 0
        },
        {
            question: "What is an interface in Java?",
            options: ["A class", "A blueprint of a class", "Abstract type with method signatures", "A package"],
            correct: 2
        },
        {
            question: "What is exception handling?",
            options: ["Ignoring errors", "Managing runtime errors gracefully", "Creating errors", "Removing errors"],
            correct: 1
        },
        {
            question: "Which keyword is used for inheritance?",
            options: ["implements", "extends", "inherits", "super"],
            correct: 1
        },
        {
            question: "What is an Array in Java?",
            options: ["Dynamic collection", "Fixed-size collection of same type elements", "Variable collection", "Database"],
            correct: 1
        },
        {
            question: "What is polymorphism?",
            options: ["Many forms", "Single form", "No form", "Static form"],
            correct: 0
        }
    ]
};


let currentQuestionIndex = 0;
let questions = questionBank[selectedSubject];

let allAnswers = {
    dbms: JSON.parse(localStorage.getItem('answers_dbms')) || new Array(15).fill(null),
    python: JSON.parse(localStorage.getItem('answers_python')) || new Array(15).fill(null),
    java: JSON.parse(localStorage.getItem('answers_java')) || new Array(15).fill(null)
};

let answers = allAnswers[selectedSubject];
let timerInterval;
let timeRemaining = 1800;


function initExam() {
    const subjectNames = { dbms: '🗄️ DBMS', python: '🐍 Python', java: '☕ Java' };
    document.getElementById('subjectTitle').textContent = subjectNames[selectedSubject] + ' Exam';
    
    document.querySelectorAll('.subject-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`tab-${selectedSubject}`).classList.add('active');
    
    updateSubjectStatus();
    questions = questionBank[selectedSubject];
    answers = allAnswers[selectedSubject];
    
    generatePalette();
    displayQuestion();
}

function updateSubjectStatus() {
    ['dbms', 'python', 'java'].forEach(subject => {
        const tab = document.getElementById(`tab-${subject}`);
        const subjectAnswers = allAnswers[subject];
        const allAnswered = subjectAnswers.every(a => a !== null);
        
        if(allAnswered) {
            tab.classList.add('completed');
        } else {
            tab.classList.remove('completed');
        }
    });
}

function switchSubject(subject) {
    saveCurrentSelection();
    selectedSubject = subject;
    localStorage.setItem('selectedSubject', subject);
    questions = questionBank[subject];
    answers = allAnswers[subject];
    currentQuestionIndex = 0;
    initExam();
}


function generatePalette() {
    const paletteGrid = document.getElementById('paletteGrid');
    paletteGrid.innerHTML = '';
    
    for(let i = 0; i < 15; i++) {
        const numberDiv = document.createElement('div');
        numberDiv.className = 'palette-number';
        numberDiv.textContent = i + 1;
        numberDiv.onclick = () => jumpToQuestion(i);
        
        if(i === currentQuestionIndex) {
            numberDiv.classList.add('current');
        }
        if(answers[i] !== null) {
            numberDiv.classList.add('answered');
        }
        
        paletteGrid.appendChild(numberDiv);
    }
}

function jumpToQuestion(index) {
    saveCurrentSelection();
    currentQuestionIndex = index;
    displayQuestion();
    generatePalette();
}


function displayQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('questionText').textContent = `Q${currentQuestionIndex + 1}: ${question.question}`;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if(answers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <input type="radio" name="option" value="${index}" id="option${index}" 
                   ${answers[currentQuestionIndex] === index ? 'checked' : ''}>
            <label for="option${index}">${String.fromCharCode(65 + index)}. ${option}</label>
        `;
        
        optionDiv.onclick = function() {
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
            document.getElementById(`option${index}`).checked = true;
            answers[currentQuestionIndex] = index;
            allAnswers[selectedSubject] = answers;
            saveAnswersToStorage();
            generatePalette();
            updateSubjectStatus();
        };
        
        optionsContainer.appendChild(optionDiv);
    });
    
    updateButtons();
    generatePalette();
}

function saveAnswersToStorage() {
    localStorage.setItem('answers_dbms', JSON.stringify(allAnswers.dbms));
    localStorage.setItem('answers_python', JSON.stringify(allAnswers.python));
    localStorage.setItem('answers_java', JSON.stringify(allAnswers.java));
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if(currentQuestionIndex === 0) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    if(currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'none';
    } else {
        nextBtn.style.display = 'block';
    }
}

function previousQuestion() {
    if(currentQuestionIndex > 0) {
        saveCurrentSelection();
        currentQuestionIndex--;
        displayQuestion();
    }
}

function nextQuestion() {
    if(currentQuestionIndex < questions.length - 1) {
        saveCurrentSelection();
        currentQuestionIndex++;
        displayQuestion();
    }
}

function saveCurrentSelection() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if(selectedOption) {
        answers[currentQuestionIndex] = parseInt(selectedOption.value);
        allAnswers[selectedSubject] = answers;
        saveAnswersToStorage();
    }
}


function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if(timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('⏰ Time is up! Your exam will be submitted automatically.');
            performSubmit();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timer').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}


function calculateSubjectScore(subject) {
    const subjectQuestions = questionBank[subject];
    const subjectAnswers = allAnswers[subject];
    
    let correct = 0;
    subjectAnswers.forEach((answer, index) => {
        if(answer === subjectQuestions[index].correct) {
            correct++;
        }
    });
    
    return {
        subject: subject,
        total: 15,
        correct: correct,
        wrong: 15 - correct,
        percentage: ((correct / 15) * 100).toFixed(2),
        answers: subjectAnswers
    };
}


function showSubmitConfirmation() {
    saveCurrentSelection();
    
    // Count unanswered questions
    const unansweredDbms = allAnswers.dbms.filter(a => a === null).length;
    const unansweredPython = allAnswers.python.filter(a => a === null).length;
    const unansweredJava = allAnswers.java.filter(a => a === null).length;
    const totalUnanswered = unansweredDbms + unansweredPython + unansweredJava;
    
    const warningSpan = document.getElementById('unansweredWarning');
    if(totalUnanswered > 0) {
        warningSpan.innerHTML = `
            ⚠️ You have <strong>${totalUnanswered}</strong> unanswered questions!
            <br>DBMS: ${unansweredDbms} | Python: ${unansweredPython} | Java: ${unansweredJava}
        `;
    } else {
        warningSpan.innerHTML = '✅ All questions answered! Good luck!';
    }
    
    document.getElementById('submitModal').classList.add('active');
}

function closeSubmitModal() {
    document.getElementById('submitModal').classList.remove('active');
}

async function confirmSubmit() {
    closeSubmitModal();
    await performSubmit();
}


async function performSubmit() {
    saveCurrentSelection();
    
   
    const results = {
        dbms: calculateSubjectScore('dbms'),
        python: calculateSubjectScore('python'),
        java: calculateSubjectScore('java')
    };
    
    const overallTotal = 45;
    const overallCorrect = results.dbms.correct + results.python.correct + results.java.correct;
    const overallWrong = overallTotal - overallCorrect;
    const overallPercentage = ((overallCorrect / overallTotal) * 100).toFixed(2);
    
 
    clearInterval(timerInterval);
    

    localStorage.setItem('examCompleted', 'true');
    localStorage.setItem('examInProgress', 'false');
    
   
    const finalResult = {
        userName: userName,
        userId: userId,
        results: results,
        overall: {
            totalQuestions: overallTotal,
            correct: overallCorrect,
            wrong: overallWrong,
            percentage: overallPercentage
        }
    };
    
    localStorage.setItem('finalExamResult', JSON.stringify(finalResult));
    
    const subjects = ['dbms', 'python', 'java'];
    for(const subject of subjects) {
        const score = results[subject];
        try {
            await fetch('/saveResult', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: userId,
                    subject: subject,
                    score: score.correct,
                    total: score.total,
                    percentage: score.percentage
                })
            });
        } catch (error) {
            console.error(`Error saving ${subject}:`, error);
        }
    }
    
    window.location.href = 'result.html';
}


document.addEventListener('keydown', function(e) {
    if(e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const optionDiv = document.querySelectorAll('.option')[optionIndex];
        if(optionDiv) optionDiv.click();
    }
    if(e.key === 'ArrowLeft') previousQuestion();
    if(e.key === 'ArrowRight') nextQuestion();
});


initExam();
startTimer();