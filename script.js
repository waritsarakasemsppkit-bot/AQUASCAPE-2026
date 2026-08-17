/* =====================================================
   AQUASCAPE 2026
   Firebase + Firestore
===================================================== */


/* =====================================================
   FIREBASE
===================================================== */

const firebaseConfig = {
    apiKey: "AIzaSyAHY5L5RbZ6tYl0cAFZoUMw04Je8quDawM",
    authDomain: "skpsmte-83ea7.firebaseapp.com",
    projectId: "skpsmte-83ea7",
    storageBucket: "skpsmte-83ea7.firebasestorage.app",
    messagingSenderId: "480027286093",
    appId: "1:480027286093:web:d72c4627a89a9058135a04",
    measurementId: "G-6F76Z910GX"
};

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


/* =====================================================
   PASSWORD
===================================================== */

const PASSWORD = "260951";


/* =====================================================
   DATABASE
===================================================== */

const DATA_COLLECTION = "aquascape";
const DATA_DOCUMENT = "main";


/* =====================================================
   DEFAULT DATA
===================================================== */

const defaultData = {
    title: "",
    members: "",
    teacher: "",
    school: "",
    concept: "",
    story: "",
    science: "",
    tankImage: "",
    plants: [],
    life: [],
    hardscape: [],
    equipment: []
};


/* =====================================================
   CURRENT DATA
===================================================== */

let data = JSON.parse(
    JSON.stringify(defaultData)
);


/* =====================================================
   LOAD DATA
===================================================== */

async function loadData() {

    try {

        const doc = await db
            .collection(DATA_COLLECTION)
            .doc(DATA_DOCUMENT)
            .get();

        if (doc.exists) {

            const savedData = doc.data();

            data = {
                ...defaultData,
                ...savedData,

                plants: Array.isArray(savedData.plants)
                    ? savedData.plants
                    : [],

                life: Array.isArray(savedData.life)
                    ? savedData.life
                    : [],

                hardscape: Array.isArray(savedData.hardscape)
                    ? savedData.hardscape
                    : [],

                equipment: Array.isArray(savedData.equipment)
                    ? savedData.equipment
                    : []
            };
        }

        loadWebsite();

    } catch (error) {

        console.error("Firebase load error:", error);

        alert(
            "❌ โหลดข้อมูลไม่สำเร็จ\n\n" +
            error.message
        );

        loadWebsite();
    }
}


/* =====================================================
   LOGIN
===================================================== */

function openLogin() {

    const modal = document.getElementById("loginModal");

    if (!modal) return;

    modal.style.display = "block";

    document.getElementById("passwordInput").value = "";

    document.getElementById("loginError").textContent = "";

    document.getElementById("passwordInput").focus();
}


function closeLogin() {

    const modal = document.getElementById("loginModal");

    if (modal) {
        modal.style.display = "none";
    }
}


function checkPassword() {

    const input = document.getElementById("passwordInput");

    if (!input) return;

    const password = input.value;

    if (password === PASSWORD) {

        closeLogin();

        const admin = document.getElementById("adminModal");

        if (admin) {
            admin.style.display = "block";
        }

        loadAdminForm();

    } else {

        document.getElementById("loginError").textContent =
            "❌ รหัสผ่านไม่ถูกต้อง";
    }
}


/* =====================================================
   ENTER LOGIN
===================================================== */

document.addEventListener("keydown", function(event) {

    if (event.key !== "Enter") return;

    const loginModal =
        document.getElementById("loginModal");

    if (
        loginModal &&
        loginModal.style.display === "block"
    ) {
        checkPassword();
    }

});


/* =====================================================
   LOAD ADMIN FORM
===================================================== */

function loadAdminForm() {

    const fields = {
        inputTitle: data.title,
        inputMembers: data.members,
        inputTeacher: data.teacher,
        inputSchool: data.school,
        inputConcept: data.concept,
        inputStory: data.story,
        inputScience: data.science
    };

    Object.keys(fields).forEach(function(id) {

        const element =
            document.getElementById(id);

        if (element) {
            element.value = fields[id] || "";
        }

    });


    renderAdminItems("plants");
    renderAdminItems("life");
    renderAdminItems("hardscape");
    renderAdminItems("equipment");
}


/* =====================================================
   ADD ITEM
===================================================== */

function addItem(type) {

    if (!Array.isArray(data[type])) {
        data[type] = [];
    }

    data[type].push({
        name: "",
        description: "",
        image: ""
    });

    renderAdminItems(type);
}


/* =====================================================
   RENDER ADMIN ITEMS
===================================================== */

function renderAdminItems(type) {

    const container =
        document.getElementById(type + "Admin");

    if (!container) return;

    container.innerHTML = "";

    if (!Array.isArray(data[type])) {
        data[type] = [];
    }


    data[type].forEach(function(item, index) {

        const div =
            document.createElement("div");

        div.className = "item-admin";


        div.innerHTML = `

            <label>ชื่อ</label>

            <input
                type="text"
                class="item-name"
                placeholder="เช่น อนูเบียส"
            >


            <label>รายละเอียด</label>

            <textarea
                class="item-description"
                placeholder="ใส่รายละเอียดตรงนี้"
            ></textarea>


            <label>รูปภาพ</label>

            <input
                type="file"
                class="item-image"
                accept="image/*"
            >


            ${
                item.image
                ?
                `
                <img
                    src="${item.image}"
                    style="
                        width:150px;
                        height:100px;
                        object-fit:cover;
                        border-radius:8px;
                        margin:10px 0;
                        display:block;
                    "
                >
                `
                :
                ""
            }


            <button
                type="button"
                class="delete-item-button"
            >
                🗑 ลบรายการ
            </button>
        `;


        const nameInput =
            div.querySelector(".item-name");

        const descriptionInput =
            div.querySelector(".item-description");

        const imageInput =
            div.querySelector(".item-image");

        const deleteButton =
            div.querySelector(".delete-item-button");


        nameInput.value =
            item.name || "";

        descriptionInput.value =
            item.description || "";


        nameInput.addEventListener(
            "input",
            function() {

                data[type][index].name =
                    this.value;
            }
        );


        descriptionInput.addEventListener(
            "input",
            function() {

                data[type][index].description =
                    this.value;
            }
        );


        imageInput.addEventListener(
            "change",
            function(event) {

                handleItemImage(
                    event,
                    type,
                    index
                );
            }
        );


        deleteButton.addEventListener(
            "click",
            function() {

                removeItem(
                    type,
                    index
                );
            }
        );


        container.appendChild(div);

    });
}


/* =====================================================
   REMOVE ITEM
===================================================== */

function removeItem(type, index) {

    if (!Array.isArray(data[type])) return;

    data[type].splice(index, 1);

    renderAdminItems(type);
}


/* =====================================================
   COMPRESS IMAGE
===================================================== */

function compressImage(
    file,
    maxWidth = 1200,
    quality = 0.7
) {

    return new Promise(function(resolve, reject) {

        const reader = new FileReader();

        reader.onload = function(event) {

            const img = new Image();

            img.onload = function() {

                let width = img.width;
                let height = img.height;


                if (width > maxWidth) {

                    height =
                        height *
                        maxWidth /
                        width;

                    width = maxWidth;
                }


                const canvas =
                    document.createElement("canvas");

                canvas.width = width;
                canvas.height = height;


                const ctx =
                    canvas.getContext("2d");


                ctx.drawImage(
                    img,
                    0,
                    0,
                    width,
                    height
                );


                resolve(
                    canvas.toDataURL(
                        "image/jpeg",
                        quality
                    )
                );
            };


            img.onerror = reject;

            img.src =
                event.target.result;
        };


        reader.onerror = reject;

        reader.readAsDataURL(file);

    });
}


/* =====================================================
   ITEM IMAGE
===================================================== */

async function handleItemImage(
    event,
    type,
    index
) {

    const file =
        event.target.files[0];

    if (!file) return;


    try {

        const image =
            await compressImage(file);


        data[type][index].image =
            image;


        renderAdminItems(type);


    } catch (error) {

        console.error(error);

        alert(
            "❌ ไม่สามารถอ่านรูปภาพได้"
        );
    }
}


/* =====================================================
   TANK IMAGE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const input =
            document.getElementById(
                "inputTankImage"
            );

        if (!input) return;


        input.addEventListener(
            "change",
            async function(event) {

                const file =
                    event.target.files[0];

                if (!file) return;


                try {

                    const image =
                        await compressImage(
                            file,
                            1600,
                            0.8
                        );


                    data.tankImage =
                        image;


                    alert(
                        "✅ เลือกรูปตู้ปลาแล้ว\n\n" +
                        "อย่าลืมกดบันทึกข้อมูลทั้งหมด"
                    );


                } catch (error) {

                    console.error(error);

                    alert(
                        "❌ ไม่สามารถอ่านรูปภาพได้"
                    );
                }

            }
        );

    }
);


/* =====================================================
   SAVE ALL
===================================================== */

async function saveAll() {

    const getValue = function(id) {

        const element =
            document.getElementById(id);

        return element
            ? element.value
            : "";
    };


    data.title =
        getValue("inputTitle");

    data.members =
        getValue("inputMembers");

    data.teacher =
        getValue("inputTeacher");

    data.school =
        getValue("inputSchool");

    data.concept =
        getValue("inputConcept");

    data.story =
        getValue("inputStory");

    data.science =
        getValue("inputScience");


    const button =
        document.querySelector(
            ".save-main-btn"
        );


    const oldText =
        button
            ? button.textContent
            : "💾 บันทึก";


    if (button) {

        button.disabled = true;

        button.textContent =
            "⏳ กำลังบันทึก...";
    }


    try {

        await db
            .collection(DATA_COLLECTION)
            .doc(DATA_DOCUMENT)
            .set(data);


        alert(
            "✅ บันทึกข้อมูลเรียบร้อยแล้ว!\n\n" +
            "คนที่เปิดเว็บจะเห็นข้อมูลนี้"
        );


        closeAdmin();

        await loadData();


    } catch (error) {

        console.error(
            "Firebase save error:",
            error
        );


        alert(
            "❌ บันทึกไม่สำเร็จ\n\n" +
            error.message
        );


    } finally {

        if (button) {

            button.disabled = false;

            button.textContent =
                oldText;
        }
    }
}


/* =====================================================
   LOAD WEBSITE
===================================================== */

function loadWebsite() {

    const setText =
        function(id, value) {

            const element =
                document.getElementById(id);

            if (element) {

                element.textContent =
                    value ||
                    "ยังไม่ได้เพิ่มข้อมูล";
            }
        };


    setText(
        "conceptText",
        data.concept
    );

    setText(
        "storyText",
        data.story
    );

    setText(
        "scienceText",
        data.science
    );

    setText(
        "teamTitle",
        data.title
    );

    setText(
        "teamMembers",
        data.members
    );

    setText(
        "teacher",
        data.teacher
    );

    setText(
        "school",
        data.school
    );


    const tankImage =
        document.getElementById(
            "tankImage"
        );

    const placeholder =
        document.getElementById(
            "tankPlaceholder"
        );


    if (
        tankImage &&
        placeholder
    ) {

        if (data.tankImage) {

            tankImage.src =
                data.tankImage;

            tankImage.style.display =
                "block";

            placeholder.style.display =
                "none";

        } else {

            tankImage.style.display =
                "none";

            placeholder.style.display =
                "block";
        }
    }
}


/* =====================================================
   SHOW ITEMS
===================================================== */

function showItems(type) {

    const modal =
        document.getElementById(
            "itemModal"
        );

    const content =
        document.getElementById(
            "itemContent"
        );


    if (!modal || !content) return;


    const titles = {

        plants:
            "🌿 พรรณไม้น้ำ",

        life:
            "🐠 สิ่งมีชีวิต",

        hardscape:
            "🪨 วัสดุและองค์ประกอบ",

        equipment:
            "⚙️ อุปกรณ์"
    };


    let html =
        `<h2>${titles[type]}</h2>`;


    if (
        !data[type] ||
        data[type].length === 0
    ) {

        html += `
            <p
                style="
                    color:#9ba69e;
                    margin-top:20px;
                "
            >
                ยังไม่มีข้อมูล
            </p>
        `;

    } else {

        data[type].forEach(function(item) {

            html += `

                <div class="item-popup">

                    ${
                        item.image
                        ?
                        `
                        <img
                            src="${item.image}"
                            alt=""
                        >
                        `
                        :
                        ""
                    }


                    <h3>
                        ${escapeHTML(
                            item.name ||
                            "ไม่มีชื่อ"
                        )}
                    </h3>


                    <p>
                        ${escapeHTML(
                            item.description ||
                            "ยังไม่มีรายละเอียด"
                        )}
                    </p>

                </div>
            `;
        });
    }


    content.innerHTML =
        html;


    modal.style.display =
        "block";
}


/* =====================================================
   CLOSE ITEM MODAL
===================================================== */

function closeItemModal() {

    const modal =
        document.getElementById(
            "itemModal"
        );

    if (modal) {

        modal.style.display =
            "none";
    }
}


/* =====================================================
   CLOSE ADMIN
===================================================== */

function closeAdmin() {

    const modal =
        document.getElementById(
            "adminModal"
        );

    if (modal) {

        modal.style.display =
            "none";
    }
}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(value) {

    if (!value) return "";

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");
}


/* =====================================================
   CLICK BACKGROUND TO CLOSE
===================================================== */

window.addEventListener(
    "click",
    function(event) {

        const login =
            document.getElementById(
                "loginModal"
            );

        const admin =
            document.getElementById(
                "adminModal"
            );

        const item =
            document.getElementById(
                "itemModal"
            );


        if (
            login &&
            event.target === login
        ) {

            closeLogin();
        }


        if (
            admin &&
            event.target === admin
        ) {

            closeAdmin();
        }


        if (
            item &&
            event.target === item
        ) {

            closeItemModal();
        }

    }
);


/* =====================================================
   START
===================================================== */

async function startWebsite() {

    await loadData();
}


startWebsite();