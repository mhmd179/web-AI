
const defaultApps = [
    {
        name: "ChatGPT",
        company: "OpenAI",
        website: "https://chat.openai.com",
        isFree: "yes",
        category: "Education",
        description: "ChatGPT هو روبوت محادثة ذكي يستخدم تقنيات الذكاء الاصطناعي للرد على الأسئلة والمساعدة في المهام المختلفة.",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ChatGPT-Logo.svg/1200px-ChatGPT-Logo.svg.png",
        video: "videos/demo.mp4",
        mediaType: "local"
    },
    {
        name: "Midjourney",
        company: "MidjourneyInc",
        website: "https://www.midjourney.com",
        isFree: "no",
        category: "Design",
        description: "Midjourney هو تطبيق ذكاء اصطناعي لإنشاء الصور الفنية من خلال الأوصاف النصية.",
        logo: "https://assets.bitdegree.org/images/midjourney-review-logo-square.png",
        video: "videos/demo.mp4",
        mediaType: "local"
    },
    {
        name: "Grammarly",
        company: "GrammarlyInc",
        website: "https://www.grammarly.com",
        isFree: "yes",
        category: "Writing",
        description: "Grammarly هو أداة تحرير نصوص تعمل بالذكاء الاصطناعي لتحسين الجودة النحوية والأسلوبية للنصوص.",
        logo: "https://www.thesoftwarereport.com/wp-content/uploads/2025/07/Grammarly-to-Buy-Superhuman.png",
        video: "videos/demo.mp4",
        mediaType: "local"
    },
    {
        name: "TensorFlow",
        company: "Google",
        website: "https://www.tensorflow.org",
        isFree: "yes",
        category: "Development",
        description: "TensorFlow هو إطار عمل مفتوح المصدر للتعلم الآلي والذكاء الاصطناعي طورته جوجل.",
        logo: "https://portal.itbvinusbogor.ac.id/uploads/ci_post/post/thumb_5f282678e11832d506340d71bc8cd39f.png",
        video: "videos/demo.mp4",
        mediaType: "local"
    },
    {
        name: "DallE",
        company: "OpenAI",
        website: "https://openai.com/dall-e-2",
        isFree: "no",
        category: "Design",
        description: "DALL-E هو نظام ذكاء اصطناعي يمكنه إنشاء صور فنية واقعية من الأوصاف النصية.",
        logo: "https://www.iebschool.com/hub/wp-content/uploads/2024/07/logodalle.png",
        video: "videos/demo.mp4",
        mediaType: "local"
    }
];

const APPS_VERSION = "3.0";

let uploadedLogo = null;
let uploadedVideo = null;

function initializeApps() {
    const savedVersion = localStorage.getItem('appsVersion');
    const savedApps = localStorage.getItem('aiApps');
    
    if (!savedApps || savedVersion !== APPS_VERSION) {
        localStorage.setItem('aiApps', JSON.stringify(defaultApps));
        localStorage.setItem('appsVersion', APPS_VERSION);
    }
}

function fileToBase64(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        callback(e.target.result);
    };
    reader.readAsDataURL(file);
}

function previewLogo(file) {
    const preview = $('#logoPreview');
    preview.empty();
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.html(`<img src="${e.target.result}" class="preview-image" alt="معاينة الصورة">`);
        };
        reader.readAsDataURL(file);
        uploadedLogo = file;
    }
}

function previewVideo(file) {
    const preview = $('#videoPreview');
    preview.empty();
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.html(`
                <video controls class="preview-video">
                    <source src="${e.target.result}" type="${file.type}">
                    متصفحك لا يدعم تشغيل الفيديو
                </video>
            `);
        };
        reader.readAsDataURL(file);
        uploadedVideo = file;
    }
}

function validateForm() {
    let isValid = true;
    $('.error').remove();
    
    const appName = $('#appName').val().trim();
    const nameRegex = /^[A-Za-z]+$/;
    if (!appName) {
        $('#appName').after('<div class="error">يرجى إدخال اسم التطبيق</div>');
        isValid = false;
    } else if (!nameRegex.test(appName)) {
        $('#appName').after('<div class="error">يجب أن يحتوي اسم التطبيق على أحرف إنجليزية فقط بدون فراغات</div>');
        isValid = false;
    }
    
    const companyName = $('#companyName').val().trim();
    const companyRegex = /^[A-Za-z\s]+$/;
    if (!companyName) {
        $('#companyName').after('<div class="error">يرجى إدخال اسم الشركة</div>');
        isValid = false;
    } else if (!companyRegex.test(companyName)) {
        $('#companyName').after('<div class="error">يجب أن يحتوي اسم الشركة على أحرف إنجليزية فقط</div>');
        isValid = false;
    }
    
    const website = $('#website').val().trim();
    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    if (!website) {
        $('#website').after('<div class="error">يرجى إدخال الموقع الإلكتروني</div>');
        isValid = false;
    } else if (!urlRegex.test(website)) {
        $('#website').after('<div class="error">يرجى إدخال عنوان URL صحيح</div>');
        isValid = false;
    }
    
    const category = $('#category').val();
    if (!category) {
        $('#category').after('<div class="error">يرجى اختيار مجال الاستخدام</div>');
        isValid = false;
    }
    
    const description = $('#description').val().trim();
    if (!description) {
        $('#description').after('<div class="error">يرجى إدخال شرح مختصر</div>');
        isValid = false;
    }
    
    return isValid;
}

function toggleAppDetails(appId) {
    $(`#details-${appId}`).slideToggle();
}

function resetForm() {
    $('#appForm')[0].reset();
    $('.error').remove();
    $('#logoPreview').empty();
    $('#videoPreview').empty();
    uploadedLogo = null;
    uploadedVideo = null;
}

function submitForm() {
    if (validateForm()) {
        const appData = {
            name: $('#appName').val().trim(),
            company: $('#companyName').val().trim(),
            website: $('#website').val().trim(),
            isFree: $('#isFree').val(),
            category: $('#category').val(),
            description: $('#description').val().trim()
        };
        
        const logoUrl = $('#appLogoUrl').val().trim();
        if (uploadedLogo) {
            fileToBase64(uploadedLogo, function(base64) {
                appData.logo = base64;
                appData.mediaType = "local";
                processVideo(appData);
            });
        } else if (logoUrl) {
            appData.logo = logoUrl;
            appData.mediaType = "external";
            processVideo(appData);
        } else {
            appData.logo = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
            appData.mediaType = "external";
            processVideo(appData);
        }
    }
}

function processVideo(appData) {
    const videoUrl = $('#appVideoUrl').val().trim();
    if (uploadedVideo) {
        fileToBase64(uploadedVideo, function(base64) {
            appData.video = base64;
            appData.videoType = "local";
            saveAppData(appData);
        });
    } else if (videoUrl) {
        appData.video = videoUrl;
        appData.videoType = "external";
        saveAppData(appData);
    } else {
        appData.video = "videos/default-demo.mp4";
        appData.videoType = "local";
        saveAppData(appData);
    }
}

function saveAppData(appData) {
    let apps = JSON.parse(localStorage.getItem('aiApps')) || [];
    apps.push(appData);
    localStorage.setItem('aiApps', JSON.stringify(apps));
    
    $('main').prepend('<div class="success">تم إضافة التطبيق بنجاح! سيتم توجيهك إلى صفحة التطبيقات...</div>');
    
    setTimeout(() => {
        window.location.href = 'apps.html';
    }, 2000);
}

function loadApps() {
    const apps = JSON.parse(localStorage.getItem('aiApps')) || [];
    const appsTable = $('#appsTable tbody');
    appsTable.empty();
    
    if (apps.length === 0) {
        appsTable.append('<tr><td colspan="5" style="text-align: center;">لا توجد تطبيقات مضافة بعد</td></tr>');
        return;
    }
    
    apps.forEach((app, index) => {
        const appId = `app-${index}`;
        const isFreeText = app.isFree === 'yes' ? 'نعم' : 'لا';
        
        const logoUrl = app.logo || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
        
        let mediaContent = '';
        if (app.videoType === "local" && app.video.startsWith('data:')) {
            
            mediaContent = `
                <video controls class="app-video">
                    <source src="${app.video}" type="video/mp4">
                    متصفحك لا يدعم تشغيل الفيديو
                </video>
            `;
        } else if (app.video && app.video.startsWith('http')) {
            
            mediaContent = `
                <iframe width="300" height="169" src="${app.video}" title="${app.name} video" frameborder="0" allowfullscreen class="app-video"></iframe>
            `;
        } else {
            mediaContent = `
                <video controls class="app-video">
                    <source src="${app.video}" type="video/mp4">
                    متصفحك لا يدعم تشغيل الفيديو
                </video>
            `;
        }
        
        appsTable.append(`
            <tr>
                <td>${app.name}</td>
                <td>${app.company}</td>
                <td>${app.category}</td>
                <td>${isFreeText}</td>
                <td><button onclick="toggleAppDetails('${appId}')">إظهار التفاصيل</button></td>
            </tr>
            <tr id="details-${appId}" class="details-row">
                <td colspan="5">
                    <div class="details-content">
                        <h3>${app.name}</h3>
                        <p><strong>الشركة المطورة:</strong> ${app.company}</p>
                        <p><strong>مجال الاستخدام:</strong> ${app.category}</p>
                        <p><strong>مجاني:</strong> ${isFreeText}</p>
                        <p><strong>الموقع الإلكتروني:</strong> <a href="${app.website}" target="_blank">${app.website}</a></p>
                        <p><strong>الشرح المختصر:</strong> ${app.description}</p>
                        <div class="media-container">
                            <img src="${logoUrl}" alt="${app.name} logo" class="app-logo" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
                            ${mediaContent}
                        </div>
                    </div>
                </td>
            </tr>
        `);
    });
}

function resetToNewVersion() {
    localStorage.removeItem('aiApps');
    localStorage.removeItem('appsVersion');
    initializeApps();
    alert('تم إعادة تعيين التطبيقات إلى الإصدار الجديد');
    location.reload();
}

$(document).ready(function() {
    initializeApps();
    
    $('#appLogoFile').change(function() {
        if (this.files && this.files[0]) {
            previewLogo(this.files[0]);
        }
    });
    
    $('#appVideoFile').change(function() {
        if (this.files && this.files[0]) {
            previewVideo(this.files[0]);
        }
    });
    
    if (window.location.pathname.includes('apps.html')) {
        loadApps();
    }
    
    if (window.location.pathname.includes('add_app.html')) {
        $('#submitBtn').click(function(e) {
            e.preventDefault();
            submitForm();
        });
        
        $('#resetBtn').click(function(e) {
            e.preventDefault();
            resetForm();
        });
    }
});