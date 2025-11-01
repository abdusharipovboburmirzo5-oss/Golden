  // Welcome Screen
        const welcomeScreen = document.getElementById('welcome-screen');
        const mainContent = document.getElementById('main-content');
        const enterSiteBtn = document.getElementById('enter-site-btn');

        enterSiteBtn.addEventListener('click', () => {
            welcomeScreen.style.transform = 'translateY(-100%)';
            welcomeScreen.style.opacity = '0';
            
            setTimeout(() => {
                welcomeScreen.style.display = 'none';
                mainContent.style.display = 'block';
                
                // Initialize scroll animations
                initScrollAnimations();
            }, 1000);
        });

        // Header scroll effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const nav = document.getElementById('nav');

        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            mobileMenuBtn.innerHTML = nav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Scroll animations
        function initScrollAnimations() {
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });
            
            fadeElements.forEach(el => observer.observe(el));
        }

        // Registration Modal
        const registerBtn = document.getElementById('register-btn');
        const heroRegisterBtn = document.getElementById('hero-register-btn');
        const modal = document.getElementById('registration-modal');
        const courseModal = document.getElementById('course-modal');
        const closeBtns = document.querySelectorAll('.close');
        const cancelRegBtn = document.getElementById('cancel-reg-btn');

        registerBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });

        heroRegisterBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });

        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.style.display = 'none';
                courseModal.style.display = 'none';
            });
        });

        cancelRegBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
            if (e.target === courseModal) {
                courseModal.style.display = 'none';
            }
        });

        // Course Details Buttons
        const courseButtons = document.querySelectorAll('.course-btn');
        courseButtons.forEach(button => {
            button.addEventListener('click', () => {
                const course = button.getAttribute('data-course');
                showCourseDetails(course);
            });
        });

        // Function to show course details
        function showCourseDetails(courseName) {
            const courseDetails = {
                'Dasturlash': {
                    title: 'Dasturlash Kurslari',
                    description: 'Bizning dasturlash kurslarimiz orqali siz zamonaviy dasturlash tillari va texnologiyalarini o\'rganasiz. Kurslar boshlang\'ich va yuqori darajadagi talabalar uchun mo\'ljallangan.',
                    duration: '3-6 oy',
                    price: '1 200 000 so\'m',
                    teachers: [
                        { name: 'Ali Valiyev', specialty: 'Python, Django', experience: '5 yil' },
                        { name: 'Dilnoza Xolmatova', specialty: 'JavaScript, React', experience: '4 yil' },
                        { name: 'Shavkat Ismoilov', specialty: 'Java, Spring Boot', experience: '6 yil' }
                    ],
                    curriculum: ['Dasturlash asoslari', 'Ma\'lumotlar tuzilmasi', 'Algoritmlar', 'Loyiha amaliyoti']
                },
                'Xorijiy Tillar': {
                    title: 'Xorijiy Tillar Kurslari',
                    description: 'Bizning til kurslarimiz orqali siz chet tillarini tez va samarali o\'rganasiz. Har bir til uchun alohida dasturlar va tajribali o\'qituvchilar mavjud.',
                    duration: '6-12 oy',
                    price: '900 000 so\'m',
                    teachers: [
                        { name: 'John Smith', specialty: 'Ingliz tili', experience: '8 yil' },
                        { name: 'Olga Ivanova', specialty: 'Rus tili', experience: '7 yil' },
                        { name: 'Li Wei', specialty: 'Xitoy tili', experience: '5 yil' }
                    ],
                    curriculum: ['Grammatika', 'Lug\'at boyligi', 'Nutq ko\'nikmalari', 'Madaniyat']
                },
                'Matematika': {
                    title: 'Matematika Kurslari',
                    description: 'Matematika kurslarimiz maktab va universitet darajasidagi talabalar uchun mo\'ljallangan. Biz matematikani soddalashtirib, qiziqarli tarzda o\'rgatamiz.',
                    duration: '4-8 oy',
                    price: '800 000 so\'m',
                    teachers: [
                        { name: 'Akmal Qodirov', specialty: 'Oliy matematika', experience: '10 yil' },
                        { name: 'Dilbar Xasanova', specialty: 'Geometriya', experience: '6 yil' },
                        { name: 'Javlon Abdullayev', specialty: 'Algebra', experience: '8 yil' }
                    ],
                    curriculum: ['Algebra', 'Geometriya', 'Matematik analiz', 'Amaliy masalalar']
                },
                'Dizayn': {
                    title: 'Dizayn Kurslari',
                    description: 'Dizayn kurslarimiz orqali siz grafik dizayn, veb-dizayn va UI/UX dizayn sohalarida malaka orttirasiz. Zamonaviy dasturlar va usullardan foydalanishni o\'rganasiz.',
                    duration: '5-7 oy',
                    price: '1 500 000 so\'m',
                    teachers: [
                        { name: 'Malika Yusupova', specialty: 'Grafik dizayn', experience: '5 yil' },
                        { name: 'Sherzod Karimov', specialty: 'Veb-dizayn', experience: '4 yil' },
                        { name: 'Nargiza Xudoyberdiyeva', specialty: 'UI/UX dizayn', experience: '6 yil' }
                    ],
                    curriculum: ['Dizayn asoslari', 'Ranglar nazariyasi', 'Adobe dasturlari', 'Portfolio yaratish']
                },
                'Biznes': {
                    title: 'Biznes Kurslari',
                    description: 'Biznes kurslarimiz orqali siz biznes boshqaruvi, marketing, moliya va boshqa biznes sohalarida bilim va ko\'nikmalarga ega bo\'lasiz.',
                    duration: '4-6 oy',
                    price: '1 100 000 so\'m',
                    teachers: [
                        { name: 'Jamshid Rahimov', specialty: 'Biznes boshqaruvi', experience: '12 yil' },
                        { name: 'Gulnora Ismoilova', specialty: 'Marketing', experience: '8 yil' },
                        { name: 'Temur Alimov', specialty: 'Moliya', experience: '10 yil' }
                    ],
                    curriculum: ['Biznes reja', 'Marketing strategiyasi', 'Moliya boshqaruvi', 'Investitsiyalar']
                },
                'Sun\'iy Intelekt': {
                    title: 'Sun\'iy Intelekt Kurslari',
                    description: 'Sun\'iy intelekt kurslarimiz orqali siz machine learning, deep learning va boshqa AI texnologiyalarini o\'rganasiz. Zamonaviy sohada malaka orttirasiz.',
                    duration: '6-9 oy',
                    price: '1 800 000 so\'m',
                    teachers: [
                        { name: 'Farxod Jumaniyozov', specialty: 'Machine Learning', experience: '7 yil' },
                        { name: 'Zarina Xolmirzayeva', specialty: 'Deep Learning', experience: '5 yil' },
                        { name: 'Bekzod To\'xtayev', specialty: 'Computer Vision', experience: '6 yil' }
                    ],
                    curriculum: ['AI asoslari', 'Ma\'lumotlar tahlili', 'Neuron tarmoqlari', 'Loyiha amaliyoti']
                }
            };

            const course = courseDetails[courseName];
            if (!course) return;

            let teachersHTML = '';
            course.teachers.forEach(teacher => {
                teachersHTML += `
                    <div class="teacher-card">
                        <h4>${teacher.name}</h4>
                        <p><strong>Mutaxassislik:</strong> ${teacher.specialty}</p>
                        <p><strong>Tajriba:</strong> ${teacher.experience}</p>
                    </div>
                `;
            });

            let curriculumHTML = '<ul>';
            course.curriculum.forEach(item => {
                curriculumHTML += `<li>${item}</li>`;
            });
            curriculumHTML += '</ul>';

            const content = `
                <h2>${course.title}</h2>
                <div class="course-detail">
                    <p>${course.description}</p>
                </div>
                <div class="course-detail">
                    <h3>Kurs Davomiyligi</h3>
                    <p>${course.duration}</p>
                </div>
                <div class="course-detail">
                    <h3>Kurs Narxi</h3>
                    <p>${course.price}</p>
                </div>
                <div class="course-detail">
                    <h3>O'qituvchilar</h3>
                    <div class="teacher-list">
                        ${teachersHTML}
                    </div>
                </div>
                <div class="course-detail">
                    <h3>O'quv Dasturi</h3>
                    ${curriculumHTML}
                </div>
                <button class="btn btn-primary" style="margin-top: 20px;" onclick="document.getElementById('registration-modal').style.display='block'; document.getElementById('course-modal').style.display='none';">Kursga Yozilish</button>
            `;

            document.getElementById('course-details-content').innerHTML = content;
            courseModal.style.display = 'block';
        }

        // Schedule Filter
        const scheduleFilters = document.querySelectorAll('.schedule-filter');
        const scheduleRows = document.querySelectorAll('tbody tr');

        scheduleFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Remove active class from all filters
                scheduleFilters.forEach(f => f.classList.remove('active'));
                // Add active class to clicked filter
                filter.classList.add('active');
                
                const filterValue = filter.getAttribute('data-filter');
                
                scheduleRows.forEach(row => {
                    if (filterValue === 'all' || row.getAttribute('data-category') === filterValue) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
            });
        });

        // Notification System
        function showNotification(message, duration = 3000) {
            const notification = document.getElementById('notification');
            const notificationText = document.getElementById('notification-text');
            
            notificationText.textContent = message;
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, duration);
        }

        // Telegram Bot Configuration
        const BOT_TOKEN = "8292751062:AAEdKFyskeeW99a0poAOo9k_L4Hm9WL33FI";
        // Sizning Chat ID ni shu yerda qo'ying
        const CHAT_ID = "5657790788"; // Bu o'rniga o'zingizning Chat ID ni qo'ying

        // Telegram Form Submission
        const telegramForm = document.getElementById('telegram-form');
        const formSpinner = document.getElementById('form-spinner');
        const submitBtn = document.getElementById('submit-btn');

        telegramForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(telegramForm);
            const data = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                course: formData.get('course'),
                message: formData.get('message')
            };
            
            // Show loading spinner
            formSpinner.style.display = 'block';
            submitBtn.disabled = true;
            
            const text = `Yangi xabar Golden Xiva saytidan:\n\nIsm: ${data.name}\nTelefon: ${data.phone}\nKurs: ${data.course}\nXabar: ${data.message}`;
            
            try {
                // Telegram API orqali xabar yuborish
                const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: text,
                        parse_mode: 'HTML'
                    })
                });
                
                const result = await response.json();
                
                // Hide spinner
                formSpinner.style.display = 'none';
                submitBtn.disabled = false;
                
                if (result.ok) {
                    showNotification('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
                    telegramForm.reset();
                } else {
                    showNotification('Xatolik yuz berdi: ' + result.description, 5000);
                }
            } catch (error) {
                console.error('Xatolik:', error);
                formSpinner.style.display = 'none';
                submitBtn.disabled = false;
                showNotification('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.', 5000);
            }
        });

        // Registration Form Submission
        const registrationForm = document.getElementById('registration-form');
        const regSpinner = document.getElementById('reg-spinner');

        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(registrationForm);
            const data = {
                name: formData.get('reg-name'),
                surname: formData.get('reg-surname'),
                phone: formData.get('reg-phone'),
                email: formData.get('reg-email'),
                course: formData.get('reg-course'),
                date: formData.get('reg-date'),
                time: formData.get('reg-time'),
                message: formData.get('reg-message')
            };
            
            // Show loading spinner
            regSpinner.style.display = 'block';
            
            // Simulate API call
            setTimeout(() => {
                // Hide spinner
                regSpinner.style.display = 'none';
                
                // Show success message
                showNotification('Ro\'yxatdan muvaffaqiyatli o\'tdingiz! Tez orada siz bilan bog\'lanamiz.');
                registrationForm.reset();
                modal.style.display = 'none';
                
                // Set default date to today
                document.getElementById('reg-date').valueAsDate = new Date();
            }, 2000);
        });

        // Newsletter Form
        const newsletterForm = document.getElementById('newsletter-form');
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Yangiliklarimizga muvaffaqiyatli obuna bo\'ldingiz!');
            newsletterForm.reset();
        });

        // Smooth Scrolling for Navigation Links
        document.querySelectorAll('nav a, #learn-more-btn').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            });
        });

        // Initialize date field with current date
        document.getElementById('reg-date').valueAsDate = new Date();