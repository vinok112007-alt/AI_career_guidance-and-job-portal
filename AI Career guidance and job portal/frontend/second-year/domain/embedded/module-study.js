const lessonModules = window.EMBEDDED_MODULES || [];
const moduleId = Number(new URLSearchParams(location.search).get("id"));
const lesson = lessonModules.find(item => item.id === moduleId);
const lessonImageSet = [
    { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85", alt: "Close-up of a printed circuit board and electronic components" },
    { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85", alt: "Engineer working at a technical workstation" },
    { src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1100&q=85", alt: "Laptop used for software development and debugging" },
    { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85", alt: "People collaborating around a computer" }
];
const lessonQuestions = {
    1: { prompt: "What best describes a typical embedded system?", options: ["A computer designed for a dedicated function within a larger product", "A general-purpose desktop with no specific role", "A device that only stores files", "A network connection without software"], answer: 0, explanation: "Embedded systems combine computing with a specific product or function, usually under constraints such as timing, memory, power or cost." },
    2: { prompt: "Why must you check the exact MCU or board datasheet before wiring a GPIO?", options: ["GPIO limits and logic voltages vary between devices", "All boards use identical pin voltage limits", "It increases the source-code size", "It changes the compiler language"], answer: 0, explanation: "Voltage tolerance, drive current, pin mapping and alternate functions are device-specific. A mismatch can damage hardware." },
    3: { prompt: "What does volatile communicate to the C compiler?", options: ["The object may change through effects outside ordinary program flow", "The read-modify-write operation is atomic", "The object is stored in flash", "Interrupts are disabled while accessing it"], answer: 0, explanation: "volatile constrains certain compiler optimizations for accesses. It does not provide atomicity, locking or interrupt safety." },
    4: { prompt: "What is the main purpose of a pull-up or pull-down on an otherwise undriven digital input?", options: ["Give the input a defined logic state", "Increase the microcontroller clock", "Convert DC to AC", "Increase flash memory"], answer: 0, explanation: "A pull resistor prevents a floating input from wandering unpredictably due to electrical noise." },
    5: { prompt: "What does an ADC do?", options: ["Converts an analog input into a digital measurement", "Converts a source file into a schematic", "Adds more GPIO pins", "Measures firmware execution time"], answer: 0, explanation: "An analog-to-digital converter samples an input relative to a reference and produces a quantized digital value." },
    6: { prompt: "A motor needs more current than a GPIO pin can provide. What is the correct design direction?", options: ["Use a suitable driver stage and follow component ratings", "Connect the motor directly to the pin", "Increase the pin's software delay", "Set every pin to input"], answer: 0, explanation: "A GPIO is a control signal, not a power supply. Use a properly rated transistor, driver or motor controller and follow the datasheets." },
    7: { prompt: "Which two signal lines form the common I2C data and clock bus?", options: ["SDA and SCL", "MOSI and MISO", "TX and RX", "CS and RESET"], answer: 0, explanation: "I2C uses SDA for data and SCL for clock. Devices share the bus and use addresses; suitable pull-ups are normally required." },
    8: { prompt: "What is a common RTOS queue use?", options: ["Pass data between producer and consumer tasks", "Increase physical RAM", "Replace every hardware peripheral", "Guarantee every task has zero latency"], answer: 0, explanation: "Queues exchange data and provide synchronization between tasks. Queue size, blocking and timing still need explicit design." },
    9: { prompt: "Why should sensor acquisition not wait forever for a Wi-Fi connection?", options: ["Connectivity can fail; acquisition and reconnect handling need bounded behavior", "Wi-Fi always has zero latency", "Sensor values only exist online", "It disables the device clock"], answer: 0, explanation: "Networks can be unavailable or slow. Separate device work from connection retries and define recovery and timeout behavior." },
    10: { prompt: "Which C function is the conventional entry point for a hosted program?", options: ["main", "start", "execute", "loop"], answer: 0, explanation: "In a hosted C implementation, execution begins at main. Embedded startup code may initialize hardware before calling it, depending on the toolchain and platform." }
};

function safeReadSet(key) {
    try {
        const values = JSON.parse(localStorage.getItem(key) || "[]");
        return new Set(Array.isArray(values) ? values.filter(Number.isInteger) : []);
    } catch {
        return new Set();
    }
}

function safeWriteSet(key, values) {
    try { localStorage.setItem(key, JSON.stringify([...values].sort((a, b) => a - b))); } catch { /* Keep the lesson usable in private browsing. */ }
}

function renderInvalidModule() {
    document.title = "Module not found | Embedded Systems";
    document.querySelector(".lesson-main").innerHTML = `<section class="invalid-module"><span class="lesson-eyebrow">MODULE NOT FOUND</span><h1>This study page is unavailable.</h1><p>Choose a module from the Embedded Systems dashboard to open its notes and practice page.</p><a class="lesson-start" href="embedded.html#modules"><i class="fa-solid fa-arrow-left"></i> Return to modules</a></section>`;
}

function renderLesson() {
    document.title = `${lesson.title} | Embedded Systems`;
    document.getElementById("moduleTitle").textContent = lesson.title;
    document.getElementById("moduleCrumb").textContent = `MODULE ${String(lesson.id).padStart(2, "0")}`;
    document.getElementById("moduleLevel").textContent = `MODULE ${String(lesson.id).padStart(2, "0")} · ${lesson.level.toUpperCase()}`;
    document.getElementById("moduleNumber").textContent = String(lesson.id).padStart(2, "0");
    document.getElementById("moduleSummary").textContent = lesson.summary;
    document.getElementById("coverTopic").textContent = lesson.title.toUpperCase();
    document.getElementById("moduleTags").innerHTML = lesson.concepts.slice(0, 3).map((concept, index) => `<span>${String(index + 1).padStart(2, "0")} · ${concept.split(/[;,]/)[0]}</span>`).join("");

    const cover = lessonImageSet[(lesson.id - 1) % lessonImageSet.length];
    const coverImage = document.getElementById("moduleCover");
    coverImage.src = cover.src;
    coverImage.alt = cover.alt;
    document.getElementById("labPhoto").src = lessonImageSet[lesson.id % lessonImageSet.length].src;
    const coverFrame = document.querySelector(".lesson-cover");
    coverFrame.addEventListener("pointermove", event => {
        if (event.pointerType === "touch") return;
        const bounds = coverFrame.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        coverFrame.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
    });
    coverFrame.addEventListener("pointerleave", () => { coverFrame.style.transform = ""; });

    document.getElementById("notesList").innerHTML = lesson.concepts.map((concept, index) => `<details class="note-card" ${index === 0 ? "open" : ""}><summary><span class="note-number">${String(index + 1).padStart(2, "0")}</span><strong>${concept}</strong><i class="fa-solid fa-plus"></i></summary><div class="note-body"><p>${lesson.weeks[index]}. Understand how this applies to ${lesson.title.toLowerCase()}, and connect it to the board or device you are studying.</p><p>When taking notes, record the definition, the signal or data flow, an example, and one limitation. Verify electrical specifications in the exact component datasheet.</p></div></details>`).join("");

    const sequenceKey = `careerGuide.embeddedSystems.moduleSteps.${lesson.id}.v1`;
    const completedSteps = safeReadSet(sequenceKey);
    document.getElementById("sequenceList").innerHTML = lesson.weeks.map((step, index) => `<label class="sequence-step"><span class="step-index">${String(index + 1).padStart(2, "0")}</span><span class="step-copy"><strong>${step}</strong><small>${lesson.concepts[index]}</small></span><input type="checkbox" data-step="${index}" ${completedSteps.has(index) ? "checked" : ""} aria-label="Mark ${step} complete"></label>`).join("");
    const updateSequence = () => {
        const count = document.querySelectorAll("[data-step]:checked").length;
        document.getElementById("sequenceCount").textContent = `${count} / ${lesson.weeks.length} DONE`;
        document.getElementById("topProgress").textContent = `${count} / ${lesson.weeks.length}`;
        document.getElementById("sequenceProgressBar").style.width = `${count / lesson.weeks.length * 100}%`;
    };
    document.querySelectorAll("[data-step]").forEach(input => input.addEventListener("change", () => {
        if (input.checked) completedSteps.add(Number(input.dataset.step)); else completedSteps.delete(Number(input.dataset.step));
        safeWriteSet(sequenceKey, completedSteps);
        updateSequence();
    }));
    updateSequence();

    document.getElementById("moduleLab").textContent = lesson.lab;
    const labKey = `careerGuide.embeddedSystems.moduleLab.${lesson.id}.v1`;
    const labCheckbox = document.getElementById("labCompleted");
    labCheckbox.checked = localStorage.getItem(labKey) === "true";
    labCheckbox.addEventListener("change", () => {
        try { localStorage.setItem(labKey, String(labCheckbox.checked)); } catch { /* The lab can still be completed for this visit. */ }
    });

    const question = lessonQuestions[lesson.id];
    document.getElementById("moduleQuestion").textContent = question.prompt;
    document.getElementById("moduleOptions").innerHTML = question.options.map((option, index) => `<button class="quiz-option" type="button" data-option="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>`).join("");
    document.querySelectorAll("[data-option]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-option]").forEach(option => { option.disabled = true; });
        const correct = Number(button.dataset.option) === question.answer;
        document.querySelector(`[data-option="${question.answer}"]`).classList.add("correct");
        if (!correct) button.classList.add("incorrect");
        document.getElementById("quizExplanation").textContent = `${correct ? "Correct. " : "Review this one. "}${question.explanation}`;
        document.getElementById("quizRetry").hidden = false;
    }));
    document.getElementById("quizRetry").addEventListener("click", () => {
        document.getElementById("quizExplanation").textContent = "";
        document.getElementById("quizRetry").hidden = true;
        renderQuizOptions(question);
    });

    document.getElementById("lessonResourcesGrid").innerHTML = lesson.sources.map((source, index) => `<a class="lesson-resource" href="${source.url}" target="_blank" rel="noopener noreferrer"><span class="resource-index">${String(index + 1).padStart(2, "0")}</span><span><small>${source.url.includes("youtube.com") ? "YOUTUBE TOPIC SEARCH" : "ONLINE NOTES / DOCUMENTATION"}</small><strong>${source.label}</strong><em>Open publisher page <i class="fa-solid fa-arrow-up-right-from-square"></i></em></span><i class="fa-solid fa-arrow-right resource-arrow"></i></a>`).join("");
    document.getElementById("resourceCount").textContent = `${lesson.sources.length} LINKS`;

    const modulesDone = safeReadSet("careerGuide.embeddedSystems.modules.v1");
    const doneButton = document.getElementById("moduleDoneButton");
    const updateDoneButton = () => {
        doneButton.innerHTML = modulesDone.has(lesson.id) ? '<i class="fa-solid fa-rotate-left"></i> Mark as not completed' : '<i class="fa-solid fa-check"></i> Mark module complete';
    };
    updateDoneButton();
    doneButton.addEventListener("click", () => {
        if (modulesDone.has(lesson.id)) modulesDone.delete(lesson.id); else modulesDone.add(lesson.id);
        safeWriteSet("careerGuide.embeddedSystems.modules.v1", modulesDone);
        updateDoneButton();
    });

    const sections = [...document.querySelectorAll(".lesson-section")];
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll(".rail-link, .lesson-tabs a").forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
        });
    }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach(section => observer.observe(section));
}

function renderQuizOptions(question) {
    document.getElementById("moduleOptions").innerHTML = question.options.map((option, index) => `<button class="quiz-option" type="button" data-option="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>`).join("");
    document.querySelectorAll("[data-option]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-option]").forEach(option => { option.disabled = true; });
        const correct = Number(button.dataset.option) === question.answer;
        document.querySelector(`[data-option="${question.answer}"]`).classList.add("correct");
        if (!correct) button.classList.add("incorrect");
        document.getElementById("quizExplanation").textContent = `${correct ? "Correct. " : "Review this one. "}${question.explanation}`;
        document.getElementById("quizRetry").hidden = false;
    }));
}

document.querySelectorAll(".rail-link, .lesson-tabs a").forEach(link => link.addEventListener("click", () => {
    document.querySelectorAll(".rail-link, .lesson-tabs a").forEach(item => item.classList.toggle("active", item.hash === link.hash));
}));

if (lesson) renderLesson(); else renderInvalidModule();

if (lesson && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: .12 });
    document.querySelectorAll(".lesson-section,.lesson-footer").forEach(section => {
        section.classList.add("reveal-on-scroll");
        revealObserver.observe(section);
    });
} else {
    document.querySelectorAll(".lesson-section,.lesson-footer").forEach(section => section.classList.add("is-visible"));
}