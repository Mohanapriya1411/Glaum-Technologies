
// ================================
// FAQ ACCORDION
// ================================

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqs.forEach(faq => {

            if (faq !== item) {
                faq.classList.remove("active");
            }

        });

        item.classList.toggle("active");

    });

});