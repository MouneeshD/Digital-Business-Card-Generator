// =========================
// FORM ELEMENTS
// =========================

const form = document.getElementById("businessCardForm");

const nameInput = document.getElementById("name");
const designationInput = document.getElementById("designation");
const companyInput = document.getElementById("company");
const bioInput = document.getElementById("bio");

const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const websiteInput = document.getElementById("website");
const addressInput = document.getElementById("address");

const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");
const instagramInput = document.getElementById("instagram");
const twitterInput = document.getElementById("twitter");
const facebookInput = document.getElementById("facebook");

const imageInput = document.getElementById("profileImage");

// =========================
// PREVIEW ELEMENTS
// =========================

const previewName = document.getElementById("previewName");
const previewDesignation = document.getElementById("previewDesignation");
const previewCompany = document.getElementById("previewCompany");

const previewPhone = document.getElementById("previewPhone");
const previewEmail = document.getElementById("previewEmail");
const previewWebsite = document.getElementById("previewWebsite");
const previewAddress = document.getElementById("previewAddress");

const previewImage = document.getElementById("previewImage");

const linkedinIcon = document.getElementById("linkedinIcon");
const githubIcon = document.getElementById("githubIcon");
const instagramIcon = document.getElementById("instagramIcon");
const twitterIcon = document.getElementById("twitterIcon");
const facebookIcon = document.getElementById("facebookIcon");

// =========================
// UPDATE TEXT
// =========================

function updateText(element, value, defaultText = "") {

    if (value.trim() === "") {

        element.style.display = "none";

    } else {

        element.style.display = "flex";

        element.innerHTML = element.innerHTML.includes("<i")
            ? element.innerHTML.split("</i>")[0] + "</i> " + value
            : value;

    }

}

// =========================
// LIVE PREVIEW
// =========================

function updatePreview() {

    previewName.textContent =
        nameInput.value || "Your Name";

    previewDesignation.textContent =
        designationInput.value || "Job Title";

    previewCompany.textContent =
        companyInput.value || "Company";

    updateText(previewPhone,
        phoneInput.value);

    updateText(previewEmail,
        emailInput.value);

    updateText(previewWebsite,
        websiteInput.value);

    updateText(previewAddress,
        addressInput.value);

    updateSocial(
        linkedinIcon,
        linkedinInput.value
    );

    updateSocial(
        githubIcon,
        githubInput.value
    );

    updateSocial(
        instagramIcon,
        instagramInput.value
    );

    updateSocial(
        twitterIcon,
        twitterInput.value
    );

    updateSocial(
        facebookIcon,
        facebookInput.value
    );

    animateCard();

}

// =========================
// SOCIAL LINKS
// =========================

function updateSocial(icon, url) {

    if (url.trim() === "") {

        icon.style.display = "none";

    }

    else {

        icon.style.display = "flex";

        icon.href = url;

        icon.target = "_blank";

    }

}

// =========================
// IMAGE UPLOAD
// =========================

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        previewImage.src = e.target.result;

    };

    reader.readAsDataURL(file);

});

// =========================
// ANIMATION
// =========================

function animateCard() {

    const card =
        document.getElementById("businessCard");

    card.classList.remove("fade");

    void card.offsetWidth;

    card.classList.add("fade");

}

// =========================
// EVENT LISTENERS
// =========================

const inputs = form.querySelectorAll(
    "input, textarea"
);

inputs.forEach(input => {

    input.addEventListener(
        "input",
        updatePreview
    );

});

// =========================
// INITIAL LOAD
// =========================

updatePreview();

// =========================
// CUSTOMIZATION CONTROLS
// =========================

const template = document.getElementById("template");
const primaryColor = document.getElementById("primaryColor");
const backgroundStyle = document.getElementById("backgroundStyle");
const radius = document.getElementById("radius");
const fontFamily = document.getElementById("fontFamily");

const businessCard = document.getElementById("businessCard");

// =========================
// TEMPLATE CHANGE
// =========================

template.addEventListener("change", () => {

    businessCard.classList.remove(
        "corporate",
        "modern",
        "minimal",
        "glass",
        "developer",
        "dark"
    );

    businessCard.classList.add(template.value);

    animateTemplate();

});

// =========================
// PRIMARY COLOR
// =========================

primaryColor.addEventListener("input", () => {

    const color = primaryColor.value;

    businessCard.style.setProperty(
        "--primary",
        color
    );

    document.querySelectorAll(".card-top")
        .forEach(card => {

            card.style.background = color;

        });

    document.querySelectorAll(".social-icons a")
        .forEach(icon => {

            icon.style.background = color;

        });

});

// =========================
// BORDER RADIUS
// =========================

radius.addEventListener("input", () => {

    businessCard.style.borderRadius =
        radius.value + "px";

});

// =========================
// FONT FAMILY
// =========================

fontFamily.addEventListener("change", () => {

    businessCard.style.fontFamily =
        `'${fontFamily.value}', sans-serif`;

});

// =========================
// BACKGROUND STYLE
// =========================

backgroundStyle.addEventListener("change", () => {

    const style = backgroundStyle.value;

    const top = businessCard.querySelector(".card-top");

    if(style === "Gradient"){

        top.style.background =
        `linear-gradient(135deg,
        ${primaryColor.value},
        #0EA5E9)`;

    }

    else if(style === "Solid"){

        top.style.background =
        primaryColor.value;

    }

    else{

        top.style.background =
        "rgba(255,255,255,.25)";

        top.style.backdropFilter =
        "blur(18px)";

    }

});

// =========================
// TEMPLATE ANIMATION
// =========================

function animateTemplate(){

    businessCard.classList.remove("template-change");

    void businessCard.offsetWidth;

    businessCard.classList.add("template-change");

}

// =========================
// INITIAL SETTINGS
// =========================

businessCard.classList.add("corporate");

businessCard.style.borderRadius =
radius.value + "px";

businessCard.style.fontFamily =
fontFamily.value;

document.querySelector(".card-top").style.background =
`linear-gradient(135deg,
${primaryColor.value},
#0EA5E9)`;

// =========================
// DOWNLOAD BUTTONS
// =========================

const downloadPNG = document.getElementById("downloadPNG");
const downloadPDF = document.getElementById("downloadPDF");
const qrCode = document.getElementById("qrCode");

// =========================
// GENERATE QR CODE
// =========================

function generateQRCode() {

    let url = websiteInput.value.trim();

    if (url === "") {

        url = emailInput.value.trim() !== ""
            ? "mailto:" + emailInput.value.trim()
            : "https://example.com";

    }

    qrCode.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="
        + encodeURIComponent(url);

}

// =========================
// UPDATE QR AUTOMATICALLY
// =========================

websiteInput.addEventListener("input", generateQRCode);

emailInput.addEventListener("input", generateQRCode);

generateQRCode();

// =========================
// SAVE DATA
// =========================

function saveCard() {

    const data = {

        name: nameInput.value,
        designation: designationInput.value,
        company: companyInput.value,
        bio: bioInput.value,

        phone: phoneInput.value,
        email: emailInput.value,
        website: websiteInput.value,
        address: addressInput.value,

        linkedin: linkedinInput.value,
        github: githubInput.value,
        instagram: instagramInput.value,
        twitter: twitterInput.value,
        facebook: facebookInput.value,

        template: template.value,
        color: primaryColor.value,
        radius: radius.value,
        background: backgroundStyle.value,
        font: fontFamily.value

    };

    localStorage.setItem(
        "businessCard",
        JSON.stringify(data)
    );

}

// =========================
// LOAD DATA
// =========================

function loadCard() {

    const data =
        JSON.parse(localStorage.getItem("businessCard"));

    if (!data) return;

    nameInput.value = data.name;
    designationInput.value = data.designation;
    companyInput.value = data.company;
    bioInput.value = data.bio;

    phoneInput.value = data.phone;
    emailInput.value = data.email;
    websiteInput.value = data.website;
    addressInput.value = data.address;

    linkedinInput.value = data.linkedin;
    githubInput.value = data.github;
    instagramInput.value = data.instagram;
    twitterInput.value = data.twitter;
    facebookInput.value = data.facebook;

    template.value = data.template;
    primaryColor.value = data.color;
    radius.value = data.radius;
    backgroundStyle.value = data.background;
    fontFamily.value = data.font;

    updatePreview();

    template.dispatchEvent(new Event("change"));
    primaryColor.dispatchEvent(new Event("input"));
    radius.dispatchEvent(new Event("input"));
    backgroundStyle.dispatchEvent(new Event("change"));
    fontFamily.dispatchEvent(new Event("change"));

    generateQRCode();

}

// =========================
// AUTO SAVE
// =========================

form.querySelectorAll("input, textarea, select")
.forEach(input=>{

    input.addEventListener("input",saveCard);
    input.addEventListener("change",saveCard);

});

// =========================
// DOWNLOAD PNG
// =========================

downloadPNG.addEventListener("click",()=>{

    html2canvas(businessCard,{

        scale:3,
        backgroundColor:null,
        useCORS:true

    }).then(canvas=>{

        const link=document.createElement("a");

        link.download="BusinessCard.png";

        link.href=canvas.toDataURL("image/png");

        link.click();

    });

});

// =========================
// DOWNLOAD PDF
// =========================

downloadPDF.addEventListener("click",()=>{

    html2canvas(businessCard,{

        scale:3,
        backgroundColor:null,
        useCORS:true

    }).then(canvas=>{

        const img=canvas.toDataURL("image/png");

        const pdf=new jspdf.jsPDF(

            "portrait",
            "mm",
            "a4"

        );

        const pageWidth=190;

        const pageHeight=
        canvas.height*pageWidth/canvas.width;

        pdf.addImage(

            img,

            "PNG",

            10,

            10,

            pageWidth,

            pageHeight

        );

        pdf.save("BusinessCard.pdf");

    });

});

// =========================
// RESET
// =========================

form.addEventListener("reset",()=>{

    setTimeout(()=>{

        localStorage.removeItem("businessCard");

        previewImage.src=
        "https://via.placeholder.com/120";

        updatePreview();

        generateQRCode();

    },100);

});

// =========================
// INITIALIZE
// =========================

loadCard();

generateQRCode();