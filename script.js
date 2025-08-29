// ---------------- مدیریت تب‌ها ----------------
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// ---------------- متغیر API ----------------
// مسیر API سمت سرور
const API_URL = "https://YOUR_DOMAIN_HERE/save.php";


// ---------------- توابع مشترک ----------------

// بررسی حجم فایل
function validateFile(file) {
    if (file.size > 3 * 1024 * 1024) {
        alert('حجم فایل باید کمتر از 3 مگابایت باشد');
        return false;
    }
    return true;
}

// ارسال فرم به سرور
function sendFormData(formData) {
    fetch(API_URL, {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => {
        alert("خطا در ذخیره اطلاعات");
        console.error(err);
    });
}

// ---------------- ذخیره دارو ----------------
document.getElementById('saveDrug').addEventListener('click', () => {
    const patientCode = document.getElementById('patientCode').value.trim();
    if (patientCode.length !== 10 || !/^\d+$/.test(patientCode)) {
        alert('ابتدا یک کد ملی معتبر وارد کنید');
        return;
    }

    const drugName = document.getElementById('drugNameText').value.trim();
    const usage = document.getElementById('usageText').value.trim();
    const doctor = document.getElementById('doctorName').value.trim();
    const file = document.getElementById('drugFile').files[0];

    if (file && !validateFile(file)) return;

    // --- ذخیره در localStorage ---
    let allData = JSON.parse(localStorage.getItem('patients') || '{}');
    if (!allData[patientCode]) allData[patientCode] = {};
    allData[patientCode].drug = { drugName, usage, doctor, fileName: file ? file.name : '' };
    localStorage.setItem('patients', JSON.stringify(allData));

    // --- ارسال به سرور ---
    const formData = new FormData();
    formData.append("patientCode", patientCode);
    formData.append("drugName", drugName);
    formData.append("usage", usage);
    formData.append("doctor", doctor);
    if (file) formData.append("drugFile", file);
    sendFormData(formData);

    alert('اطلاعات دارویی ذخیره شد');

    // پاک‌سازی فیلدها
    document.getElementById('drugNameText').value = '';
    document.getElementById('usageText').value = '';
    document.getElementById('doctorName').value = '';
    document.getElementById('drugFile').value = '';
});

// ---------------- ذخیره تصویربرداری ----------------
document.getElementById('saveImaging').addEventListener('click', () => {
    const patientCode = document.getElementById('patientCode').value.trim();
    const file = document.getElementById('imagingFile').files[0];
    if (file && !validateFile(file)) return;

    // localStorage
    let allData = JSON.parse(localStorage.getItem('patients') || '{}');
    if (!allData[patientCode]) allData[patientCode] = {};
    allData[patientCode].imaging = { fileName: file ? file.name : '' };
    localStorage.setItem('patients', JSON.stringify(allData));

    // Server
    const formData = new FormData();
    formData.append("patientCode", patientCode);
    if (file) formData.append("imagingFile", file);
    sendFormData(formData);

    alert('اطلاعات تصویربرداری ذخیره شد');
    document.getElementById('imagingFile').value = '';
});

// ---------------- ذخیره آزمایشگاه ----------------
document.getElementById('saveLab').addEventListener('click', () => {
    const patientCode = document.getElementById('patientCode').value.trim();
    const file = document.getElementById('labFile').files[0];
    if (file && !validateFile(file)) return;

    // localStorage
    let allData = JSON.parse(localStorage.getItem('patients') || '{}');
    if (!allData[patientCode]) allData[patientCode] = {};
    allData[patientCode].lab = { fileName: file ? file.name : '' };
    localStorage.setItem('patients', JSON.stringify(allData));

    // Server
    const formData = new FormData();
    formData.append("patientCode", patientCode);
    if (file) formData.append("labFile", file);
    sendFormData(formData);

    alert('اطلاعات آزمایشگاه ذخیره شد');
    document.getElementById('labFile').value = '';
});

// ---------------- جستجوی بیمار ----------------
document.getElementById('searchBtn').addEventListener('click', () => {
    const patientCode = document.getElementById('patientCode').value.trim();
    if (patientCode.length !== 10 || !/^\d+$/.test(patientCode)) {
        alert("لطفا کد ملی 10 رقمی معتبر وارد کنید");
        return;
    }

    const formData = new FormData();
    formData.append("patientCode", patientCode);
    formData.append("action", "getPatient");

    fetch(API_URL, { method: "POST", body: formData })
    .then(res => res.json())
    .then(res => {
        if(res.status === "success" && res.data) {
            const data = res.data;
            document.getElementById('drugNameText').value = data.drugName || "";
            document.getElementById('usageText').value = data.usageText || "";
            document.getElementById('doctorName').value = data.doctor || "";

            // نمایش اسم فایل‌ها
            document.getElementById('drugFileName').innerText = data.drugFile || "ندارد";
            document.getElementById('imagingFileName').innerText = data.imagingFile || "ندارد";
            document.getElementById('labFileName').innerText = data.labFile || "ندارد";
        } else {
            alert("اطلاعاتی برای این بیمار پیدا نشد");
        }
    })
    .catch(err => console.error(err));
});

// ---------------- حذف اطلاعات ----------------
document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (confirm('آیا از حذف این اطلاعات مطمئن هستید؟')) {
            alert('اطلاعات حذف شد');
            // اینجا میتونی کد حذف از سرور یا localStorage رو اضافه کنی
        }
    });
});
