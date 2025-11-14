const form = document.getElementById('emailForm');
const previewContainer = document.getElementById('previewContainer');
const previewText = document.getElementById('emailPreview');
const message = document.getElementById('message');
const sendBtn = document.getElementById('sendBtn');
const editBtn = document.getElementById('editBtn');
const previewBtn = document.getElementById('previewBtn');

// Function to get the email template
function getTemplate(status, name, position) {
  if (status === 'selected') {
    return `Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`;
  } else {
    return `Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`;
  }
}

// Preview Email
previewBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const position = document.getElementById('position').value.trim();
  const status = document.querySelector('input[name="status"]:checked');

  if (!name || !email || !position || !status) {
    message.textContent = "⚠️ Please fill all fields.";
    message.style.color = "red";
    return;
  }

  const emailContent = getTemplate(status.value, name, position);
  previewText.textContent = emailContent;
  previewContainer.classList.remove('hidden');
  message.textContent = '';
});

// Edit Email
editBtn.addEventListener('click', () => {
  previewContainer.classList.add('hidden');
});

// Simulate sending the email
sendBtn.addEventListener('click', () => {
  // Fake "sending" animation or message
  message.textContent = "📨 Sending email...";
  message.style.color = "blue";

  // Simulate delay like a real email send
  setTimeout(() => {
    message.textContent = "✅ Email sent successfully (simulation)";
    message.style.color = "green";
    previewContainer.classList.add('hidden');
    form.reset();
  }, 1500);
});