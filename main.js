$(document).ready(function() {
    // قائمة الخدمات
    const services = [
        { title: "استشارات فردية", icon: "fa-user-md", desc: "دعم متخصص وسري" },
        { title: "دعم أطفال", icon: "fa-child", desc: "نشاطات مخصصة للصغار" },
        { title: "مجموعات دعم", icon: "fa-users", desc: "مشاركة وتفريغ انفعالي" }
    ];

    // تنظيف المحتوى القديم (إذا وجد) وتعبئة الخدمات بالهيكل الجديد
    $('#services-list').empty(); 
    
    services.forEach(item => {
        // استخدمنا عنصر <aside> بدلاً من <div> المتكرر ليكون أكثر دلالية
        $('#services-list').append(`
            <aside class="custom-card">
                <i class="fas ${item.icon} fa-3x mb-3" style="color: #0d6efd;"></i>
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
            </aside>
        `);
    });

    // معالجة نموذج التواصل
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        const name = $('#name').val();
        
        // إظهار رسالة النجاح بتأثير ناعم
        $('#msgResponse').text("شكراً لك يا " + name + "، تم استلام رسالتك بنجاح!")
                      .css("color", "green")
                      .hide()
                      .fadeIn();
                      
        $(this).trigger("reset");
    });

    // تأثيرات تفاعلية بسيطة على البطاقات (بديل للبوتستراب)
    $(document).on('mouseenter', '.custom-card', function() {
        $(this).css("border", "1px solid #0d6efd");
    });

    $(document).on('mouseleave', '.custom-card', function() {
        $(this).css("border", "1px solid transparent");
    });
});