/*const monthlyData = [

{
id:1,

month:"Month 1",

title:"Programming Foundation",

theme:"Beginner Developer",

progress:0,


goals:[

"Learn Computer Basics",

"Understand Programming Logic",

"Learn C / Java Basics",

"Practice Problem Solving"

],


skills:[

"C Programming",

"Java Basics",

"Git & GitHub",

"VS Code"

],


weekly:[

{
week:"Week 1",
topic:"Programming Introduction",
tasks:[
"Install VS Code",
"Learn Variables",
"Data Types",
"Basic Programs"
]
},


{
week:"Week 2",
topic:"Conditional Statements",
tasks:[
"If Else",
"Switch Case",
"Logical Operators",
"Practice Problems"
]
},


{
week:"Week 3",
topic:"Loops",
tasks:[
"For Loop",
"While Loop",
"Pattern Programs",
"Number Problems"
]
},


{
week:"Week 4",
topic:"Mini Project",
tasks:[
"Calculator Program",
"Student Mark System",
"Upload Code Github"
]
}

],


coding:[

"Reverse a Number",

"Palindrome Check",

"Find Maximum Number",

"Factorial Program"

],


resources:[

"Java Documentation",

"W3Schools",

"HackerRank"

],


quiz:[

{
question:"Which keyword is used to create object in Java?",
answer:"new"
},

{
question:"Which data type stores integer values?",
answer:"int"
}

]


},




{
id:2,

month:"Month 2",

title:"Data Structures Basics",

theme:"Problem Solver",

progress:0,


goals:[

"Understand Arrays",

"Learn Strings",

"Practice Searching",

"Solve Coding Problems"

],


skills:[

"Arrays",

"Strings",

"Time Complexity",

"HackerRank"

],


weekly:[

{
week:"Week 1",
topic:"Arrays",
tasks:[
"Array Creation",
"Traversal",
"Insert/Delete"
]
},


{
week:"Week 2",
topic:"Strings",
tasks:[
"String Methods",
"Character Handling",
"String Problems"
]
},


{
week:"Week 3",
topic:"Searching",
tasks:[
"Linear Search",
"Binary Search",
"Practice"
]
},


{
week:"Week 4",
topic:"Coding Practice",
tasks:[
"Solve 20 Problems",
"Improve Logic"
]
}

],


coding:[

"Two Sum",

"Array Rotation",

"String Reverse",

"Anagram Check"

],


resources:[

"GeeksForGeeks",

"LeetCode",

"HackerRank"

],


quiz:[

{
question:"Which data structure stores elements sequentially?",
answer:"Array"
}

]

},




{
id:3,

month:"Month 3",

title:"Object Oriented Programming",

theme:"Java Developer",

progress:0,


goals:[

"Learn OOP Concepts",

"Create Classes",

"Understand Inheritance",

"Build Small Projects"

],


skills:[

"Class",

"Object",

"Inheritance",

"Polymorphism"

],


weekly:[

{
week:"Week 1",
topic:"OOP Introduction",
tasks:[
"Class",
"Object",
"Methods"
]
},

{
week:"Week 2",
topic:"Inheritance",
tasks:[
"Single Inheritance",
"Multiple Inheritance Concept"
]
},

{
week:"Week 3",
topic:"Polymorphism",
tasks:[
"Method Overloading",
"Method Overriding"
]
},

{
week:"Week 4",
topic:"Mini Project",
tasks:[
"Bank Application",
"Student Management System"
]
}

],


coding:[

"Create Student Class",

"Bank Account Program",

"Employee Management"

],


resources:[

"Oracle Java Docs",

"Java Tutorials"

],


quiz:[

{
question:"OOP stands for?",
answer:"Object Oriented Programming"
}

]

}

];





// Generate remaining months automatically

const extraMonths = [

"Database Management System",

"Web Development",

"Frontend Development",

"Backend Development",

"MERN Stack",

"Cloud Computing",

"System Design",

"Project Development",

"Placement Preparation"

];



extraMonths.forEach((item,index)=>{


monthlyData.push({

id:index+4,

month:`Month ${index+4}`,

title:item,

theme:"Career Growth",


progress:0,


goals:[

`Learn ${item}`,

"Complete Practice Tasks",

"Build Mini Project",

"Update Portfolio"

],


skills:[

item,

"Problem Solving",

"Communication",

"Projects"

],


weekly:[

{
week:"Week 1",
topic:item+" Basics",

tasks:[
"Learn Concepts",
"Watch Tutorials",
"Practice"
]

},


{
week:"Week 2",
topic:"Advanced Topics",

tasks:[
"Deep Learning",
"Implementation"
]

},


{
week:"Week 3",
topic:"Project",

tasks:[
"Build Feature",
"Testing"
]

},


{
week:"Week 4",
topic:"Revision",

tasks:[
"Quiz",
"Improve Skills"
]

}

],


coding:[

"Practice Problems",

"Build Project",

"Solve Interview Questions"

],


resources:[

"Official Documentation",

"YouTube",

"Online Courses"

],


quiz:[

{
question:`What is ${item}?`,
answer:"Learning Concept"
}

]


});


});*/
const monthlyData = [

{
    month:1,
    name:"January",
    title:"Programming Fundamentals",
    objectives:[
        "C Programming Basics",
        "Problem Solving",
        "VS Code",
        "Git Basics"
    ],
    planner:{
        week1:"Introduction to Programming",
        week2:"Variables & Data Types",
        week3:"Operators & Decision Making",
        week4:"Loops Practice"
    },
    assignment:"Build a Student Information Program",
    project:"Simple Calculator in C",
    assessment: [

{
q:"Who developed the C programming language?",
options:["Dennis Ritchie","James Gosling","Bjarne Stroustrup","Guido van Rossum"],
answer:"Dennis Ritchie"
},

{
q:"Which function is the starting point of a C program?",
options:["main()","start()","begin()","execute()"],
answer:"main()"
},

{
q:"Which header file is required for printf()?",
options:["stdio.h","math.h","string.h","stdlib.h"],
answer:"stdio.h"
},

{
q:"Which symbol ends a C statement?",
options:[";"," :",".",","],
answer:";"
},

{
q:"Which keyword is used to declare an integer variable?",
options:["int","char","float","double"],
answer:"int"
},

{
q:"Which data type stores decimal numbers?",
options:["float","int","char","void"],
answer:"float"
},

{
q:"Which function is used to take input?",
options:["scanf()","printf()","display()","input()"],
answer:"scanf()"
},

{
q:"Which operator is used for addition?",
options:["+","-","*","/"],
answer:"+"
},

{
q:"Which operator gives the remainder?",
options:["%","/","*","+"],
answer:"%"
},

{
q:"Which data type stores a single character?",
options:["char","int","float","double"],
answer:"char"
},

{
q:"Which keyword is used to make decisions?",
options:["if","for","while","switch"],
answer:"if"
},

{
q:"Which loop is best when the number of iterations is known?",
options:["for","while","do-while","if"],
answer:"for"
},

{
q:"Which loop executes at least once?",
options:["do-while","for","while","switch"],
answer:"do-while"
},

{
q:"Which keyword exits a loop?",
options:["break","continue","goto","return"],
answer:"break"
},

{
q:"Which keyword skips one iteration?",
options:["continue","break","return","exit"],
answer:"continue"
},

{
q:"Array index starts from?",
options:["0","1","-1","2"],
answer:"0"
},

{
q:"Which bracket is used for arrays?",
options:["[]","()","{}","<>"],
answer:"[]"
},

{
q:"Which function calculates string length?",
options:["strlen()","strcpy()","strcmp()","strcat()"],
answer:"strlen()"
},

{
q:"Which function copies one string to another?",
options:["strcpy()","strlen()","strcmp()","strcat()"],
answer:"strcpy()"
},

{
q:"Which function joins two strings?",
options:["strcat()","strcmp()","strlen()","strcpy()"],
answer:"strcat()"
},

{
q:"Full form of CPU?",
options:["Central Processing Unit","Computer Processing Unit","Central Program Unit","Computer Program Utility"],
answer:"Central Processing Unit"
},

{
q:"Full form of RAM?",
options:["Random Access Memory","Read Access Memory","Rapid Access Memory","Run Access Memory"],
answer:"Random Access Memory"
},

{
q:"Which device is used to print documents?",
options:["Printer","Scanner","Monitor","Keyboard"],
answer:"Printer"
},

{
q:"Which device is used to point on the screen?",
options:["Mouse","Keyboard","Printer","Speaker"],
answer:"Mouse"
},

{
q:"Which software is an Operating System?",
options:["Windows","MS Word","Chrome","Photoshop"],
answer:"Windows"
},

{
q:"Which key is used to delete text to the left?",
options:["Backspace","Delete","Esc","Shift"],
answer:"Backspace"
},

{
q:"Which shortcut is used to Copy?",
options:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"],
answer:"Ctrl + C"
},

{
q:"Which shortcut is used to Paste?",
options:["Ctrl + V","Ctrl + C","Ctrl + Z","Ctrl + X"],
answer:"Ctrl + V"
},

{
q:"Which shortcut is used to Save?",
options:["Ctrl + S","Ctrl + P","Ctrl + A","Ctrl + N"],
answer:"Ctrl + S"
},

{
q:"Which browser is commonly used to access websites?",
options:["Google Chrome","MS Paint","Calculator","Notepad"],
answer:"Google Chrome"
}

]
},

{
    month:2,
    name:"February",
    title:"Programming Practice",
    objectives:[
        "Functions",
        "Arrays",
        "Strings",
        "Pattern Programs"
    ],
    planner:{
        week1:"Functions",
        week2:"Arrays",
        week3:"Strings",
        week4:"Mini Project"
    },
    assignment:"Library Management Menu",
    project:"Student Result System",
    assessment:[

{
q:"Which keyword is used to define a function in C?",
options:["void","define","function","class"],
answer:"void"
},

{
q:"Which statement is used to return a value from a function?",
options:["return","break","continue","exit"],
answer:"return"
},

{
q:"Which symbol is used to call a function?",
options:["()","[]","{}","<>"],
answer:"()"
},

{
q:"A function that does not return any value uses?",
options:["void","int","float","char"],
answer:"void"
},

{
q:"Which storage class keeps a variable only inside a function?",
options:["auto","extern","static","register"],
answer:"auto"
},

{
q:"Which keyword is used to define a constant?",
options:["const","constant","final","fix"],
answer:"const"
},

{
q:"Which loop is suitable when the condition is checked first?",
options:["while","do-while","for","switch"],
answer:"while"
},

{
q:"Which statement is used to select one option from many?",
options:["switch","if","while","for"],
answer:"switch"
},

{
q:"Which keyword is used with switch?",
options:["case","then","else","when"],
answer:"case"
},

{
q:"Default block in switch executes when?",
options:["No case matches","First case","Last case","Always"],
answer:"No case matches"
},

{
q:"Which function compares two strings?",
options:["strcmp()","strcpy()","strlen()","strcat()"],
answer:"strcmp()"
},

{
q:"Which library contains string functions?",
options:["string.h","stdio.h","math.h","stdlib.h"],
answer:"string.h"
},

{
q:"Which function converts lowercase to uppercase character?",
options:["toupper()","tolower()","strlen()","strcmp()"],
answer:"toupper()"
},

{
q:"Which function converts uppercase to lowercase character?",
options:["tolower()","toupper()","strcmp()","strcpy()"],
answer:"tolower()"
},

{
q:"Which operator checks 'not equal'?",
options:["!=","==","=","<>"],
answer:"!="
},

{
q:"Which data type stores large integers?",
options:["long","char","float","void"],
answer:"long"
},

{
q:"Which memory stores variables during program execution?",
options:["RAM","ROM","Hard Disk","DVD"],
answer:"RAM"
},

{
q:"ROM stands for?",
options:["Read Only Memory","Random Only Memory","Read Open Memory","Run Only Memory"],
answer:"Read Only Memory"
},

{
q:"Which device is called the brain of a computer?",
options:["CPU","Monitor","Keyboard","Mouse"],
answer:"CPU"
},

{
q:"Which device converts soft copy into hard copy?",
options:["Printer","Scanner","Mouse","Projector"],
answer:"Printer"
},

{
q:"Which software is used to create documents?",
options:["MS Word","MS Paint","Chrome","VLC"],
answer:"MS Word"
},

{
q:"Which software is used to create spreadsheets?",
options:["MS Excel","MS Word","PowerPoint","Notepad"],
answer:"MS Excel"
},

{
q:"Which software is used to create presentations?",
options:["MS PowerPoint","MS Word","MS Excel","Paint"],
answer:"MS PowerPoint"
},

{
q:"Shortcut key for Undo?",
options:["Ctrl + Z","Ctrl + Y","Ctrl + C","Ctrl + X"],
answer:"Ctrl + Z"
},

{
q:"Shortcut key for Redo?",
options:["Ctrl + Y","Ctrl + Z","Ctrl + C","Ctrl + V"],
answer:"Ctrl + Y"
},

{
q:"Shortcut key to Select All?",
options:["Ctrl + A","Ctrl + S","Ctrl + P","Ctrl + D"],
answer:"Ctrl + A"
},

{
q:"Which browser is developed by Microsoft?",
options:["Microsoft Edge","Chrome","Firefox","Opera"],
answer:"Microsoft Edge"
},

{
q:"WWW stands for?",
options:["World Wide Web","World Web Window","Wide World Web","Web World Wide"],
answer:"World Wide Web"
},

{
q:"Which protocol is mainly used to browse websites?",
options:["HTTP","FTP","SMTP","POP3"],
answer:"HTTP"
},

{
q:"Which email symbol separates username and domain?",
options:["@","#","&","$"],
answer:"@"
}

]
},
{
    month:3,
    name:"March",
    title:"Communication Skills & Aptitude",

    objectives:[
        "English Communication",
        "Grammar Basics",
        "Logical Reasoning",
        "Quantitative Aptitude"
    ],

    planner:{
        week1:"Parts of Speech",
        week2:"Sentence Formation",
        week3:"Logical Reasoning",
        week4:"Basic Aptitude"
    },

    assignment:"Prepare a 2-minute Self Introduction.",

    project:"Create your Resume in MS Word.",

    assessment:[

{
q:"Communication means?",
options:["Exchange of information","Writing only","Reading only","Listening only"],
answer:"Exchange of information"
},

{
q:"Which is an example of verbal communication?",
options:["Speaking","Drawing","Sign Board","Traffic Signal"],
answer:"Speaking"
},

{
q:"Which is an example of non-verbal communication?",
options:["Body Language","Speech","Essay","Email"],
answer:"Body Language"
},

{
q:"Which skill is most important in communication?",
options:["Listening","Sleeping","Running","Drawing"],
answer:"Listening"
},

{
q:"Which one is a greeting?",
options:["Good Morning","Calculator","Computer","Internet"],
answer:"Good Morning"
},

{
q:"Which sentence is correct?",
options:["I am a student.","I student am.","Student I am.","Am I student."],
answer:"I am a student."
},

{
q:"Which word is a noun?",
options:["Book","Run","Quickly","Beautiful"],
answer:"Book"
},

{
q:"Which word is a verb?",
options:["Write","Pen","Table","Blue"],
answer:"Write"
},

{
q:"Which word is an adjective?",
options:["Beautiful","Run","Eat","Jump"],
answer:"Beautiful"
},

{
q:"What is the plural of 'Child'?",
options:["Children","Childs","Childes","Child"],
answer:"Children"
},

{
q:"Find the odd one out.",
options:["Apple","Mango","Car","Banana"],
answer:"Car"
},

{
q:"2 + 8 × 2 = ?",
options:["18","20","16","24"],
answer:"18"
},

{
q:"15 ÷ 3 = ?",
options:["5","3","15","8"],
answer:"5"
},

{
q:"Which number comes next? 2, 4, 6, 8, ?",
options:["10","9","11","12"],
answer:"10"
},

{
q:"Which is the largest number?",
options:["95","59","85","75"],
answer:"95"
},

{
q:"If today is Monday, tomorrow is?",
options:["Tuesday","Sunday","Wednesday","Friday"],
answer:"Tuesday"
},

{
q:"How many days are there in a week?",
options:["7","5","6","8"],
answer:"7"
},

{
q:"Which month has 28 or 29 days?",
options:["February","January","April","June"],
answer:"February"
},

{
q:"Which direction does the sun rise?",
options:["East","West","North","South"],
answer:"East"
},

{
q:"Which is the national bird of India?",
options:["Peacock","Parrot","Crow","Eagle"],
answer:"Peacock"
},

{
q:"Full form of IT?",
options:["Information Technology","Internet Technology","Indian Technology","Information Tool"],
answer:"Information Technology"
},

{
q:"Which is a search engine?",
options:["Google","Windows","Excel","Word"],
answer:"Google"
},

{
q:"Which software is used for online meetings?",
options:["Google Meet","Paint","Calculator","Notepad"],
answer:"Google Meet"
},

{
q:"Resume is used for?",
options:["Job Application","Playing Games","Watching Movies","Shopping"],
answer:"Job Application"
},

{
q:"Interview means?",
options:["Meeting with employer","Exam","Sports","Festival"],
answer:"Meeting with employer"
},

{
q:"Which quality is important in teamwork?",
options:["Cooperation","Fighting","Ignoring","Laziness"],
answer:"Cooperation"
},

{
q:"What should you do before an interview?",
options:["Prepare well","Sleep in interview","Ignore questions","Reach late"],
answer:"Prepare well"
},

{
q:"Which is a professional email address?",
options:["vinothini@gmail.com","cutegirl123@gmail.com","kingboss999@gmail.com","coolboy@gmail.com"],
answer:"vinothini@gmail.com"
},

{
q:"Which skill improves confidence?",
options:["Public Speaking","Sleeping","Gaming","Watching TV"],
answer:"Public Speaking"
},

{
q:"Which attitude helps in career growth?",
options:["Positive Attitude","Negative Thinking","Laziness","Fear"],
answer:"Positive Attitude"
}

]
},
{
    month:4,
    name:"April",
    title:"MS Word & Excel",

    objectives:[
        "MS Word",
        "Formatting",
        "Excel Basics",
        "Tables"
    ],

    planner:{
        week1:"Word Basics",
        week2:"Formatting",
        week3:"Excel Formulas",
        week4:"Charts"
    },

    assignment:"Create College Record in Excel.",

    project:"Design Resume using MS Word.",
    assessment:[

{
q:"MS Word is mainly used for?",
options:["Creating Documents","Editing Videos","Programming","Browsing Internet"],
answer:"Creating Documents"
},

{
q:"MS Excel is mainly used for?",
options:["Spreadsheets","Drawing","Video Editing","Programming"],
answer:"Spreadsheets"
},

{
q:"Which shortcut creates a new document?",
options:["Ctrl + N","Ctrl + O","Ctrl + S","Ctrl + P"],
answer:"Ctrl + N"
},

{
q:"Which shortcut opens an existing file?",
options:["Ctrl + O","Ctrl + N","Ctrl + S","Ctrl + W"],
answer:"Ctrl + O"
},

{
q:"Which shortcut saves a document?",
options:["Ctrl + S","Ctrl + C","Ctrl + V","Ctrl + X"],
answer:"Ctrl + S"
},

{
q:"Which shortcut prints a document?",
options:["Ctrl + P","Ctrl + T","Ctrl + L","Ctrl + F"],
answer:"Ctrl + P"
},

{
q:"Which shortcut makes text bold?",
options:["Ctrl + B","Ctrl + I","Ctrl + U","Ctrl + A"],
answer:"Ctrl + B"
},

{
q:"Which shortcut makes text italic?",
options:["Ctrl + I","Ctrl + B","Ctrl + U","Ctrl + P"],
answer:"Ctrl + I"
},

{
q:"Which shortcut underlines text?",
options:["Ctrl + U","Ctrl + I","Ctrl + B","Ctrl + S"],
answer:"Ctrl + U"
},

{
q:"Which tab is used to insert pictures?",
options:["Insert","Home","View","Review"],
answer:"Insert"
},

{
q:"Which tab is used to change font size?",
options:["Home","Insert","Layout","View"],
answer:"Home"
},

{
q:"Which alignment places text in the center?",
options:["Center","Left","Right","Justify"],
answer:"Center"
},

{
q:"Which option starts a new page?",
options:["Page Break","Header","Footer","Margin"],
answer:"Page Break"
},

{
q:"Header appears at the?",
options:["Top of the page","Bottom of the page","Middle","Left side"],
answer:"Top of the page"
},

{
q:"Footer appears at the?",
options:["Bottom of the page","Top of the page","Center","Right side"],
answer:"Bottom of the page"
},

{
q:"An Excel file is called?",
options:["Workbook","Document","Presentation","Folder"],
answer:"Workbook"
},

{
q:"A single page in Excel is called?",
options:["Worksheet","Workbook","Slide","Sheet File"],
answer:"Worksheet"
},

{
q:"The intersection of a row and column is called?",
options:["Cell","Box","Table","Area"],
answer:"Cell"
},

{
q:"Rows in Excel are identified by?",
options:["Numbers","Letters","Symbols","Colors"],
answer:"Numbers"
},

{
q:"Columns in Excel are identified by?",
options:["Letters","Numbers","Colors","Shapes"],
answer:"Letters"
},

{
q:"Which symbol starts a formula in Excel?",
options:["=","+","-","@"],
answer:"="
},

{
q:"Which formula adds numbers?",
options:["SUM()","AVG()","COUNT()","MAX()"],
answer:"SUM()"
},

{
q:"Which function finds the average?",
options:["AVERAGE()","SUM()","COUNT()","MIN()"],
answer:"AVERAGE()"
},

{
q:"Which function counts cells?",
options:["COUNT()","SUM()","MAX()","AVERAGE()"],
answer:"COUNT()"
},

{
q:"Which function returns the largest value?",
options:["MAX()","MIN()","SUM()","COUNT()"],
answer:"MAX()"
},

{
q:"Which function returns the smallest value?",
options:["MIN()","MAX()","SUM()","COUNT()"],
answer:"MIN()"
},

{
q:"Which chart is best for comparing values?",
options:["Bar Chart","Pie Chart","Line Chart","Area Chart"],
answer:"Bar Chart"
},

{
q:"Which chart shows percentages clearly?",
options:["Pie Chart","Bar Chart","Line Chart","Column Chart"],
answer:"Pie Chart"
},

{
q:"Which tab is used to create charts?",
options:["Insert","Home","Review","View"],
answer:"Insert"
},

{
q:"Which feature checks spelling mistakes in Word?",
options:["Spelling & Grammar","Track Changes","Find","Replace"],
answer:"Spelling & Grammar"
}

]
    
},
{
    month:5,
    name:"May",
    title:"PowerPoint & Presentation",

    objectives:[
        "PowerPoint",
        "Presentation Skills",
        "Animations",
        "Templates"
    ],

    planner:{
        week1:"Slides",
        week2:"Animations",
        week3:"Presentation",
        week4:"Mini Seminar"
    },

    assignment:"Prepare a seminar on Artificial Intelligence.",

    project:"10-slide College Presentation",
    assessment:[

{
q:"MS PowerPoint is mainly used for?",
options:["Creating Presentations","Writing Programs","Browsing Internet","Managing Database"],
answer:"Creating Presentations"
},

{
q:"A PowerPoint file is called?",
options:["Presentation","Workbook","Document","Database"],
answer:"Presentation"
},

{
q:"Each page in PowerPoint is called?",
options:["Slide","Sheet","Page","Frame"],
answer:"Slide"
},

{
q:"Which shortcut creates a new presentation?",
options:["Ctrl + N","Ctrl + O","Ctrl + P","Ctrl + S"],
answer:"Ctrl + N"
},

{
q:"Which shortcut saves a presentation?",
options:["Ctrl + S","Ctrl + C","Ctrl + X","Ctrl + V"],
answer:"Ctrl + S"
},

{
q:"Which tab is used to insert images?",
options:["Insert","Home","Design","Review"],
answer:"Insert"
},

{
q:"Which tab is used to change slide theme?",
options:["Design","Home","View","Review"],
answer:"Design"
},

{
q:"Which feature changes from one slide to another?",
options:["Transition","Animation","Layout","Format"],
answer:"Transition"
},

{
q:"Animations are applied to?",
options:["Objects","Slides","Folders","Files"],
answer:"Objects"
},

{
q:"Which key starts Slide Show from beginning?",
options:["F5","F1","F2","Esc"],
answer:"F5"
},

{
q:"Which shortcut starts Slide Show from current slide?",
options:["Shift + F5","Ctrl + F5","Alt + F5","F6"],
answer:"Shift + F5"
},

{
q:"Which key exits Slide Show?",
options:["Esc","Delete","Tab","Enter"],
answer:"Esc"
},

{
q:"Which tab is used to add a new slide?",
options:["Home","View","Review","Help"],
answer:"Home"
},

{
q:"Which option changes the arrangement of slides?",
options:["Slide Sorter","Reading View","Notes","Normal View"],
answer:"Slide Sorter"
},

{
q:"Which option is used to add speaker notes?",
options:["Notes","Comments","Review","Header"],
answer:"Notes"
},

{
q:"Which object is commonly used to explain data?",
options:["Chart","Mouse","Folder","Printer"],
answer:"Chart"
},

{
q:"Which SmartArt is used to show a process?",
options:["Process","Cycle","Matrix","Pyramid"],
answer:"Process"
},

{
q:"Which tab is used to insert charts?",
options:["Insert","Home","View","Help"],
answer:"Insert"
},

{
q:"Which file extension is used for PowerPoint presentations?",
options:[".pptx",".docx",".xlsx",".pdf"],
answer:".pptx"
},

{
q:"Which feature automatically changes slides after a time?",
options:["Slide Timing","Animation","Zoom","Comments"],
answer:"Slide Timing"
},

{
q:"Which is a good presentation practice?",
options:["Use short bullet points","Write long paragraphs","Use tiny fonts","Fill every slide with text"],
answer:"Use short bullet points"
},

{
q:"Which font size is generally easy to read in presentations?",
options:["24 or above","8","10","12"],
answer:"24 or above"
},

{
q:"Too many animations will make a presentation?",
options:["Distracting","Better","Faster","Smaller"],
answer:"Distracting"
},

{
q:"Which color combination is easiest to read?",
options:["Dark text on light background","Dark text on dark background","Light text on white background","Random colors"],
answer:"Dark text on light background"
},

{
q:"Which view allows editing of slides?",
options:["Normal View","Slide Show","Reading View","Presenter View"],
answer:"Normal View"
},

{
q:"Which key moves to the next slide during presentation?",
options:["Right Arrow","Backspace","Delete","Home"],
answer:"Right Arrow"
},

{
q:"Which key moves to the previous slide?",
options:["Left Arrow","End","Space","Insert"],
answer:"Left Arrow"
},

{
q:"What should be included on the first slide?",
options:["Title","References","Appendix","Thank You"],
answer:"Title"
},

{
q:"What should be included on the last slide?",
options:["Thank You","Index","Introduction","Objectives"],
answer:"Thank You"
},

{
q:"A good presenter should?",
options:["Maintain eye contact","Read only from screen","Speak very fast","Ignore audience"],
answer:"Maintain eye contact"
}

]
},
{
    month:6,
    name:"June",
    title:"Internet & Git Basics",

    objectives:[
        "Internet",
        "Email",
        "Git",
        "GitHub"
    ],

    planner:{
        week1:"Internet",
        week2:"Email",
        week3:"Git Commands",
        week4:"GitHub Repository"
    },

    assignment:"Create GitHub Account.",

    project:"Upload C Programs to GitHub.",

    assessment:[

{
q:"What is the Internet?",
options:["A global network of computers","A programming language","An operating system","A database"],
answer:"A global network of computers"
},

{
q:"Which software is used to browse websites?",
options:["Web Browser","Compiler","IDE","Database"],
answer:"Web Browser"
},

{
q:"Which of the following is a web browser?",
options:["Google Chrome","MS Word","Photoshop","PowerPoint"],
answer:"Google Chrome"
},

{
q:"Which search engine is most commonly used?",
options:["Google","Excel","Git","VS Code"],
answer:"Google"
},

{
q:"Which protocol is used to access websites?",
options:["HTTP","FTP","SMTP","POP3"],
answer:"HTTP"
},

{
q:"HTTPS is mainly used for?",
options:["Secure communication","Video editing","Programming","Database"],
answer:"Secure communication"
},

{
q:"Which symbol is mandatory in an email address?",
options:["@","#","$","&"],
answer:"@"
},

{
q:"Which email service is provided by Google?",
options:["Gmail","Yahoo","Outlook","Rediff"],
answer:"Gmail"
},

{
q:"CC in email stands for?",
options:["Carbon Copy","Computer Copy","Current Copy","Common Copy"],
answer:"Carbon Copy"
},

{
q:"BCC stands for?",
options:["Blind Carbon Copy","Basic Carbon Copy","Binary Copy","Backup Copy"],
answer:"Blind Carbon Copy"
},

{
q:"Which button is used to send an email?",
options:["Send","Save","Reply","Draft"],
answer:"Send"
},

{
q:"Spam emails are?",
options:["Unwanted emails","Official emails","Important emails","Personal emails"],
answer:"Unwanted emails"
},

{
q:"Git is mainly used for?",
options:["Version Control","Video Editing","Database","Operating System"],
answer:"Version Control"
},

{
q:"Git was created by?",
options:["Linus Torvalds","Dennis Ritchie","James Gosling","Guido van Rossum"],
answer:"Linus Torvalds"
},

{
q:"GitHub is?",
options:["A cloud platform for Git repositories","A browser","A compiler","A database"],
answer:"A cloud platform for Git repositories"
},

{
q:"Which command initializes a Git repository?",
options:["git init","git clone","git start","git create"],
answer:"git init"
},

{
q:"Which command checks Git status?",
options:["git status","git check","git show","git info"],
answer:"git status"
},

{
q:"Which command stages all changes?",
options:["git add .","git push","git commit","git clone"],
answer:"git add ."
},

{
q:"Which command saves changes with a message?",
options:["git commit -m","git save","git upload","git update"],
answer:"git commit -m"
},

{
q:"Which command uploads code to GitHub?",
options:["git push","git pull","git clone","git fetch"],
answer:"git push"
},

{
q:"Which command downloads a repository?",
options:["git clone","git push","git add","git commit"],
answer:"git clone"
},

{
q:"Which command downloads the latest changes from GitHub?",
options:["git pull","git push","git clone","git merge"],
answer:"git pull"
},

{
q:"A repository is?",
options:["A project folder tracked by Git","A web browser","An operating system","A compiler"],
answer:"A project folder tracked by Git"
},

{
q:"README.md file is used for?",
options:["Project documentation","Running programs","Compiling code","Database creation"],
answer:"Project documentation"
},

{
q:"Which file is used to ignore unnecessary files in Git?",
options:[".gitignore",".ignore","ignore.txt",".gitconfig"],
answer:".gitignore"
},

{
q:"Which branch is usually the default branch?",
options:["main","master","dev","feature"],
answer:"main"
},

{
q:"GitHub is mainly used by?",
options:["Developers","Doctors","Drivers","Teachers"],
answer:"Developers"
},

{
q:"Which platform helps developers collaborate online?",
options:["GitHub","MS Paint","Calculator","Notepad"],
answer:"GitHub"
},

{
q:"Why should developers use Git?",
options:["To track code changes","To edit photos","To browse websites","To create presentations"],
answer:"To track code changes"
},

{
q:"Which is a good Git practice?",
options:["Commit changes regularly","Delete the repository daily","Never use commit messages","Keep all code only on your computer"],
answer:"Commit changes regularly"
}

]
},
{
    month:7,
    name:"July",
    title:"Database Basics",

    objectives:[
        "DBMS",
        "SQL",
        "Tables",
        "Queries"
    ],

    planner:{
        week1:"Introduction to DBMS",
        week2:"Create Tables",
        week3:"Insert & Update",
        week4:"Select Queries"
    },

    assignment:"Create Student Database.",

    project:"College Student Database",

    assessment: [

{
q:"What does DBMS stand for?",
options:["Database Management System","Data Backup Management System","Digital Base Management System","Data Build Management System"],
answer:"Database Management System"
},

{
q:"A database is used to?",
options:["Store Data","Play Music","Browse Internet","Edit Photos"],
answer:"Store Data"
},

{
q:"Which software is a DBMS?",
options:["MySQL","MS Paint","Chrome","VLC"],
answer:"MySQL"
},

{
q:"Which of these is a database?",
options:["Student Records","Keyboard","Mouse","Monitor"],
answer:"Student Records"
},

{
q:"Rows in a table are called?",
options:["Records","Columns","Fields","Cells"],
answer:"Records"
},

{
q:"Columns in a table are called?",
options:["Fields","Rows","Records","Keys"],
answer:"Fields"
},

{
q:"A table contains?",
options:["Rows and Columns","Only Rows","Only Columns","Images"],
answer:"Rows and Columns"
},

{
q:"Which key uniquely identifies a record?",
options:["Primary Key","Foreign Key","Candidate Key","Alternate Key"],
answer:"Primary Key"
},

{
q:"Which key connects two tables?",
options:["Foreign Key","Primary Key","Main Key","Unique Key"],
answer:"Foreign Key"
},

{
q:"MySQL is a?",
options:["Database Software","Web Browser","Programming Language","Operating System"],
answer:"Database Software"
},

{
q:"SQL stands for?",
options:["Structured Query Language","Simple Query Language","System Query Language","Standard Question Language"],
answer:"Structured Query Language"
},

{
q:"Which SQL command displays data?",
options:["SELECT","INSERT","DELETE","UPDATE"],
answer:"SELECT"
},

{
q:"Which SQL command adds new data?",
options:["INSERT","SELECT","UPDATE","DROP"],
answer:"INSERT"
},

{
q:"Which SQL command modifies existing data?",
options:["UPDATE","INSERT","SELECT","DELETE"],
answer:"UPDATE"
},

{
q:"Which SQL command removes data?",
options:["DELETE","INSERT","SELECT","CREATE"],
answer:"DELETE"
},

{
q:"Which command creates a table?",
options:["CREATE TABLE","NEW TABLE","ADD TABLE","MAKE TABLE"],
answer:"CREATE TABLE"
},

{
q:"Which command removes a table?",
options:["DROP TABLE","DELETE TABLE","REMOVE TABLE","CLEAR TABLE"],
answer:"DROP TABLE"
},

{
q:"Which clause filters records?",
options:["WHERE","ORDER BY","GROUP BY","FROM"],
answer:"WHERE"
},

{
q:"Which clause sorts data?",
options:["ORDER BY","WHERE","SELECT","INSERT"],
answer:"ORDER BY"
},

{
q:"Which symbol ends an SQL statement?",
options:[";",".",":",","],
answer:";"
},

{
q:"Which datatype stores whole numbers?",
options:["INT","VARCHAR","DATE","CHAR"],
answer:"INT"
},

{
q:"Which datatype stores text?",
options:["VARCHAR","INT","FLOAT","DATE"],
answer:"VARCHAR"
},

{
q:"Which datatype stores decimal values?",
options:["FLOAT","INT","CHAR","BOOLEAN"],
answer:"FLOAT"
},

{
q:"Which datatype stores dates?",
options:["DATE","INT","VARCHAR","FLOAT"],
answer:"DATE"
},

{
q:"NULL means?",
options:["No Value","Zero","Blank Space","Error"],
answer:"No Value"
},

{
q:"Which command saves changes permanently?",
options:["COMMIT","ROLLBACK","SELECT","DELETE"],
answer:"COMMIT"
},

{
q:"Which command cancels uncommitted changes?",
options:["ROLLBACK","COMMIT","SAVE","SELECT"],
answer:"ROLLBACK"
},

{
q:"A database table is made up of?",
options:["Rows and Columns","Images","Programs","Folders"],
answer:"Rows and Columns"
},

{
q:"Which SQL keyword retrieves all columns?",
options:["*","ALL","SHOW","EVERY"],
answer:"*"
},

{
q:"DBMS helps in?",
options:["Managing Data Efficiently","Playing Games","Creating Videos","Browsing Internet"],
answer:"Managing Data Efficiently"
}

]
},
{
    month:8,
    name:"August",
    title:"HTML & CSS",

    objectives:[
        "HTML",
        "CSS",
        "Forms",
        "Responsive Design"
    ],

    planner:{
        week1:"HTML Tags",
        week2:"Forms",
        week3:"CSS",
        week4:"Mini Website"
    },

    assignment:"Create Personal Portfolio Page.",

    project:"Responsive College Website",

assessment:[

{
q:"What does Internet mean?",
options:["Global Network","Operating System","Database","Programming Language"],
answer:"Global Network"
},

{
q:"WWW stands for?",
options:["World Wide Web","World Web Window","Wide World Web","Web World Wide"],
answer:"World Wide Web"
},

{
q:"Which device connects a computer to the Internet?",
options:["Router","Printer","Scanner","Speaker"],
answer:"Router"
},

{
q:"Which software is used to browse websites?",
options:["Web Browser","Compiler","Database","Media Player"],
answer:"Web Browser"
},

{
q:"Which of the following is a web browser?",
options:["Google Chrome","MS Word","Paint","Excel"],
answer:"Google Chrome"
},

{
q:"What is the full form of URL?",
options:["Uniform Resource Locator","Universal Resource Link","Uniform Record Locator","Universal Record Link"],
answer:"Uniform Resource Locator"
},

{
q:"Which symbol is present in every email address?",
options:["@","#","&","%"],
answer:"@"
},

{
q:"Which service is mainly used to send emails?",
options:["Gmail","YouTube","Instagram","WhatsApp"],
answer:"Gmail"
},

{
q:"Which button is used to send an email?",
options:["Send","Save","Delete","Print"],
answer:"Send"
},

{
q:"Which folder stores received emails?",
options:["Inbox","Drafts","Trash","Spam"],
answer:"Inbox"
},

{
q:"Where are unfinished emails stored?",
options:["Drafts","Inbox","Spam","Sent"],
answer:"Drafts"
},

{
q:"Which folder stores deleted emails?",
options:["Trash","Inbox","Drafts","Sent"],
answer:"Trash"
},

{
q:"Spam emails are?",
options:["Unwanted Emails","Important Emails","Official Emails","Personal Emails"],
answer:"Unwanted Emails"
},

{
q:"Strong passwords should contain?",
options:["Letters, Numbers and Symbols","Only Numbers","Only Letters","Only Symbols"],
answer:"Letters, Numbers and Symbols"
},

{
q:"Which is an example of a strong password?",
options:["Vinoth@123","123456","password","abcd1234"],
answer:"Vinoth@123"
},

{
q:"Phishing is?",
options:["Stealing Information through Fake Websites","Fishing in Water","Programming","Database"],
answer:"Stealing Information through Fake Websites"
},

{
q:"Which software protects a computer from viruses?",
options:["Antivirus","MS Word","Chrome","Calculator"],
answer:"Antivirus"
},

{
q:"Which one is an antivirus software?",
options:["Quick Heal","Excel","PowerPoint","Notepad"],
answer:"Quick Heal"
},

{
q:"What should you do before clicking an unknown link?",
options:["Verify the Link","Click Immediately","Share It","Delete Browser"],
answer:"Verify the Link"
},

{
q:"OTP stands for?",
options:["One Time Password","Online Transfer Password","One Transfer Process","Official Test Password"],
answer:"One Time Password"
},

{
q:"Should you share your OTP with others?",
options:["No","Yes","Sometimes","Only Friends"],
answer:"No"
},

{
q:"HTTPS indicates?",
options:["Secure Website","Gaming Website","Video Website","Offline Website"],
answer:"Secure Website"
},

{
q:"Which symbol usually indicates a secure website?",
options:["Lock Icon","Star","Heart","Arrow"],
answer:"Lock Icon"
},

{
q:"Which cloud storage service is provided by Google?",
options:["Google Drive","MS Paint","VLC","Notepad"],
answer:"Google Drive"
},

{
q:"Which application is used for online meetings?",
options:["Google Meet","Paint","Calculator","WordPad"],
answer:"Google Meet"
},

{
q:"Which application is commonly used for video conferencing?",
options:["Zoom","Paint","Excel","Photos"],
answer:"Zoom"
},

{
q:"What should you do before downloading files from the Internet?",
options:["Check the Source","Download Immediately","Share First","Rename File"],
answer:"Check the Source"
},

{
q:"Cyber Security helps to?",
options:["Protect Data","Increase Screen Size","Improve Speakers","Print Documents"],
answer:"Protect Data"
},

{
q:"Which of these is personal information?",
options:["Password","Wallpaper","Theme","Font"],
answer:"Password"
},

{
q:"Why is Cyber Security important?",
options:["To Protect Personal Information","To Increase Internet Speed","To Play Games","To Watch Videos"],
answer:"To Protect Personal Information"
}

]
},
{
    month:9,
    name:"September",
    title:"JavaScript Fundamentals",

    objectives:[
        "JavaScript Basics",
        "Variables",
        "Functions",
        "DOM Manipulation"
    ],

    planner:{
        week1:"Introduction to JavaScript",
        week2:"Variables & Data Types",
        week3:"Functions & Events",
        week4:"DOM Manipulation"
    },

    assignment:"Create a Simple Calculator using JavaScript.",

    project:"Student Grade Calculator",

    assessment:[

{
q:"MS Excel is a?",
options:["Spreadsheet Software","Presentation Software","Database Software","Web Browser"],
answer:"Spreadsheet Software"
},

{
q:"Who developed MS Excel?",
options:["Microsoft","Google","Apple","Oracle"],
answer:"Microsoft"
},

{
q:"An Excel file is called?",
options:["Workbook","Worksheet","Document","Presentation"],
answer:"Workbook"
},

{
q:"A Workbook contains?",
options:["Worksheets","Documents","Slides","Folders"],
answer:"Worksheets"
},

{
q:"The intersection of a row and column is called?",
options:["Cell","Sheet","Table","Box"],
answer:"Cell"
},

{
q:"Columns in Excel are identified by?",
options:["Letters","Numbers","Symbols","Colors"],
answer:"Letters"
},

{
q:"Rows in Excel are identified by?",
options:["Numbers","Letters","Symbols","Colors"],
answer:"Numbers"
},

{
q:"The first cell in Excel is?",
options:["A1","1A","AA1","A0"],
answer:"A1"
},

{
q:"Which symbol starts a formula in Excel?",
options:["=","+","-","@"],
answer:"="
},

{
q:"Which function adds values?",
options:["SUM()","COUNT()","MAX()","MIN()"],
answer:"SUM()"
},

{
q:"Which function counts numeric cells?",
options:["COUNT()","SUM()","AVERAGE()","MAX()"],
answer:"COUNT()"
},

{
q:"Which function finds the largest value?",
options:["MAX()","MIN()","SUM()","COUNT()"],
answer:"MAX()"
},

{
q:"Which function finds the smallest value?",
options:["MIN()","MAX()","COUNT()","SUM()"],
answer:"MIN()"
},

{
q:"Which function calculates the average?",
options:["AVERAGE()","SUM()","COUNT()","MAX()"],
answer:"AVERAGE()"
},

{
q:"Which key is used to edit a cell?",
options:["F2","F1","F5","F12"],
answer:"F2"
},

{
q:"Which shortcut saves a workbook?",
options:["Ctrl + S","Ctrl + C","Ctrl + P","Ctrl + X"],
answer:"Ctrl + S"
},

{
q:"Which shortcut copies selected cells?",
options:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"],
answer:"Ctrl + C"
},

{
q:"Which shortcut pastes copied data?",
options:["Ctrl + V","Ctrl + C","Ctrl + X","Ctrl + A"],
answer:"Ctrl + V"
},

{
q:"Which shortcut cuts selected cells?",
options:["Ctrl + X","Ctrl + C","Ctrl + V","Ctrl + S"],
answer:"Ctrl + X"
},

{
q:"Which shortcut selects all cells?",
options:["Ctrl + A","Ctrl + S","Ctrl + N","Ctrl + Z"],
answer:"Ctrl + A"
},

{
q:"Which chart is best for comparing values?",
options:["Bar Chart","Pie Chart","Line Chart","Area Chart"],
answer:"Bar Chart"
},

{
q:"Which chart shows percentages?",
options:["Pie Chart","Bar Chart","Column Chart","Line Chart"],
answer:"Pie Chart"
},

{
q:"Which menu is used to insert charts?",
options:["Insert","Home","Review","View"],
answer:"Insert"
},

{
q:"Which feature arranges data in order?",
options:["Sort","Filter","Wrap Text","Merge"],
answer:"Sort"
},

{
q:"Which feature displays only selected data?",
options:["Filter","Sort","Copy","Paste"],
answer:"Filter"
},

{
q:"Which option combines multiple cells?",
options:["Merge Cells","Split Cells","Wrap Text","Insert"],
answer:"Merge Cells"
},

{
q:"Which option displays long text in multiple lines?",
options:["Wrap Text","Merge","Sort","Filter"],
answer:"Wrap Text"
},

{
q:"Which key creates a new line inside a cell?",
options:["Alt + Enter","Ctrl + Enter","Shift + Enter","Enter"],
answer:"Alt + Enter"
},

{
q:"Excel is mainly used for?",
options:["Data Calculation","Video Editing","Programming","Gaming"],
answer:"Data Calculation"
},

{
q:"MS Excel is useful for?",
options:["Managing and Analyzing Data","Watching Movies","Browsing Websites","Editing Photos"],
answer:"Managing and Analyzing Data"
}

]
},
{
    month:10,
    name:"October",
    title:"Frontend Mini Project",

    objectives:[
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design"
    ],

    planner:{
        week1:"Website Planning",
        week2:"HTML & CSS Development",
        week3:"JavaScript Features",
        week4:"Testing & Deployment"
    },

    assignment:"Design a College Homepage.",

    project:"Personal Portfolio Website",

    assessment:[

{
q:"MS PowerPoint is used to create?",
options:["Presentations","Spreadsheets","Databases","Websites"],
answer:"Presentations"
},

{
q:"Who developed MS PowerPoint?",
options:["Microsoft","Google","Apple","Oracle"],
answer:"Microsoft"
},

{
q:"A PowerPoint file is called?",
options:["Presentation","Workbook","Document","Database"],
answer:"Presentation"
},

{
q:"Which extension is used for PowerPoint files?",
options:[".pptx",".docx",".xlsx",".pdf"],
answer:".pptx"
},

{
q:"A presentation consists of?",
options:["Slides","Sheets","Pages","Cells"],
answer:"Slides"
},

{
q:"Which tab is used to add a new slide?",
options:["Home","Review","View","Help"],
answer:"Home"
},

{
q:"Which shortcut creates a new presentation?",
options:["Ctrl + N","Ctrl + O","Ctrl + S","Ctrl + P"],
answer:"Ctrl + N"
},

{
q:"Which shortcut saves a presentation?",
options:["Ctrl + S","Ctrl + C","Ctrl + V","Ctrl + X"],
answer:"Ctrl + S"
},

{
q:"Which shortcut starts the Slide Show from the beginning?",
options:["F5","F1","F2","F12"],
answer:"F5"
},

{
q:"Which key starts Slide Show from the current slide?",
options:["Shift + F5","Ctrl + F5","Alt + F5","F4"],
answer:"Shift + F5"
},

{
q:"Which tab is used to insert pictures?",
options:["Insert","Home","Review","Design"],
answer:"Insert"
},

{
q:"Which tab changes the presentation theme?",
options:["Design","Insert","View","Review"],
answer:"Design"
},

{
q:"Which feature adds movement to objects?",
options:["Animations","Comments","Zoom","Tables"],
answer:"Animations"
},

{
q:"Which feature changes one slide to another?",
options:["Transitions","Animations","Themes","Layouts"],
answer:"Transitions"
},

{
q:"Which tab is used to insert charts?",
options:["Insert","Home","Review","Slide Show"],
answer:"Insert"
},

{
q:"Which object is commonly used to display information?",
options:["Text Box","Formula","Database","Table Row"],
answer:"Text Box"
},

{
q:"Which option changes the background of slides?",
options:["Format Background","Sort","Filter","Wrap Text"],
answer:"Format Background"
},

{
q:"Which tab is used to check spelling?",
options:["Review","Insert","View","Design"],
answer:"Review"
},

{
q:"Which shortcut copies selected content?",
options:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"],
answer:"Ctrl + C"
},

{
q:"Which shortcut pastes copied content?",
options:["Ctrl + V","Ctrl + X","Ctrl + C","Ctrl + A"],
answer:"Ctrl + V"
},

{
q:"Which shortcut cuts selected content?",
options:["Ctrl + X","Ctrl + C","Ctrl + V","Ctrl + Z"],
answer:"Ctrl + X"
},

{
q:"Which shortcut selects all objects?",
options:["Ctrl + A","Ctrl + S","Ctrl + P","Ctrl + N"],
answer:"Ctrl + A"
},

{
q:"Which shortcut undoes the last action?",
options:["Ctrl + Z","Ctrl + Y","Ctrl + A","Ctrl + B"],
answer:"Ctrl + Z"
},

{
q:"Which shortcut redoes the last undone action?",
options:["Ctrl + Y","Ctrl + Z","Ctrl + X","Ctrl + V"],
answer:"Ctrl + Y"
},

{
q:"Which view is mainly used while creating slides?",
options:["Normal View","Slide Show","Reading View","Notes Page"],
answer:"Normal View"
},

{
q:"Which view displays all slides together?",
options:["Slide Sorter View","Normal View","Reading View","Outline View"],
answer:"Slide Sorter View"
},

{
q:"Which feature applies the same design to all slides?",
options:["Theme","Animation","Transition","Comment"],
answer:"Theme"
},

{
q:"What is the main purpose of PowerPoint?",
options:["Present Information","Store Database","Write Programs","Browse Internet"],
answer:"Present Information"
},

{
q:"Which multimedia element can be inserted into PowerPoint?",
options:["Audio and Video","Only Text","Only Tables","Only Formulas"],
answer:"Audio and Video"
},

{
q:"A good presentation should have?",
options:["Simple Design and Clear Content","Too Much Text","Many Unnecessary Animations","Very Small Font"],
answer:"Simple Design and Clear Content"
}

]
},
{
    month:11,
    name:"November",
    title:"Career Preparation",

    objectives:[
        "Resume Building",
        "LinkedIn Profile",
        "Interview Skills",
        "Aptitude Practice"
    ],

    planner:{
        week1:"Professional Resume",
        week2:"LinkedIn Profile",
        week3:"Interview Questions",
        week4:"Mock Interview"
    },

    assignment:"Create an ATS-Friendly Resume.",

    project:"Personal Portfolio with Resume Download",

   assessment:[

{
q:"What is the purpose of a resume?",
options:["To introduce your skills and qualifications","To play games","To browse the internet","To watch videos"],
answer:"To introduce your skills and qualifications"
},

{
q:"A good resume should be?",
options:["Clear and concise","Very lengthy","Full of images","Without contact details"],
answer:"Clear and concise"
},

{
q:"Which section is essential in a resume?",
options:["Skills","Favorite Movie","Favorite Food","Hobbies Only"],
answer:"Skills"
},

{
q:"What does HR stand for?",
options:["Human Resources","High Resources","Human Rights","Help Resources"],
answer:"Human Resources"
},

{
q:"What is usually the first question in an interview?",
options:["Tell me about yourself","What is your salary?","Where do you live?","What is your hobby?"],
answer:"Tell me about yourself"
},

{
q:"What should you wear for an interview?",
options:["Formal Dress","Sports Wear","Party Dress","Beach Wear"],
answer:"Formal Dress"
},

{
q:"Which quality is important during an interview?",
options:["Confidence","Anger","Laziness","Overconfidence"],
answer:"Confidence"
},

{
q:"Which skill helps you communicate clearly?",
options:["Communication Skills","Drawing Skills","Cooking Skills","Driving Skills"],
answer:"Communication Skills"
},

{
q:"What should you do before attending an interview?",
options:["Research the company","Sleep during the interview","Ignore the company","Arrive late"],
answer:"Research the company"
},

{
q:"What does GD stand for?",
options:["Group Discussion","General Data","Graphic Design","Game Development"],
answer:"Group Discussion"
},

{
q:"During a Group Discussion, you should?",
options:["Listen and speak politely","Shout loudly","Interrupt others","Stay silent"],
answer:"Listen and speak politely"
},

{
q:"Which website is useful for professional networking?",
options:["LinkedIn","Instagram","WhatsApp","Snapchat"],
answer:"LinkedIn"
},

{
q:"Which platform is best for sharing coding projects?",
options:["GitHub","Facebook","YouTube","Telegram"],
answer:"GitHub"
},

{
q:"What is an internship?",
options:["Practical work experience","Holiday trip","Exam","Sports event"],
answer:"Practical work experience"
},

{
q:"Which skill is important for software jobs?",
options:["Problem Solving","Sleeping","Ignoring deadlines","Watching TV"],
answer:"Problem Solving"
},

{
q:"What should you do if you don't know an interview answer?",
options:["Answer honestly","Guess randomly","Stay silent forever","Leave the room"],
answer:"Answer honestly"
},

{
q:"Which is a soft skill?",
options:["Communication","Programming Language","Database","Operating System"],
answer:"Communication"
},

{
q:"Which is a technical skill?",
options:["Programming","Listening","Leadership","Teamwork"],
answer:"Programming"
},

{
q:"Why is teamwork important?",
options:["To work effectively with others","To avoid work","To argue","To work alone always"],
answer:"To work effectively with others"
},

{
q:"Time management means?",
options:["Using time effectively","Wasting time","Sleeping more","Ignoring deadlines"],
answer:"Using time effectively"
},

{
q:"Which attitude is preferred in a workplace?",
options:["Positive Attitude","Negative Attitude","Carelessness","Rudeness"],
answer:"Positive Attitude"
},

{
q:"Which is important while answering interview questions?",
options:["Eye Contact","Looking at the floor","Using mobile phone","Talking continuously"],
answer:"Eye Contact"
},

{
q:"A mock interview helps to?",
options:["Improve interview performance","Play games","Watch movies","Sleep"],
answer:"Improve interview performance"
},

{
q:"Which document is usually asked during placement?",
options:["Resume","Movie Ticket","Bus Ticket","Shopping Bill"],
answer:"Resume"
},

{
q:"Which company conducts campus placements?",
options:["IT Companies","Movie Theatres","Restaurants","Parks"],
answer:"IT Companies"
},

{
q:"What is aptitude?",
options:["Ability to solve logical problems","Singing skill","Drawing skill","Cooking skill"],
answer:"Ability to solve logical problems"
},

{
q:"What should you do after an interview?",
options:["Thank the interviewer","Argue with interviewer","Leave without speaking","Ignore everyone"],
answer:"Thank the interviewer"
},

{
q:"Why should you improve communication skills?",
options:["To express ideas clearly","To confuse others","To avoid speaking","To fail interviews"],
answer:"To express ideas clearly"
},

{
q:"Which quality helps in career growth?",
options:["Continuous Learning","Laziness","Carelessness","Overconfidence"],
answer:"Continuous Learning"
},

{
q:"What is the main goal of placement preparation?",
options:["Getting a good job","Playing games","Watching videos","Going on vacation"],
answer:"Getting a good job"
}

]
},
{
    month:12,
    name:"December",
    title:"Revision & Final Assessment",

    objectives:[
        "Revision",
        "Mock Test",
        "Mini Project",
        "Career Planning"
    ],

    planner:{
        week1:"Programming Revision",
        week2:"Communication Revision",
        week3:"Mini Project",
        week4:"Final Assessment"
    },

    assignment:"Complete all pending assignments.",

    project:"Student Management System (Mini Project)",

    assessment:[

{
q:"What is the main purpose of revision?",
options:["To remember concepts better","To skip learning","To avoid exams","To waste time"],
answer:"To remember concepts better"
},

{
q:"Which skill is most important for every engineering student?",
options:["Problem Solving","Sleeping","Watching TV","Gaming"],
answer:"Problem Solving"
},

{
q:"Which programming language did you learn in the first year?",
options:["C Programming","Python","Java","C#"],
answer:"C Programming"
},

{
q:"Which software is used to create documents?",
options:["MS Word","MS Paint","Chrome","VLC"],
answer:"MS Word"
},

{
q:"Which software is used to create spreadsheets?",
options:["MS Excel","MS Word","PowerPoint","Paint"],
answer:"MS Excel"
},

{
q:"Which software is used to create presentations?",
options:["MS PowerPoint","Excel","Notepad","Chrome"],
answer:"MS PowerPoint"
},

{
q:"Which database software was introduced in this roadmap?",
options:["MySQL","Photoshop","VLC","Canva"],
answer:"MySQL"
},

{
q:"Which of these is a web browser?",
options:["Google Chrome","PowerPoint","Excel","Word"],
answer:"Google Chrome"
},

{
q:"Which symbol is used in every email address?",
options:["@","#","&","$"],
answer:"@"
},

{
q:"What does DBMS stand for?",
options:["Database Management System","Data Base Memory System","Digital Base Management System","Database Main Server"],
answer:"Database Management System"
},

{
q:"Which SQL command is used to display data?",
options:["SELECT","INSERT","DELETE","UPDATE"],
answer:"SELECT"
},

{
q:"Which Excel function calculates the average?",
options:["AVERAGE()","SUM()","COUNT()","MAX()"],
answer:"AVERAGE()"
},

{
q:"Which Excel function adds numbers?",
options:["SUM()","COUNT()","MIN()","MAX()"],
answer:"SUM()"
},

{
q:"Which PowerPoint key starts the Slide Show?",
options:["F5","F2","F1","F12"],
answer:"F5"
},

{
q:"Which feature moves objects in PowerPoint?",
options:["Animations","Comments","Review","Notes"],
answer:"Animations"
},

{
q:"Which key saves a file?",
options:["Ctrl + S","Ctrl + C","Ctrl + X","Ctrl + V"],
answer:"Ctrl + S"
},

{
q:"Which key copies selected content?",
options:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"],
answer:"Ctrl + C"
},

{
q:"Which key pastes copied content?",
options:["Ctrl + V","Ctrl + C","Ctrl + X","Ctrl + A"],
answer:"Ctrl + V"
},

{
q:"Which key cuts selected content?",
options:["Ctrl + X","Ctrl + C","Ctrl + V","Ctrl + S"],
answer:"Ctrl + X"
},

{
q:"Which key selects all content?",
options:["Ctrl + A","Ctrl + N","Ctrl + P","Ctrl + D"],
answer:"Ctrl + A"
},

{
q:"A strong password should contain?",
options:["Letters, Numbers & Symbols","Only Numbers","Only Letters","Only Name"],
answer:"Letters, Numbers & Symbols"
},

{
q:"OTP should be shared with?",
options:["No One","Friends","Neighbors","Everyone"],
answer:"No One"
},

{
q:"Which website is useful for professional networking?",
options:["LinkedIn","Instagram","WhatsApp","Snapchat"],
answer:"LinkedIn"
},

{
q:"Which platform is used to upload coding projects?",
options:["GitHub","Facebook","Twitter","Telegram"],
answer:"GitHub"
},

{
q:"What is the first step before attending an interview?",
options:["Prepare Well","Sleep","Play Games","Skip Preparation"],
answer:"Prepare Well"
},

{
q:"What is the purpose of a resume?",
options:["Show Skills and Qualifications","Watch Videos","Play Games","Store Photos"],
answer:"Show Skills and Qualifications"
},

{
q:"Which quality is important in interviews?",
options:["Confidence","Fear","Anger","Carelessness"],
answer:"Confidence"
},

{
q:"Continuous learning helps in?",
options:["Career Growth","Exam Failure","Laziness","Time Waste"],
answer:"Career Growth"
},

{
q:"The main objective of the first-year roadmap is?",
options:["Build Strong Fundamentals","Only Pass Exams","Only Attend Classes","Avoid Learning"],
answer:"Build Strong Fundamentals"
},

{
q:"After completing the first-year roadmap, you should be ready for?",
options:["Second Year Advanced Learning","Stop Studying","Leave College","Change Department"],
answer:"Second Year Advanced Learning"
}

]
}


];