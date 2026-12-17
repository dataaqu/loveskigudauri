import type { Locale } from "./i18n";

type Doc = { title: string; lastUpdated: string; sections: { title: string; content: string }[] };

// Carried over word for word from the previous site, except Hebrew, which is translated from the English.
export const legal: Record<"privacy" | "terms", Record<Locale, Doc>> = {
  "privacy": {
    "en": {
      "title": "Privacy Policy",
      "lastUpdated": "Last Updated: October 7, 2025",
      "sections": [
        {
          "title": "1. Information We Collect",
          "content": "We collect information you provide directly to us when you contact us for ski lessons, including your name, email address, phone number, and any other information you choose to provide."
        },
        {
          "title": "2. How We Use Your Information",
          "content": "We use the information we collect to provide, maintain, and improve our ski instruction services, communicate with you about bookings and lessons, and respond to your inquiries."
        },
        {
          "title": "3. Information Sharing",
          "content": "We do not sell, trade, or otherwise transfer your personal information to third parties. Your information is used solely for providing ski instruction services."
        },
        {
          "title": "4. Contact Information Storage",
          "content": "Contact information provided through our website forms or direct communication channels is stored securely and used only for the purpose of coordinating ski lessons."
        },
        {
          "title": "5. Your Rights",
          "content": "You have the right to access, correct, or delete your personal information at any time. Contact us directly to exercise these rights."
        },
        {
          "title": "6. Contact Us",
          "content": "If you have questions about this Privacy Policy, please contact us at Levan.mataradze@gmail.com or +995 598 23 22 31."
        }
      ]
    },
    "ka": {
      "title": "კონფიდენციალურობის პოლიტიკა",
      "lastUpdated": "ბოლო განახლება: 7 ოქტომბერი, 2025",
      "sections": [
        {
          "title": "1. ინფორმაცია, რომელსაც ვაგროვებთ",
          "content": "ჩვენ ვაგროვებთ ინფორმაციას, რომელსაც თქვენ უშუალოდ გვაწვდით, როცა საფასურებთ ჩვენთან სათხილამურო გაკვეთილების შესახებ, მათ შორის თქვენს სახელს, ელ.ფოსტის მისამართს, ტელეფონის ნომერს და ნებისმიერ სხვა ინფორმაციას."
        },
        {
          "title": "2. როგორ ვიყენებთ თქვენს ინფორმაციას",
          "content": "ჩვენ ვიყენებთ შეგროვებულ ინფორმაციას სათხილამურო სერვისების უზრუნველსაყოფად, გაუმჯობესებისთვის, თქვენთან კომუნიკაციისთვის დაჯავშნების და გაკვეთილების შესახებ."
        },
        {
          "title": "3. ინფორმაციის გაზიარება",
          "content": "ჩვენ არ ვყიდით, არ ვცვლით და არ ვგადავცემთ თქვენს პერსონალურ ინფორმაციას მესამე მხარეებზე. თქვენი ინფორმაცია გამოიყენება მხოლოდ სათხილამურო სერვისების მიწოდებისთვის."
        },
        {
          "title": "4. საკონტაქტო ინფორმაციის შენახვა",
          "content": "საკონტაქტო ინფორმაცია, რომელიც მოწოდებულია ვებსაიტის ფორმების ან პირდაპირი კომუნიკაციის არხების მეშვეობით, ინახება უსაფრთხოდ."
        },
        {
          "title": "5. თქვენი უფლებები",
          "content": "თქვენ გაქვთ უფლება ნებისმიერ დროს წვდომა მოიპოვოთ, გაასწოროთ ან წაშალოთ თქვენი პერსონალური ინფორმაცია. დაგვიკავშირდით უშუალოდ ამ უფლებების გამოსაყენებლად."
        },
        {
          "title": "6. დაგვიკავშირდით",
          "content": "თუ გაქვთ კითხვები ამ კონფიდენციალურობის პოლიტიკის შესახებ, გთხოვთ დაგვიკავშირდით: Levan.mataradze@gmail.com ან +995 598 23 22 31."
        }
      ]
    },
    "ru": {
      "title": "Политика конфиденциальности",
      "lastUpdated": "Последнее обновление: 7 октября 2025 г.",
      "sections": [
        {
          "title": "1. Информация, которую мы собираем",
          "content": "Мы собираем информацию, которую вы предоставляете напрямую при обращении к нам за уроками катания на лыжах, включая ваше имя, адрес электронной почты, номер телефона и любую другую информацию."
        },
        {
          "title": "2. Как мы используем вашу информацию",
          "content": "Мы используем собранную информацию для предоставления, поддержки и улучшения наших услуг по обучению катанию на лыжах, для связи с вами по поводу бронирований и уроков."
        },
        {
          "title": "3. Передача информации",
          "content": "Мы не продаем, не обмениваем и не передаем вашу личную информацию третьим лицам. Ваша информация используется исключительно для предоставления услуг по обучению катанию на лыжах."
        },
        {
          "title": "4. Хранение контактной информации",
          "content": "Контактная информация, предоставленная через формы на сайте или каналы прямой связи, хранится в безопасности и используется только для координации уроков катания на лыжах."
        },
        {
          "title": "5. Ваши права",
          "content": "Вы имеете право в любое время получить доступ, исправить или удалить свою личную информацию. Свяжитесь с нами напрямую для реализации этих прав."
        },
        {
          "title": "6. Свяжитесь с нами",
          "content": "Если у вас есть вопросы об этой Политике конфиденциальности, пожалуйста, свяжитесь с нами по адресу Levan.mataradze@gmail.com или +995 598 23 22 31."
        }
      ]
    },
    "he": {
      "title": "מדיניות פרטיות",
      "lastUpdated": "עודכן לאחרונה: 7 באוקטובר 2025",
      "sections": [
        {
          "title": "1. המידע שאנו אוספים",
          "content": "אנו אוספים מידע שאתם מוסרים לנו ישירות כשאתם פונים אלינו בנוגע לשיעורי סקי, לרבות שמכם, כתובת הדוא״ל, מספר הטלפון וכל מידע אחר שתבחרו למסור."
        },
        {
          "title": "2. כיצד אנו משתמשים במידע",
          "content": "אנו משתמשים במידע שאנו אוספים כדי לספק, לתחזק ולשפר את שירותי הדרכת הסקי שלנו, לתקשר איתכם בנוגע להזמנות ולשיעורים ולהשיב לפניותיכם."
        },
        {
          "title": "3. שיתוף מידע",
          "content": "איננו מוכרים את המידע האישי שלכם לצדדים שלישיים, סוחרים בו או מעבירים אותו אליהם בכל דרך אחרת. המידע משמש אך ורק למתן שירותי הדרכת סקי."
        },
        {
          "title": "4. שמירת פרטי קשר",
          "content": "פרטי קשר שנמסרו באמצעות הטפסים באתר או בערוצי תקשורת ישירים נשמרים באופן מאובטח ומשמשים רק לתיאום שיעורי סקי."
        },
        {
          "title": "5. הזכויות שלכם",
          "content": "יש לכם זכות לעיין במידע האישי שלכם, לתקן אותו או למחוק אותו בכל עת. כדי לממש זכויות אלה, פנו אלינו ישירות."
        },
        {
          "title": "6. יצירת קשר",
          "content": "בשאלות על מדיניות פרטיות זו אפשר לפנות אלינו בכתובת Levan.mataradze@gmail.com או בטלפון \u2066+995 598 23 22 31\u2069."
        }
      ]
    }
  },
  "terms": {
    "en": {
      "title": "Terms of Service",
      "lastUpdated": "Last Updated: October 7, 2025",
      "sections": [
        {
          "title": "1. Services Provided",
          "content": "Love Ski Gudauri provides professional ski instruction services in Gudauri, Georgia. All instructors are certified professionals with extensive experience in teaching skiing to all skill levels."
        },
        {
          "title": "2. Booking and Payment",
          "content": "Bookings can be made by contacting us via WhatsApp or email. Payment terms will be confirmed at the time of booking. All prices are listed in USD and include instruction services only."
        },
        {
          "title": "3. Cancellation Policy",
          "content": "Cancellations must be made at least 24 hours before the scheduled lesson for a full refund. Cancellations made less than 24 hours in advance may be subject to a cancellation fee. Weather-related cancellations decided by the instructor will receive a full refund."
        },
        {
          "title": "4. Safety and Liability",
          "content": "Skiing is an inherently risky activity. Participants are required to follow all safety instructions provided by the instructor. Love Ski Gudauri is not liable for injuries sustained during lessons, and participants are encouraged to have appropriate insurance coverage."
        },
        {
          "title": "5. Equipment",
          "content": "Ski equipment rental is not included in lesson prices unless specifically stated. Participants are responsible for ensuring their equipment is in good working condition."
        },
        {
          "title": "6. Code of Conduct",
          "content": "All participants are expected to treat instructors and other skiers with respect. Love Ski Gudauri reserves the right to terminate lessons without refund if participants engage in dangerous or disrespectful behavior."
        },
        {
          "title": "7. Modifications to Terms",
          "content": "Love Ski Gudauri reserves the right to modify these terms at any time. Continued use of our services constitutes acceptance of any changes."
        },
        {
          "title": "8. Contact Information",
          "content": "For questions about these Terms of Service, contact us at Levan.mataradze@gmail.com or +995 598 23 22 31."
        }
      ]
    },
    "ka": {
      "title": "მომსახურების პირობები",
      "lastUpdated": "ბოლო განახლება: 7 ოქტომბერი, 2025",
      "sections": [
        {
          "title": "1. მომსახურება",
          "content": "Love Ski Gudauri უზრუნველყოფს პროფესიონალურ სათხილამურო ინსტრუქციებს გუდაურში, საქართველოში. ყველა ინსტრუქტორი სერტიფიცირებული პროფესიონალია."
        },
        {
          "title": "2. დაჯავშნა და გადახდა",
          "content": "დაჯავშნა შესაძლებელია WhatsApp-ის ან ელ.ფოსტის მეშვეობით. გადახდის პირობები დადასტურდება დაჯავშნის დროს. ყველა ფასი მითითებულია აშშ დოლარებში."
        },
        {
          "title": "3. გაუქმების პოლიტიკა",
          "content": "გაუქმება უნდა მოხდეს დაგეგმილ გაკვეთილამდე მინიმუმ 24 საათით ადრე სრული თანხის დასაბრუნებლად. ამინდის გამო ინსტრუქტორის მიერ გაუქმების შემთხვევაში იბრუნება სრული თანხა."
        },
        {
          "title": "4. უსაფრთხოება და პასუხისმგებლობა",
          "content": "სათხილამურო სპორტი მოიცავს რისკებს. მონაწილეებმა უნდა დაიცვან ინსტრუქტორის ყველა უსაფრთხოების ინსტრუქცია. Love Ski Gudauri არ არის პასუხისმგებელი გაკვეთილების დროს მიღებულ დაზიანებებზე."
        },
        {
          "title": "5. აღჭურვილობა",
          "content": "სათხილამურო აღჭურვილობის გაქირავება არ შედის გაკვეთილების ფასში, თუ სხვა რამ არ არის მითითებული."
        },
        {
          "title": "6. ქცევის კოდექსი",
          "content": "ყველა მონაწილემ უნდა პატივი სცეს ინსტრუქტორებსა და სხვა მოთხილამურეებს. Love Ski Gudauri იტოვებს უფლებას შეწყვიტოს გაკვეთილები უკან დაბრუნების გარეშე საშიში ან უპატივცემულო ქცევის შემთხვევაში."
        },
        {
          "title": "7. პირობების ცვლილება",
          "content": "Love Ski Gudauri იტოვებს უფლებას ნებისმიერ დროს შეცვალოს ეს პირობები. ჩვენი მომსახურების გამოყენების გაგრძელება ნიშნავს ნებისმიერი ცვლილების მიღებას."
        },
        {
          "title": "8. საკონტაქტო ინფორმაცია",
          "content": "კითხვების შემთხვევაში დაგვიკავშირდით: Levan.mataradze@gmail.com ან +995 598 23 22 31."
        }
      ]
    },
    "ru": {
      "title": "Условия предоставления услуг",
      "lastUpdated": "Последнее обновление: 7 октября 2025 г.",
      "sections": [
        {
          "title": "1. Предоставляемые услуги",
          "content": "Love Ski Gudauri предоставляет профессиональные услуги по обучению катанию на лыжах в Гудаури, Грузия. Все инструкторы являются сертифицированными профессионалами."
        },
        {
          "title": "2. Бронирование и оплата",
          "content": "Бронирование можно сделать через WhatsApp или электронную почту. Условия оплаты подтверждаются во время бронирования. Все цены указаны в долларах США."
        },
        {
          "title": "3. Политика отмены",
          "content": "Отмена должна быть сделана не менее чем за 24 часа до запланированного урока для полного возврата средств. При отмене по погодным условиям по решению инструктора осуществляется полный возврат средств."
        },
        {
          "title": "4. Безопасность и ответственность",
          "content": "Катание на лыжах является потенциально опасным видом деятельности. Участники обязаны следовать всем инструкциям по безопасности. Love Ski Gudauri не несет ответственности за травмы, полученные во время уроков."
        },
        {
          "title": "5. Оборудование",
          "content": "Аренда лыжного снаряжения не включена в стоимость уроков, если не указано иное."
        },
        {
          "title": "6. Правила поведения",
          "content": "Ожидается, что все участники будут относиться с уважением к инструкторам и другим лыжникам. Love Ski Gudauri оставляет за собой право прекратить уроки без возврата средств в случае опасного или неуважительного поведения."
        },
        {
          "title": "7. Изменения условий",
          "content": "Love Ski Gudauri оставляет за собой право изменять эти условия в любое время. Продолжение использования наших услуг означает принятие любых изменений."
        },
        {
          "title": "8. Контактная информация",
          "content": "По вопросам об этих Условиях предоставления услуг свяжитесь с нами по адресу Levan.mataradze@gmail.com или +995 598 23 22 31."
        }
      ]
    },
    "he": {
      "title": "תנאי שירות",
      "lastUpdated": "עודכן לאחרונה: 7 באוקטובר 2025",
      "sections": [
        {
          "title": "1. השירותים הניתנים",
          "content": "Love Ski Gudauri מספקת שירותי הדרכת סקי מקצועיים בגודאורי, גאורגיה. כל המדריכים הם אנשי מקצוע מוסמכים בעלי ניסיון רב בהוראת סקי לכל הרמות."
        },
        {
          "title": "2. הזמנה ותשלום",
          "content": "אפשר להזמין בפנייה אלינו בוואטסאפ או בדוא״ל. תנאי התשלום יאושרו בעת ההזמנה. כל המחירים נקובים בדולר אמריקאי וכוללים שירותי הדרכה בלבד."
        },
        {
          "title": "3. מדיניות ביטולים",
          "content": "לקבלת החזר מלא יש לבטל לפחות 24 שעות לפני מועד השיעור. ביטול פחות מ-24 שעות מראש עשוי להיות כרוך בדמי ביטול. על ביטול בשל מזג האוויר שהוחלט על ידי המדריך יינתן החזר מלא."
        },
        {
          "title": "4. בטיחות ואחריות",
          "content": "סקי הוא פעילות שיש בה סיכון מטבעה. על המשתתפים לציית לכל הוראות הבטיחות של המדריך. Love Ski Gudauri אינה אחראית לפציעות שנגרמו במהלך השיעורים, ומומלץ למשתתפים להצטייד בביטוח מתאים."
        },
        {
          "title": "5. ציוד",
          "content": "השכרת ציוד סקי אינה כלולה במחירי השיעורים אלא אם צוין אחרת במפורש. המשתתפים אחראים לוודא שהציוד שלהם תקין."
        },
        {
          "title": "6. כללי התנהגות",
          "content": "כל המשתתפים מתבקשים לנהוג בכבוד במדריכים ובגולשים אחרים. Love Ski Gudauri שומרת לעצמה את הזכות להפסיק שיעור ללא החזר אם משתתפים נוהגים באופן מסוכן או לא מכבד."
        },
        {
          "title": "7. שינויים בתנאים",
          "content": "Love Ski Gudauri שומרת לעצמה את הזכות לשנות תנאים אלה בכל עת. המשך השימוש בשירותים שלנו מהווה הסכמה לשינויים."
        },
        {
          "title": "8. יצירת קשר",
          "content": "בשאלות על תנאי שירות אלה אפשר לפנות אלינו בכתובת Levan.mataradze@gmail.com או בטלפון \u2066+995 598 23 22 31\u2069."
        }
      ]
    }
  }
};
