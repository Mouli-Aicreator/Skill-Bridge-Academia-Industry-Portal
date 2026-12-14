// --------------------------------------
// SKILLBRIDGE - MAIN JAVASCRIPT FILE
// --------------------------------------

// SAMPLE OPPORTUNITIES

const initialJobs = [
    {
        id: 1,
        title: "Frontend Development Intern",
        company: "BrightTech Solutions",
        location: "Chennai",
        type: "Internship",
        duration: "3 months",
        stipend: "Rs. 8,000/month",
        skills: ["HTML", "CSS", "JavaScript"],
        description: "Assist the web team in creating and improving website pages."
    },
    {
        id: 2,
        title: "Python Developer Intern",
        company: "DataNest Labs",
        location: "Hybrid",
        type: "Internship",
        duration: "2 months",
        stipend: "Rs. 6,000/month",
        skills: ["Python", "SQL", "Problem Solving"],
        description: "Work on small Python programs and basic data tasks."
    },
    {
        id: 3,
        title: "Web Development Trainee",
        company: "NorthStar Digital",
        location: "Remote",
        type: "Training + Placement",
        duration: "4 months",
        stipend: "As per policy",
        skills: ["HTML", "CSS", "JavaScript", "Git"],
        description: "Learn practical web development through guided projects."
    },
    {
        id: 4,
        title: "C Programming Trainee",
        company: "CoreByte Systems",
        location: "Chennai",
        type: "Internship",
        duration: "6 weeks",
        stipend: "Rs. 4,000/month",
        skills: ["C", "Logic Building"],
        description: "Practise programming fundamentals and assist with testing."
    }
];


// --------------------------------------
// SAMPLE STUDENT DATA
// --------------------------------------

const defaultStudent = {
    name: "Rahul Kumar",
    email: "rahul.student@example.com",
    college: "City Engineering College",
    course: "B.E. Computer Science",
    year: "2nd Year",
    skills: ["C", "HTML", "CSS"],
    interests: "Web development and programming"
};


// --------------------------------------
// LOAD DATA FROM LOCAL STORAGE
// --------------------------------------

function getData(key, defaultValue) {

    const savedData = localStorage.getItem("skillbridge_" + key);

    if (savedData === null) {
        return defaultValue;
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        return defaultValue;
    }

}

let jobs = getData("jobs", initialJobs);

let student = getData("student", defaultStudent);

let apps = getData("apps", [
    {
        id: 101,
        jobId: 1,
        student: "Rahul Kumar",
        date: "2026-12-02",
        status: "Applied"
    }
]);

let verified = getData("verified", [
    "BrightTech Solutions",
    "DataNest Labs",
    "NorthStar Digital",
    "CoreByte Systems"
]);


// --------------------------------------
// CURRENT ROLE AND PAGE
// --------------------------------------

let role = "student";

let page = "dashboard";


// --------------------------------------
// HELPER FUNCTIONS
// --------------------------------------

function el(id) {
    return document.getElementById(id);
}


// Prevent unsafe text from being inserted into HTML.

function safe(value) {

    return String(value ?? "").replace(/[&<>"']/g, function(character) {

        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return replacements[character];

    });

}


// Save all data in browser storage.

function save() {

    localStorage.setItem("skillbridge_jobs", JSON.stringify(jobs));

    localStorage.setItem("skillbridge_student", JSON.stringify(student));

    localStorage.setItem("skillbridge_apps", JSON.stringify(apps));

    localStorage.setItem("skillbridge_verified", JSON.stringify(verified));

}


// Display a small notification.

function say(message) {

    const toast = el("toast");

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(function() {
        toast.style.display = "none";
    }, 2200);

}


// --------------------------------------
// SKILL MATCHING FUNCTIONS
// --------------------------------------

// Find the skills that match between student and opportunity.

function match(job) {

    return job.skills.filter(function(skill) {

        return student.skills.some(function(studentSkill) {

            return studentSkill.toLowerCase() === skill.toLowerCase();

        });

    });

}


// Calculate skill matching percentage.

function pct(job) {

    return Math.round(
        match(job).length / Math.max(job.skills.length, 1) * 100
    );

}


// --------------------------------------
// REUSABLE HTML FUNCTIONS
// --------------------------------------

// Create a dashboard statistic card.

function stat(title, value) {

    return `
        <div class="card">
            <div class="label">${title}</div>
            <div class="metric">${value}</div>
        </div>
    `;

}


// Create a page heading.

function head(title, description) {

    return `
        <div class="head">
            <div>
                <h1>${title}</h1>
                <div class="muted">${description}</div>
            </div>
        </div>
    `;

}


// Create an opportunity card.

function jobCard(job) {

    return `
        <article class="job">

            <div class="company">
                ${safe(job.company)}
            </div>

            <h3>${safe(job.title)}</h3>

            <div class="muted">
                ${safe(job.location)} · ${safe(job.type)}
                <br>
                ${safe(job.duration)} · ${safe(job.stipend)}
            </div>

            <p class="muted">
                ${safe(job.description)}
            </p>

            <div>
                ${job.skills.map(function(skill) {

                    const isMatched = student.skills.some(function(studentSkill) {
                        return studentSkill.toLowerCase() === skill.toLowerCase();
                    });

                    return `
                        <span class="tag ${isMatched ? "good" : ""}">
                            ${safe(skill)}
                        </span>
                    `;

                }).join("")}
            </div>

            ${role === "student" ? `

                <p>
                    <span class="status">
                        ${pct(job)}% skill match
                    </span>
                </p>

                <div class="actions">

                    <button class="btn primary"
                        onclick="apply(${job.id})">
                        Apply
                    </button>

                    <button class="btn"
                        onclick="explainMatch(${job.id})">
                        Check Skill Gap
                    </button>

                </div>

            ` : ""}

        </article>
    `;

}


// --------------------------------------
// DASHBOARD
// --------------------------------------

function dashboard() {

    const myApps = apps.filter(function(application) {

        return application.student === student.name;

    });


    // STUDENT DASHBOARD

    if (role === "student") {

        el("dashboard").innerHTML =

            head(
                "Welcome, " + safe(student.name.split(" ")[0]),
                "Explore internships and check how your skills match company requirements."
            )

            +

            `<div class="cards">

                ${stat("Opportunities", jobs.length)}

                ${stat("My Applications", myApps.length)}

                ${stat("My Skills", student.skills.length)}

                ${stat(
                    "Shortlisted",
                    myApps.filter(function(a) {
                        return a.status === "Shortlisted";
                    }).length
                )}

            </div>

            <div class="cols">

                <div class="panel">

                    <h2>Recommended Opportunities</h2>

                    <div class="jobs">
                        ${jobs.slice(0, 2).map(jobCard).join("")}
                    </div>

                </div>

                <div class="panel">

                    <h2>My Skills</h2>

                    <p class="muted">
                        Skills listed in your profile:
                    </p>

                    ${student.skills.map(function(skill) {

                        return `
                            <span class="tag good">
                                ${safe(skill)}
                            </span>
                        `;

                    }).join("")}

                    <hr>

                    <p class="muted">
                        Keep your profile updated to receive more relevant matches.
                    </p>

                    <button class="btn" onclick="go('profile')">
                        Edit Profile
                    </button>

                </div>

            </div>`;

    }


    // COMPANY DASHBOARD

    else if (role === "company") {

        el("dashboard").innerHTML =

            head(
                "Company Dashboard",
                "Post opportunities and review applications."
            )

            +

            `<div class="cards">

                ${stat("Opportunities", jobs.length)}

                ${stat("Applications", apps.length)}

                ${stat(
                    "Shortlisted",
                    apps.filter(function(a) {
                        return a.status === "Shortlisted";
                    }).length
                )}

                ${stat("Verified Companies", verified.length)}

            </div>

            <div class="panel">

                <h2>Recent Opportunities</h2>

                ${jobs.slice(0, 4).map(function(job) {

                    return `
                        <p>
                            <b>${safe(job.title)}</b>
                            <span class="muted">
                                - ${safe(job.company)}
                            </span>
                        </p>
                    `;

                }).join("")}

                <button class="btn primary"
                    onclick="go('manage')">
                    Post an Opportunity
                </button>

            </div>`;

    }


    // COLLEGE DASHBOARD

    else if (role === "college") {

        el("dashboard").innerHTML =

            head(
                "College Dashboard",
                "Monitor student skills and industry engagement."
            )

            +

            `<div class="cards">

                ${stat("Demo Students", "1")}

                ${stat("Skills Listed", student.skills.length)}

                ${stat("Opportunities", jobs.length)}

                ${stat("Applications", apps.length)}

            </div>

            <div class="panel">

                <h2>Student Skill Overview</h2>

                <b>${safe(student.name)}</b>

                <p class="muted">
                    ${safe(student.course)} · ${safe(student.year)}
                </p>

                ${student.skills.map(function(skill) {

                    return `
                        <span class="tag good">
                            ${safe(skill)}
                        </span>
                    `;

                }).join("")}

                <p class="muted">
                    This information can help colleges identify training needs.
                </p>

            </div>`;

    }


    // ADMIN DASHBOARD

    else {

        el("dashboard").innerHTML =

            head(
                "Admin Dashboard",
                "Manage the demonstration portal."
            )

            +

            `<div class="cards">

                ${stat("Opportunities", jobs.length)}

                ${stat("Applications", apps.length)}

                ${stat("Verified Companies", verified.length)}

                ${stat("Student Profiles", "1")}

            </div>

            <div class="panel">

                <h2>Portal Overview</h2>

                <p class="muted">
                    Use Manage to verify a sample company or remove an opportunity listing.
                </p>

                <button class="btn primary"
                    onclick="go('manage')">
                    Open Management
                </button>

            </div>`;

    }

}


// --------------------------------------
// OPPORTUNITIES PAGE
// --------------------------------------

function opportunityPage() {

    el("opportunities").innerHTML =

        head(
            "Opportunities",
            "Browse available internships and training roles."
        )

        +

        `<div class="notice">

            Skill match is calculated by comparing the skills in your profile
            with the skills required by an opportunity.

            This is a simple rule-based comparison, not artificial intelligence.

        </div>

        <div class="panel">

            <div class="form">

                <div class="field">

                    <label>Search Role or Company</label>

                    <input
                        id="search"
                        placeholder="Search..."
                        oninput="filterJobs()"
                    >

                </div>

                <div class="field">

                    <label>Location</label>

                    <select id="loc" onchange="filterJobs()">

                        <option value="">All Locations</option>

                        <option>Chennai</option>

                        <option>Remote</option>

                        <option>Hybrid</option>

                    </select>

                </div>

            </div>

        </div>

        <div id="joblist" class="jobs">

            ${jobs.map(jobCard).join("")}

        </div>`;

}


// --------------------------------------
// SEARCH AND FILTER OPPORTUNITIES
// --------------------------------------

function filterJobs() {

    const searchText = el("search").value.toLowerCase();

    const location = el("loc").value;


    const foundJobs = jobs.filter(function(job) {

        const jobDetails =
            job.title + " " +
            job.company + " " +
            job.skills.join(" ");

        const matchesSearch =
            jobDetails.toLowerCase().includes(searchText);

        const matchesLocation =
            location === "" || job.location === location;

        return matchesSearch && matchesLocation;

    });


    if (foundJobs.length > 0) {

        el("joblist").innerHTML =
            foundJobs.map(jobCard).join("");

    } else {

        el("joblist").innerHTML =
            "<div class='panel'>No matching opportunities found.</div>";

    }

}


// --------------------------------------
// APPLICATIONS PAGE
// --------------------------------------

function applicationsPage() {

    let rows = apps.filter(function(application) {

        return role !== "student" ||
            application.student === student.name;

    });


    el("applications").innerHTML =

        head(
            role === "student" ? "My Applications" : "Student Applications",
            "Track applications and update their status in the demonstration portal."
        )

        +

        `<div class="panel tablebox">

            <table>

                <thead>

                    <tr>

                        <th>Student</th>

                        <th>Opportunity</th>

                        <th>Company</th>

                        <th>Date</th>

                        <th>Status</th>

                        ${role === "company" || role === "admin"
                            ? "<th>Change Status</th>"
                            : ""
                        }

                    </tr>

                </thead>

                <tbody>

                    ${rows.length > 0

                        ? rows.map(function(application) {

                            const job = jobs.find(function(item) {

                                return item.id === application.jobId;

                            }) || {};


                            return `

                                <tr>

                                    <td>
                                        ${safe(application.student)}
                                    </td>

                                    <td>
                                        ${safe(job.title || "Listing removed")}
                                    </td>

                                    <td>
                                        ${safe(job.company || "-")}
                                    </td>

                                    <td>
                                        ${safe(application.date)}
                                    </td>

                                    <td>
                                        <span class="status">
                                            ${safe(application.status)}
                                        </span>
                                    </td>

                                    ${role === "company" || role === "admin"

                                        ? `

                                            <td>

                                                <select
                                                    onchange="changeStatus(${application.id}, this.value)"
                                                >

                                                    <option ${application.status === "Applied" ? "selected" : ""}>
                                                        Applied
                                                    </option>

                                                    <option ${application.status === "Shortlisted" ? "selected" : ""}>
                                                        Shortlisted
                                                    </option>

                                                    <option ${application.status === "Selected" ? "selected" : ""}>
                                                        Selected
                                                    </option>

                                                    <option ${application.status === "Rejected" ? "selected" : ""}>
                                                        Rejected
                                                    </option>

                                                </select>

                                            </td>

                                        `

                                        : ""

                                    }

                                </tr>

                            `;

                        }).join("")

                        : `

                            <tr>

                                <td colspan="6">
                                    No applications yet. Visit Opportunities to apply.
                                </td>

                            </tr>

                        `

                    }

                </tbody>

            </table>

        </div>`;

}


// --------------------------------------
// STUDENT PROFILE PAGE
// --------------------------------------

function profilePage() {

    el("profile").innerHTML =

        head(
            "Student Profile",
            "Edit the sample student details and skills."
        )

        +

        `<div class="notice">

            This prototype uses one sample student profile.
            A real version would use individual secure accounts.

        </div>

        <div class="panel">

            <form onsubmit="saveProfile(event)">

                <div class="form">

                    <div class="field">

                        <label>Full Name</label>

                        <input
                            id="pname"
                            required
                            value="${safe(student.name)}"
                        >

                    </div>

                    <div class="field">

                        <label>Email</label>

                        <input
                            id="pemail"
                            type="email"
                            value="${safe(student.email)}"
                        >

                    </div>

                    <div class="field">

                        <label>College</label>

                        <input
                            id="pcollege"
                            value="${safe(student.college)}"
                        >

                    </div>

                    <div class="field">

                        <label>Course</label>

                        <input
                            id="pcourse"
                            value="${safe(student.course)}"
                        >

                    </div>

                    <div class="field">

                        <label>Year</label>

                        <select id="pyear">

                            ${["1st Year", "2nd Year", "3rd Year", "4th Year"].map(function(year) {

                                return `
                                    <option ${student.year === year ? "selected" : ""}>
                                        ${year}
                                    </option>
                                `;

                            }).join("")}

                        </select>

                    </div>

                    <div class="field">

                        <label>Skills (Comma Separated)</label>

                        <input
                            id="pskills"
                            value="${safe(student.skills.join(", "))}"
                        >

                    </div>

                    <div class="field full">

                        <label>Interests</label>

                        <textarea id="pinterest">${safe(student.interests)}</textarea>

                    </div>

                </div>

                <div class="actions">

                    <button class="btn primary">
                        Save Profile
                    </button>

                </div>

            </form>

        </div>`;

}


// --------------------------------------
// MANAGE PAGE
// --------------------------------------

function managePage() {


    // COMPANY MANAGEMENT

    if (role === "company") {

        el("manage").innerHTML =

            head(
                "Post an Opportunity",
                "Add an internship or training role."
            )

            +

            `<div class="panel">

                <form onsubmit="addJob(event)">

                    <div class="form">

                        <div class="field">

                            <label>Opportunity Title</label>

                            <input
                                id="jtitle"
                                required
                                placeholder="Web Developer Intern"
                            >

                        </div>

                        <div class="field">

                            <label>Company Name</label>

                            <input
                                id="jcompany"
                                required
                                placeholder="Your company"
                            >

                        </div>

                        <div class="field">

                            <label>Location</label>

                            <select id="jlocation">

                                <option>Chennai</option>

                                <option>Remote</option>

                                <option>Hybrid</option>

                            </select>

                        </div>

                        <div class="field">

                            <label>Type</label>

                            <select id="jtype">

                                <option>Internship</option>

                                <option>Training + Placement</option>

                                <option>Full-time</option>

                            </select>

                        </div>

                        <div class="field">

                            <label>Duration</label>

                            <input
                                id="jduration"
                                required
                                placeholder="3 months"
                            >

                        </div>

                        <div class="field">

                            <label>Stipend / Salary</label>

                            <input
                                id="jstipend"
                                required
                                placeholder="Rs. 8,000/month"
                            >

                        </div>

                        <div class="field full">

                            <label>Required Skills (Comma Separated)</label>

                            <input
                                id="jskills"
                                required
                                placeholder="HTML, CSS, JavaScript"
                            >

                        </div>

                        <div class="field full">

                            <label>Description</label>

                            <textarea id="jdesc" required></textarea>

                        </div>

                    </div>

                    <div class="actions">

                        <button class="btn primary">
                            Publish Opportunity
                        </button>

                    </div>

                </form>

            </div>`;

    }


    // ADMIN MANAGEMENT

    else if (role === "admin") {

        el("manage").innerHTML =

            head(
                "Administration",
                "Manage company verification and opportunity listings."
            )

            +

            `<div class="panel">

                <h2>Company Verification</h2>

                <p>
                    Apex Learning Technologies
                    <span class="status">Pending</span>
                </p>

                <button class="btn primary" onclick="verify()">
                    Approve Sample Company
                </button>

                <hr>

                <h2>Verified Companies</h2>

                ${verified.map(function(company) {

                    return `
                        <p>
                            ${safe(company)}
                            <span class="status">Verified</span>
                        </p>
                    `;

                }).join("")}

            </div>

            <div class="panel">

                <h2>Opportunity Listings</h2>

                <div class="tablebox">

                    <table>

                        <tr>
                            <th>Role</th>
                            <th>Company</th>
                            <th>Action</th>
                        </tr>

                        ${jobs.map(function(job) {

                            return `

                                <tr>

                                    <td>${safe(job.title)}</td>

                                    <td>${safe(job.company)}</td>

                                    <td>

                                        <button
                                            class="btn"
                                            onclick="removeJob(${job.id})"
                                        >
                                            Remove
                                        </button>

                                    </td>

                                </tr>

                            `;

                        }).join("")}

                    </table>

                </div>

            </div>`;

    }


    // COLLEGE MANAGEMENT

    else if (role === "college") {

        el("manage").innerHTML =

            head(
                "College Reports",
                "A basic view of student and placement activity."
            )

            +

            `<div class="panel">

                <h2>Student Record</h2>

                <div class="tablebox">

                    <table>

                        <tr>

                            <th>Name</th>

                            <th>Course</th>

                            <th>Year</th>

                            <th>Skills</th>

                            <th>Applications</th>

                        </tr>

                        <tr>

                            <td>${safe(student.name)}</td>

                            <td>${safe(student.course)}</td>

                            <td>${safe(student.year)}</td>

                            <td>${safe(student.skills.join(", "))}</td>

                            <td>${apps.length}</td>

                        </tr>

                    </table>

                </div>

            </div>`;

    }


    // DEFAULT MANAGEMENT VIEW

    else {

        el("manage").innerHTML =

            head(
                "Manage",
                "Select Company, College or Admin view to see its tools."
            )

            +

            `<div class="panel">

                <p class="muted">

                    Company: Post roles.

                    College: View student reports.

                    Admin: Verify companies and manage listings.

                </p>

            </div>`;

    }

}


// --------------------------------------
// PAGE RENDERING
// --------------------------------------

function render() {

    const pages = [
        "dashboard",
        "opportunities",
        "applications",
        "profile",
        "manage"
    ];


    pages.forEach(function(pageName) {

        el(pageName).classList.toggle(
            "hidden",
            pageName !== page
        );

    });


    if (page === "dashboard") {
        dashboard();
    }

    if (page === "opportunities") {
        opportunityPage();
    }

    if (page === "applications") {
        applicationsPage();
    }

    if (page === "profile") {
        profilePage();
    }

    if (page === "manage") {
        managePage();
    }

}


// --------------------------------------
// NAVIGATION
// --------------------------------------

function go(selectedPage) {

    page = selectedPage;


    document.querySelectorAll(".nav").forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.page === selectedPage
        );

    });


    render();

}


// --------------------------------------
// APPLY FOR AN OPPORTUNITY
// --------------------------------------

function apply(jobId) {

    const alreadyApplied = apps.some(function(application) {

        return application.jobId === jobId &&
            application.student === student.name;

    });


    if (alreadyApplied) {

        say("You have already applied.");

        return;

    }


    apps.push({

        id: Date.now(),

        jobId: jobId,

        student: student.name,

        date: new Date().toISOString().slice(0, 10),

        status: "Applied"

    });


    save();

    say("Application submitted successfully.");

    render();

}


// --------------------------------------
// CHECK SKILL GAP
// --------------------------------------

function explainMatch(jobId) {

    const job = jobs.find(function(item) {

        return item.id === jobId;

    });


    if (!job) {
        return;
    }


    const matchedSkills = match(job);


    const missingSkills = job.skills.filter(function(skill) {

        return !matchedSkills.includes(skill);

    });


    alert(

        "Skill Match: " + pct(job) + "%\n\n" +

        "Matched Skills: " +
        (matchedSkills.join(", ") || "None") +

        "\n\nSkills to Develop: " +
        (missingSkills.join(", ") || "None") +

        "\n\nThe portal compares the two skill lists."

    );

}


// --------------------------------------
// SAVE STUDENT PROFILE
// --------------------------------------

function saveProfile(event) {

    event.preventDefault();


    const oldName = student.name;


    student = {

        name: el("pname").value.trim(),

        email: el("pemail").value.trim(),

        college: el("pcollege").value.trim(),

        course: el("pcourse").value.trim(),

        year: el("pyear").value,

        skills: el("pskills").value
            .split(",")
            .map(function(skill) {
                return skill.trim();
            })
            .filter(Boolean),

        interests: el("pinterest").value

    };


    // Update the student name in existing applications.

    apps.forEach(function(application) {

        if (application.student === oldName) {

            application.student = student.name;

        }

    });


    save();

    say("Profile saved successfully.");

    render();

}


// --------------------------------------
// ADD A NEW OPPORTUNITY
// --------------------------------------

function addJob(event) {

    event.preventDefault();


    const newJob = {

        id: Date.now(),

        title: el("jtitle").value.trim(),

        company: el("jcompany").value.trim(),

        location: el("jlocation").value,

        type: el("jtype").value,

        duration: el("jduration").value.trim(),

        stipend: el("jstipend").value.trim(),

        skills: el("jskills").value
            .split(",")
            .map(function(skill) {
                return skill.trim();
            })
            .filter(Boolean),

        description: el("jdesc").value.trim()

    };


    jobs.unshift(newJob);


    save();

    say("Opportunity published successfully.");

    go("opportunities");

}


// --------------------------------------
// CHANGE APPLICATION STATUS
// --------------------------------------

function changeStatus(applicationId, newStatus) {

    const application = apps.find(function(item) {

        return item.id === applicationId;

    });


    if (application) {

        application.status = newStatus;

        save();

        say("Application status updated.");

        render();

    }

}


// --------------------------------------
// VERIFY A COMPANY
// --------------------------------------

function verify() {

    const companyName = "Apex Learning Technologies";


    if (!verified.includes(companyName)) {

        verified.push(companyName);

    }


    save();

    say("Company verified successfully.");

    render();

}


// --------------------------------------
// REMOVE AN OPPORTUNITY
// --------------------------------------

function removeJob(jobId) {

    const confirmed = confirm(
        "Are you sure you want to remove this opportunity?"
    );


    if (confirmed) {

        jobs = jobs.filter(function(job) {

            return job.id !== jobId;

        });


        save();

        render();

        say("Opportunity removed.");

    }

}


// --------------------------------------
// NAVIGATION BUTTON EVENTS
// --------------------------------------

document.querySelectorAll(".nav").forEach(function(button) {

    button.addEventListener("click", function() {

        go(button.dataset.page);

    });

});


// --------------------------------------
// ROLE SWITCHING
// --------------------------------------

el("role").addEventListener("change", function(event) {

    role = event.target.value;

    go("dashboard");

    say("Switched to " + event.target.options[event.target.selectedIndex].text);

});


// --------------------------------------
// START THE APPLICATION
// --------------------------------------

render();