/**
 * Quadro Theme - AJAX Contact Form Handler
 */
document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('quadro-contact-form');
  const alertContainer = document.getElementById('quadro-form-alert');
  const submitBtn = document.getElementById('quadro-submit-btn');

  if (!contactForm || !alertContainer || !submitBtn) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Reset alert
    alertContainer.className = 'form-alert';
    alertContainer.style.display = 'none';
    alertContainer.textContent = '';

    // Collect values
    const nameInput = document.getElementById('contact_name');
    const emailInput = document.getElementById('contact_email');
    const subjectInput = document.getElementById('contact_subject');
    const messageInput = document.getElementById('contact_message');
    const recipientInput = document.getElementById('contact_recipient');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const subject = subjectInput ? subjectInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';
    const recipient = recipientInput ? recipientInput.value : 'all';

    // Client-side validation
    if (!name || !email || !message) {
      showAlert('error', 'Please fill in all required fields (Name, Email, Message).');
      return;
    }

    if (name.length > 100) {
      showAlert('error', 'Name must be 100 characters or fewer.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert('error', 'Please enter a valid email address.');
      return;
    }

    if (subject.length > 150) {
      showAlert('error', 'Subject must be 150 characters or fewer.');
      return;
    }

    if (message.length < 10) {
      showAlert('error', 'Please enter a message of at least 10 characters.');
      return;
    }

    if (message.length > 3000) {
      showAlert('error', 'Message must be 3,000 characters or fewer.');
      return;
    }

    if (typeof quadro_data === 'undefined' || !quadro_data.ajax_url || !quadro_data.nonce) {
      showAlert('error', 'Form configuration is unavailable. Please reload the page and try again.');
      return;
    }

    // Set button loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="status-dot"></span> Sending message...';

    // Prepare form data
    const formData = new FormData();
    formData.append('action', 'quadro_submit_contact');
    formData.append('security', quadro_data.nonce);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('message', message);
    formData.append('member_recipient', recipient);

    fetch(quadro_data.ajax_url, {
      method: 'POST',
      body: formData
    })
      .then(function (response) {
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Unexpected server response (' + response.status + ').');
        }
        return response.json();
      })
      .then(function (data) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        if (data && data.success) {
          showAlert('success', (data.data && data.data.message) || 'Thank you! Your message has been sent successfully. We will be in touch shortly.');
          contactForm.reset();
        } else {
          showAlert('error', (data && data.data && data.data.message) || 'An error occurred while sending your message. Please try again.');
        }
      })
      .catch(function (error) {
        console.error('Submission error:', error);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        showAlert('error', 'Network error encountered. Please check your connection or contact us directly via email.');
      });
  });

  function showAlert(type, message) {
    alertContainer.className = 'form-alert ' + type;
    alertContainer.textContent = message;
    alertContainer.style.display = 'block';
    alertContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

