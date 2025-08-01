document.getElementById("preview-btn").addEventListener("click", () => {
    const data = getFormData();
    const previewHTML = `
        <h2 style="text-align:center;">${data.first_name} ${data.last_name}</h2>
        <p style="text-align:center;">
            ${data.address} | ${data.phone} | ${data.email} | ${data.linkedin}
        </p>
        <hr>
        <h3>Professional Career Objective</h3>
        <p>${data.objective}</p>
        <h3>Work Experience</h3>
        <p><strong>${data.company}</strong> (${data.time_period}) - ${data.role}</p>
        <ul>
            <li>Field: ${data.field}</li>
            <li>Skills: ${data.work_skills}</li>
            <li>Projects: ${data.work_projects}</li>
        </ul>
        <h3>Technical Skills</h3>
        <ul>
            <li>Programming Languages: ${data.prog_lang}</li>
            <li>Data Tools: ${data.data_tools}</li>
            <li>Database: ${data.db}</li>
            <li>Version Control: ${data.vcs}</li>
        </ul>
        <h3>Education</h3>
        <p>${data.pass_year} - ${data.degree} - ${data.college} (${data.board}) - ${data.grade}</p>
        <h3>Certifications</h3>
        <p>${data.cert_name} (${data.cert_period})</p>
        <h3>Achievements</h3>
        <p>${data.achievements}</p>
        <h3>Personal Details</h3>
        <p>DOB: ${data.dob} | Nationality: ${data.nationality} | Gender: ${data.gender} | Hobbies: ${data.hobbies}</p>
    `;
    document.getElementById("preview-content").innerHTML = previewHTML;
    document.getElementById("preview-container").style.display = "block";
});

document.getElementById("generate-btn").addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const data = getFormData();
    const doc = new jsPDF();

    doc.setFont("Times", "normal");
    doc.setFontSize(12);

    // Name & Contact
    doc.setFont("Times", "bold");
    doc.text(`${data.first_name} ${data.last_name}`, 105, 20, { align: "center" });
    doc.setFont("Times", "normal");
    doc.text(`${data.address} | ${data.phone} | ${data.email} | ${data.linkedin}`, 105, 28, { align: "center" });

    let y = 40;

    // Section: Objective
    y = addSection(doc, y, "Professional Career Objective", data.objective);

    // Section: Work Experience
    y = addSection(doc, y, "Work Experience", `${data.company} (${data.time_period}) - ${data.role}
Field: ${data.field}
Skills: ${data.work_skills}
Projects: ${data.work_projects}`);

    // Section: Technical Skills
    y = addSection(doc, y, "Technical Skills", `
Programming Languages: ${data.prog_lang}
Data Tools: ${data.data_tools}
Database: ${data.db}
Version Control: ${data.vcs}
    `);

    // Section: Education
    y = addSection(doc, y, "Education", `${data.pass_year} - ${data.degree} - ${data.college} (${data.board}) - ${data.grade}`);

    // Section: Certifications
    y = addSection(doc, y, "Certifications", `${data.cert_name} (${data.cert_period})`);

    // Section: Achievements
    y = addSection(doc, y, "Achievements", data.achievements);

    // Section: Personal Details
    y = addSection(doc, y, "Personal Details", `DOB: ${data.dob}
Nationality: ${data.nationality}
Gender: ${data.gender}
Hobbies: ${data.hobbies}`);

    doc.save("ATS_Resume.pdf");
});

function getFormData() {
    const formData = new FormData(document.getElementById("resume-form"));
    const obj = {};
    formData.forEach((value, key) => obj[key] = value);
    return obj;
}

function addSection(doc, y, title, content) {
    doc.setFont("Times", "bold");
    doc.text(title, 10, y);
    y += 6;
    doc.setFont("Times", "normal");
    const splitContent = doc.splitTextToSize(content, 180);
    doc.text(splitContent, 10, y);
    y += splitContent.length * 6 + 4;
    return y;
}
