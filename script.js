// بيانات البرامج المحدثة مع التسكين
const programsData = {
    1: {
        title: "عمرة رمضان كامل",
        description: "أفضل برنامج لشهر رمضان المبارك",
        programs: [
            {
                title: "البرنامج الأول",
                description: "من 5 رمضان إلى 5 شوال",
                hotels: [
                    {
                        city: "مكة",
                        name: "صفوة البيت",
                        address: "محبس الجن - 4 دقائق بالانتقالات من وإلى الحرم",
                        pricing: {
                            "خماسي": 68950,
                            "ثلاثي": 84950
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد",
                        address: "200 متر من المسجد النبوي",
                        pricing: {
                            "ثنائي": 104950,
                            "رباعي": 73950
                        }
                    }
                ]
            },
            {
                title: "البرنامج الثاني",
                description: "من 5 رمضان إلى 5 شوال",
                hotels: [
                    {
                        city: "مكة",
                        name: "منازل الحور",
                        address: "شارع إبراهيم الخليل - دقيقتين بالانتقالات من وإلى الحرم",
                        pricing: {
                            "ثلاثي": 89958,
                            "خماسي": 69950
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد",
                        address: "200 متر من المسجد النبوي",
                        pricing: {
                            "ثنائي": 109950,
                            "رباعي": 75950
                        }
                    }
                ]
            }
        ]
    },
    2: {
        title: "عمرتين في عمرة",
        description: "أداء عمرتين في رحلة واحدة",
        programs: [
            {
                title: "البرنامج الأول",
                description: "من 20 شعبان إلى 5 رمضان",
                hotels: [
                    {
                        city: "مكة",
                        name: "صفوة البيت",
                        address: "محبس الجن - 4 دقائق بالانتقالات من وإلى الحرم",
                        pricing: {
                            "ثنائي": 64950,
                            
                 "ثلاثي": 57958,
                 
                 "رباعي": 52950,
                           
                 "خماسي": 49950,
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد",
                        address: "200 متر من المسجد النبوي",
                        pricing: {
                            "ثنائي": 64950,
                            
                 "ثلاثي": 57950,
                 
                 "رباعي": 52950,
                            "خماسي": 49950,
                        }
                    }
                ]
            },
            {
                title: "البرنامج الثاني",
                description: "من 20 شعبان إلى 5 رمضان",
                hotels: [
                    {
                        city: "مكة",
                        name: "منازل الحور",
                        address: "شارع إبراهيم الخليل - دقيقتين بالانتقالات من وإلى الحرم",
                        pricing: {
                            "ثنائي": 70950,
                            "ثلاثي": 60950,
                 
                 "رباعي": 54950,
                 
                 "خماسي": 51950,
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد",
                        address: "200 متر من المسجد النبوي",
                        pricing: {
                            "ثنائي": 70950,
                            "ثلاثي": 60950,
                            
                 "رباعي": 54950,
                 
                 "خماسي": 51950,
                        }
                    }
                ]
            },
            {
                title: "البرنامج الثالث",
                description: "من 20 شعبان إلى 5 رمضان",
                hotels: [
                    {
                        city: "مكة",
                        name: "نزيل المشاعر",
                        address: "شارع إبراهيم الخليل - 1000 متر من الحرم المكي",
                        pricing: {
                            "ثنائي": 74958,
                            "ثلاثي": 64950,
                            "رباعي": 56958
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد",
                        address: "200 متر من المسجد النبوي",
                        pricing: {
                            "ثنائي": 74958,
                            "ثلاثي": 64950,
                            "رباعي": 56958
                        }
                    }
                ]
            }
        ]
    },
    3: {
        title: "عمرة 5 رمضان",
        description: "برنامج مخصص للخمسة الأوائل من رمضان",
        programs: [
            {
                title: "البرنامج الأول",
                description: "مكة المكرمة (11 ليلة) - المدينة المنورة (3 ليالي)",
                hotels: [
                    {
                        city: "مكة",
                        name: "لؤلؤة التوفيق",
                        address: "إبراهيم الخليل",
                        pricing: {
                            "ثنائي": 102000,
                            "ثلاثي": 82000,
                            "رباعي": 73000,
                            "خماسي": 66000
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مركزية غربية",
                        pricing: {
                            "ثنائي": 102000,
                            "ثلاثي": 82000,
                            "رباعي": 73000,
                            "خماسي": 66000
                        }
                    }
                ],
                note: "مدة الإقامة للكل الشهر كامل يبدأ من 5 رمضان والعودة 10 شوال"
            },
            {
                title: "البرنامج الثاني",
                description: "مكة المكرمة (11 ليلة) - المدينة المنورة (3 ليالي)",
                hotels: [
                    {
                        city: "مكة",
                        name: "نجمة أجياد",
                        address: "شارع أجياد",
                        pricing: {
                            "ثنائي": 102000,
                            "ثلاثي": 82000,
                            "رباعي": 73000,
                            "خماسي": 67000
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مركزية غربية",
                        pricing: {
                            "ثنائي": 102000,
                            "ثلاثي": 82000,
                            "رباعي": 73000,
                            "خماسي": 67000
                        }
                    }
                ]
            }
        ]
    },
    4: {
        title: "عمرة 8 أيام",
        description: "رحلة قصيرة ومكثفة",
        programs: [
            {
                title: "البرنامج الأول",
                hotels: [
                    {
                        city: "مكة",
                        name: "منازل الحور",
                        nights: "5 ليالي",
                        pricing: {
                            "ثنائي": 38950,
                            "ثلاثي": 35500,
                            "رباعي": 33950
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مآثر الأندلس",
                        nights: "ليلتين",
                        pricing: {
                            "ثنائي": 38950,
                            "ثلاثي": 35500,
                            "رباعي": 33950
                        }
                    }
                ]
            },
            {
                title: "البرنامج الثاني",
                hotels: [
                    {
                        city: "مكة",
                        name: "فوكو",
                        nights: "5 ليالي",
                        pricing: {
                            "ثنائي": 45950,
                            "ثلاثي": 40950,
                            "رباعي": 38500
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مآثر الأندلس",
                        nights: "ليلتين",
                        pricing: {
                            "ثنائي": 45950,
                            "ثلاثي": 40950,
                            "رباعي": 38500
                        }
                    }
                ]
            },
            {
                title: "البرنامج الثالث",
                hotels: [
                    {
                        city: "مكة",
                        name: "سما المقام",
                        nights: "5 ليالي",
                        pricing: {
                            "ثنائي": 46950,
                            "ثلاثي": 41950,
                            "رباعي": 39500
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مآثر الأندلس",
                        nights: "ليلتين",
                        pricing: {
                            "ثنائي": 46950,
                            "ثلاثي": 41950,
                            "رباعي": 39500
                        }
                    }
                ]
            },
            {
                title: "البرنامج الرابع",
                hotels: [
                    {
                        city: "مكة",
                        name: "تارا الياسمين",
                        nights: "5 ليالي",
                        pricing: {
                            "ثنائي": 46950,
                            "ثلاثي": 41950,
                            "رباعي": 39500
                        }
                    },
                    {
                        city: "المدينة",
                        name: "مآثر",
                        nights: "ليلتين",
                        pricing: {
                            "ثنائي": 46950,
                            "ثلاثي": 41950,
                            "رباعي": 39500
                        }
                    }
                ]
            }
        ]
    },
    5: {
        title: "عمرة 15 يوم",
        description: "رحلة متكاملة وشاملة",
        programs: [
            {
                title: "التوفير",
                hotels: [
                    {
                        city: "مكة",
                        name: "صفوة البيت أو أرقان بكة",
                        address: "محبس الجن - 4 دقائق بالانتقالات من وإلى الحرم على مدار الساعة",
                        nights: "11 ليلة",
                        pricing: {
                            "ثنائي": 43950,
                            "ثلاثي": 40950,
                            "رباعي": 37950
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد أو ما يماثله",
                        address: "المركزية الغربية - 200 متر من المسجد النبوي",
                        nights: "3 ليالي",
                        pricing: {
                            "ثنائي": 43950,
                            "ثلاثي": 40950,
                            "رباعي": 37950
                        }
                    }
                ]
            },
            {
                title: "الاقتصادي",
                hotels: [
                    {
                        city: "مكة",
                        name: "نزيل المشاعر",
                        address: "شارع إبراهيم الخليل - 1000 متر من بلاط الحرم",
                        nights: "11 ليلة",
                        pricing: {
                            "ثنائي": 47450,
                            "ثلاثي": 43450,
                            "رباعي": 39450
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد أو ما يماثله",
                        address: "المركزية الغربية - 200 متر من المسجد النبوي",
                        nights: "3 ليالي",
                        pricing: {
                            "ثنائي": 47450,
                            "ثلاثي": 43450,
                            "رباعي": 39450
                        }
                    }
                ]
            },
            {
                title: "السياحي",
                hotels: [
                    {
                        city: "مكة",
                        name: "البتول أجياد",
                        address: "شارع أجياد - دقيقتين بالانتقالات من وإلى الحرم على مدار الساعة",
                        nights: "11 ليلة",
                        pricing: {
                            "ثنائي": 49450,
                            "ثلاثي": 43950,
                            "رباعي": 39950
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد أو ما يماثله",
                        address: "المركزية الغربية - 200 متر من المسجد النبوي",
                        nights: "3 ليالي",
                        pricing: {
                            "ثنائي": 49450,
                            "ثلاثي": 43950,
                            "رباعي": 39950
                        }
                    }
                ]
            },
            {
                title: "المميز عند الطيار",
                hotels: [
                    {
                        city: "مكة",
                        name: "أعمار المنار",
                        address: "شارع إبراهيم الخليل - 500 متر من بلاط الحرم",
                        nights: "10 ليالي",
                        pricing: {
                            "ثنائي": 58450,
                            "ثلاثي": 49450,
                            "رباعي": 44450
                        }
                    },
                    {
                        city: "المدينة",
                        name: "بلازا إن أحد أو ما يماثله",
                        address: "المركزية الغربية - 200 متر من المسجد النبوي",
                        nights: "4 ليالي",
                        pricing: {
                            "ثنائي": 58450,
                            "ثلاثي": 49450,
                            "رباعي": 44450
                        }
                    }
                ]
            }
        ]
    }
};

// متغيرات عامة
let selectedOptions = {};
let userData = {
    name: '',
    phone: ''
};

// تهيئة الموقع
document.addEventListener('DOMContentLoaded', function() {
    // القائمة المتحركة للهواتف
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // فتح نافذة الحجز عند النقر على أيقونة احجز الآن
    document.querySelectorAll('.book-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const programIndex = parseInt(this.getAttribute('data-program-index'));
            openBookingModal(programIndex);
        });
    });
    
    // فتح الحجز من زر الحجز في المنيو
    document.querySelector('.booking-btn').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
    });
    
    // إغلاق نافذة الحجز
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    
    // إغلاق نافذة الصورة
    document.querySelector('.close-image-modal').addEventListener('click', closeImageModal);
    
    // إغلاق النافذة عند النقر خارجها
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('booking-modal');
        const imageModal = document.getElementById('image-modal');
        
        if (e.target === modal) {
            closeModal();
        }
        if (e.target === imageModal) {
            closeImageModal();
        }
    });
    
    // إضافة تأثيرات عند التمرير
    addScrollAnimations();
    
    // إضافة تأثيرات للأرقام في الفوتر
    initPhoneLinks();
    
    // إضافة أحداث لأزرار تكبير الصور
    initZoomButtons();
});

// تهيئة أزرار تكبير الصور
function initZoomButtons() {
    document.querySelectorAll('.zoom-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const imageSrc = this.getAttribute('data-image');
            openImageModal(imageSrc);
        });
    });
}

// فتح نافذة تكبير الصورة
function openImageModal(imageSrc) {
    const imageModal = document.getElementById('image-modal');
    const zoomedImage = document.getElementById('zoomed-image');
    
    zoomedImage.src = imageSrc;
    imageModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// إغلاق نافذة تكبير الصورة
function closeImageModal() {
    const imageModal = document.getElementById('image-modal');
    imageModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// إضافة تأثيرات التمرير
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    }, observerOptions);
    
    // مراقبة جميع العناصر المراد تحريكها
    document.querySelectorAll('.program-card, .section-header, .about-text, .about-image').forEach(el => {
        observer.observe(el);
    });
}

// تهيئة روابط الهاتف
function initPhoneLinks() {
    document.querySelectorAll('.contact-number').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const phoneNumber = this.textContent.trim().replace(/\D/g, '');
            window.location.href = `tel:${phoneNumber}`;
        });
    });
}

// فتح نافذة الحجز
function openBookingModal(programIndex) {
    const modal = document.getElementById('booking-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    const program = programsData[programIndex];
    userData.program = program.title;
    modalTitle.textContent = `حجز ${program.title}`;
    
    // إنشاء محتوى النافذة
    let content = '';
    let totalPriceContainer = '';
    
    program.programs.forEach((subProgram, index) => {
        content += `
            <div class="program-details" data-program-index="${programIndex}" data-subprogram-index="${index}">
                <h3 style="color: var(--dark-gray); margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid var(--off-white); display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-calendar-check" style="color: var(--primary-blue);"></i> ${subProgram.title}
                </h3>
                
                ${subProgram.description ? `<div style="color: var(--secondary-gray); margin-bottom: 20px; background: var(--off-white); padding: 15px; border-radius: 8px; border-right: 4px solid var(--primary-blue);">
                    <i class="fas fa-info-circle" style="color: var(--primary-blue); margin-left: 8px;"></i> ${subProgram.description}
                </div>` : ''}
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin-top: 25px;">
        `;
        
        // عرض الفنادق
        if (subProgram.hotels) {
            subProgram.hotels.forEach(hotel => {
                content += `
                    <div style="background: var(--off-white); padding: 20px; border-radius: 10px; border: 2px solid #e5e7eb; transition: all 0.3s ease;">
                        <h4 style="color: var(--dark-gray); margin-bottom: 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-hotel" style="color: var(--primary-blue);"></i> فندق ${hotel.city}
                        </h4>
                        <p style="color: var(--secondary-gray); margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-signature" style="color: var(--primary-blue); width: 20px;"></i> <strong>اسم الفندق:</strong> ${hotel.name}
                        </p>
                        ${hotel.address ? `<p style="color: var(--secondary-gray); margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-map-marker-alt" style="color: var(--primary-blue); width: 20px;"></i> <strong>العنوان:</strong> ${hotel.address}
                        </p>` : ''}
                        ${hotel.nights ? `<p style="color: var(--secondary-gray); margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-moon" style="color: var(--primary-blue); width: 20px;"></i> <strong>مدة الإقامة:</strong> ${hotel.nights}
                        </p>` : ''}
                `;
                
                // عرض خيارات التسكين
                if (hotel.pricing) {
                    content += `
                        <div style="margin: 20px 0;">
                            <p style="margin-top: 15px; font-weight: bold; color: var(--dark-gray); display: flex; align-items: center; gap: 8px;">
                                <i class="fas fa-users" style="color: var(--primary-blue);"></i> اختر نوع التسكين (سعر الفرد الواحد):
                            </p>
                    `;
                    
                    // عرض جميع خيارات التسكين المتاحة
                    Object.keys(hotel.pricing).forEach(key => {
                        const price = hotel.pricing[key];
                        content += `
                            <div class="tskeen-option" 
                                 data-program="${programIndex}" 
                                 data-subprogram="${index}" 
                                 data-city="${hotel.city}" 
                                 data-tskeen="${key}" 
                                 data-price="${price}" 
                                 data-hotelname="${hotel.name}"
                                 data-programtitle="${subProgram.title}"
                                 style="display: flex; justify-content: space-between; align-items: center; padding: 12px; margin-bottom: 10px; background: var(--white); border-radius: 8px; border: 1px solid #d1d5db; cursor: pointer; transition: all 0.3s ease;">
                                <span style="display: flex; align-items: center; gap: 8px;">
                                    <i class="fas fa-user-friends" style="color: var(--primary-blue);"></i> ${key}
                                </span>
                                <span class="price" style="font-weight: bold; color: var(--dark-gray); font-size: 1.1rem;">${price.toLocaleString()} جنيه للفرد</span>
                            </div>
                        `;
                    });
                    
                    content += `</div>`;
                }
                
                content += `</div>`;
            });
        }
        
        content += `
                </div>
                
                ${subProgram.note ? `
                    <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 20px; border-right: 4px solid #ffc107;">
                        <p style="color: #856404; margin: 0; display: flex; align-items: center; gap: 8px;">
                            <i class="fas fa-star" style="color: #ffc107;"></i> ${subProgram.note}
                        </p>
                    </div>
                ` : ''}
                
                <div class="subprogram-summary" style="display: none; margin-top: 20px; padding: 15px; background: #f0f9ff; border-radius: 8px; border-right: 4px solid var(--primary-blue);">
                    <h4 style="color: var(--dark-gray); margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-calculator"></i> ملخص الاختيار
                    </h4>
                    <div id="summary-${programIndex}-${index}"></div>
                </div>
            </div>
            
            ${index < program.programs.length - 1 ? '<hr style="margin: 30px 0; border-color: var(--off-white);">' : ''}
        `;
    });
    
    // حاوية السعر الإجمالي
    totalPriceContainer = `
        <div id="total-price-container" style="display: none; margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #2563eb, #1d4ed8); border-radius: 12px; color: white;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h3 style="margin: 0; font-size: 1.3rem;"><i class="fas fa-receipt"></i> السعر الإجمالي للفرد</h3>
                    <p style="margin: 5px 0 0 0; opacity: 0.9; font-size: 0.9rem;">يشمل جميع الخدمات والضرائب</p>
                </div>
                <div style="text-align: left;">
                    <div id="total-price-amount" style="font-size: 2rem; font-weight: bold;">0</div>
                    <div style="font-size: 0.9rem; opacity: 0.9;">جنيه مصري للفرد</div>
                </div>
            </div>
        </div>
    `;
    
    // إضافة نموذج البيانات الشخصية
    content += `
        ${totalPriceContainer}
        
        <div class="user-info-form" style="margin-top: 30px;">
            <h3 style="color: var(--dark-gray); margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-user-circle"></i> بيانات الحجز
            </h3>
            <div class="form-row">
                <div class="form-group">
                    <label for="user-name"><i class="fas fa-user"></i> الاسم بالكامل</label>
                    <input type="text" id="user-name" placeholder="أدخل اسمك بالكامل" required style="width: 100%; padding: 12px; border: 2px solid #e5e7eb; border-radius: 8px;">
                    <div class="error-message" id="name-error" style="color: #ef4444; font-size: 14px; margin-top: 5px;"></div>
                </div>
                <div class="form-group">
                    <label for="user-phone"><i class="fas fa-phone"></i> رقم الهاتف</label>
                    <input type="tel" id="user-phone" placeholder="أدخل رقم هاتفك" required style="width: 100%; padding: 12px; border: 2px solid #e5e7eb; border-radius: 8px;">
                    <div class="error-message" id="phone-error" style="color: #ef4444; font-size: 14px; margin-top: 5px;"></div>
                </div>
            </div>
        </div>
    `;
    
    // إضافة زر إرسال عبر واتساب
    content += `
        <div style="margin-top: 30px;">
            <button id="send-whatsapp" style="display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; background: linear-gradient(135deg, #25D366 0%, #128C7E 100%); color: white; padding: 15px 30px; border-radius: 12px; font-weight: 600; font-size: 1.1rem; margin-top: 25px; transition: all 0.3s ease; border: none; cursor: pointer;">
                <i class="fab fa-whatsapp"></i> إرسال الحجز عبر واتساب
            </button>
            <p style="text-align: center; margin-top: 15px; color: var(--secondary-gray); font-size: 0.9rem;">
                سيتم إرسال جميع تفاصيل الحجز مع بياناتك على الرقم: 01123989773
            </p>
        </div>
    `;
    
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // إضافة أحداث النقر لخيارات التسكين
    document.querySelectorAll('.tskeen-option').forEach(option => {
        option.addEventListener('click', function() {
            const programIndex = this.getAttribute('data-program');
            const subProgramIndex = this.getAttribute('data-subprogram');
            const city = this.getAttribute('data-city');
            const tskeen = this.getAttribute('data-tskeen');
            const price = parseFloat(this.getAttribute('data-price'));
            const hotelName = this.getAttribute('data-hotelname');
            const programTitle = this.getAttribute('data-programtitle');
            
            // إزالة التحديد من جميع الخيارات في نفس الفندق
            let selector = `.tskeen-option[data-program="${programIndex}"][data-subprogram="${subProgramIndex}"][data-city="${city}"]`;
            document.querySelectorAll(selector).forEach(opt => {
                opt.style.background = 'var(--white)';
                opt.style.borderColor = '#d1d5db';
            });
            
            // تحديد الخيار الحالي
            this.style.background = 'var(--light-blue)';
            this.style.borderColor = 'var(--primary-blue)';
            
            // حفظ الاختيار
            if (!selectedOptions[programIndex]) selectedOptions[programIndex] = {};
            if (!selectedOptions[programIndex][subProgramIndex]) selectedOptions[programIndex][subProgramIndex] = {};
            
            selectedOptions[programIndex][subProgramIndex][city] = {
                tskeen: tskeen,
                pricePerPerson: price, // هذا هو السعر النهائي للفرد الواحد
                hotelName: hotelName,
                programTitle: programTitle
            };
            
            // تحديث ملخص البرنامج الفرعي
            updateSubProgramSummary(programIndex, subProgramIndex, city, tskeen, price);
            
            // حساب وتحديث السعر الإجمالي للفرد
            updateTotalPrice();
        });
    });
    
    // إضافة حدث النقر لزر واتساب
    document.getElementById('send-whatsapp').addEventListener('click', function() {
        sendViaWhatsApp(programIndex);
    });
    
    // إضافة أحداث التحقق من المدخلات
    document.getElementById('user-name').addEventListener('input', validateName);
    document.getElementById('user-phone').addEventListener('input', validatePhone);
}

// تحديث ملخص البرنامج الفرعي
function updateSubProgramSummary(programIndex, subProgramIndex, city, tskeen, price) {
    const summaryDiv = document.getElementById(`summary-${programIndex}-${subProgramIndex}`);
    const summaryContainer = summaryDiv.closest('.subprogram-summary');
    
    let summaryHTML = `
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
            <div>
                <strong>${city}:</strong> ${tskeen}<br>
                <small style="color: var(--secondary-gray);">سعر الفرد الواحد</small>
            </div>
            <strong>${price.toLocaleString()} جنيه</strong>
        </div>
    `;
    
    summaryDiv.innerHTML = summaryHTML;
    summaryContainer.style.display = 'block';
}

// تحديث السعر الإجمالي للفرد
function updateTotalPrice() {
    let totalPricePerPerson = 0;
    const totalPriceContainer = document.getElementById('total-price-container');
    const totalPriceAmount = document.getElementById('total-price-amount');
    
    // جمع أسعار الفنادق المختارة (سعر الفرد الواحد)
    for (const programIndex in selectedOptions) {
        for (const subProgramIndex in selectedOptions[programIndex]) {
            for (const city in selectedOptions[programIndex][subProgramIndex]) {
                const selection = selectedOptions[programIndex][subProgramIndex][city];
                totalPricePerPerson += selection.pricePerPerson;
            }
        }
    }
    
    if (totalPricePerPerson > 0) {
        totalPriceContainer.style.display = 'block';
        totalPriceAmount.textContent = totalPricePerPerson.toLocaleString();
    } else {
        totalPriceContainer.style.display = 'none';
    }
}

// التحقق من الاسم
function validateName() {
    const nameInput = document.getElementById('user-name');
    const errorElement = document.getElementById('name-error');
    const name = nameInput.value.trim();
    
    if (name.length < 3) {
        nameInput.classList.add('error');
        errorElement.innerHTML = '<i class="fas fa-exclamation-circle"></i> الاسم يجب أن يكون 3 أحرف على الأقل';
        return false;
    } else {
        nameInput.classList.remove('error');
        errorElement.textContent = '';
        userData.name = name;
        return true;
    }
}

// التحقق من الهاتف
function validatePhone() {
    const phoneInput = document.getElementById('user-phone');
    const errorElement = document.getElementById('phone-error');
    const phone = phoneInput.value.trim();
    
    const phoneRegex = /^01[0-9]{9}$/;
    
    if (!phoneRegex.test(phone)) {
        phoneInput.classList.add('error');
        errorElement.innerHTML = '<i class="fas fa-exclamation-circle"></i> رقم الهاتف يجب أن يكون 11 رقماً ويبدأ بـ 01';
        return false;
    } else {
        phoneInput.classList.remove('error');
        errorElement.textContent = '';
        userData.phone = phone;
        return true;
    }
}

// إغلاق نافذة الحجز
function closeModal() {
    const modal = document.getElementById('booking-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    selectedOptions = {};
    userData = {
        name: '',
        phone: '',
        program: ''
    };
}

// إرسال الحجز عبر واتساب مع جميع التفاصيل
function sendViaWhatsApp(programIndex) {
    // التحقق من البيانات
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    
    if (!isNameValid || !isPhoneValid) {
        alert('يرجى ملء جميع البيانات المطلوبة بشكل صحيح');
        return;
    }
    
    const program = programsData[programIndex];
    let message = `📋 *حجز جديد - شركة سبوت ترافل*\n`;
    message += `══════════════════════\n\n`;
    
    // بيانات العميل
    message += `👤 *بيانات العميل:*\n`;
    message += `الاسم: ${userData.name}\n`;
    message += `رقم الهاتف: ${userData.phone}\n\n`;
    
    // البرنامج الرئيسي
    message += `🎫 *البرنامج المطلوب:*\n`;
    message += `${program.title}\n`;
    message += `${program.description}\n\n`;
    
    // تفاصيل الحجز
    message += `🏨 *تفاصيل الحجز:*\n`;
    message += `══════════════════════\n\n`;
    
    let hasSelection = false;
    let totalPricePerPerson = 0;
    
    if (selectedOptions[programIndex]) {
        program.programs.forEach((subProgram, subIndex) => {
            const selection = selectedOptions[programIndex][subIndex];
            
            if (selection) {
                hasSelection = true;
                message += `📋 *${subProgram.title}:*\n`;
                
                if (subProgram.description) {
                    message += `${subProgram.description}\n`;
                }
                
                // عرض خيارات الفنادق المختارة
                if (subProgram.hotels) {
                    subProgram.hotels.forEach(hotel => {
                        const hotelSelection = selection[hotel.city];
                        if (hotelSelection) {
                            message += `\n🏨 *فندق ${hotel.city}:*\n`;
                            message += `- اسم الفندق: ${hotel.name}\n`;
                            if (hotel.address) {
                                message += `- العنوان: ${hotel.address}\n`;
                            }
                            if (hotel.nights) {
                                message += `- مدة الإقامة: ${hotel.nights}\n`;
                            }
                            
                            totalPricePerPerson += hotelSelection.pricePerPerson;
                            
                            message += `- نوع التسكين: ${hotelSelection.tskeen}\n`;
                            message += `- سعر الفرد الواحد: ${hotelSelection.pricePerPerson.toLocaleString()} جنيه\n`;
                        }
                    });
                }
                
                message += `\n`;
            }
        });
    }
    
    // إذا لم يتم اختيار أي خيار
    if (!hasSelection) {
        alert('⚠️ يرجى اختيار خيارات الحجز أولاً!');
        return;
    }
    
    // إضافة الإجمالي
    message += `💰 *إجمالي السعر للفرد:* ${totalPricePerPerson.toLocaleString()} جنيه\n\n`;
    
    // توقيت إرسال الرسالة
    const now = new Date();
    const dateTime = now.toLocaleString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    message += `⏰ *توقيت إرسال الحجز:* ${dateTime}\n`;
    message += `══════════════════════\n`;
    message += `📍 Spot Travel - للسياحة والسفر`;
    
    const phoneNumber = "+201123989773";
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    
    // إعادة تعيين النموذج
    setTimeout(() => {
        closeModal();
    }, 500);
}