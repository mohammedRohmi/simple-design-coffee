// تنشيط/إلغاء تنشيط قائمة الهاتف
document.getElementById('menuToggle').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// معالجة نموذج تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username && password) {
        // هنا يمكنك إضافة كود إرسال البيانات إلى الخادم
        alert(`مرحباً ${username}! تم تسجيل الدخول بنجاح.`);
        document.getElementById('loginForm').reset();
    } else {
        alert('يرجى ملء جميع الحقول.');
    }
});

// إضافة تأثيرات تفاعلية للروابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        // منع السلوك الافتراضي إذا كان الرابط يشير إلى # فقط
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            alert('هذا الرابط للعرض فقط. في تطبيق حقيقي، سينقلك إلى القسم المطلوب.');
        }
        
        // إغلاق القائمة على الهاتف عند النقر على رابط
        if (window.innerWidth <= 768) {
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// تغيير لون شريط التنقل عند التمرير
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(44, 26, 10, 0.95)';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(44, 26, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});