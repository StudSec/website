const modalOpeners = document.querySelectorAll("[data-open-modal]");
const modals = document.querySelectorAll("[data-modal]");
let activeOpener = null;

function closeModal(modal) {
  modal.hidden = true;
  activeOpener?.focus();
  activeOpener = null;
}

modalOpeners.forEach((opener) => {
  opener.addEventListener("click", () => {
    const modal = document.querySelector(
      `[data-modal="${opener.dataset.openModal}"]`,
    );
    if (!modal) return;

    activeOpener = opener;
    modal.hidden = false;
    modal.querySelector("[role='dialog'] button")?.focus();
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (
      event.target === modal ||
      (event.target instanceof Element &&
        event.target.closest("[data-close-modal]"))
    ) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const openModal = Array.from(modals).find((modal) => !modal.hidden);
  if (openModal) closeModal(openModal);
});

const carousel = document.querySelector("[data-carousel-items]");
if (carousel) {
  const events = JSON.parse(carousel.dataset.carouselItems || "[]");
  const image = carousel.querySelector("[data-carousel-image]");
  const title = carousel.querySelector("[data-carousel-title]");
  const detail = carousel.querySelector("[data-carousel-detail]");
  const count = document.querySelector("[data-carousel-count]");
  const previous = document.querySelector("[data-carousel-previous]");
  const next = document.querySelector("[data-carousel-next]");

  if (events.length && image && title && detail && count) {
    let currentIndex = 0;

    const renderEvent = () => {
      const event = events[currentIndex];
      image.src = event.image;
      title.textContent = event.title;
      detail.textContent = event.detail;
      count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${
        String(events.length).padStart(2, "0")
      }`;
    };

    previous?.addEventListener("click", () => {
      currentIndex = (currentIndex + events.length - 1) % events.length;
      renderEvent();
    });

    next?.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % events.length;
      renderEvent();
    });
  }
}

document.getElementById('educational-institute').addEventListener('change', function () {
  const studentNumberSection = document.getElementById('student-number-block');
  if (this.value === 'VU Amsterdam (Vrije Universiteit Amsterdam)') {
    studentNumberSection.style.display = 'block';
    studentNumberSection.querySelector('input').setAttribute('required', 'required');
  } else {
    studentNumberSection.style.display = 'none';
    studentNumberSection.querySelector('input').removeAttribute('required');
  }
});

document.getElementById('signup-form').addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());
  console.log(data);
  data.permission_to_post_pictures = formData.get('permission_to_post_pictures') === 'true';
  // placeholder phone_number, course and emergency_contact_phone
  data.phone_number = "1234567890"
  data.emergency_contact_phone = "999"
  data.course_of_study = "Computer Science"
  // if (data.educational_institute === 'Other') {
  //   data.educational_institute = formData.get('other_institute');
  // }
  if (data.educational_institute === 'VU Amsterdam (Vrije Universiteit Amsterdam)') {
    data.student_number = formData.get('student_number');
  } else {
    // Fully remove the student_number field if not VU
    delete data.student_number;
  }
  // placeholder date_of_birth
  data.date_of_birth = "1990-01-01"

  try {
    console.log(data);
    const response = await fetch('https://one.studsec.nl/api/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*' // Allow CORS
      },
      mode: 'cors', // Ensure CORS is handled
      body: JSON.stringify(data)
    });
    console.log(response)
    const result = await response.json();
    if (response.ok) {
      window.location.href = result.payment_link;
    } else {
      if (result.error === 'Member already exists') {
        document.getElementById('error-message').innerText = 'This email is already registered. Please use a different email.';
      } else {
        document.getElementById('error-message').innerText = result.message;
      }
      document.getElementById('error-message').style.display = 'block';
    }
  } catch (error) {
    document.getElementById('error-message').innerText = 'Error: ' + error.message;
    document.getElementById('error-message').style.display = 'block';
  }
});
