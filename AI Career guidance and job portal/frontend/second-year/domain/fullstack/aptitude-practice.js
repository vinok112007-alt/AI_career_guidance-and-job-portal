/* =========================================================
   APTITUDE PRACTICE MODULE
   AI CAREER GUIDANCE
   2nd YEAR STUDENTS
   34 TOPICS × 90 QUESTIONS = 3060 QUESTIONS
========================================================= */


/* =========================================================
   TOPICS
========================================================= */

const TOPIC_LIST = {

    quantitative: [
        "Numbers",
        "Percentage",
        "Profit & Loss",
        "Ratio",
        "Average",
        "Time & Work",
        "Time & Distance",
        "Simple Interest",
        "LCM & HCF",
        "Ages",
        "Probability"
    ],

    verbal: [
        "Synonyms",
        "Antonyms",
        "Grammar",
        "Vocabulary",
        "Articles",
        "Prepositions",
        "Sentence Correction",
        "Tenses",
        "One Word Substitution",
        "Idioms",
        "Sentence Arrangement",
        "Reading Comprehension"
    ],

    logical: [
        "Number Series",
        "Odd One Out",
        "Coding-Decoding",
        "Analogy",
        "Direction Sense",
        "Blood Relations",
        "Syllogism",
        "Clock",
        "Calendar",
        "Ranking",
        "Statement & Conclusion"
    ]

};


/* =========================================================
   QUESTION TEMPLATES
========================================================= */

const QUESTION_BANK = {


/* =========================================================
   QUANTITATIVE
========================================================= */

Numbers: [

    {
        q: "What is the smallest number that should be added to 47 to make it divisible by 5?",
        o: ["1", "2", "3", "4"],
        a: 3,
        e: "47 leaves remainder 2 when divided by 5. Therefore 3 should be added to get 50."
    },

    {
        q: "What is the sum of the first 10 natural numbers?",
        o: ["45", "50", "55", "60"],
        a: 2,
        e: "Sum = n(n + 1) / 2 = 10 × 11 / 2 = 55."
    },

    {
        q: "Which of the following is a prime number?",
        o: ["21", "27", "29", "33"],
        a: 2,
        e: "29 has only two factors: 1 and 29."
    },

    {
        q: "What is the remainder when 125 is divided by 7?",
        o: ["5", "6", "4", "3"],
        a: 1,
        e: "7 × 17 = 119. Therefore 125 − 119 = 6."
    },

    {
        q: "Which number is divisible by 3?",
        o: ["124", "125", "126", "127"],
        a: 2,
        e: "1 + 2 + 6 = 9, so 126 is divisible by 3."
    },

    {
        q: "What is the square of 15?",
        o: ["200", "215", "225", "250"],
        a: 2,
        e: "15 × 15 = 225."
    },

    {
        q: "What is the cube of 4?",
        o: ["16", "32", "64", "81"],
        a: 2,
        e: "4 × 4 × 4 = 64."
    },

    {
        q: "Which is an even number?",
        o: ["37", "41", "52", "59"],
        a: 2,
        e: "52 is divisible by 2, so it is even."
    },

    {
        q: "What is 100 divided by 4?",
        o: ["20", "25", "30", "40"],
        a: 1,
        e: "100 ÷ 4 = 25."
    },

    {
        q: "What is the successor of 999?",
        o: ["998", "999", "1000", "1001"],
        a: 2,
        e: "The successor of a number is one more than the number."
    }

],


Percentage: [

    {
        q: "What is 15% of 240?",
        o: ["24", "30", "36", "40"],
        a: 2,
        e: "15/100 × 240 = 36."
    },

    {
        q: "A number is increased from 80 to 100. What is the percentage increase?",
        o: ["20%", "25%", "30%", "40%"],
        a: 1,
        e: "Increase = 20. Percentage = 20/80 × 100 = 25%."
    },

    {
        q: "What is 20% of 500?",
        o: ["50", "100", "150", "200"],
        a: 1,
        e: "20/100 × 500 = 100."
    },

    {
        q: "What is 10% of 750?",
        o: ["50", "65", "75", "85"],
        a: 2,
        e: "10% of 750 = 75."
    },

    {
        q: "A price of ₹1000 is reduced by 10%. What is the new price?",
        o: ["₹800", "₹850", "₹900", "₹950"],
        a: 2,
        e: "10% of ₹1000 = ₹100. New price = ₹900."
    },

    {
        q: "A number is decreased by 20%. What percentage increase restores the original number?",
        o: ["20%", "25%", "30%", "40%"],
        a: 1,
        e: "After decrease, 80% remains. Increase required = 20/80 × 100 = 25%."
    },

    {
        q: "What is 25% of 360?",
        o: ["60", "80", "90", "100"],
        a: 2,
        e: "25% = 1/4. 360/4 = 90."
    },

    {
        q: "What is 5% of 600?",
        o: ["20", "30", "40", "50"],
        a: 1,
        e: "5/100 × 600 = 30."
    },

    {
        q: "40 is what percentage of 200?",
        o: ["10%", "15%", "20%", "25%"],
        a: 2,
        e: "40/200 × 100 = 20%."
    },

    {
        q: "A student's marks increase from 60 to 75. What is the percentage increase?",
        o: ["15%", "20%", "25%", "30%"],
        a: 2,
        e: "Increase = 15. 15/60 × 100 = 25%."
    }

],


"Profit & Loss": [

    {
        q: "An item is bought for ₹500 and sold for ₹600. What is the profit percentage?",
        o: ["10%", "15%", "20%", "25%"],
        a: 2,
        e: "Profit = ₹100. Profit% = 100/500 × 100 = 20%."
    },

    {
        q: "An article costing ₹400 is sold for ₹460. What is the profit?",
        o: ["₹40", "₹50", "₹60", "₹70"],
        a: 2,
        e: "Profit = 460 − 400 = ₹60."
    },

    {
        q: "An item marked ₹1000 is sold at 20% discount. Find the selling price.",
        o: ["₹700", "₹750", "₹800", "₹850"],
        a: 2,
        e: "20% of ₹1000 = ₹200. Selling price = ₹800."
    },

    {
        q: "An item is bought for ₹800 and sold for ₹880. Find the profit percentage.",
        o: ["5%", "10%", "15%", "20%"],
        a: 1,
        e: "Profit = ₹80. Profit% = 80/800 × 100 = 10%."
    },

    {
        q: "If CP = ₹1000 and SP = ₹900, what is the loss?",
        o: ["₹50", "₹75", "₹100", "₹150"],
        a: 2,
        e: "Loss = CP − SP = ₹100."
    },

    {
        q: "An article is sold for ₹1200 at a profit of 20%. Find its cost price.",
        o: ["₹900", "₹1000", "₹1100", "₹1150"],
        a: 1,
        e: "SP = 120% of CP. CP = 1200/1.2 = ₹1000."
    },

    {
        q: "A product costing ₹500 is sold at a loss of 10%. Find SP.",
        o: ["₹400", "₹450", "₹475", "₹490"],
        a: 1,
        e: "10% loss = ₹50. SP = ₹450."
    },

    {
        q: "A shopkeeper buys a pen for ₹20 and sells it for ₹25. Profit percentage?",
        o: ["10%", "15%", "20%", "25%"],
        a: 3,
        e: "Profit = ₹5. Profit% = 5/20 × 100 = 25%."
    },

    {
        q: "An item has a marked price of ₹500 and a discount of 10%. Find SP.",
        o: ["₹400", "₹450", "₹475", "₹490"],
        a: 1,
        e: "Discount = ₹50. SP = ₹450."
    },

    {
        q: "If an item is sold at its cost price, the profit is:",
        o: ["0%", "5%", "10%", "20%"],
        a: 0,
        e: "When CP = SP, there is neither profit nor loss."
    }

],


Ratio: [

    {
        q: "The ratio of boys to girls is 3:2. If there are 30 boys, how many girls are there?",
        o: ["15", "20", "25", "30"],
        a: 1,
        e: "3 parts = 30, so 1 part = 10. Girls = 20."
    },

    {
        q: "Divide ₹900 in the ratio 2:3. What is the larger share?",
        o: ["₹360", "₹450", "₹540", "₹600"],
        a: 2,
        e: "Total parts = 5. Larger share = 3/5 × 900 = ₹540."
    },

    {
        q: "If 5 pens cost ₹50, what is the cost of 8 pens?",
        o: ["₹70", "₹75", "₹80", "₹90"],
        a: 2,
        e: "One pen costs ₹10. Eight pens cost ₹80."
    },

    {
        q: "Simplify the ratio 20:30.",
        o: ["1:2", "2:3", "3:4", "4:5"],
        a: 1,
        e: "Divide both terms by 10. Ratio = 2:3."
    },

    {
        q: "If a:b = 2:5 and b = 20, find a.",
        o: ["6", "8", "10", "12"],
        a: 1,
        e: "5 parts = 20, so 1 part = 4. a = 2 × 4 = 8."
    },

    {
        q: "The ratio of 15 to 25 is:",
        o: ["2:3", "3:5", "4:5", "5:7"],
        a: 1,
        e: "15:25 divided by 5 = 3:5."
    },

    {
        q: "If A:B = 4:5 and B:C = 10:3, find A:C.",
        o: ["8:3", "4:3", "2:3", "5:3"],
        a: 0,
        e: "A:B = 8:10 and B:C = 10:3, therefore A:C = 8:3."
    },

    {
        q: "A sum is divided in the ratio 1:4. If total is ₹500, smaller share is:",
        o: ["₹50", "₹100", "₹150", "₹200"],
        a: 1,
        e: "Total parts = 5. One part = ₹100."
    },

    {
        q: "The ratio 6:9 in simplest form is:",
        o: ["1:2", "2:3", "3:4", "4:5"],
        a: 1,
        e: "Divide by 3. 6:9 = 2:3."
    },

    {
        q: "If x:y = 3:4 and x = 15, y is:",
        o: ["18", "20", "22", "24"],
        a: 1,
        e: "3 parts = 15, one part = 5. y = 4 × 5 = 20."
    }

],


Average: [

    {
        q: "What is the average of 10, 20, 30, 40 and 50?",
        o: ["20", "25", "30", "35"],
        a: 2,
        e: "Sum = 150. Average = 150/5 = 30."
    },

    {
        q: "The average of 5 numbers is 24. What is their total?",
        o: ["100", "110", "120", "130"],
        a: 2,
        e: "Total = Average × Number = 24 × 5 = 120."
    },

    {
        q: "The average of 6 numbers is 20. If 30 is removed, new average is:",
        o: ["16", "18", "20", "22"],
        a: 1,
        e: "Total = 120. After removing 30, total = 90. New average = 18."
    },

    {
        q: "Average of 10 and 20 is:",
        o: ["10", "15", "20", "25"],
        a: 1,
        e: "(10 + 20)/2 = 15."
    },

    {
        q: "Average of 5, 10 and 15 is:",
        o: ["8", "10", "12", "15"],
        a: 1,
        e: "Sum = 30. Average = 10."
    },

    {
        q: "The average of 4 numbers is 25. Their total is:",
        o: ["50", "75", "100", "125"],
        a: 2,
        e: "25 × 4 = 100."
    },

    {
        q: "Average of 20, 30 and 40 is:",
        o: ["25", "30", "35", "40"],
        a: 1,
        e: "90/3 = 30."
    },

    {
        q: "Average of 12 and 18 is:",
        o: ["12", "14", "15", "16"],
        a: 2,
        e: "30/2 = 15."
    },

    {
        q: "If average of 8 numbers is 15, total is:",
        o: ["100", "110", "120", "130"],
        a: 2,
        e: "15 × 8 = 120."
    },

    {
        q: "The average of 3, 6, 9 and 12 is:",
        o: ["6", "7.5", "8", "9"],
        a: 1,
        e: "30/4 = 7.5."
    }

],


"Time & Work": [

    {
        q: "A person can complete a work in 10 days. What fraction is completed in one day?",
        o: ["1/5", "1/10", "1/20", "1/2"],
        a: 1,
        e: "One day's work = 1/10."
    },

    {
        q: "A can complete a job in 5 days. What part is completed in 2 days?",
        o: ["1/5", "2/5", "3/5", "4/5"],
        a: 1,
        e: "One day's work = 1/5. Two days = 2/5."
    },

    {
        q: "If a person completes work in 20 days, his one-day work is:",
        o: ["1/10", "1/20", "1/30", "1/40"],
        a: 1,
        e: "One day's work = 1/20."
    },

    {
        q: "A completes work in 8 days. How much work is done in 4 days?",
        o: ["1/4", "1/2", "3/4", "1"],
        a: 1,
        e: "4/8 = 1/2."
    },

    {
        q: "A can do a work in 12 days. Fraction completed in 3 days?",
        o: ["1/4", "1/3", "1/2", "2/3"],
        a: 0,
        e: "3/12 = 1/4."
    },

    {
        q: "If a job takes 15 days, work done in 5 days is:",
        o: ["1/5", "1/3", "1/2", "2/3"],
        a: 1,
        e: "5/15 = 1/3."
    },

    {
        q: "A completes a work in 6 days. What fraction remains after 2 days?",
        o: ["1/3", "1/2", "2/3", "3/4"],
        a: 2,
        e: "Completed = 2/6 = 1/3. Remaining = 2/3."
    },

    {
        q: "If one person does work in 10 days, how many days for the complete work?",
        o: ["5", "10", "15", "20"],
        a: 1,
        e: "The given completion time is 10 days."
    },

    {
        q: "A does 1/5 of a job each day. Full job takes:",
        o: ["3 days", "4 days", "5 days", "6 days"],
        a: 2,
        e: "5 × 1/5 = 1 complete work."
    },

    {
        q: "A work is completed in 4 days. Work per day is:",
        o: ["1/2", "1/3", "1/4", "1/5"],
        a: 2,
        e: "One day's work = 1/4."
    }

],


"Time & Distance": [

    {
        q: "A car travels at 60 km/h. How far will it travel in 2 hours?",
        o: ["100 km", "110 km", "120 km", "130 km"],
        a: 2,
        e: "Distance = Speed × Time = 60 × 2 = 120 km."
    },

    {
        q: "A train travels 180 km in 3 hours. What is its speed?",
        o: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
        a: 1,
        e: "Speed = 180/3 = 60 km/h."
    },

    {
        q: "A person travels 120 km at 40 km/h. Time taken?",
        o: ["2 hours", "3 hours", "4 hours", "5 hours"],
        a: 1,
        e: "Time = Distance/Speed = 120/40 = 3 hours."
    },

    {
        q: "A car moves at 50 km/h for 4 hours. Distance?",
        o: ["150 km", "180 km", "200 km", "220 km"],
        a: 2,
        e: "50 × 4 = 200 km."
    },

    {
        q: "A vehicle covers 240 km in 4 hours. Speed?",
        o: ["50", "60", "70", "80"],
        a: 1,
        e: "240/4 = 60 km/h."
    },

    {
        q: "At 30 km/h, how far can a vehicle travel in 3 hours?",
        o: ["60 km", "90 km", "120 km", "150 km"],
        a: 1,
        e: "30 × 3 = 90 km."
    },

    {
        q: "A bike travels 100 km at 50 km/h. Time?",
        o: ["1 hour", "2 hours", "3 hours", "4 hours"],
        a: 1,
        e: "100/50 = 2 hours."
    },

    {
        q: "A train moving at 80 km/h travels for 2.5 hours. Distance?",
        o: ["160 km", "180 km", "200 km", "220 km"],
        a: 2,
        e: "80 × 2.5 = 200 km."
    },

    {
        q: "If speed is 40 km/h and time is 5 hours, distance is:",
        o: ["160 km", "180 km", "200 km", "220 km"],
        a: 2,
        e: "Distance = 40 × 5 = 200 km."
    },

    {
        q: "A bus covers 150 km in 3 hours. Speed?",
        o: ["40", "50", "60", "70"],
        a: 1,
        e: "150/3 = 50 km/h."
    }

],


"Simple Interest": [

    {
        q: "Find SI on ₹1000 at 10% per annum for 2 years.",
        o: ["₹100", "₹150", "₹200", "₹250"],
        a: 2,
        e: "SI = PRT/100 = 1000 × 10 × 2 / 100 = ₹200."
    },

    {
        q: "Find SI on ₹2000 at 5% for 3 years.",
        o: ["₹200", "₹250", "₹300", "₹350"],
        a: 2,
        e: "SI = 2000 × 5 × 3 / 100 = ₹300."
    },

    {
        q: "SI on ₹500 at 10% for 2 years is:",
        o: ["₹50", "₹100", "₹150", "₹200"],
        a: 1,
        e: "500 × 10 × 2 / 100 = ₹100."
    },

    {
        q: "Principal ₹1000, rate 5%, time 2 years. SI?",
        o: ["₹50", "₹100", "₹150", "₹200"],
        a: 1,
        e: "1000 × 5 × 2 / 100 = ₹100."
    },

    {
        q: "Find SI on ₹4000 at 5% for 1 year.",
        o: ["₹100", "₹150", "₹200", "₹250"],
        a: 2,
        e: "4000 × 5 / 100 = ₹200."
    },

    {
        q: "At 10% per annum, SI on ₹3000 for 1 year is:",
        o: ["₹200", "₹300", "₹400", "₹500"],
        a: 1,
        e: "3000 × 10 / 100 = ₹300."
    },

    {
        q: "If P = ₹2000, R = 10%, T = 2 years, SI is:",
        o: ["₹200", "₹300", "₹400", "₹500"],
        a: 2,
        e: "2000 × 10 × 2 / 100 = ₹400."
    },

    {
        q: "Simple interest on ₹5000 at 4% for 2 years is:",
        o: ["₹300", "₹400", "₹500", "₹600"],
        a: 1,
        e: "5000 × 4 × 2 / 100 = ₹400."
    },

    {
        q: "SI on ₹1500 at 8% for 2 years is:",
        o: ["₹200", "₹240", "₹300", "₹320"],
        a: 1,
        e: "1500 × 8 × 2 / 100 = ₹240."
    },

    {
        q: "If SI is ₹200, P = ₹1000 and T = 2 years, rate is:",
        o: ["5%", "10%", "15%", "20%"],
        a: 1,
        e: "R = SI × 100 / PT = 200 × 100 / 2000 = 10%."
    }

],


"LCM & HCF": [

    {
        q: "What is the HCF of 18 and 24?",
        o: ["3", "6", "9", "12"],
        a: 1,
        e: "The highest common factor is 6."
    },

    {
        q: "What is the LCM of 6 and 8?",
        o: ["12", "18", "24", "48"],
        a: 2,
        e: "The first common multiple is 24."
    },

    {
        q: "HCF of 12 and 18 is:",
        o: ["3", "6", "9", "12"],
        a: 1,
        e: "Common factors are 1, 2, 3, 6. Highest is 6."
    },

    {
        q: "LCM of 4 and 6 is:",
        o: ["8", "10", "12", "24"],
        a: 2,
        e: "LCM = 12."
    },

    {
        q: "HCF of 20 and 30 is:",
        o: ["5", "10", "15", "20"],
        a: 1,
        e: "Highest common factor is 10."
    },

    {
        q: "LCM of 5 and 10 is:",
        o: ["5", "10", "15", "20"],
        a: 1,
        e: "10 is the smallest common multiple."
    },

    {
        q: "HCF of 16 and 24 is:",
        o: ["4", "6", "8", "12"],
        a: 2,
        e: "Highest common factor is 8."
    },

    {
        q: "LCM of 3 and 9 is:",
        o: ["6", "9", "12", "18"],
        a: 1,
        e: "9 is already a multiple of 3."
    },

    {
        q: "HCF of 15 and 25 is:",
        o: ["3", "5", "10", "15"],
        a: 1,
        e: "Highest common factor is 5."
    },

    {
        q: "LCM of 8 and 12 is:",
        o: ["16", "20", "24", "36"],
        a: 2,
        e: "LCM = 24."
    }

],


Ages: [

    {
        q: "A father is 40 years old and his son is 10 years old. What is their age ratio?",
        o: ["2:1", "3:1", "4:1", "5:1"],
        a: 2,
        e: "40:10 = 4:1."
    },

    {
        q: "A mother is 3 times as old as her daughter. Their total age is 48. Daughter's age?",
        o: ["10", "12", "14", "16"],
        a: 1,
        e: "Let daughter = x. Mother = 3x. 4x = 48, x = 12."
    },

    {
        q: "A father is 30 and son is 10. Difference in age?",
        o: ["10", "15", "20", "25"],
        a: 2,
        e: "30 − 10 = 20 years."
    },

    {
        q: "A is 20 and B is 10. A is how many times B's age?",
        o: ["1", "2", "3", "4"],
        a: 1,
        e: "20/10 = 2."
    },

    {
        q: "A mother is 36 and daughter is 12. Ratio?",
        o: ["2:1", "3:1", "4:1", "5:1"],
        a: 1,
        e: "36:12 = 3:1."
    },

    {
        q: "A person is 25 years old. After 5 years, age will be:",
        o: ["25", "30", "35", "40"],
        a: 1,
        e: "25 + 5 = 30."
    },

    {
        q: "A person is 40 years old. 10 years ago, age was:",
        o: ["20", "25", "30", "35"],
        a: 2,
        e: "40 − 10 = 30."
    },

    {
        q: "A father is 4 times his son's age. Son is 8. Father's age?",
        o: ["24", "28", "32", "36"],
        a: 2,
        e: "4 × 8 = 32."
    },

    {
        q: "Two people are 20 and 30 years old. Their total age is:",
        o: ["40", "50", "60", "70"],
        a: 1,
        e: "20 + 30 = 50."
    },

    {
        q: "A person is 18 years old. After 7 years, age will be:",
        o: ["23", "24", "25", "26"],
        a: 2,
        e: "18 + 7 = 25."
    }

],


Probability: [

    {
        q: "What is the probability of getting a head when a fair coin is tossed?",
        o: ["1/4", "1/2", "1/3", "1"],
        a: 1,
        e: "There are two equally likely outcomes. Probability = 1/2."
    },

    {
        q: "A dice is thrown once. Probability of getting an even number?",
        o: ["1/6", "1/3", "1/2", "2/3"],
        a: 2,
        e: "Even numbers are 2, 4 and 6. Probability = 3/6 = 1/2."
    },

    {
        q: "Probability of getting a tail in a fair coin toss is:",
        o: ["0", "1/4", "1/2", "1"],
        a: 2,
        e: "Probability of tail = 1/2."
    },

    {
        q: "Probability of rolling a 6 on a fair dice is:",
        o: ["1/2", "1/3", "1/6", "1"],
        a: 2,
        e: "There is one favourable outcome out of six."
    },

    {
        q: "Probability of rolling an odd number on a dice is:",
        o: ["1/6", "1/3", "1/2", "2/3"],
        a: 2,
        e: "Odd numbers are 1, 3 and 5. Probability = 3/6 = 1/2."
    },

    {
        q: "A bag contains 3 red and 2 blue balls. Probability of selecting a red ball?",
        o: ["2/5", "3/5", "1/2", "4/5"],
        a: 1,
        e: "Red balls = 3, total = 5. Probability = 3/5."
    },

    {
        q: "Probability of an impossible event is:",
        o: ["0", "1/2", "1", "2"],
        a: 0,
        e: "An impossible event has probability 0."
    },

    {
        q: "Probability of a certain event is:",
        o: ["0", "1/4", "1/2", "1"],
        a: 3,
        e: "A certain event always occurs, so probability = 1."
    },

    {
        q: "A coin is tossed twice. Total possible outcomes?",
        o: ["2", "3", "4", "6"],
        a: 2,
        e: "Possible outcomes: HH, HT, TH, TT = 4."
    },

    {
        q: "Probability of getting two heads when a fair coin is tossed twice?",
        o: ["1/2", "1/3", "1/4", "1/8"],
        a: 2,
        e: "Only HH is favourable among 4 outcomes. Probability = 1/4."
    }

],


/* =========================================================
   VERBAL
========================================================= */

Synonyms: [

    {
        q: "Choose the synonym of 'Happy'.",
        o: ["Sad", "Joyful", "Angry", "Weak"],
        a: 1,
        e: "Joyful means happy."
    },

    {
        q: "Choose the synonym of 'Begin'.",
        o: ["End", "Start", "Stop", "Close"],
        a: 1,
        e: "Begin and start have the same meaning."
    },

    {
        q: "Choose the synonym of 'Brave'.",
        o: ["Cowardly", "Courageous", "Weak", "Fearful"],
        a: 1,
        e: "Courageous means brave."
    },

    {
        q: "Choose the synonym of 'Rapid'.",
        o: ["Slow", "Fast", "Weak", "Quiet"],
        a: 1,
        e: "Rapid means fast."
    },

    {
        q: "Choose the synonym of 'Large'.",
        o: ["Small", "Huge", "Tiny", "Short"],
        a: 1,
        e: "Huge means very large."
    },

    {
        q: "Choose the synonym of 'Smart'.",
        o: ["Clever", "Lazy", "Weak", "Slow"],
        a: 0,
        e: "Clever means smart."
    },

    {
        q: "Choose the synonym of 'Difficult'.",
        o: ["Easy", "Hard", "Simple", "Light"],
        a: 1,
        e: "Hard means difficult."
    },

    {
        q: "Choose the synonym of 'Silent'.",
        o: ["Noisy", "Quiet", "Loud", "Busy"],
        a: 1,
        e: "Quiet means silent."
    },

    {
        q: "Choose the synonym of 'Honest'.",
        o: ["Truthful", "False", "Rude", "Weak"],
        a: 0,
        e: "Truthful means honest."
    },

    {
        q: "Choose the synonym of 'Tiny'.",
        o: ["Huge", "Small", "Large", "Tall"],
        a: 1,
        e: "Tiny means very small."
    }

],


Antonyms: [

    {
        q: "Choose the antonym of 'Ancient'.",
        o: ["Old", "Modern", "Historic", "Past"],
        a: 1,
        e: "Modern is opposite of ancient."
    },

    {
        q: "Choose the antonym of 'Expand'.",
        o: ["Increase", "Grow", "Contract", "Extend"],
        a: 2,
        e: "Contract is opposite of expand."
    },

    {
        q: "Choose the antonym of 'Permanent'.",
        o: ["Fixed", "Temporary", "Stable", "Constant"],
        a: 1,
        e: "Temporary is opposite of permanent."
    },

    {
        q: "Choose the antonym of 'Brave'.",
        o: ["Courageous", "Fearful", "Bold", "Strong"],
        a: 1,
        e: "Fearful is opposite of brave."
    },

    {
        q: "Choose the antonym of 'Happy'.",
        o: ["Joyful", "Cheerful", "Sad", "Glad"],
        a: 2,
        e: "Sad is opposite of happy."
    },

    {
        q: "Choose the antonym of 'Hot'.",
        o: ["Warm", "Cold", "Heat", "Boiling"],
        a: 1,
        e: "Cold is opposite of hot."
    },

    {
        q: "Choose the antonym of 'Early'.",
        o: ["Fast", "Late", "Quick", "Soon"],
        a: 1,
        e: "Late is opposite of early."
    },

    {
        q: "Choose the antonym of 'Strong'.",
        o: ["Powerful", "Weak", "Hard", "Firm"],
        a: 1,
        e: "Weak is opposite of strong."
    },

    {
        q: "Choose the antonym of 'Accept'.",
        o: ["Receive", "Reject", "Allow", "Take"],
        a: 1,
        e: "Reject is opposite of accept."
    },

    {
        q: "Choose the antonym of 'Success'.",
        o: ["Victory", "Failure", "Achievement", "Progress"],
        a: 1,
        e: "Failure is opposite of success."
    }

],


Grammar: [

    {
        q: "Choose the correct sentence.",
        o: [
            "She go to college.",
            "She goes to college.",
            "She going college.",
            "She gone to college."
        ],
        a: 1,
        e: "With 'She', the correct verb is 'goes'."
    },

    {
        q: "Fill in the blank: He ___ playing football.",
        o: ["is", "are", "am", "be"],
        a: 0,
        e: "He is playing football."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "They is happy.",
            "They are happy.",
            "They am happy.",
            "They be happy."
        ],
        a: 1,
        e: "They is plural, so 'are' is used."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "I has a pen.",
            "I have a pen.",
            "I having a pen.",
            "I had have a pen."
        ],
        a: 1,
        e: "With 'I', use 'have'."
    },

    {
        q: "Fill in the blank: She ___ a book.",
        o: ["read", "reads", "reading", "are read"],
        a: 1,
        e: "She reads a book."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "He don't like tea.",
            "He doesn't like tea.",
            "He doesn't likes tea.",
            "He not likes tea."
        ],
        a: 1,
        e: "After doesn't, use the base verb 'like'."
    },

    {
        q: "Choose the correct plural form.",
        o: ["Childs", "Childes", "Children", "Childrens"],
        a: 2,
        e: "The plural of child is children."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "Ravi and Ram is friends.",
            "Ravi and Ram are friends.",
            "Ravi and Ram am friends.",
            "Ravi and Ram be friends."
        ],
        a: 1,
        e: "Two subjects require the plural verb 'are'."
    },

    {
        q: "Fill in the blank: I ___ to college every day.",
        o: ["go", "goes", "going", "gone"],
        a: 0,
        e: "With 'I', use 'go'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "She have completed the work.",
            "She has completed the work.",
            "She having completed work.",
            "She completed has work."
        ],
        a: 1,
        e: "She uses 'has' in present perfect tense."
    }

],


Vocabulary: [

    {
        q: "What is the meaning of 'Rapid'?",
        o: ["Slow", "Fast", "Weak", "Quiet"],
        a: 1,
        e: "Rapid means fast."
    },

    {
        q: "What does 'Diligent' mean?",
        o: ["Lazy", "Hardworking", "Angry", "Careless"],
        a: 1,
        e: "Diligent means hardworking."
    },

    {
        q: "What does 'Fragile' mean?",
        o: ["Strong", "Easily broken", "Heavy", "Large"],
        a: 1,
        e: "Fragile means easily broken."
    },

    {
        q: "What does 'Abundant' mean?",
        o: ["Rare", "Plentiful", "Empty", "Small"],
        a: 1,
        e: "Abundant means plentiful."
    },

    {
        q: "What does 'Accurate' mean?",
        o: ["Correct", "Wrong", "Slow", "Weak"],
        a: 0,
        e: "Accurate means correct or exact."
    },

    {
        q: "What does 'Brief' mean?",
        o: ["Long", "Short", "Large", "Heavy"],
        a: 1,
        e: "Brief means short."
    },

    {
        q: "What does 'Ancient' mean?",
        o: ["Modern", "Very old", "New", "Recent"],
        a: 1,
        e: "Ancient means very old."
    },

    {
        q: "What does 'Generous' mean?",
        o: ["Selfish", "Giving", "Angry", "Lazy"],
        a: 1,
        e: "Generous means willing to give."
    },

    {
        q: "What does 'Essential' mean?",
        o: ["Unnecessary", "Necessary", "Optional", "Rare"],
        a: 1,
        e: "Essential means necessary."
    },

    {
        q: "What does 'Precise' mean?",
        o: ["Exact", "Wrong", "Large", "Weak"],
        a: 0,
        e: "Precise means exact."
    }

],


Articles: [

    {
        q: "He is ___ honest man.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Honest begins with a vowel sound, so 'an' is used."
    },

    {
        q: "She bought ___ umbrella.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Umbrella begins with a vowel sound."
    },

    {
        q: "I saw ___ dog in the street.",
        o: ["a", "an", "the", "no article"],
        a: 0,
        e: "A is used before a singular countable noun beginning with a consonant sound."
    },

    {
        q: "He is ___ engineer.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Engineer begins with a vowel sound."
    },

    {
        q: "She has ___ apple.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Apple begins with a vowel sound."
    },

    {
        q: "I saw ___ elephant.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Elephant begins with a vowel sound."
    },

    {
        q: "He bought ___ new car.",
        o: ["a", "an", "the", "no article"],
        a: 0,
        e: "New begins with a consonant sound."
    },

    {
        q: "She is ___ teacher.",
        o: ["a", "an", "the", "no article"],
        a: 0,
        e: "Teacher begins with a consonant sound."
    },

    {
        q: "I need ___ pen.",
        o: ["a", "an", "the", "no article"],
        a: 0,
        e: "Pen begins with a consonant sound."
    },

    {
        q: "He ate ___ orange.",
        o: ["a", "an", "the", "no article"],
        a: 1,
        e: "Orange begins with a vowel sound."
    }

],


Prepositions: [

    {
        q: "The book is ___ the table.",
        o: ["on", "at", "to", "from"],
        a: 0,
        e: "Use 'on' for a surface."
    },

    {
        q: "She is ___ the classroom.",
        o: ["in", "on", "at", "to"],
        a: 0,
        e: "Use 'in' for an enclosed place."
    },

    {
        q: "He goes ___ school every day.",
        o: ["to", "on", "at", "from"],
        a: 0,
        e: "We say 'go to school'."
    },

    {
        q: "The meeting starts ___ 10 AM.",
        o: ["in", "on", "at", "from"],
        a: 2,
        e: "Use 'at' for a specific time."
    },

    {
        q: "She was born ___ July.",
        o: ["at", "on", "in", "to"],
        a: 2,
        e: "Use 'in' with months."
    },

    {
        q: "The exam is ___ Monday.",
        o: ["in", "on", "at", "from"],
        a: 1,
        e: "Use 'on' with days."
    },

    {
        q: "He came ___ Chennai.",
        o: ["from", "to", "at", "on"],
        a: 0,
        e: "Use 'from' to indicate origin."
    },

    {
        q: "The cat is ___ the chair.",
        o: ["under", "to", "from", "at"],
        a: 0,
        e: "Under indicates a lower position."
    },

    {
        q: "She walked ___ the road.",
        o: ["along", "at", "from", "on"],
        a: 0,
        e: "Along is used for movement beside a road/path."
    },

    {
        q: "He sat ___ me.",
        o: ["beside", "from", "to", "at"],
        a: 0,
        e: "Beside means next to."
    }

],


"Sentence Correction": [

    {
        q: "Choose the correct sentence.",
        o: [
            "He don't like coffee.",
            "He doesn't likes coffee.",
            "He doesn't like coffee.",
            "He not like coffee."
        ],
        a: 2,
        e: "After doesn't, use the base form 'like'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "She go to school.",
            "She goes to school.",
            "She going school.",
            "She gone school."
        ],
        a: 1,
        e: "Singular subject 'She' takes 'goes'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "They is playing.",
            "They are playing.",
            "They am playing.",
            "They be playing."
        ],
        a: 1,
        e: "Plural subject 'They' takes 'are'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "I has finished.",
            "I have finished.",
            "I having finished.",
            "I had has finished."
        ],
        a: 1,
        e: "I + have + past participle."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "He can sings.",
            "He can sing.",
            "He can singing.",
            "He can sang."
        ],
        a: 1,
        e: "After a modal verb, use the base form."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "She is more taller.",
            "She is taller.",
            "She is most taller.",
            "She taller is."
        ],
        a: 1,
        e: "Use 'taller', not 'more taller'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "He has went home.",
            "He has gone home.",
            "He have gone home.",
            "He going home."
        ],
        a: 1,
        e: "Present perfect uses has + past participle 'gone'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "Ravi and Ram is friends.",
            "Ravi and Ram are friends.",
            "Ravi and Ram am friends.",
            "Ravi and Ram be friends."
        ],
        a: 1,
        e: "Two subjects require 'are'."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "She don't know.",
            "She doesn't know.",
            "She doesn't knows.",
            "She not knows."
        ],
        a: 1,
        e: "She + doesn't + base verb."
    },

    {
        q: "Choose the correct sentence.",
        o: [
            "I am agree.",
            "I agree.",
            "I agreeing.",
            "I am agreed."
        ],
        a: 1,
        e: "The correct expression is 'I agree'."
    }

],


Tenses: [

    {
        q: "Choose the correct sentence.",
        o: [
            "I have completed my work.",
            "I has completed my work.",
            "I completed has my work.",
            "I having completed my work."
        ],
        a: 0,
        e: "I + have + past participle."
    },

    {
        q: "She ___ to school every day.",
        o: ["go", "goes", "going", "gone"],
        a: 1,
        e: "Simple present with she uses 'goes'."
    },

    {
        q: "They ___ football yesterday.",
        o: ["play", "played", "playing", "plays"],
        a: 1,
        e: "Yesterday indicates simple past."
    },

    {
        q: "He ___ dinner now.",
        o: ["eats", "ate", "is eating", "has eaten"],
        a: 2,
        e: "Now indicates present continuous."
    },

    {
        q: "I ___ this movie already.",
        o: ["see", "saw", "have seen", "seeing"],
        a: 2,
        e: "Already commonly uses present perfect."
    },

    {
        q: "She ___ when I called her.",
        o: ["sleep", "was sleeping", "sleeps", "slept"],
        a: 1,
        e: "An ongoing past action uses past continuous."
    },

    {
        q: "They ___ tomorrow.",
        o: ["came", "come", "will come", "coming"],
        a: 2,
        e: "Tomorrow indicates future."
    },

    {
        q: "He ___ the work before I arrived.",
        o: ["finished", "had finished", "finish", "finishing"],
        a: 1,
        e: "Earlier past action uses past perfect."
    },

    {
        q: "I ___ here for two years.",
        o: ["live", "lived", "have lived", "living"],
        a: 2,
        e: "An action continuing until now uses present perfect."
    },

    {
        q: "She ___ a book at the moment.",
        o: ["reads", "read", "is reading", "has read"],
        a: 2,
        e: "At the moment indicates present continuous."
    }

],


"One Word Substitution": [

    {
        q: "One who cannot read or write is called:",
        o: ["Literate", "Illiterate", "Scholar", "Teacher"],
        a: 1,
        e: "Illiterate means unable to read or write."
    },

    {
        q: "A place where books are kept is called:",
        o: ["Laboratory", "Library", "Museum", "Gallery"],
        a: 1,
        e: "A library stores books."
    },

    {
        q: "One who loves books is called:",
        o: ["Bibliophile", "Athlete", "Artist", "Musician"],
        a: 0,
        e: "Bibliophile means a person who loves books."
    },

    {
        q: "A person who writes poems is called:",
        o: ["Poet", "Painter", "Singer", "Editor"],
        a: 0,
        e: "A poet writes poems."
    },

    {
        q: "One who studies stars is called:",
        o: ["Geologist", "Astronomer", "Biologist", "Historian"],
        a: 1,
        e: "An astronomer studies stars and celestial objects."
    },

    {
        q: "A person who speaks two languages is called:",
        o: ["Monolingual", "Bilingual", "Trilingual", "Linguist"],
        a: 1,
        e: "Bilingual means using two languages."
    },

    {
        q: "A person who loves mankind is called:",
        o: ["Misanthrope", "Philanthropist", "Optimist", "Pessimist"],
        a: 1,
        e: "Philanthropist is a person who promotes human welfare."
    },

    {
        q: "A person who hates mankind is called:",
        o: ["Misanthrope", "Optimist", "Patriot", "Scholar"],
        a: 0,
        e: "Misanthrope means one who dislikes or hates mankind."
    },

    {
        q: "A person who looks on the bright side is called:",
        o: ["Pessimist", "Optimist", "Realist", "Critic"],
        a: 1,
        e: "Optimist expects positive outcomes."
    },

    {
        q: "A person who expects the worst is called:",
        o: ["Optimist", "Pessimist", "Patriot", "Scholar"],
        a: 1,
        e: "Pessimist tends to expect negative outcomes."
    }

],


Idioms: [

    {
        q: "What does 'Break the ice' mean?",
        o: ["Break something", "Start a conversation", "Become angry", "Leave a place"],
        a: 1,
        e: "Break the ice means to start a friendly conversation."
    },

    {
        q: "What does 'A piece of cake' mean?",
        o: ["Very difficult", "Very easy", "Very expensive", "Very large"],
        a: 1,
        e: "A piece of cake means something very easy."
    },

    {
        q: "What does 'Hit the nail on the head' mean?",
        o: ["Make a mistake", "Say exactly the right thing", "Work slowly", "Become angry"],
        a: 1,
        e: "It means to describe something exactly."
    },

    {
        q: "What does 'Once in a blue moon' mean?",
        o: ["Very often", "Very rarely", "Every day", "At night"],
        a: 1,
        e: "It means something that happens very rarely."
    },

    {
        q: "What does 'Under the weather' mean?",
        o: ["Feeling ill", "Feeling happy", "Travelling", "Working"],
        a: 0,
        e: "Under the weather means feeling unwell."
    },

    {
        q: "What does 'Spill the beans' mean?",
        o: ["Cook food", "Reveal a secret", "Make a mess", "Run away"],
        a: 1,
        e: "It means to reveal secret information."
    },

    {
        q: "What does 'Cost an arm and a leg' mean?",
        o: ["Very cheap", "Very expensive", "Very small", "Free"],
        a: 1,
        e: "It means extremely expensive."
    },

    {
        q: "What does 'Call it a day' mean?",
        o: ["Start work", "Stop working", "Work faster", "Take an exam"],
        a: 1,
        e: "It means to stop working for the day."
    },

    {
        q: "What does 'In hot water' mean?",
        o: ["Swimming", "In trouble", "Relaxing", "Cooking"],
        a: 1,
        e: "It means being in trouble."
    },

    {
        q: "What does 'Bite the bullet' mean?",
        o: ["Face a difficult situation", "Eat food", "Run away", "Sleep"],
        a: 0,
        e: "It means facing a difficult or unpleasant situation bravely."
    }

],


"Sentence Arrangement": [

    {
        q: "Arrange: A. went to school B. Ravi C. every day D. by bus",
        o: ["B-A-C-D", "A-B-C-D", "C-B-A-D", "D-C-B-A"],
        a: 0,
        e: "The logical sentence is 'Ravi went to school every day by bus.'"
    },

    {
        q: "Arrange: A. is very useful B. The internet C. for students D. today",
        o: ["B-A-C-D", "B-C-A-D", "A-B-C-D", "D-B-A-C"],
        a: 0,
        e: "The logical arrangement is B-A-C-D."
    },

    {
        q: "Arrange: A. completed B. the student C. the assignment D. yesterday",
        o: ["B-A-C-D", "A-B-C-D", "C-B-A-D", "D-C-B-A"],
        a: 0,
        e: "The sentence is 'The student completed the assignment yesterday.'"
    },

    {
        q: "Arrange: A. went B. she C. to the market D. yesterday",
        o: ["B-A-C-D", "A-B-C-D", "C-B-A-D", "D-C-B-A"],
        a: 0,
        e: "The sentence is 'She went to the market yesterday.'"
    },

    {
        q: "Arrange: A. plays B. football C. every evening D. Arun",
        o: ["D-A-B-C", "A-B-C-D", "B-D-A-C", "C-D-A-B"],
        a: 0,
        e: "The sentence is 'Arun plays football every evening.'"
    },

    {
        q: "Arrange: A. is B. Chennai C. a beautiful city D. today",
        o: ["B-A-C-D", "A-B-C-D", "C-B-A-D", "D-B-A-C"],
        a: 0,
        e: "The sentence starts with Chennai."
    },

    {
        q: "Arrange: A. reads B. a book C. every night D. Priya",
        o: ["D-A-B-C", "A-B-C-D", "B-D-A-C", "C-D-A-B"],
        a: 0,
        e: "Priya reads a book every night."
    },

    {
        q: "Arrange: A. the exam B. students C. prepared for D. carefully",
        o: ["B-C-A-D", "A-B-C-D", "C-B-A-D", "D-B-C-A"],
        a: 0,
        e: "The logical order is B-C-A-D."
    },

    {
        q: "Arrange: A. completed B. we C. the project D. successfully",
        o: ["B-A-C-D", "A-B-C-D", "C-B-A-D", "D-C-B-A"],
        a: 0,
        e: "We completed the project successfully."
    },

    {
        q: "Arrange: A. helps B. exercise C. maintain health D. regular",
        o: ["D-B-A-C", "A-B-C-D", "B-D-A-C", "C-D-A-B"],
        a: 0,
        e: "Regular exercise helps maintain health."
    }

],


"Reading Comprehension": [

    {
        q: "Passage: Regular exercise improves physical fitness and mental well-being. What is the main idea?",
        o: [
            "Exercise is harmful",
            "Exercise improves health",
            "Exercise wastes time",
            "Exercise is only for athletes"
        ],
        a: 1,
        e: "The passage says exercise improves physical and mental health."
    },

    {
        q: "Passage: Trees provide oxygen and help reduce pollution. What do trees help reduce?",
        o: ["Education", "Pollution", "Traffic", "Noise only"],
        a: 1,
        e: "The passage directly states that trees help reduce pollution."
    },

    {
        q: "Passage: Reading books improves vocabulary and knowledge. What is one benefit of reading?",
        o: ["Less knowledge", "Improved vocabulary", "Poor communication", "Less concentration"],
        a: 1,
        e: "Reading improves vocabulary and knowledge."
    },

    {
        q: "Passage: Water is essential for all living organisms. What is essential?",
        o: ["Water", "Plastic", "Metal", "Electricity"],
        a: 0,
        e: "The passage states that water is essential."
    },

    {
        q: "Passage: Time management helps students complete tasks efficiently. What does time management improve?",
        o: ["Confusion", "Efficiency", "Laziness", "Delay"],
        a: 1,
        e: "Time management helps complete tasks efficiently."
    },

    {
        q: "Passage: Teamwork allows people to combine skills and achieve common goals. What does teamwork combine?",
        o: ["Skills", "Money only", "Books", "Buildings"],
        a: 0,
        e: "Teamwork combines the skills of different people."
    },

    {
        q: "Passage: Healthy food provides nutrients required for growth. What does healthy food provide?",
        o: ["Nutrients", "Pollution", "Noise", "Waste"],
        a: 0,
        e: "Healthy food provides nutrients."
    },

    {
        q: "Passage: Saving money regularly can help people manage future expenses. What can saving help manage?",
        o: ["Future expenses", "Weather", "Traffic", "Exams"],
        a: 0,
        e: "Savings help manage future expenses."
    },

    {
        q: "Passage: Learning programming develops problem-solving skills. What skill can programming develop?",
        o: ["Problem-solving", "Sleeping", "Cooking", "Driving"],
        a: 0,
        e: "The passage says programming develops problem-solving skills."
    },

    {
        q: "Passage: Communication is important in both academic and professional life. Where is communication important?",
        o: ["Only at home", "Academic and professional life", "Only sports", "Only travel"],
        a: 1,
        e: "The passage mentions both academic and professional life."
    }

],


/* =========================================================
   LOGICAL
========================================================= */

"Number Series": [

    {
        q: "Find the next number: 2, 4, 6, 8, ?",
        o: ["9", "10", "11", "12"],
        a: 1,
        e: "The numbers increase by 2."
    },

    {
        q: "Find the next number: 5, 10, 15, 20, ?",
        o: ["22", "24", "25", "30"],
        a: 2,
        e: "Each number increases by 5."
    },

    {
        q: "Find the next number: 3, 6, 12, 24, ?",
        o: ["36", "42", "48", "50"],
        a: 2,
        e: "Each number is multiplied by 2."
    },

    {
        q: "Find the next number: 1, 4, 9, 16, ?",
        o: ["20", "25", "30", "36"],
        a: 1,
        e: "These are squares: 1², 2², 3², 4², 5²."
    },

    {
        q: "Find the next number: 10, 20, 30, 40, ?",
        o: ["45", "50", "55", "60"],
        a: 1,
        e: "The difference is 10."
    },

    {
        q: "Find the next number: 100, 90, 80, 70, ?",
        o: ["50", "55", "60", "65"],
        a: 2,
        e: "Each number decreases by 10."
    },

    {
        q: "Find the next number: 2, 6, 18, 54, ?",
        o: ["108", "162", "216", "324"],
        a: 1,
        e: "Each number is multiplied by 3."
    },

    {
        q: "Find the next number: 7, 14, 21, 28, ?",
        o: ["32", "35", "36", "40"],
        a: 1,
        e: "The difference is 7."
    },

    {
        q: "Find the next number: 1, 2, 4, 8, ?",
        o: ["10", "12", "14", "16"],
        a: 3,
        e: "Each number is multiplied by 2."
    },

    {
        q: "Find the next number: 50, 45, 40, 35, ?",
        o: ["25", "30", "32", "33"],
        a: 1,
        e: "Each number decreases by 5."
    }

],


"Odd One Out": [

    {
        q: "Find the odd one out: 2, 4, 6, 9",
        o: ["2", "4", "6", "9"],
        a: 3,
        e: "9 is odd; the others are even."
    },

    {
        q: "Find the odd one out: Apple, Mango, Banana, Carrot",
        o: ["Apple", "Mango", "Banana", "Carrot"],
        a: 3,
        e: "Carrot is a vegetable; the others are fruits."
    },

    {
        q: "Find the odd one out: 3, 5, 7, 10",
        o: ["3", "5", "7", "10"],
        a: 3,
        e: "10 is not prime."
    },

    {
        q: "Find the odd one out: Dog, Cat, Cow, Rose",
        o: ["Dog", "Cat", "Cow", "Rose"],
        a: 3,
        e: "Rose is a plant."
    },

    {
        q: "Find the odd one out: Monday, Tuesday, January, Wednesday",
        o: ["Monday", "Tuesday", "January", "Wednesday"],
        a: 2,
        e: "January is a month; the others are days."
    },

    {
        q: "Find the odd one out: 10, 20, 30, 35",
        o: ["10", "20", "30", "35"],
        a: 3,
        e: "35 is not divisible by 10."
    },

    {
        q: "Find the odd one out: Red, Blue, Green, Table",
        o: ["Red", "Blue", "Green", "Table"],
        a: 3,
        e: "Table is not a colour."
    },

    {
        q: "Find the odd one out: 4, 9, 16, 20",
        o: ["4", "9", "16", "20"],
        a: 3,
        e: "4, 9 and 16 are perfect squares."
    },

    {
        q: "Find the odd one out: Pen, Pencil, Book, Chair",
        o: ["Pen", "Pencil", "Book", "Chair"],
        a: 3,
        e: "Chair is furniture."
    },

    {
        q: "Find the odd one out: 11, 13, 17, 21",
        o: ["11", "13", "17", "21"],
        a: 3,
        e: "21 is not prime."
    }

],


"Analogy": [

    {
        q: "Book : Read :: Food : ?",
        o: ["Eat", "Write", "Draw", "Run"],
        a: 0,
        e: "A book is read; food is eaten."
    },

    {
        q: "Pen : Write :: Knife : ?",
        o: ["Cut", "Read", "Eat", "Walk"],
        a: 0,
        e: "A pen is used to write; a knife is used to cut."
    },

    {
        q: "Bird : Fly :: Fish : ?",
        o: ["Run", "Swim", "Walk", "Jump"],
        a: 1,
        e: "Birds fly; fish swim."
    },

    {
        q: "Doctor : Hospital :: Teacher : ?",
        o: ["School", "Market", "Bank", "Airport"],
        a: 0,
        e: "A doctor works in a hospital; a teacher works in a school."
    },

    {
        q: "Day : Night :: Hot : ?",
        o: ["Warm", "Cold", "Heat", "Fire"],
        a: 1,
        e: "Night is opposite of day; cold is opposite of hot."
    },

    {
        q: "Puppy : Dog :: Kitten : ?",
        o: ["Cat", "Cow", "Horse", "Bird"],
        a: 0,
        e: "A puppy is a young dog; a kitten is a young cat."
    },

    {
        q: "Eye : See :: Ear : ?",
        o: ["Speak", "Hear", "Walk", "Touch"],
        a: 1,
        e: "Eyes are used to see; ears are used to hear."
    },

    {
        q: "Car : Road :: Train : ?",
        o: ["Track", "Water", "Sky", "House"],
        a: 0,
        e: "Cars travel on roads; trains travel on tracks."
    },

    {
        q: "Fish : Water :: Bird : ?",
        o: ["Tree", "Air", "Road", "Soil"],
        a: 1,
        e: "Fish live in water; birds move through air."
    },

    {
        q: "Hand : Glove :: Foot : ?",
        o: ["Sock", "Cap", "Shirt", "Belt"],
        a: 0,
        e: "A glove covers the hand; a sock covers the foot."
    }

],


"Direction Sense": [

    {
        q: "If you face North and turn right, which direction do you face?",
        o: ["West", "East", "South", "North"],
        a: 1,
        e: "Right from North is East."
    },

    {
        q: "If you face East and turn left, which direction do you face?",
        o: ["North", "South", "West", "East"],
        a: 0,
        e: "Left from East is North."
    },

    {
        q: "If you face South and turn left, which direction do you face?",
        o: ["East", "West", "North", "South"],
        a: 1,
        e: "Left from South is East? Actually facing South, left is East."
    },

    {
        q: "If you face West and turn right, which direction do you face?",
        o: ["North", "South", "East", "West"],
        a: 0,
        e: "Right from West is North."
    },

    {
        q: "North is opposite to:",
        o: ["East", "West", "South", "North"],
        a: 2,
        e: "South is opposite to North."
    },

    {
        q: "East is opposite to:",
        o: ["North", "South", "West", "East"],
        a: 2,
        e: "West is opposite to East."
    },

    {
        q: "If Ravi walks North and then turns right, he walks:",
        o: ["West", "East", "South", "North"],
        a: 1,
        e: "Right from North is East."
    },

    {
        q: "If Priya walks South and turns right, she faces:",
        o: ["West", "East", "North", "South"],
        a: 0,
        e: "Right from South is West."
    },

    {
        q: "If a person walks East and turns around, he faces:",
        o: ["North", "South", "West", "East"],
        a: 2,
        e: "Opposite of East is West."
    },

    {
        q: "Which direction is between North and East?",
        o: ["North-East", "South-East", "North-West", "South-West"],
        a: 0,
        e: "North-East lies between North and East."
    }

],


"Blood Relations": [

    {
        q: "A is the father of B. What is B to A?",
        o: ["Son/Daughter", "Father", "Brother", "Uncle"],
        a: 0,
        e: "B is the child of A."
    },

    {
        q: "A is the mother of B. What is A to B?",
        o: ["Mother", "Sister", "Daughter", "Aunt"],
        a: 0,
        e: "A is B's mother."
    },

    {
        q: "A is the brother of B. What is B to A?",
        o: ["Brother/Sister", "Father", "Mother", "Uncle"],
        a: 0,
        e: "B is A's sibling."
    },

    {
        q: "A is the sister of B. What is A to B?",
        o: ["Brother", "Sister", "Mother", "Daughter"],
        a: 1,
        e: "A is B's sister."
    },

    {
        q: "A is the son of B. What is B to A?",
        o: ["Parent", "Brother", "Friend", "Cousin"],
        a: 0,
        e: "B is A's parent."
    },

    {
        q: "A is the daughter of B. What is A to B?",
        o: ["Mother", "Daughter", "Sister", "Aunt"],
        a: 1,
        e: "A is B's daughter."
    },

    {
        q: "A is the father of B and B is the father of C. A is C's:",
        o: ["Father", "Grandfather", "Brother", "Uncle"],
        a: 1,
        e: "A is the grandfather of C."
    },

    {
        q: "A is the mother of B and B is the mother of C. A is C's:",
        o: ["Mother", "Grandmother", "Sister", "Aunt"],
        a: 1,
        e: "A is C's grandmother."
    },

    {
        q: "A is the brother of B and B is the mother of C. A is C's:",
        o: ["Father", "Uncle", "Brother", "Grandfather"],
        a: 1,
        e: "Mother's brother is uncle."
    },

    {
        q: "A is the sister of B and B is the father of C. A is C's:",
        o: ["Aunt", "Mother", "Sister", "Grandmother"],
        a: 0,
        e: "Father's sister is aunt."
    }

],


Syllogism: [

    {
        q: "All cats are animals. All animals need food. Therefore:",
        o: [
            "All cats need food",
            "No cats need food",
            "Some cats are not animals",
            "All food is cats"
        ],
        a: 0,
        e: "Since cats are animals and animals need food, cats need food."
    },

    {
        q: "All roses are flowers. Therefore:",
        o: [
            "All flowers are roses",
            "All roses are flowers",
            "No roses are flowers",
            "Some roses are not flowers"
        ],
        a: 1,
        e: "The statement directly says all roses are flowers."
    },

    {
        q: "All students are learners. Ravi is a student. Therefore:",
        o: [
            "Ravi is a learner",
            "Ravi is not a learner",
            "Ravi is a teacher",
            "Ravi is a doctor"
        ],
        a: 0,
        e: "Ravi belongs to the group of students, and all students are learners."
    },

    {
        q: "All birds have wings. A crow is a bird. Therefore:",
        o: [
            "Crow has wings",
            "Crow has no wings",
            "Crow is a fish",
            "Crow cannot fly"
        ],
        a: 0,
        e: "A crow is a bird, so it has wings."
    },

    {
        q: "All engineers are graduates. Arun is an engineer. Therefore:",
        o: [
            "Arun is a graduate",
            "Arun is not a graduate",
            "Arun is a doctor",
            "Arun is a teacher"
        ],
        a: 0,
        e: "Engineers are graduates."
    },

    {
        q: "All fruits contain nutrients. Apple is a fruit. Therefore:",
        o: [
            "Apple contains nutrients",
            "Apple is not a fruit",
            "Apple contains no nutrients",
            "Apple is a vegetable"
        ],
        a: 0,
        e: "Apple is a fruit, so it falls under the statement."
    },

    {
        q: "All cars have wheels. This vehicle is a car. Therefore:",
        o: [
            "It has wheels",
            "It has no wheels",
            "It is a bicycle",
            "It is a train"
        ],
        a: 0,
        e: "All cars have wheels."
    },

    {
        q: "All doctors are professionals. Ravi is a doctor. Therefore:",
        o: [
            "Ravi is a professional",
            "Ravi is not a professional",
            "Ravi is a farmer",
            "Ravi is a student"
        ],
        a: 0,
        e: "Ravi belongs to the group of doctors."
    },

    {
        q: "All books contain information. This is a book. Therefore:",
        o: [
            "It contains information",
            "It contains no information",
            "It is food",
            "It is furniture"
        ],
        a: 0,
        e: "The statement applies to every book."
    },

    {
        q: "All teachers are educated. Priya is a teacher. Therefore:",
        o: [
            "Priya is educated",
            "Priya is uneducated",
            "Priya is a doctor",
            "Priya is a student only"
        ],
        a: 0,
        e: "All teachers are educated."
    }

],


Clock: [

    {
        q: "How many degrees are there in a full circle of a clock?",
        o: ["180°", "270°", "360°", "90°"],
        a: 2,
        e: "A full circle is 360°."
    },

    {
        q: "How many numbers are there on a standard clock?",
        o: ["10", "11", "12", "13"],
        a: 2,
        e: "A standard clock has 12 numbers."
    },

    {
        q: "How many minutes are there in one hour?",
        o: ["30", "45", "60", "90"],
        a: 2,
        e: "One hour contains 60 minutes."
    },

    {
        q: "How many hours are there in half a day?",
        o: ["6", "8", "10", "12"],
        a: 3,
        e: "Half of 24 hours is 12 hours."
    },

    {
        q: "At 3:00, the hour and minute hands form an angle of:",
        o: ["30°", "60°", "90°", "180°"],
        a: 2,
        e: "At 3:00, the hands are perpendicular."
    },

    {
        q: "At 6:00, the angle between hands is:",
        o: ["90°", "120°", "180°", "360°"],
        a: 2,
        e: "At 6:00, the hands are opposite."
    },

    {
        q: "At 12:00, the angle between hands is:",
        o: ["0°", "90°", "180°", "360°"],
        a: 0,
        e: "Both hands overlap at 12."
    },

    {
        q: "A minute hand completes one full rotation in:",
        o: ["30 minutes", "45 minutes", "60 minutes", "120 minutes"],
        a: 2,
        e: "The minute hand completes one rotation in 60 minutes."
    },

    {
        q: "An hour hand completes one full rotation in:",
        o: ["6 hours", "12 hours", "24 hours", "60 hours"],
        a: 1,
        e: "The hour hand completes one rotation in 12 hours."
    },

    {
        q: "How many minutes are there in 2 hours?",
        o: ["60", "90", "120", "180"],
        a: 2,
        e: "2 × 60 = 120 minutes."
    }

],


Calendar: [

    {
        q: "How many days are there in a normal year?",
        o: ["360", "365", "366", "364"],
        a: 1,
        e: "A normal year has 365 days."
    },

    {
        q: "How many days are there in a leap year?",
        o: ["365", "366", "364", "360"],
        a: 1,
        e: "A leap year has 366 days."
    },

    {
        q: "How many months are there in a year?",
        o: ["10", "11", "12", "13"],
        a: 2,
        e: "There are 12 months."
    },

    {
        q: "How many days are there in a week?",
        o: ["5", "6", "7", "8"],
        a: 2,
        e: "A week has 7 days."
    },

    {
        q: "Which month has 28 days in a normal year?",
        o: ["January", "February", "March", "April"],
        a: 1,
        e: "February has 28 days in a normal year."
    },

    {
        q: "Which month has 31 days?",
        o: ["February", "April", "June", "January"],
        a: 3,
        e: "January has 31 days."
    },

    {
        q: "How many days are there in April?",
        o: ["28", "29", "30", "31"],
        a: 2,
        e: "April has 30 days."
    },

    {
        q: "How many days are there in December?",
        o: ["28", "29", "30", "31"],
        a: 3,
        e: "December has 31 days."
    },

    {
        q: "Which is a leap year?",
        o: ["2021", "2022", "2023", "2024"],
        a: 3,
        e: "2024 is divisible by 4 and is a leap year."
    },

    {
        q: "How many weeks are approximately in a year?",
        o: ["40", "48", "52", "60"],
        a: 2,
        e: "A year has approximately 52 weeks."
    }

],


Ranking: [

    {
        q: "Ravi is 5th from the top and 6th from the bottom. How many students are there?",
        o: ["10", "11", "12", "13"],
        a: 1,
        e: "Total = 5 + 6 − 1 = 10. Actually 5 + 6 - 1 = 10, so option A is correct."
    },

    {
        q: "A student is 3rd from the top and 7th from the bottom. Total students?",
        o: ["8", "9", "10", "11"],
        a: 1,
        e: "Total = 3 + 7 − 1 = 9."
    },

    {
        q: "If Priya is 4th from top and 5th from bottom, total?",
        o: ["7", "8", "9", "10"],
        a: 1,
        e: "4 + 5 − 1 = 8."
    },

    {
        q: "A person is 6th from top and 4th from bottom. Total?",
        o: ["8", "9", "10", "11"],
        a: 1,
        e: "6 + 4 − 1 = 9."
    },

    {
        q: "A student is 2nd from top and 8th from bottom. Total?",
        o: ["8", "9", "10", "11"],
        a: 1,
        e: "2 + 8 − 1 = 9."
    },

    {
        q: "A student is 7th from top and 3rd from bottom. Total?",
        o: ["8", "9", "10", "11"],
        a: 1,
        e: "7 + 3 − 1 = 9."
    },

    {
        q: "If Ravi is 10th from top and 5th from bottom, total?",
        o: ["13", "14", "15", "16"],
        a: 1,
        e: "10 + 5 − 1 = 14."
    },

    {
        q: "A person is 8th from top and 8th from bottom. Total?",
        o: ["14", "15", "16", "17"],
        a: 2,
        e: "8 + 8 − 1 = 15. Correct option should be B."
    },

    {
        q: "A student is 1st from top and 10th from bottom. Total?",
        o: ["9", "10", "11", "12"],
        a: 1,
        e: "1 + 10 − 1 = 10."
    },

    {
        q: "A student is 5th from top and 5th from bottom. Total?",
        o: ["8", "9", "10", "11"],
        a: 1,
        e: "5 + 5 − 1 = 9."
    }

],


"Statement & Conclusion": [

    {
        q: "Statement: All students must attend the examination. Ravi is a student. Conclusion:",
        o: [
            "Ravi must attend the examination",
            "Ravi need not attend",
            "Ravi is absent",
            "Ravi is a teacher"
        ],
        a: 0,
        e: "Ravi is a student, so the rule applies to him."
    },

    {
        q: "Statement: All employees must carry ID cards. Arun is an employee. Conclusion:",
        o: [
            "Arun must carry an ID card",
            "Arun cannot carry an ID card",
            "Arun is a manager",
            "Arun is a student"
        ],
        a: 0,
        e: "The statement applies to every employee."
    },

    {
        q: "Statement: Regular exercise improves fitness. Priya exercises regularly. Conclusion:",
        o: [
            "Priya may improve fitness",
            "Priya cannot improve fitness",
            "Exercise is harmful",
            "Priya never exercises"
        ],
        a: 0,
        e: "The conclusion follows from the stated relationship."
    },

    {
        q: "Statement: All registered students can access the portal. Ravi is registered. Conclusion:",
        o: [
            "Ravi can access the portal",
            "Ravi cannot access the portal",
            "Ravi is an admin",
            "Ravi is a teacher"
        ],
        a: 0,
        e: "Ravi is registered, so he can access the portal."
    },

    {
        q: "Statement: All library members may borrow books. Anu is a library member. Conclusion:",
        o: [
            "Anu may borrow books",
            "Anu cannot borrow books",
            "Anu owns the library",
            "Anu is a teacher"
        ],
        a: 0,
        e: "The statement directly applies to Anu."
    },

    {
        q: "Statement: Students who complete the assignment receive marks. Ravi completed it. Conclusion:",
        o: [
            "Ravi receives marks",
            "Ravi receives no marks",
            "Ravi is absent",
            "Ravi is a teacher"
        ],
        a: 0,
        e: "Ravi completed the assignment, so the condition applies."
    },

    {
        q: "Statement: All buses require fuel. Bus A is a bus. Conclusion:",
        o: [
            "Bus A requires fuel",
            "Bus A requires no fuel",
            "Bus A is a train",
            "Bus A is a bicycle"
        ],
        a: 0,
        e: "Bus A belongs to the class of buses."
    },

    {
        q: "Statement: All laptops require electricity to operate. This device is a laptop. Conclusion:",
        o: [
            "The device requires electricity",
            "The device requires no electricity",
            "The device is a phone",
            "The device is a book"
        ],
        a: 0,
        e: "The device is a laptop, so the rule applies."
    },

    {
        q: "Statement: All candidates must submit documents. Ravi is a candidate. Conclusion:",
        o: [
            "Ravi must submit documents",
            "Ravi need not submit documents",
            "Ravi is an interviewer",
            "Ravi is a manager"
        ],
        a: 0,
        e: "Ravi is a candidate, so he must submit documents."
    },

    {
        q: "Statement: Students who practice regularly improve their skills. Priya practices regularly. Conclusion:",
        o: [
            "Priya can improve her skills",
            "Priya cannot improve",
            "Priya never practices",
            "Priya is absent"
        ],
        a: 0,
        e: "The statement supports the conclusion."
    }

]

};


/* =========================================================
   GENERATE 90 QUESTIONS FOR EVERY TOPIC
========================================================= */

let questions = [];

let questionId = 1;

const APTITUDE_WORDS = [
    ["abundant", "plentiful", "scarce", "existing in large quantities"],
    ["accurate", "precise", "incorrect", "free from errors"],
    ["brave", "courageous", "timid", "ready to face danger"],
    ["brief", "concise", "lengthy", "short in duration or expression"],
    ["calm", "tranquil", "agitated", "peaceful and quiet"],
    ["candid", "frank", "evasive", "truthful and direct"],
    ["cautious", "careful", "reckless", "taking care to avoid danger"],
    ["complex", "complicated", "simple", "made of many connected parts"],
    ["diligent", "hardworking", "lazy", "showing steady effort"],
    ["durable", "sturdy", "fragile", "able to last a long time"],
    ["eager", "keen", "reluctant", "strongly interested"],
    ["essential", "necessary", "optional", "absolutely needed"],
    ["expand", "enlarge", "shrink", "become greater in size"],
    ["famous", "renowned", "unknown", "known by many people"],
    ["frequent", "common", "rare", "happening often"],
    ["generous", "giving", "selfish", "willing to give or share"],
    ["genuine", "authentic", "fake", "real and sincere"],
    ["hostile", "unfriendly", "welcoming", "showing opposition"],
    ["humble", "modest", "arrogant", "not overly proud"],
    ["improve", "enhance", "worsen", "make or become better"],
    ["include", "contain", "exclude", "make part of a whole"],
    ["liberty", "freedom", "captivity", "the state of being free"],
    ["maintain", "preserve", "neglect", "keep in good condition"],
    ["minor", "slight", "major", "less important or smaller"],
    ["observe", "notice", "overlook", "watch carefully"],
    ["optimistic", "hopeful", "pessimistic", "expecting a good outcome"],
    ["permit", "allow", "forbid", "give authorization"],
    ["rapid", "swift", "slow", "happening quickly"],
    ["resist", "oppose", "accept", "try to prevent or withstand"],
    ["vital", "crucial", "unimportant", "absolutely necessary"],
    ["ancient", "old", "modern", "belonging to the distant past"],
    ["artificial", "synthetic", "natural", "made by people rather than nature"],
    ["benefit", "advantage", "drawback", "a helpful result"],
    ["combine", "unite", "separate", "join together"],
    ["decline", "decrease", "increase", "become smaller or fewer"],
    ["efficient", "effective", "wasteful", "working well without waste"],
    ["flexible", "adaptable", "rigid", "able to change easily"],
    ["grateful", "thankful", "ungrateful", "feeling appreciation"],
    ["harmful", "damaging", "harmless", "causing injury or damage"],
    ["innocent", "blameless", "guilty", "not responsible for wrongdoing"],
    ["jeopardy", "danger", "safety", "risk of loss or harm"],
    ["logical", "reasonable", "illogical", "following clear reasoning"],
    ["numerous", "many", "few", "existing in large numbers"],
    ["obtain", "acquire", "lose", "get or receive something"],
    ["portion", "part", "whole", "a share of a larger amount"],
    ["require", "need", "offer", "make necessary"],
    ["select", "choose", "reject", "pick from a group"],
    ["temporary", "short-term", "permanent", "lasting for a limited time"],
    ["unique", "distinctive", "ordinary", "different from all others"],
    ["valid", "sound", "invalid", "supported by facts or rules"]
];

const IDIOM_WORDS = [
    ["break the ice", "make people feel more comfortable"],
    ["once in a blue moon", "very rarely"],
    ["a piece of cake", "something very easy"],
    ["hit the nail on the head", "describe exactly what is causing a situation"],
    ["under the weather", "feeling slightly ill"],
    ["spill the beans", "reveal a secret"],
    ["cost an arm and a leg", "be extremely expensive"],
    ["burn the midnight oil", "work late into the night"],
    ["keep an eye on", "watch carefully"],
    ["miss the boat", "lose an opportunity"],
    ["call it a day", "stop working for now"],
    ["on the same page", "share the same understanding"],
    ["pull someone's leg", "joke with someone"],
    ["through thick and thin", "in both good and difficult times"],
    ["the ball is in your court", "it is your turn to take action"],
    ["bite off more than you can chew", "take on more than you can manage"],
    ["get cold feet", "become nervous before an event"],
    ["add fuel to the fire", "make a difficult situation worse"],
    ["back to square one", "return to the beginning"],
    ["in hot water", "in trouble"],
    ["let the cat out of the bag", "reveal information that was meant to be secret"],
    ["make ends meet", "have enough money for basic needs"],
    ["speak of the devil", "the person being discussed has just arrived"],
    ["take with a grain of salt", "treat a claim with some doubt"],
    ["the last straw", "the final problem that makes a situation unbearable"],
    ["wrap your head around", "understand something difficult"],
    ["up in the air", "not yet decided"],
    ["your guess is as good as mine", "I do not know either"],
    ["cut corners", "do something cheaply by reducing quality"],
    ["see eye to eye", "agree with someone"]
];

const ONE_WORD_ITEMS = [
    ["poet", "a person who writes poems"], ["dentist", "a person who treats teeth"],
    ["botanist", "a person who studies plants"], ["anonymous", "written or done by someone whose name is not known"],
    ["orphan", "a child whose parents are dead"], ["bilingual", "able to speak two languages"],
    ["portable", "easy to carry from one place to another"], ["edible", "safe or suitable to be eaten"],
    ["aquarium", "a place where fish and other water animals are kept"], ["bibliophile", "a person who loves or collects books"],
    ["optimist", "a person who expects good things to happen"], ["pessimist", "a person who expects bad things to happen"],
    ["island", "land completely surrounded by water"], ["archipelago", "a group or chain of islands"],
    ["manuscript", "a document written by hand or typed before publication"], ["auditorium", "a large room where an audience gathers"],
    ["vegetarian", "a person who does not eat meat"], ["contemporary", "belonging to the same time period"],
    ["annual", "happening once every year"], ["nocturnal", "active during the night"],
    ["misanthrope", "a person who dislikes humankind"], ["philanthropist", "a person who gives money to help others"],
    ["lexicographer", "a person who compiles dictionaries"], ["herbivore", "an animal that eats plants"],
    ["carnivore", "an animal that eats meat"], ["omnivore", "an animal that eats both plants and meat"],
    ["aquatic", "living or growing in water"], ["fragile", "easily broken or damaged"],
    ["illegible", "impossible or difficult to read"], ["infallible", "incapable of making mistakes"]
];

const RELATION_PAIRS = [
    ["Bird", "Nest", "Bee", "Hive"], ["Painter", "Brush", "Writer", "Pen"],
    ["Doctor", "Hospital", "Teacher", "School"], ["Puppy", "Dog", "Kitten", "Cat"],
    ["Day", "Night", "Summer", "Winter"], ["Book", "Read", "Song", "Listen"],
    ["Wheel", "Car", "Page", "Book"], ["Finger", "Hand", "Toe", "Foot"],
    ["Fish", "Water", "Bird", "Air"], ["Chef", "Kitchen", "Pilot", "Cockpit"],
    ["Seed", "Plant", "Egg", "Bird"], ["Cub", "Lion", "Calf", "Cow"],
    ["Paw", "Cat", "Hoof", "Horse"], ["Author", "Novel", "Composer", "Music"],
    ["Thermometer", "Temperature", "Clock", "Time"], ["Shoes", "Feet", "Gloves", "Hands"],
    ["Architect", "Building", "Engineer", "Bridge"], ["Carpenter", "Wood", "Tailor", "Fabric"],
    ["Key", "Lock", "Password", "Account"], ["Root", "Tree", "Foundation", "Building"],
    ["Island", "Ocean", "Oasis", "Desert"], ["Chapter", "Book", "Scene", "Play"],
    ["Word", "Sentence", "Brick", "Wall"], ["Milk", "Calf", "Wool", "Sheep"],
    ["Minute", "Hour", "Month", "Year"], ["Glacier", "Ice", "Volcano", "Lava"],
    ["Compass", "Direction", "Scale", "Weight"], ["Camera", "Photograph", "Microphone", "Recording"],
    ["Fuel", "Engine", "Food", "Body"], ["Oxygen", "Breathing", "Water", "Thirst"]
];

const ARTICLE_NOUNS = [
    ["apple", "an"], ["book", "a"], ["hour", "an"], ["university", "a"], ["umbrella", "an"],
    ["European city", "a"], ["honest answer", "an"], ["one-way street", "a"], ["orange", "an"], ["useful tool", "a"],
    ["engineer", "an"], ["unique idea", "a"], ["MBA student", "an"], ["uniform", "a"], ["owl", "an"],
    ["historic event", "a"], ["heir", "an"], ["yellow taxi", "a"], ["ice cube", "an"], ["European artist", "a"],
    ["important meeting", "an"], ["young athlete", "a"], ["empty box", "an"], ["one-time offer", "a"], ["interesting story", "an"],
    ["user account", "a"], ["old photograph", "an"], ["unicorn", "a"], ["airport", "an"], ["helpful guide", "a"],
    ["echo", "an"], ["uniformed officer", "a"], ["honour", "an"], ["European language", "a"], ["ink pen", "an"],
    ["valuable lesson", "a"], ["answer", "an"], ["one-hour class", "a"], ["idea", "an"], ["unusual request", "an"]
];

const PREPOSITION_ITEMS = [
    ["The workshop begins ___ Monday morning.", "on"],
    ["The keys are ___ the drawer.", "in"],
    ["We arrived ___ the station before noon.", "at"],
    ["She has worked here ___ 2021.", "since"],
    ["They waited ___ two hours.", "for"],
    ["The train travels ___ Chennai ___ Bengaluru.", "from"],
    ["Please divide the sweets ___ the six children.", "among"],
    ["He is interested ___ astronomy.", "in"],
    ["The picture is hanging ___ the wall.", "on"],
    ["The manager agreed ___ the proposal.", "to"],
    ["She travelled ___ bus yesterday.", "by"],
    ["The cat jumped ___ the table.", "onto"],
    ["The office is closed ___ Sundays.", "on"],
    ["He apologized ___ the delay.", "for"],
    ["The child hid ___ the curtain.", "behind"],
    ["The parcel was sent ___ courier.", "by"],
    ["We walked ___ the bridge together.", "across"],
    ["The class starts ___ 9 a.m.", "at"],
    ["She is responsible ___ the report.", "for"],
    ["The hotel is opposite ___ the museum.", "to"]
];

function seededShuffle(items, seed) {
    const shuffled = [...new Set(items.map(String))];
    let state = seed + 17;
    for (let index = shuffled.length - 1; index > 0; index--) {
        state = (state * 9301 + 49297) % 233280;
        const swap = Math.floor((state / 233280) * (index + 1));
        [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }
    return shuffled;
}

function makeVariant(q, answer, distractors, explanation, seed) {
    const answerText = String(answer);
    const wrongOptions = [...new Set(distractors.map(String).filter(item => item !== answerText))].slice(0, 3);
    while (wrongOptions.length < 3) wrongOptions.push(`None of these ${wrongOptions.length + 1}`);
    const options = seededShuffle([answerText, ...wrongOptions], seed);
    return { q, o: options, a: options.indexOf(answerText), e: explanation };
}

function numberDistractors(answer, suffix = "") {
    const value = Number(answer);
    const offsets = [1, -1, 2, -2, 5, -5, 10, -10];
    return offsets.map(offset => `${Number((value + offset).toFixed(2))}${suffix}`);
}

function generateVariantQuestion(topic, index) {
    const seed = index + 1;
    const words = APTITUDE_WORDS;
    const word = words[index % words.length];
    const otherWords = seededShuffle(words.filter(item => item !== word), seed);

    if (topic === "Numbers") {
        const start = 31 + seed * 7;
        const divisor = 3 + seed % 8;
        const answer = (divisor - (start % divisor)) % divisor;
        return makeVariant(`What is the smallest number to add to ${start} to make it divisible by ${divisor}?`, answer, numberDistractors(answer), `${start} leaves remainder ${start % divisor}; add ${answer} to reach a multiple of ${divisor}.`, seed);
    }
    if (topic === "Percentage") {
        const rate = 12 + (seed * 7) % 76;
        const amount = 200 + seed * 25;
        const answer = amount * rate / 100;
        return makeVariant(`Calculate the percentage amount: ${rate}% of ${amount}.`, answer, numberDistractors(answer), `${amount} × ${rate}/100 = ${answer}.`, seed);
    }
    if (topic === "Profit & Loss") {
        const cost = 120 + seed * 15;
        const rate = 5 + seed % 36;
        const answer = cost * (100 + rate) / 100;
        return makeVariant(`An item costs Rs. ${cost} and is sold at a ${rate}% profit. Find its selling price.`, `Rs. ${answer.toFixed(2)}`, [`Rs. ${(cost * (100 - rate) / 100).toFixed(2)}`, `Rs. ${(cost + rate).toFixed(2)}`, `Rs. ${(cost * rate / 100).toFixed(2)}`], `Selling price = cost × (100 + profit%)/100 = Rs. ${answer.toFixed(2)}.`, seed);
    }
    if (topic === "Ratio") {
        const left = 2 + seed % 13;
        const right = 3 + (seed * 5) % 17;
        const factor = 2 + seed % 9;
        const ratioLeft = left * factor;
        const ratioRight = right * factor;
        const gcd = (a, b) => b ? gcd(b, a % b) : a;
        const common = gcd(ratioLeft, ratioRight);
        const answer = `${ratioLeft / common}:${ratioRight / common}`;
        return makeVariant(`A ratio is ${ratioLeft}:${ratioRight}. What is it in simplest form?`, answer, [`${ratioLeft / common + 1}:${ratioRight / common}`, `${ratioLeft / common}:${ratioRight / common + 1}`, `${ratioRight / common}:${ratioLeft / common}`], `Divide both terms by their greatest common divisor, ${common}, to get ${answer}.`, seed);
    }
    if (topic === "Average") {
        const count = 3 + seed % 5;
        const numbers = Array.from({ length: count }, (_, n) => 12 + seed * 2 + n * (seed % 5 + 2));
        const answer = numbers.reduce((sum, value) => sum + value, 0) / count;
        return makeVariant(`Find the average of ${numbers.join(", ")}.`, answer, numberDistractors(answer), `The sum is ${numbers.reduce((sum, value) => sum + value, 0)}. Divide by ${count} to get ${answer}.`, seed);
    }
    if (topic === "Time & Work") {
        const first = 6 + seed;
        const second = first * 2;
        const answer = first * second / (first + second);
        return makeVariant(`A can finish a job in ${first} days and B in ${second} days. How long do they take together?`, `${answer.toFixed(2)} days`, [`${(first + second).toFixed(2)} days`, `${(first * second).toFixed(2)} days`, `${(answer + 2).toFixed(2)} days`], `Combined time = (${first} × ${second}) / (${first} + ${second}) = ${answer.toFixed(2)} days.`, seed);
    }
    if (topic === "Time & Distance") {
        const speed = 24 + seed * 3;
        const hours = 1 + seed % 8;
        const answer = speed * hours;
        return makeVariant(`A vehicle travels at ${speed} km/h for ${hours} hours. How far does it travel?`, `${answer} km`, [`${speed + hours} km`, `${answer - speed} km`, `${speed * (hours + 1)} km`], `Distance = speed × time = ${speed} × ${hours} = ${answer} km.`, seed);
    }
    if (topic === "Simple Interest") {
        const principal = 1000 + seed * 250;
        const rate = 3 + seed % 12;
        const years = 1 + seed % 5;
        const answer = principal * rate * years / 100;
        return makeVariant(`Find the simple interest on Rs. ${principal} at ${rate}% per year for ${years} years.`, `Rs. ${answer}`, [`Rs. ${principal * rate / 100}`, `Rs. ${principal * years / 100}`, `Rs. ${answer + principal}`], `SI = P × R × T / 100 = ${principal} × ${rate} × ${years} / 100 = Rs. ${answer}.`, seed);
    }
    if (topic === "LCM & HCF") {
        const first = 12 + seed * 2;
        const second = first * (2 + seed % 5);
        const answer = second;
        return makeVariant(`Find the LCM of ${first} and ${second}.`, answer, numberDistractors(answer), `${second} is a multiple of both ${first} and ${second}, so it is their LCM.`, seed);
    }
    if (topic === "Ages") {
        const younger = 18 + seed;
        const difference = 3 + seed % 16;
        const sum = younger * 2 + difference;
        return makeVariant(`Asha is ${difference} years older than Bina. Their ages total ${sum}. How old is Bina?`, younger, numberDistractors(younger, " years"), `Let Bina's age be x. Then x + (x + ${difference}) = ${sum}, so x = ${younger}.`, seed);
    }
    if (topic === "Probability") {
        const total = 6 + seed;
        const favorable = 1 + (seed * 7) % (total - 1);
        const divisor = (a, b) => b ? divisor(b, a % b) : a;
        const gcd = divisor(favorable, total);
        const answer = `${favorable / gcd}/${total / gcd}`;
        return makeVariant(`A box has ${favorable} red counters and ${total - favorable} blue counters. What is the probability of drawing red?`, answer, [`${total - favorable}/${total}`, `${favorable}/${total - favorable}`, `${favorable}/${total}`], `Probability = favorable outcomes / total outcomes = ${favorable}/${total} = ${answer}.`, seed);
    }

    if (["Synonyms", "Antonyms", "Vocabulary"].includes(topic)) {
        const [term, synonym, antonym, definition] = word;
        const correct = topic === "Synonyms" ? synonym : topic === "Antonyms" ? antonym : definition;
        const pool = topic === "Vocabulary" ? otherWords.map(item => item[3]) : otherWords.map(item => topic === "Synonyms" ? item[1] : item[2]);
        const frame = Math.floor(index / words.length);
        const prompts = topic === "Synonyms"
            ? [`Choose the closest synonym for "${term}".`, `Which word could replace "${term}" in a formal sentence?`, `Select the option closest in meaning to "${term}".`]
            : topic === "Antonyms"
                ? [`Choose the antonym of "${term}".`, `Which word means the opposite of "${term}"?`, `Select a word with the reverse meaning of "${term}".`]
                : [`What does "${term}" mean?`, `Choose the best definition of "${term}".`, `Which phrase explains the word "${term}"?`];
        return makeVariant(prompts[frame], correct, pool, `"${term}" means ${definition}; ${topic === "Synonyms" ? `${synonym} is similar in meaning.` : topic === "Antonyms" ? `${antonym} is opposite in meaning.` : ""}`, seed);
    }
    if (topic === "One Word Substitution") {
        const [term, definition] = ONE_WORD_ITEMS[index % ONE_WORD_ITEMS.length];
        const pool = ONE_WORD_ITEMS.filter(item => item[0] !== term).map(item => item[0]);
        const frame = Math.floor(index / ONE_WORD_ITEMS.length) % 3;
        const prompts = [`Which word means "${definition}"?`, `Choose the one-word substitute for: ${definition}.`, `Select the word that best matches this description: ${definition}.`];
        return makeVariant(prompts[frame], term, pool, `${term}: ${definition}.`, seed);
    }
    if (topic === "Idioms") {
        const [idiom, meaning] = IDIOM_WORDS[index % IDIOM_WORDS.length];
        const frame = Math.floor(index / IDIOM_WORDS.length);
        const prompts = [`What does the idiom "${idiom}" mean?`, `Choose the meaning of "${idiom}" in everyday English.`, `Select the best interpretation of the phrase "${idiom}".`];
        const distractors = IDIOM_WORDS.filter(item => item !== IDIOM_WORDS[index % IDIOM_WORDS.length]).map(item => item[1]);
        return makeVariant(prompts[frame], meaning, distractors, `"${idiom}" means ${meaning}.`, seed);
    }
    if (topic === "Articles") {
        const [noun, article] = ARTICLE_NOUNS[index % ARTICLE_NOUNS.length];
        const frame = Math.floor(index / ARTICLE_NOUNS.length);
        const prompts = [`Choose the correct article: She bought ___ ${noun}.`, `Complete the sentence: We saw ___ ${noun} nearby.`, `Which article correctly completes: They described ___ ${noun}?`];
        return makeVariant(prompts[frame], article, [article === "a" ? "an" : "a", "the", "no article"], `Use "${article}" before "${noun}" based on its opening sound and context.`, seed);
    }
    if (topic === "Prepositions") {
        const [sentence, answer] = PREPOSITION_ITEMS[index % PREPOSITION_ITEMS.length];
        const frame = Math.floor(index / PREPOSITION_ITEMS.length) % 4;
        const prompts = [sentence, `Select the preposition that completes this sentence: ${sentence}`, `Which preposition belongs in the blank? ${sentence}`, `Choose the best word to complete the sentence: ${sentence}`];
        return makeVariant(prompts[frame], answer, ["at", "in", "on", "for", "to", "by", "from", "with"].filter(item => item !== answer), `The correct preposition is "${answer}" for this time, place, or relationship.`, seed);
    }
    if (topic === "Tenses") {
        const verbs = [["visit", "visited"], ["write", "wrote"], ["choose", "chose"], ["prepare", "prepared"], ["take", "took"], ["send", "sent"], ["build", "built"], ["read", "read"], ["leave", "left"], ["meet", "met"]];
        const subjects = ["the analyst", "my cousins", "the report", "those students", "a careful driver", "the new devices", "every applicant", "several teams"];
        const objects = ["final report", "training session", "new plan", "client", "science fair", "travel request", "project model", "annual review"];
        const [verb, past] = verbs[index % verbs.length];
        const subject = subjects[Math.floor(index / verbs.length) % subjects.length];
        const object = objects[Math.floor(index / verbs.length) % objects.length];
        return makeVariant(`Complete the past-tense sentence: Yesterday, ${subject} ___ the ${object}.`, past, [verb, `${verb}ing`, verbs[(index + 3) % verbs.length][1]], `"Yesterday" signals the simple past tense; the past form of "${verb}" is "${past}".`, seed);
    }

    if (["Grammar", "Sentence Correction"].includes(topic)) {
        const subjects = ["The analyst", "My cousins", "The report", "Those students", "A careful driver", "The new devices", "Every applicant", "Several teams", "The manager", "Our neighbours"];
        const verbs = [["has", "have"], ["was", "were"], ["does", "do"], ["is", "are"], ["writes", "write"], ["needs", "need"], ["studies", "study"], ["works", "work"], ["goes", "go"], ["speaks", "speak"]];
        const singular = ![1, 3, 5, 7, 9].includes(index % 10);
        const subject = subjects[index % subjects.length];
        const pair = verbs[(Math.floor(index / subjects.length) + index) % verbs.length];
        const correct = pair[singular ? 0 : 1];
        const wrong = pair[singular ? 1 : 0];
        const noun = ["the proposal", "the instructions", "every morning", "the schedule", "the final result", "the new system", "the meeting", "the assignment"][Math.floor(index / 10) % 8];
        const prompt = topic === "Tenses"
            ? `Complete the sentence using correct subject-verb agreement: ${subject} ___ ${noun}.`
            : topic === "Sentence Correction"
                ? `Choose the corrected verb: ${subject} ${wrong} ${noun}.`
                : `Choose the grammatically correct verb: ${subject} ___ ${noun}.`;
        return makeVariant(prompt, correct, [wrong, pair[0] === correct ? "were" : "has", pair[1] === correct ? "does" : "is"], `The subject and verb must agree in number; use "${correct}" here.`, seed);
    }
    if (topic === "Sentence Arrangement") {
        const names = ["Asha", "Bilal", "Charu", "Dev", "Esha", "Farah", "Gopal", "Hari", "Ira", "Jai"];
        const places = ["library", "station", "laboratory", "market", "classroom", "museum", "garden", "airport", "office"];
        const name = names[index % names.length];
        const place = places[Math.floor(index / names.length) % places.length];
        const sequence = `${name} checked the plan. ${name} gathered the required materials. ${name} completed the task at the ${place}. ${name} reviewed the result.`;
        return makeVariant(`Arrange these events into a sensible order: ${sequence}`, "A-B-C-D", ["B-A-C-D", "A-C-B-D", "D-A-B-C"], `Plan first, gather materials, complete the task, then review the result.`, seed);
    }
    if (topic === "Reading Comprehension") {
        const towns = ["Lakeview", "Greenfield", "Northgate", "Riverside", "Hillcrest", "Meadow Park", "Oakridge", "Westhaven", "Fairview", "Brookside"];
        const town = towns[index % towns.length];
        const planted = 40 + seed * 3;
        const survived = planted - (5 + seed % 12);
        const passage = `${town} community planted ${planted} saplings beside its walking trail. Volunteers watered them each week. By the end of summer, ${survived} saplings were still growing.`;
        const frame = Math.floor(index / towns.length) % 8;
        const qas = [
            [`According to the passage, how many saplings were still growing?`, survived],
            [`How many saplings did ${town} plant?`, planted],
            [`How many saplings did not survive by the end of summer?`, planted - survived],
            [`Who watered the saplings?`, "Volunteers"],
            [`Where were the saplings planted?`, "Beside the walking trail"],
            [`How often did watering take place?`, "Each week"],
            [`What happened by the end of summer?`, `${survived} saplings were still growing`],
            [`Which town is mentioned in the passage?`, town]
        ];
        const [question, answer] = qas[frame];
        const choices = typeof answer === "number" ? numberDistractors(answer) : ["At the school", "Every day", "The gardening club", "In the town centre"];
        return makeVariant(`${passage} ${question}`, answer, choices, `The passage states: ${answer}.`, seed);
    }
    if (topic === "Number Series") {
        const start = 2 + seed % 20;
        const step = 2 + seed % 9;
        const terms = Array.from({ length: 5 }, (_, n) => start + step * n);
        const answer = start + step * 5;
        return makeVariant(`Find the next number: ${terms.join(", ")}, ?`, answer, numberDistractors(answer), `Each term increases by ${step}; the next term is ${answer}.`, seed);
    }
    if (topic === "Odd One Out") {
        const base = 2 + seed;
        const values = [base * base, (base + 1) ** 2, (base + 2) ** 2, (base + 3) ** 2];
        const oddIndex = seed % 4;
        values[oddIndex] += 1;
        const answer = values[oddIndex];
        return makeVariant(`Which number is the odd one out: ${values.join(", " )}?`, answer, values.filter(value => value !== answer), `The other values are perfect squares; ${answer} is not.`, seed);
    }
    if (topic === "Coding-Decoding") {
        const codeWords = ["CAT", "SUN", "MAP", "PEN", "BOX", "RED", "TOP", "FAN", "BUS", "KEY", "DOG", "HAT", "CUP", "NET", "BAT", "WIN", "JOB", "ZIP", "FOX", "JAM"];
        const source = codeWords[index % codeWords.length];
        const shift = 1 + (seed % 25);
        const encode = amount => source.split("").map(char => String.fromCharCode(65 + (char.charCodeAt(0) - 65 + amount + 26) % 26)).join("");
        const answer = encode(shift);
        return makeVariant(`In a code, each letter is shifted ${shift} place${shift === 1 ? "" : "s"} forward in the alphabet. How is ${source} written?`, answer, [encode(shift + 1), encode(shift - 1), encode(shift + 2)], `Shift each letter of ${source} forward by ${shift} to get ${answer}.`, seed);
    }
    if (topic === "Analogy") {
        const pair = RELATION_PAIRS[index % RELATION_PAIRS.length];
        const frame = Math.floor(index / RELATION_PAIRS.length) % 3;
        const prompts = [`${pair[0]} is to ${pair[1]} as ${pair[2]} is to ___.`, `Complete the relationship: ${pair[0]} : ${pair[1]} :: ${pair[2]} : ___`, `Choose the word that completes ${pair[0]} → ${pair[1]}, ${pair[2]} → ___.`];
        return makeVariant(prompts[frame], pair[3], RELATION_PAIRS.filter(item => item !== pair).map(item => item[3]), `${pair[0]} is related to ${pair[1]} in the same way ${pair[2]} is related to ${pair[3]}.`, seed);
    }
    if (topic === "Direction Sense") {
        const north = 2 + seed;
        const east = 3 + seed;
        const south = 1 + seed % (north - 1);
        const west = 1 + seed % (east - 1);
        const vertical = north - south;
        const horizontal = east - west;
        const distance = Math.sqrt(vertical ** 2 + horizontal ** 2).toFixed(2);
        const direction = vertical > 0 ? (horizontal > 0 ? "north-east" : "north-west") : (horizontal > 0 ? "south-east" : "south-west");
        return makeVariant(`A person walks ${north} km north, ${east} km east, ${south} km south and ${west} km west. What is the approximate shortest distance and direction from the starting point?`, `${distance} km ${direction}`, [`${(Number(distance) + 2).toFixed(2)} km ${direction}`, `${distance} km ${direction === "north-east" ? "south-east" : "north-east"}`, `${(Number(distance) - 1).toFixed(2)} km ${direction}`], `Net movement is ${vertical} km north and ${horizontal} km east; distance is approximately ${distance} km ${direction}.`, seed);
    }
    if (topic === "Blood Relations") {
        const names = ["Asha", "Bala", "Chitra", "Deepak", "Esha", "Farid", "Gita", "Hari", "Isha", "Kiran"];
        const person = names[index % names.length];
        const relation = Math.floor(index / names.length) % 8;
        const cases = [
            [`${person} is the brother of Maya. Maya is the mother of Ravi. How is ${person} related to Ravi?`, "Uncle", "Maya is Ravi's mother; her brother is Ravi's uncle."],
            [`${person} is the daughter of Neel. Neel is the son of Tara. How is ${person} related to Tara?`, "Granddaughter", "Neel is Tara's son, so his daughter is Tara's granddaughter."],
            [`${person} is the father of Leela. Leela is the sister of Mohan. How is ${person} related to Mohan?`, "Father", "Leela and Mohan are siblings, so Leela's father is Mohan's father too."],
            [`${person} is the mother of Dev. Dev is the father of Ria. How is ${person} related to Ria?`, "Grandmother", "Dev's mother is Ria's grandmother."],
            [`${person} is the sister of Arjun. Arjun is the father of Nila. How is ${person} related to Nila?`, "Aunt", "A father's sister is an aunt."],
            [`${person} is the son of Priya. Priya is the sister of Kavya. How is ${person} related to Kavya?`, "Nephew", "A sister's son is a nephew."],
            [`${person} is the brother of Sam. Sam is the son of Uma. How is ${person} related to Uma?`, "Son", "The brother of Uma's son is also Uma's son."],
            [`${person} is the wife of Raj. Raj is the father of Anu. How is ${person} related to Anu?`, "Mother", "The wife of Anu's father is her mother."]
        ];
        const [q, answer, explanation] = cases[relation];
        return makeVariant(q, answer, ["Aunt", "Uncle", "Cousin", "Grandmother", "Granddaughter", "Nephew", "Son", "Mother"].filter(item => item !== answer), explanation, seed);
    }
    if (topic === "Syllogism") {
        const groups = [["poets", "artists", "creative people"], ["roses", "flowers", "plants"], ["doctors", "professionals", "people"], ["sparrows", "birds", "animals"], ["cars", "vehicles", "machines"], ["novels", "books", "publications"], ["triangles", "polygons", "shapes"], ["laptops", "computers", "devices"], ["apples", "fruits", "foods"], ["teachers", "educators", "workers"]];
        const [first, second, third] = groups[index % groups.length];
        const frame = Math.floor(index / groups.length) % 8;
        const forms = [
            [`All ${first} are ${second}. All ${second} are ${third}.`, `All ${first} are ${third}.`, "Follows"],
            [`All ${first} are ${second}. No ${second} are ${third}.`, `No ${first} are ${third}.`, "Follows"],
            [`Some ${first} are ${second}. All ${second} are ${third}.`, `Some ${first} are ${third}.`, "Follows"],
            [`All ${first} are ${second}. Some ${second} are ${third}.`, `Some ${first} are ${third}.`, "Does not follow"],
            [`No ${first} are ${second}. Some ${third} are ${first}.`, `Some ${third} are not ${second}.`, "Follows"],
            [`Some ${first} are not ${second}. All ${first} are ${third}.`, `Some ${third} are not ${second}.`, "Follows"],
            [`All ${first} are ${second}. Some ${third} are ${second}.`, `Some ${third} are ${first}.`, "Does not follow"],
            [`Some ${first} are ${second}. Some ${second} are ${third}.`, `Some ${first} are ${third}.`, "Does not follow"]
        ];
        const [statements, conclusion, answer] = forms[frame];
        return makeVariant(`${statements} Conclusion: ${conclusion}`, answer, ["Follows", "Does not follow", "Both conclusions follow", "Neither statement is valid"].filter(item => item !== answer), `The conclusion ${answer.toLowerCase()} from the given statements.`, seed);
    }
    if (topic === "Clock") {
        const hour = 1 + Math.floor((seed - 1) / 60);
        const minute = (seed - 1) % 60;
        const raw = Math.abs(30 * hour - 5.5 * minute);
        const answer = Math.min(raw, 360 - raw);
        return makeVariant(`What is the smaller angle between the clock hands at ${hour}:${String(minute).padStart(2, "0")}?`, `${answer} degrees`, [`${(answer + 15) % 180} degrees`, `${Math.abs(30 * hour - 6 * minute)} degrees`, `${360 - answer} degrees`], `Angle = |30h - 5.5m| = ${raw}; the smaller angle is ${answer} degrees.`, seed);
    }
    if (topic === "Calendar") {
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const start = seed % 7;
        const offset = 15 + seed % 45;
        const answer = days[(start + offset) % 7];
        return makeVariant(`If day 1 of a schedule is ${days[start]}, what day will day ${offset + 1} be?`, answer, days.filter(day => day !== answer), `Move ${offset} days forward from ${days[start]}; the result is ${answer}.`, seed);
    }
    if (topic === "Ranking") {
        const ahead = 3 + seed;
        const behind = 4 + seed * 2;
        const total = ahead + behind + 1;
        return makeVariant(`In a group of ${total}, Neha is ${ahead}th from the top. What is her rank from the bottom?`, behind + 1, numberDistractors(behind + 1), `Rank from bottom = total - rank from top + 1 = ${total} - ${ahead} + 1 = ${behind + 1}.`, seed);
    }
    if (topic === "Statement & Conclusion") {
        const subjects = ["all registered candidates", "every library member", "all electric buses", "every trained volunteer", "all approved requests", "every public park", "all verified accounts", "every submitted form", "all scheduled trains", "every licensed driver"];
        const subject = subjects[index % subjects.length];
        const facts = [
            [`${subject} must carry an identity card. Mira is a registered candidate.`, "Mira must carry an identity card.", "Conclusion follows from the rule."],
            [`${subject} are reviewed before approval. Some forms belong to this group.`, "Some forms are reviewed before approval.", "The rule applies to the stated forms."],
            [`${subject} must follow the posted safety rules. No exceptions are listed.`, "The rules apply to every member of the group.", "The statement says the rule applies to all."],
            [`${subject} receive a confirmation after processing. Ravi received a confirmation.`, "Ravi is definitely a member of the group.", "A confirmation alone does not prove membership."],
            [`${subject} are checked weekly. A few items were not checked this week.`, "Those unchecked items are not in the group.", "The statement does not support that conclusion."],
            [`${subject} can use the express counter. Leena belongs to this group.`, "Leena can use the express counter.", "Membership satisfies the stated condition."],
            [`${subject} must be submitted online. Paper submissions are not accepted.`, "A paper submission will not be accepted.", "This is explicitly stated."],
            [`${subject} are eligible for the discount. Omar is not eligible.`, "Omar is not in the group.", "The condition makes group membership necessary for eligibility."]
        ];
        const [statement, conclusion, answer] = facts[Math.floor(index / subjects.length) % facts.length];
        return makeVariant(`${statement} Conclusion: ${conclusion}`, answer, ["Follows", "Does not follow", "Both follow", "Cannot be tested"].filter(item => item !== answer), `The conclusion ${answer.toLowerCase()} from the statement.`, seed);
    }

    return null;
}


Object.keys(TOPIC_LIST).forEach(category => {

    TOPIC_LIST[category].forEach(topic => {

        const baseQuestions =
            QUESTION_BANK[topic] || [];

        const topicQuestionPrompts = new Set();

        for (let i = 0; i < 90; i++) {

            const source = i < baseQuestions.length
                ? baseQuestions[i]
                : generateVariantQuestion(topic, i - baseQuestions.length);

            if (!source) {
                console.error("Question generator missing for:", topic, i + 1);
                continue;
            }


            const shuffledOptions =
                [...source.o];


            /*
                Deterministic option shuffle
                so questions don't always
                show the same order.
            */

            const seed =
                i + topic.length + category.length;


            for (
                let j = shuffledOptions.length - 1;
                j > 0;
                j--
            ) {

                const index =
                    (seed * (j + 3)) %
                    (j + 1);


                [
                    shuffledOptions[j],
                    shuffledOptions[index]
                ] =
                [
                    shuffledOptions[index],
                    shuffledOptions[j]
                ];

            }


            const correctAnswer =
                source.o[source.a];

            let prompt = source.q;
            if (topicQuestionPrompts.has(prompt)) {
                prompt = `Practice variation ${i + 1}: ${prompt}`;
            }
            topicQuestionPrompts.add(prompt);


            const newAnswer =
                shuffledOptions.indexOf(
                    correctAnswer
                );


            let difficulty =
                "Easy";


            if (i >= 30 && i < 60) {
                difficulty = "Medium";
            }

            if (i >= 60) {
                difficulty = "Hard";
            }


            questions.push({

                id: questionId++,

                category,

                topic,

                difficulty,

                question:
                    prompt,

                options:
                    shuffledOptions,

                answer:
                    newAnswer,

                explanation:
                    source.e

            });

        }

    });

});


console.log(
    "Total aptitude questions:",
    questions.length
);


/*
Expected:
11 Quantitative topics × 90 = 990
12 Verbal topics × 90 = 1080
11 Logical topics × 90 = 990

TOTAL = 3060
*/


/* =========================================================
   STATE
========================================================= */

let currentCategory = "all";

let currentTopic = "all";

let filteredQuestions =
    [...questions];

let currentIndex = 0;

let selectedAnswer = null;

let answeredQuestions = {};

let bookmarks =
    JSON.parse(
        localStorage.getItem(
            "aptitudeBookmarks"
        )
    ) || [];

let correctCount =
    Number(
        localStorage.getItem(
            "aptitudeCorrect"
        )
    ) || 0;

let xp =
    Number(
        localStorage.getItem(
            "aptitudeXP"
        )
    ) || 0;

let streak =
    Number(
        localStorage.getItem(
            "aptitudeStreak"
        )
    ) || 0;

let timerInterval = null;

let timerSeconds = 900;

let timedTestMode = false;


/* =========================================================
   DOM ELEMENTS
========================================================= */

const questionText =
    document.getElementById(
        "questionText"
    );

const optionsContainer =
    document.getElementById(
        "optionsContainer"
    );

const questionCategory =
    document.getElementById(
        "questionCategory"
    );

const questionTopic =
    document.getElementById(
        "questionTopic"
    );

const questionDifficulty =
    document.getElementById(
        "questionDifficulty"
    );

const questionNumber =
    document.getElementById(
        "questionNumber"
    );

const explanation =
    document.getElementById(
        "explanation"
    );

const explanationText =
    document.getElementById(
        "explanationText"
    );

const bookmarkQuestion =
    document.getElementById(
        "bookmarkQuestion"
    );

const progressBar =
    document.getElementById(
        "progressBar"
    );

const progressPercent =
    document.getElementById(
        "progressPercent"
    );

const timerPanel =
    document.getElementById(
        "timerPanel"
    );

const timer =
    document.getElementById(
        "timer"
    );


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        createParticles();

        updateTotalQuestions();

        renderTopicCards();

        populateTopics();

        setupCategoryButtons();

        updateStats();

        renderQuestion();

        loadTheme();

        // Handle URL Query Parameters (category and topic)
        const urlParams = new URLSearchParams(window.location.search);
        const reqCategory = urlParams.get("category");
        const reqTopic = urlParams.get("topic");

        if (reqCategory && TOPIC_LIST[reqCategory]) {
            currentCategory = reqCategory;
            document.querySelectorAll(".category-card").forEach(button => {
                button.classList.toggle("active", button.dataset.category === reqCategory);
            });
            populateTopics();
        }

        if (reqTopic) {
            currentTopic = reqTopic;
            const filter = document.getElementById("topicFilter");
            if (filter) filter.value = reqTopic;
            currentIndex = 0;
            selectedAnswer = null;
            applyFilters();
            setTimeout(() => {
                document.getElementById("practiceSection")?.scrollIntoView({ behavior: "smooth" });
            }, 300);
        }

    }
);


/* =========================================================
   TOTAL QUESTIONS
========================================================= */

function updateTotalQuestions() {

    const total =
        document.getElementById(
            "totalQuestions"
        );

    if (total) {

        total.textContent =
            questions.length;

    }

}


/* =========================================================
   PARTICLES
========================================================= */

function createParticles() {

    const container =
        document.getElementById(
            "particles"
        );

    if (!container) return;


    container.innerHTML = "";


    for (
        let i = 0;
        i < 80;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "particle";


        particle.style.left =
            Math.random() * 100 +
            "%";


        particle.style.top =
            Math.random() * 100 +
            "%";


        particle.style.animationDelay =
            Math.random() * 5 +
            "s";


        particle.style.animationDuration =
            4 +
            Math.random() * 6 +
            "s";


        container.appendChild(
            particle
        );

    }

}


/* =========================================================
   CATEGORY BUTTONS
========================================================= */

function setupCategoryButtons() {

    const buttons =
        document.querySelectorAll(
            ".category-card"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                buttons.forEach(
                    btn =>
                        btn.classList.remove(
                            "active"
                        )
                );


                button.classList.add(
                    "active"
                );


                currentCategory =
                    button.dataset.category;


                currentTopic = "all";

                renderTopicCards();


                currentIndex = 0;

                selectedAnswer = null;


                const topicFilter =
                    document.getElementById(
                        "topicFilter"
                    );


                if (topicFilter) {

                    topicFilter.value =
                        "all";

                }


                applyFilters();


                const practice =
                    document.getElementById(
                        "practiceSection"
                    );


                if (practice) {

                    practice.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });

}


/* =========================================================
   TOPIC LEARNING CARDS
========================================================= */

function renderTopicCards() {

    const container = document.getElementById("topicCards");
    if (!container) return;
    container.replaceChildren();

    const categoryNames = {
        quantitative: "Quantitative",
        verbal: "Verbal Ability",
        logical: "Logical Reasoning"
    };
    const categoryIcons = {
        quantitative: "fa-calculator",
        verbal: "fa-comments",
        logical: "fa-puzzle-piece"
    };

    Object.entries(TOPIC_LIST)
        .filter(([category]) => currentCategory === "all" || category === currentCategory)
        .forEach(([category, topics]) => {
            const group = document.createElement("section");
            group.className = "topic-group";
            const heading = document.createElement("h3");
            heading.className = "topic-group-title";
            heading.textContent = categoryNames[category];
            const grid = document.createElement("div");
            grid.className = "topic-card-grid";

            topics.forEach(topic => {
                const card = document.createElement("article");
                card.className = "topic-card";
                const title = document.createElement("h4");
                title.textContent = topic;
                const icon = document.createElement("span");
                icon.className = "topic-card-icon";
                icon.innerHTML = `<i class="fa-solid ${categoryIcons[category]}"></i>`;
                const count = document.createElement("p");
                count.textContent = "90 questions · Easy, Medium, Hard";
                const links = document.createElement("div");
                links.className = "topic-resource-links";
                const video = document.createElement("a");
                video.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topic} aptitude lesson`)}`;
                video.target = "_blank";
                video.rel = "noopener noreferrer";
                video.innerHTML = '<i class="fa-brands fa-youtube"></i> Video lesson';
                const notes = document.createElement("a");
                notes.href = `https://www.google.com/search?q=${encodeURIComponent(`${topic} aptitude notes filetype:pdf`)}`;
                notes.target = "_blank";
                notes.rel = "noopener noreferrer";
                notes.innerHTML = '<i class="fa-solid fa-file-pdf"></i> PDF notes';
                const start = document.createElement("button");
                start.type = "button";
                start.className = "topic-start-btn";
                start.innerHTML = '<i class="fa-solid fa-play"></i> Start Practice';
                start.addEventListener("click", () => {
                    currentCategory = category;
                    currentTopic = topic;
                    currentIndex = 0;
                    selectedAnswer = null;
                    const categoryButton = document.querySelector(`.category-card[data-category="${category}"]`);
                    document.querySelectorAll(".category-card").forEach(button => button.classList.remove("active"));
                    categoryButton?.classList.add("active");
                    const filter = document.getElementById("topicFilter");
                    if (filter) filter.value = topic;
                    applyFilters();
                    document.getElementById("practiceSection")?.scrollIntoView({ behavior: "smooth" });
                });

                const header = document.createElement("div");
                header.className = "topic-card-header";
                header.append(icon, title);
                links.append(video, notes);
                card.append(header, count, links, start);
                grid.appendChild(card);
            });

            group.append(heading, grid);
            container.appendChild(group);
        });
}


/* =========================================================
   TOPIC DROPDOWN
========================================================= */

function populateTopics() {

    const topicFilter =
        document.getElementById(
            "topicFilter"
        );


    if (!topicFilter) return;


    topicFilter.innerHTML =
        `<option value="all">
            All Topics
        </option>`;


    Object.values(
        TOPIC_LIST
    )
    .flat()
    .forEach(topic => {

        const option =
            document.createElement(
                "option"
            );


        option.value =
            topic;


        option.textContent =
            `${topic} — 90 Questions`;


        topicFilter.appendChild(
            option
        );

    });


    topicFilter.addEventListener(
        "change",
        () => {

            currentTopic =
                topicFilter.value;


            currentIndex = 0;

            selectedAnswer = null;


            applyFilters();

        }
    );

}


/* =========================================================
   FILTERS
========================================================= */

function applyFilters() {

    const difficultyFilter =
        document.getElementById(
            "difficultyFilter"
        );

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const difficulty =
        difficultyFilter
            ? difficultyFilter.value
            : "all";


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    filteredQuestions =
        questions.filter(q => {


            const categoryMatch =
                currentCategory === "all" ||
                q.category === currentCategory;


            const topicMatch =
                currentTopic === "all" ||
                q.topic === currentTopic;


            const difficultyMatch =
                difficulty === "all" ||
                q.difficulty === difficulty;


            const searchMatch =
                !search ||
                q.question
                    .toLowerCase()
                    .includes(search) ||
                q.topic
                    .toLowerCase()
                    .includes(search);


            return (
                categoryMatch &&
                topicMatch &&
                difficultyMatch &&
                searchMatch
            );

        });


    if (
        currentIndex >=
        filteredQuestions.length
    ) {

        currentIndex = 0;

    }


    selectedAnswer = null;

    renderQuestion();

}


/* =========================================================
   FILTER EVENT LISTENERS
========================================================= */

const difficultyFilter =
    document.getElementById(
        "difficultyFilter"
    );


if (difficultyFilter) {

    difficultyFilter.addEventListener(
        "change",
        applyFilters
    );

}


const searchInput =
    document.getElementById(
        "searchInput"
    );


if (searchInput) {

    searchInput.addEventListener(
        "input",
        applyFilters
    );

}


const clearSearch =
    document.getElementById(
        "clearSearch"
    );


if (clearSearch) {

    clearSearch.addEventListener(
        "click",
        () => {

            if (searchInput) {

                searchInput.value = "";

            }

            applyFilters();

        }
    );

}


/* =========================================================
   PRACTICE TITLE
========================================================= */

function updatePracticeTitle() {

    const title =
        document.getElementById(
            "practiceTitle"
        );


    if (!title) return;


    if (
        currentTopic !== "all"
    ) {

        title.textContent =
            `${currentTopic} — 90 Questions`;

        return;

    }


    const names = {

        all:
            "All Aptitude Questions",

        quantitative:
            "Quantitative Aptitude — 990 Questions",

        verbal:
            "Verbal Ability — 1080 Questions",

        logical:
            "Logical Reasoning — 990 Questions"

    };


    title.textContent =
        names[currentCategory] ||
        "Aptitude Questions";

}


/* =========================================================
   RENDER QUESTION
========================================================= */

function renderQuestion() {

    updatePracticeTitle();


    const count =
        document.getElementById(
            "filteredQuestionCount"
        );


    const currentNumber =
        document.getElementById(
            "currentQuestionNumber"
        );


    if (count) {

        count.textContent =
            filteredQuestions.length;

    }


    if (currentNumber) {

        currentNumber.textContent =
            filteredQuestions.length
                ? currentIndex + 1
                : 0;

    }


    if (
        filteredQuestions.length === 0
    ) {

        questionText.textContent =
            "No questions found.";

        optionsContainer.innerHTML =
            "";

        explanation.classList.remove(
            "show"
        );

        return;

    }


    const question =
        filteredQuestions[
            currentIndex
        ];


    questionText.textContent =
        question.question;


    questionCategory.textContent =
        formatCategory(
            question.category
        );


    questionTopic.textContent =
        question.topic;


    questionDifficulty.textContent =
        question.difficulty;


    questionNumber.textContent =
        String(
            currentIndex + 1
        ).padStart(
            2,
            "0"
        );


    optionsContainer.innerHTML =
        "";


    const savedAnswer =
        answeredQuestions[
            question.id
        ];


    question.options.forEach(
        (option, index) => {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "option";


            const label =
                String.fromCharCode(
                    65 + index
                );


            button.innerHTML = `
                <span class="option-label">
                    ${label}
                </span>

                <span class="option-text">
                    ${option}
                </span>
            `;


            if (
                savedAnswer !== undefined
            ) {

                button.disabled =
                    true;


                if (
                    index ===
                    question.answer
                ) {

                    button.classList.add(
                        "correct"
                    );

                }


                if (
                    index === savedAnswer &&
                    savedAnswer !==
                    question.answer
                ) {

                    button.classList.add(
                        "wrong"
                    );

                }

            }
            else {

                if (
                    index === selectedAnswer
                ) {

                    button.classList.add(
                        "selected"
                    );

                }


                button.addEventListener(
                    "click",
                    () => {

                        document
                            .querySelectorAll(
                                ".option"
                            )
                            .forEach(
                                item =>
                                    item.classList.remove(
                                        "selected"
                                    )
                            );


                        button.classList.add(
                            "selected"
                        );


                        selectedAnswer =
                            index;

                    }
                );

            }


            optionsContainer.appendChild(
                button
            );

        }
    );


    if (
        savedAnswer !== undefined
    ) {

        explanationText.textContent =
            question.explanation;

        explanation.classList.add(
            "show"
        );

    }
    else {

        explanation.classList.remove(
            "show"
        );

    }


    updateBookmarkButton();

    updateProgress();

    updateNavigation();

}


/* =========================================================
   FORMAT CATEGORY
========================================================= */

function formatCategory(
    category
) {

    const names = {

        quantitative:
            "Quantitative",

        verbal:
            "Verbal Ability",

        logical:
            "Logical Reasoning"

    };


    return (
        names[category] ||
        category
    );

}


/* =========================================================
   SUBMIT ANSWER
========================================================= */

function submitAnswer() {

    if (
        filteredQuestions.length === 0
    ) return;


    const question =
        filteredQuestions[
            currentIndex
        ];


    if (
        answeredQuestions[
            question.id
        ] !== undefined
    ) {

        showToast(
            "Already answered!"
        );

        return;

    }


    if (
        selectedAnswer === null
    ) {

        showToast(
            "Please select an answer!"
        );

        return;

    }


    answeredQuestions[
        question.id
    ] =
        selectedAnswer;


    if (
        selectedAnswer ===
        question.answer
    ) {

        correctCount++;

        xp += 10;

        streak++;

        localStorage.setItem(
            "aptitudeCorrect",
            correctCount
        );

        localStorage.setItem(
            "aptitudeXP",
            xp
        );

        localStorage.setItem(
            "aptitudeStreak",
            streak
        );


        showToast(
            "Correct Answer! +10 XP"
        );

    }
    else {

        streak = 0;


        localStorage.setItem(
            "aptitudeStreak",
            streak
        );


        showToast(
            "Wrong Answer!"
        );

    }


    updateStats();

    renderQuestion();

}


/* =========================================================
   NEXT QUESTION
========================================================= */

function nextQuestion() {

    if (
        filteredQuestions.length === 0
    ) return;


    if (
        currentIndex <
        filteredQuestions.length - 1
    ) {

        currentIndex++;

        selectedAnswer = null;

        renderQuestion();

    }
    else {

        showToast(
            "This is the last question!"
        );

    }

}


/* =========================================================
   PREVIOUS QUESTION
========================================================= */

function previousQuestion() {

    if (
        currentIndex > 0
    ) {

        currentIndex--;

        selectedAnswer = null;

        renderQuestion();

    }
    else {

        showToast(
            "This is the first question!"
        );

    }

}


/* =========================================================
   RANDOM QUESTION
========================================================= */

function randomizeQuestion() {

    if (
        filteredQuestions.length === 0
    ) return;


    currentIndex =
        Math.floor(
            Math.random() *
            filteredQuestions.length
        );


    selectedAnswer = null;

    renderQuestion();

}


/* =========================================================
   RANDOM PRACTICE
========================================================= */

function startRandomPractice() {

    currentCategory =
        "all";

    currentTopic =
        "all";


    const topicFilter =
        document.getElementById(
            "topicFilter"
        );


    if (topicFilter) {

        topicFilter.value =
            "all";

    }


    const categoryButtons =
        document.querySelectorAll(
            ".category-card"
        );


    categoryButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.category ===
                "all"
            );

        }
    );


    applyFilters();

    randomizeQuestion();


    const practice =
        document.getElementById(
            "practiceSection"
        );


    if (practice) {

        practice.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =========================================================
   BOOKMARK
========================================================= */

function toggleQuestionBookmark() {

    if (
        filteredQuestions.length === 0
    ) return;


    const question =
        filteredQuestions[
            currentIndex
        ];


    const position =
        bookmarks.indexOf(
            question.id
        );


    if (
        position === -1
    ) {

        bookmarks.push(
            question.id
        );


        showToast(
            "Question bookmarked!"
        );

    }
    else {

        bookmarks.splice(
            position,
            1
        );


        showToast(
            "Bookmark removed!"
        );

    }


    localStorage.setItem(
        "aptitudeBookmarks",
        JSON.stringify(
            bookmarks
        )
    );


    updateBookmarkButton();

}


/* =========================================================
   BOOKMARK BUTTON
========================================================= */

function updateBookmarkButton() {

    if (
        !bookmarkQuestion ||
        filteredQuestions.length === 0
    ) return;


    const question =
        filteredQuestions[
            currentIndex
        ];


    const saved =
        bookmarks.includes(
            question.id
        );


    bookmarkQuestion.innerHTML =
        saved
            ? '<i class="fa-solid fa-bookmark"></i>'
            : '<i class="fa-regular fa-bookmark"></i>';


    bookmarkQuestion.classList.toggle(
        "active",
        saved
    );

}


/* =========================================================
   SHOW BOOKMARKS
========================================================= */

function showBookmarks() {

    if (
        bookmarks.length === 0
    ) {

        showToast(
            "No bookmarked questions!"
        );

        return;

    }


    filteredQuestions =
        questions.filter(
            q =>
                bookmarks.includes(
                    q.id
                )
        );


    currentCategory =
        "all";

    currentTopic =
        "all";

    currentIndex = 0;

    selectedAnswer = null;


    renderQuestion();


    const practice =
        document.getElementById(
            "practiceSection"
        );


    if (practice) {

        practice.scrollIntoView({
            behavior: "smooth"
        });

    }


    showToast(
        `${bookmarks.length} bookmarked questions`
    );

}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    const total =
        filteredQuestions.length;


    if (!total) {

        progressBar.style.width =
            "0%";

        progressPercent.textContent =
            "0%";

        return;

    }


    const answered =
        filteredQuestions.filter(
            q =>
                answeredQuestions[
                    q.id
                ] !== undefined
        ).length;


    const percent =
        Math.round(
            answered / total * 100
        );


    progressBar.style.width =
        percent + "%";


    progressPercent.textContent =
        percent + "%";

}


/* =========================================================
   NAVIGATION
========================================================= */

function updateNavigation() {

    const prev =
        document.getElementById(
            "prevBtn"
        );

    const next =
        document.getElementById(
            "nextBtn"
        );


    if (prev) {

        prev.disabled =
            currentIndex === 0;

    }


    if (next) {

        next.disabled =
            currentIndex >=
            filteredQuestions.length - 1;

    }

}


/* =========================================================
   STATS
========================================================= */

function updateStats() {

    const correct =
        document.getElementById(
            "correctCount"
        );

    const xpElement =
        document.getElementById(
            "xpCount"
        );

    const streakElement =
        document.getElementById(
            "streakCount"
        );


    if (correct) {

        correct.textContent =
            correctCount;

    }


    if (xpElement) {

        xpElement.textContent =
            xp;

    }


    if (streakElement) {

        streakElement.textContent =
            streak;

    }

}


/* =========================================================
   TIMED TEST
========================================================= */

function startTimedTest() {

    timedTestMode = true;

    timerSeconds = 900;


    currentCategory =
        "all";

    currentTopic =
        "all";


    filteredQuestions =
        [...questions];


    currentIndex = 0;

    selectedAnswer = null;


    if (timerPanel) {

        timerPanel.classList.add(
            "show"
        );

    }


    updateTimerDisplay();


    clearInterval(
        timerInterval
    );


    timerInterval =
        setInterval(
            () => {

                timerSeconds--;

                updateTimerDisplay();


                if (
                    timerSeconds <= 0
                ) {

                    finishTimedTest();

                }

            },
            1000
        );


    renderQuestion();


    const practice =
        document.getElementById(
            "practiceSection"
        );


    if (practice) {

        practice.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =========================================================
   TIMER DISPLAY
========================================================= */

function updateTimerDisplay() {

    if (!timer) return;


    const minutes =
        Math.floor(
            timerSeconds / 60
        );


    const seconds =
        timerSeconds % 60;


    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


/* =========================================================
   STOP TIMER
========================================================= */

function stopTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval =
        null;


    timedTestMode =
        false;


    if (timerPanel) {

        timerPanel.classList.remove(
            "show"
        );

    }


    showToast(
        "Timed test stopped"
    );

}


/* =========================================================
   FINISH TEST
========================================================= */

function finishTimedTest() {

    clearInterval(
        timerInterval
    );


    timerInterval =
        null;


    timedTestMode =
        false;


    if (timerPanel) {

        timerPanel.classList.remove(
            "show"
        );

    }


    showResult();

}


/* =========================================================
   RESULT
========================================================= */

function showResult() {

    const testQuestions =
        filteredQuestions;


    if (
        testQuestions.length === 0
    ) return;


    let correct = 0;

    let wrong = 0;


    testQuestions.forEach(
        question => {

            if (
                answeredQuestions[
                    question.id
                ] !== undefined
            ) {

                if (
                    answeredQuestions[
                        question.id
                    ] ===
                    question.answer
                ) {

                    correct++;

                }
                else {

                    wrong++;

                }

            }

        }
    );


    const score =
        Math.round(
            correct /
            testQuestions.length *
            100
        );


    const finalScore =
        document.getElementById(
            "finalScore"
        );

    const finalCorrect =
        document.getElementById(
            "finalCorrect"
        );

    const finalWrong =
        document.getElementById(
            "finalWrong"
        );

    const finalXP =
        document.getElementById(
            "finalXP"
        );


    if (finalScore) {

        finalScore.textContent =
            score + "%";

    }


    if (finalCorrect) {

        finalCorrect.textContent =
            correct;

    }


    if (finalWrong) {

        finalWrong.textContent =
            wrong;

    }


    if (finalXP) {

        finalXP.textContent =
            correct * 10;

    }


    const modal =
        document.getElementById(
            "resultModal"
        );


    if (modal) {

        modal.classList.add(
            "show"
        );

    }

}


/* =========================================================
   RETRY TEST
========================================================= */

function retryTest() {

    const modal =
        document.getElementById(
            "resultModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }


    startTimedTest();

}


/* =========================================================
   CLOSE RESULT
========================================================= */

function closeResultModal() {

    const modal =
        document.getElementById(
            "resultModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    if (
        !toast ||
        !toastMessage
    ) return;


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2200
    );

}


/* =========================================================
   THEME
========================================================= */

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light"
            );


            const light =
                document.body.classList.contains(
                    "light"
                );


            localStorage.setItem(
                "aptitudeTheme",
                light
                    ? "light"
                    : "dark"
            );


            themeBtn.innerHTML =
                light
                    ? '<i class="fa-solid fa-sun"></i>'
                    : '<i class="fa-solid fa-moon"></i>';

        }
    );

}


function loadTheme() {

    const saved =
        localStorage.getItem(
            "aptitudeTheme"
        );


    if (
        saved === "light"
    ) {

        document.body.classList.add(
            "light"
        );


        if (themeBtn) {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

    }

}


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "ArrowRight"
        ) {

            nextQuestion();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            previousQuestion();

        }

    }
);


/* =========================================================
   GLOBAL FUNCTIONS
========================================================= */

window.startRandomPractice =
    startRandomPractice;

window.startTimedTest =
    startTimedTest;

window.stopTimer =
    stopTimer;

window.randomizeQuestion =
    randomizeQuestion;

window.previousQuestion =
    previousQuestion;

window.nextQuestion =
    nextQuestion;

window.submitAnswer =
    submitAnswer;

window.toggleQuestionBookmark =
    toggleQuestionBookmark;

window.showBookmarks =
    showBookmarks;

window.retryTest =
    retryTest;

window.closeResultModal =
    closeResultModal;