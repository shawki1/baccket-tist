// بيانات المستويات الدراسية (مؤقتة - سنربطها بقاعدة بيانات لاحقاً)
const gradesData = [
    {
        id: 1,
        name: "الصف الأول الأساسي",
        description: "المنهج الكامل للصف الأول مع فيديوهات شرح",
        image: "٢٠٢٥١٠٠٤_٢٣٤٩٢٢.jpg",
        color: "#4CAF50"
    },
    {
        id: 2,
        name: "الصف الثاني الأساسي",
        description: "جميع مواد الصف الثاني مع تمارين تفاعلية",
        image: "images/grade-2.jpg",
        color: "#2196F3"
    },
    {
        id: 3,
        name: "الصف الثالث الأساسي",
        description: "شرح مفصل لكل الدروس مع أمثلة عملية",
        image: "images/grade-3.jpg",
        color: "#FF9800"
    },
    {
        id: 4,
        name: "الصف الرابع الأساسي",
        description: "منهج متكامل مع اختبارات تقييمية",
        image: "images/grade-4.jpg",
        color: "#9C27B0"
    },
    {
        id: 5,
        name: "الصف الخامس الأساسي",
        description: "تحضير شامل لامتحانات نهاية العام",
        image: "images/grade-5.jpg",
        color: "#F44336"
    },
    {
        id: 6,
        name: "الصف السادس الأساسي",
        description: "مراجعة نهائية وشروحات متقدمة",
        image: "images/grade-6.jpg",
        color: "#607D8B"
    }
];

// فئة إدارة المنصة التعليمية
class EducationPlatform {
    constructor() {
        this.grades = gradesData;
        this.init();
    }
    
    // تهيئة التطبيق
    init() {
        this.displayGrades();
        this.setupEventListeners();
        console.log('✅ المنصة التعليمية جاهزة!');
    }
    
    // عرض المستويات الدراسية
    displayGrades() {
        const grid = document.getElementById('gradesGrid');
        
        if (!grid) {
            console.error('❌ لم يتم العثور على عنصر gradesGrid');
            return;
        }
        
        grid.innerHTML = this.grades.map(grade => `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="card grade-card h-100" onclick="platform.selectGrade(${grade.id})">
                    <img src="${grade.image}" class="card-img-top" alt="${grade.name}" 
                         onerror="this.src='images/default-grade.jpg'">
                    <div class="card-body">
                        <h5 class="card-title">${grade.name}</h5>
                        <p class="card-text">${grade.description}</p>
                        <div class="d-grid">
                            <button class="btn btn-primary">استعرض المواد</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // اختيار مستوى دراسي
    selectGrade(gradeId) {
        const selectedGrade = this.grades.find(grade => grade.id === gradeId);
        if (selectedGrade) {
            alert(`🔄 جاري تحميل مواد ${selectedGrade.name}`);
            // سنقوم بتوجيه المستخدم لصفحة المواد لاحقاً
            window.location.href = `pages/grades.html?grade=${gradeId}`;
        }
    }
    
    // إعداد مستمعي الأحداث
    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', this.handleSearch.bind(this));
        }
    }
    
    // معالجة البحث
    handleSearch(event) {
        const query = event.target.value.toLowerCase();
        if (query.length > 2) {
            this.searchContent(query);
        }
    }
    
    // محاكاة البحث (سنطوره لاحقاً)
    searchContent(query) {
        console.log(`🔍 البحث عن: ${query}`);
        // سنربط هذا بوظيفة البحث الحقيقية لاحقاً
    }
}

// إنشاء نسخة من المنصة عند تحميل الصفحة
let platform;
document.addEventListener('DOMContentLoaded', () => {
    platform = new EducationPlatform();
});