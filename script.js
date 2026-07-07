
const form = document.getElementById("businessCardForm");
const businessCard = document.getElementById("businessCard");
const previewSection = document.getElementById("previewSection");


form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Show Preview
    previewSection.style.display = "block";

    // Get Form Values
    const name = document.getElementById("name").value;
    const designation = document.getElementById("designation").value;
    const company = document.getElementById("company").value;
    const bio = document.getElementById("bio").value;

    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const website = document.getElementById("website").value;
    const address = document.getElementById("address").value;

    const linkedin = document.getElementById("linkedin").value;
    const github = document.getElementById("github").value;
    const instagram = document.getElementById("instagram").value;
    const twitter = document.getElementById("twitter").value;
    const facebook = document.getElementById("facebook").value;

    const template = document.getElementById("template").value;
    const color = document.getElementById("color").value;

    // Profile Image
    const imageInput = document.getElementById("profileImage");

    let image = "";

    if (imageInput.files.length > 0) {
        image = URL.createObjectURL(imageInput.files[0]);
    } else {
        image = "https://via.placeholder.com/100";
    }

    // Generate Card HTML

    businessCard.innerHTML = `
    
        <img src="${image}" alt="Profile">

        <h2>${name}</h2>

        <h4>${designation}</h4>

        <p><strong>${company}</strong></p>

        <p>${bio}</p>

        <hr style="width:100%;margin:12px 0;">

        <p>${phone}</p>

        <p>${email}</p>

        <p>${website}</p>

        <p>${address}</p>

        <hr style="width:100%;margin:12px 0;">

        <p>LinkedIn</p>
        <p>${linkedin}</p>

        <p>GitHub</p>
        <p>${github}</p>

        <p>Instagram</p>
        <p>${instagram}</p>

        <p>X</p>
        <p>${twitter}</p>

        <p>Facebook</p>
        <p>${facebook}</p>

    `;


    businessCard.style.background = "";
    businessCard.style.color = "";
    businessCard.style.border = "";


    switch (template) {

        case "professional":

            businessCard.style.background = color;
            businessCard.style.color = "white";

            break;

        case "modern":

            businessCard.style.background =
                `linear-gradient(135deg, ${color}, #00c6ff)`;

            businessCard.style.color = "white";

            break;

        case "minimal":

            businessCard.style.background = "#ffffff";
            businessCard.style.color = "#333";
            businessCard.style.border = `3px solid ${color}`;

            break;

        case "dark":

            businessCard.style.background = "#222";
            businessCard.style.color = color;

            break;
    }

});


form.addEventListener("reset", function () {

    setTimeout(() => {

        previewSection.style.display = "none";

        businessCard.innerHTML = `
        
            <h3>Your card will appear here</h3>

        `;

        businessCard.style.background =
            "linear-gradient(135deg,#0077b6,#00b4d8)";

        businessCard.style.color = "white";
        businessCard.style.border = "none";

    }, 100);

});


document.getElementById("downloadPNG").addEventListener("click", () => {

    html2canvas(document.getElementById("businessCard")).then(canvas => {

        const link = document.createElement("a");

        link.download = `business-card ${new Date().toISOString().slice(0, 15)}.png`;

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

});

document.getElementById("downloadPDF").addEventListener("click", () => {

    html2canvas(document.getElementById("businessCard"), {
        scale: 3
    }).then(canvas => {

        const imgData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF();

        const width = pdf.internal.pageSize.getWidth();

        const height = (canvas.height * width) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, width, height);

        pdf.save(`BusinessCard ${new Date().toISOString().slice(0, 15)}.pdf`);

    });

});