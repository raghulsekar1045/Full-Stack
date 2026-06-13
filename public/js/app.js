// ==========================================
// RESUME BUILDER - COMPLETE APP.JS
// ==========================================

// --- 1. NAVIGATION & AUTH ---
function showPage(p) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.add('d-none'));
    const target = document.getElementById(p);
    if (target) target.classList.remove('d-none');
    if (p === 'history') loadHist();
}

async function handleAuth(type) {
    // 1. Get Values from HTML
    const name = type === 'register' ? document.getElementById('rName').value : "";
    const email = type === 'register' ? document.getElementById('rEmail').value : document.getElementById('lEmail').value;
    const password = type === 'register' ? document.getElementById('rPass').value : document.getElementById('lPass').value;

    // 2. Define the API Endpoint (Your Node.js Server)
    const endpoint = `http://localhost:5000/api/auth/${type}`;

    try {
        // 3. Send Request to Backend
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const result = await response.json();

        if (response.ok) {
            // SUCCESS: Save the Token and User Info
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));

            // Update UI
            document.getElementById('p-name').innerText = result.user.name;
            document.getElementById('p-email').innerText = result.user.email;
            
            if (document.getElementById('nameIn')) document.getElementById('nameIn').value = result.user.name;
            if (document.getElementById('emailIn')) document.getElementById('emailIn').value = result.user.email;

            alert(`${type === 'register' ? 'Registration' : 'Login'} Successful!`);
            liveUpdate();
            showPage('templates');
        } else {
            // FAILURE: Show error message from Backend
            alert("Error: " + result.message);
        }
    } catch (error) {
        console.error("Auth Error:", error);
        alert("Server is down. Please check if your Node.js backend is running.");
    }
}
function logout() { 
    try { localStorage.removeItem('user'); } catch(e) {} 
    location.reload(); 
}

function upPic() {
    const r = new FileReader();
    r.onload = (e) => {
        const img = document.getElementById('userImg');
        if(img) img.src = e.target.result;
    };
    const file = document.getElementById('picUp').files[0];
    if (file) r.readAsDataURL(file);
}

// --- 2. ADD & REMOVE DYNAMIC FIELDS ---
function removeElement(btn) {
    const box = btn.closest('.parent-box');
    if (box) box.remove();
    liveUpdate();
}

function removeField(btn) {
    const parent = btn.parentElement;
    if (parent) parent.remove();
    liveUpdate();
}

function deleteFullSection(sectionId, btn) {
    const section = document.getElementById(sectionId);
    if (section && confirm("Are you sure you want to delete this whole section?")) {
        section.remove();
        const group = btn.closest('.section-group');
        if(group) {
            group.style.opacity = "0.3";
            group.style.pointerEvents = "none";
            btn.innerText = "Deleted";
        }
        liveUpdate();
    }
}

function addIn(type) {
    const div = document.createElement('div');
    div.className = "parent-box d-flex gap-2 mb-1";
    div.innerHTML = `
        <input class="form-control ${type}-i" placeholder="Enter ${type}" oninput="liveUpdate()">
        <button class="btn btn-sm btn-outline-danger" onclick="removeField(this)">🗑️</button>
    `;
    document.getElementById(`${type}InArea`).appendChild(div);
}

function addExp() {
    const d = document.createElement('div');
    d.className = "exp-b parent-box mb-2 p-2 border-start border-primary bg-light position-relative drag-sec";
    d.setAttribute("draggable", "true");
    d.innerHTML = `
        <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-1" onclick="removeElement(this)">×</button>
        <input class="form-control form-control-sm mb-1 e-r" placeholder="Role" oninput="liveUpdate()">
        <input class="form-control form-control-sm mb-1 e-c" placeholder="Company" oninput="liveUpdate()">
        <textarea class="form-control form-control-sm e-d" placeholder="Description" oninput="liveUpdate()"></textarea>
    `;
    document.getElementById('expInArea').appendChild(d);
}

function addEdu() {
    const div = document.createElement('div');
    div.className = "edu-b parent-box mb-3 p-3 border-start border-success bg-light position-relative shadow-sm drag-sec";
    div.setAttribute("draggable", "true");
    div.innerHTML = `
        <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-1" onclick="removeElement(this)">×</button>
        <label class="small fw-bold text-muted">Degree / Qualification</label>
        <input class="form-control form-control-sm mb-2 d-g" placeholder="e.g. MCA" oninput="liveUpdate()">
        <label class="small fw-bold text-muted">College / University</label>
        <input class="form-control form-control-sm mb-2 c-l" placeholder="College Name" oninput="liveUpdate()">
        <div class="row">
            <div class="col-6"><input class="form-control form-control-sm e-y" placeholder="Year" oninput="liveUpdate()"></div>
            <div class="col-6"><input class="form-control form-control-sm e-p" placeholder="CGPA/Percentage" oninput="liveUpdate()"></div>
        </div>
    `;
    document.getElementById('eduInArea').appendChild(div);
}

function addProj() {
    const div = document.createElement('div');
    div.className = "proj-b parent-box mb-3 p-3 border-start border-info bg-light position-relative shadow-sm drag-sec";
    div.setAttribute("draggable", "true");
    div.innerHTML = `
        <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-1" onclick="removeElement(this)">×</button>
        <label class="small fw-bold text-muted">Project Title</label>
        <input class="form-control form-control-sm mb-2 p-t" placeholder="Project Title" oninput="liveUpdate()">
        <label class="small fw-bold text-muted">Description & Tech Stack</label>
        <textarea class="form-control form-control-sm mb-2 p-d" rows="2" placeholder="Description..." oninput="liveUpdate()"></textarea>
        <label class="small fw-bold text-muted">Project Link</label>
        <input class="form-control form-control-sm p-l" placeholder="GitHub URL" oninput="liveUpdate()">
    `;
    document.getElementById('projInArea').appendChild(div);
}

// --- 3. THEME & MASTER UPDATE CONTROLLER ---
function applyTheme() {
    const themeElement = document.getElementById('themePicker');
    const canvas = document.getElementById('resume-canvas');
    if (themeElement && canvas) {
        canvas.className = themeElement.value;
    }
    liveUpdate();
}

function liveUpdate() {
    const themeElement = document.getElementById('themePicker');
    if (!themeElement) return;
    const theme = themeElement.value;

    if (theme === 'theme-classical') {
        renderClassicalTemplate();
    } else {
        renderModernTemplate();
    }
}

// --- 4. RENDERERS ---
function renderModernTemplate() {
    // Basic Info
    const nameEl = document.getElementById('outName');
    const nameIn = document.getElementById('nameIn');
    if (nameEl && nameIn) nameEl.innerText = nameIn.value || "NAME";
    
    const emailEl = document.getElementById('outEmail');
    const emailIn = document.getElementById('emailIn');
    if (emailEl && emailIn) emailEl.innerText = emailIn.value;
    
    const p = document.getElementById('phoneIn')?.value;
    const outPhone = document.getElementById('outPhone');
    if(outPhone) outPhone.innerText = p ? ` | ${p}` : "";

    // Socials
    const link = document.getElementById('linkIn')?.value;
    const git = document.getElementById('gitIn')?.value;
    const outLink = document.getElementById('outLink');
    const outGit = document.getElementById('outGit');
    
    if (outLink) outLink.innerHTML = link ? ` | <a href="${link}" target="_blank">LinkedIn</a>` : "";
    if (outGit) outGit.innerHTML = git ? ` | <a href="${git}" target="_blank">GitHub</a>` : "";

    const sumIn = document.getElementById('sumIn');
    const outSum = document.getElementById('outSum');
    if (outSum && sumIn) outSum.innerText = sumIn.value;

    // Lists & Blocks
    syncList('tech-i', 'outTech');
    syncList('award-i', 'outAward');
    syncBlocks('.exp-b', 'outExp', ['.e-r', '.e-c', '.e-d']);
    syncBlocks('.proj-b', 'outProj', ['.p-t', '.p-d', '', '.p-l']);
    syncBlocks('.edu-b', 'outEdu', ['.d-g', '.c-l', '.e-y', '.e-p']);
}

function renderClassicalTemplate() {
    const name = document.getElementById('nameIn')?.value || "NAME";
    const email = document.getElementById('emailIn')?.value || "";
    const phone = document.getElementById('phoneIn')?.value || "";
    const link = document.getElementById('linkIn')?.value || "";
    
    const outName = document.getElementById('outName');
    if(outName) outName.innerText = name;
    
    // Combine contacts for classical look
    const contactBox = document.getElementById('outContact') || document.getElementById('outEmail');
    if(contactBox) contactBox.innerText = [phone, email, link].filter(Boolean).join(' | ');

    // Education Loop (Classical Override)
    let eduHTML = "";
    document.querySelectorAll('.edu-b').forEach(block => {
        const degree = block.querySelector('.d-g')?.value || "";
        const college = block.querySelector('.c-l')?.value || "";
        const year = block.querySelector('.e-y')?.value || "";
        const gpa = block.querySelector('.e-p')?.value || "";
        if(degree || college) {
            eduHTML += `
                <div class="mb-2">
                    <div style="display:flex; justify-content:space-between; font-weight:bold;">
                        <span>${college}</span><span>${year}</span>
                    </div>
                    <div><em>${degree}</em> ${gpa ? `| GPA/Percentage: ${gpa}` : ''}</div>
                </div>`;
        }
    });
    const outEdu = document.getElementById('outEdu');
    if(outEdu) outEdu.innerHTML = eduHTML;

    // Experience Loop (Classical Override)
    let expHTML = "";
    document.querySelectorAll('.exp-b').forEach(block => {
        const role = block.querySelector('.e-r')?.value || "";
        const comp = block.querySelector('.e-c')?.value || "";
        const desc = block.querySelector('.e-d')?.value || "";
        if(role) {
            expHTML += `
                <div class="mb-2">
                    <div style="display:flex; justify-content:space-between; font-weight:bold;">
                        <span>${comp}</span><span>${role}</span>
                    </div>
                    <div style="font-size:0.95em; white-space:pre-line;">${desc}</div>
                </div>`;
        }
    });
    const outExp = document.getElementById('outExp');
    if(outExp) outExp.innerHTML = expHTML;

    // Projects Loop (Classical Specific)
    let projHTML = "";
    document.querySelectorAll('.proj-b').forEach(block => {
        const title = block.querySelector('.p-t')?.value || "";
        const desc = block.querySelector('.p-d')?.value || "";
        const pLink = block.querySelector('.p-l')?.value || "";
        
        if(title) {
            projHTML += `
                <div class="mb-2">
                    <div style="font-weight:bold;">${title}</div>
                    <div style="font-size:0.95em; white-space:pre-line;">${desc}</div>
                    ${pLink ? `<div style="font-size:0.85em;"><a href="${pLink}" target="_blank" class="text-primary">${pLink}</a></div>` : ''}
                </div>`;
        }
    });
    const outProj = document.getElementById('outProj');
    if(outProj) outProj.innerHTML = projHTML;

    // Skills Loop
    const skills = [...document.querySelectorAll('.tech-i')].map(i => i.value).filter(v => v);
    const outTech = document.getElementById('outTech');
    if(outTech) outTech.innerText = skills.join(', ');
}

// --- 5. HELPERS (Sync Logic) ---
function syncList(cls, outId) {
    let h = "";
    document.querySelectorAll(`.${cls}`).forEach(i => { 
        if(i.value) h += `<span>• ${i.value} </span>`; 
    });
    const out = document.getElementById(outId);
    if(out) out.innerHTML = h;
}

function syncBlocks(containerCls, outId, selectors) {
    let h = "";
    document.querySelectorAll(containerCls).forEach(b => {
        const v1 = (selectors[0] && b.querySelector(selectors[0])) ? b.querySelector(selectors[0]).value : "";
        const v2 = (selectors[1] && b.querySelector(selectors[1])) ? b.querySelector(selectors[1]).value : "";
        const v3 = (selectors[2] && b.querySelector(selectors[2])) ? b.querySelector(selectors[2]).value : "";
        const v4 = (selectors[3] && b.querySelector(selectors[3])) ? b.querySelector(selectors[3]).value : "";

        if (v1 || v2) {
            h += `<div class="mb-3">
                <div class="d-flex justify-content-between fw-bold">
                    <span>${v1}</span>
                    <span>${v3}</span>
                </div>
                <div style="white-space: pre-line;">${v2}</div>`;
            
            if (containerCls === '.proj-b' && v4) {
                h += `<div class="small mt-1">
                        <a href="${v4}" target="_blank" class="text-primary text-decoration-none">🔗 View Project</a>
                      </div>`;
            } else if (containerCls === '.edu-b' && v4) {
                h += `<div class="small text-muted">CGPA/Percentage: ${v4}</div>`;
            }
            h += `</div>`;
        }
    });
    const out = document.getElementById(outId);
    if(out) out.innerHTML = h;
}

// --- 6. DRAG AND DROP ---
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('drag-container');
    if (container) {
        container.addEventListener('dragover', e => {
            e.preventDefault();
            const drg = document.querySelector('.dragging');
            if(!drg) return;
            const after = getAfter(container, e.clientY);
            if (!after) container.appendChild(drg); 
            else container.insertBefore(drg, after);
        });

        container.addEventListener('dragend', e => {
            if(e.target.classList) e.target.classList.remove('dragging');
            liveUpdate(); 
        });
    }
});

// Event Delegation for dynamically added drag sections
document.addEventListener('dragstart', e => {
    if (e.target.classList && e.target.classList.contains('drag-sec')) {
        e.target.classList.add('dragging');
    }
});

function getAfter(c, y) {
    const els = [...c.querySelectorAll('.drag-sec:not(.dragging)')];
    return els.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const off = y - box.top - box.height / 2;
        if (off < 0 && off > closest.offset) return { offset: off, element: child };
        else return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// --- 7. EXPORT, AI SUMMARY, & HISTORY ---
function generateAI() {
    const studentSummary = "Highly motivated and detail-oriented IT professional pursuing a Master of Computer Applications (MCA). Strong academic foundation in Data Structures, Algorithms, and Software Development life cycles. Passionate about Full-Stack Web Development with a focus on creating efficient, user-centric applications. A proactive team player with excellent problem-solving skills, eager to contribute to innovative tech projects.";
    
    const sumIn = document.getElementById('sumIn');
    if (sumIn) {
        sumIn.value = studentSummary;
        liveUpdate();
    }
}

function downloadPDF() {
    const element = document.getElementById('resume-canvas');
    if(!element) { 
        alert("Resume canvas not found! Check your HTML IDs."); 
        return; 
    }
    
    if (typeof html2pdf === 'undefined') {
        alert("html2pdf library is missing. Make sure the script tag is in your HTML.");
        return;
    }

    const opt = { 
        margin: 0, 
        filename: 'My_Resume.pdf', 
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true }, 
        jsPDF: { unit: 'a4', format: 'portrait' } 
    };
    html2pdf().set(opt).from(element).save();
}

function saveToHistory() {
    try {
        const h = JSON.parse(localStorage.getItem('hist')) || [];
        const nameField = document.getElementById('nameIn');
        const nameVal = nameField && nameField.value ? nameField.value : "Draft";
        
        h.push({ name: nameVal, date: new Date().toLocaleString() });
        localStorage.setItem('hist', JSON.stringify(h));
        alert("Resume version saved successfully!");
    } catch(e) {
        console.warn("Storage blocked. Cannot save history.");
        alert("Could not save. Your browser is blocking local storage.");
    }
}

function loadHist() {
    try {
        const h = JSON.parse(localStorage.getItem('hist')) || [];
        const listContainer = document.getElementById('historyList');
        if(listContainer) {
            listContainer.innerHTML = h.length 
                ? h.map(i => `<div class="col-md-4 card p-3 m-2 shadow-sm border-start border-4 border-primary">
                                <h6 class="mb-1">${i.name}</h6>
                                <small class="text-muted">${i.date}</small>
                              </div>`).join('')
                : `<p class="text-muted">No saved history found.</p>`;
        }
    } catch(e) {
        console.warn("Storage blocked. Cannot load history.");
    }
}