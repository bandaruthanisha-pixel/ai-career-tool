function suggest() {

    let skill = document.getElementById("skill").value;
    let interest = document.getElementById("interest").value;
    let output = document.getElementById("output");

    let result = "";

    if (skill === "Programming" && interest === "Technology") {

        result = `
        <h2>💻 Software Developer</h2>

        <p><b>📌 Description:</b> Build websites, apps, and software systems.</p>

        <p><b>🛠 Skills Required:</b> HTML, CSS, JavaScript, Python, Git</p>

        <p><b>📈 Career Path:</b> Intern → Junior Dev → Senior Dev → Tech Lead</p>

        <p><b>💰 Salary:</b> ₹4L - ₹15L per year</p>

        <p><b>🌍 Opportunities:</b> Web Dev, App Dev, AI, Startups</p>
        `;
    }

    else if (skill === "Data Analysis") {

        result = `
        <h2>📊 Data Analyst</h2>

        <p><b>📌 Description:</b> Analyze data to find insights.</p>

        <p><b>🛠 Skills Required:</b> Excel, SQL, Python, Power BI</p>

        <p><b>📈 Career Path:</b> Analyst → Senior Analyst → Data Scientist</p>

        <p><b>💰 Salary:</b> ₹5L - ₹12L</p>

        <p><b>🌍 Opportunities:</b> Finance, Tech, Healthcare</p>
        `;
    }

    else if (skill === "Design" && interest === "Creativity") {

        result = `
        <h2>🎨 UI/UX Designer</h2>

        <p><b>📌 Description:</b> Design modern user interfaces.</p>

        <p><b>🛠 Skills Required:</b> Figma, Adobe XD, Creativity</p>

        <p><b>📈 Career Path:</b> Junior → Senior → Product Designer</p>

        <p><b>💰 Salary:</b> ₹3L - ₹10L</p>

        <p><b>🌍 Opportunities:</b> Web, Mobile, Branding</p>
        `;
    }

    else if (skill === "Communication" && interest === "Business") {

        result = `
        <h2>📢 Marketing Specialist</h2>

        <p><b>📌 Description:</b> Promote products and services.</p>

        <p><b>🛠 Skills Required:</b> Communication, SEO, Social Media</p>

        <p><b>📈 Career Path:</b> Executive → Manager → Head</p>

        <p><b>💰 Salary:</b> ₹3L - ₹12L</p>

        <p><b>🌍 Opportunities:</b> Digital Marketing, Branding</p>
        `;
    }

    else {

        result = `
        <h2>🔍 Explore More</h2>
        <p>Try different combinations for better suggestions.</p>
        `;
    }

    output.innerHTML = result;
}