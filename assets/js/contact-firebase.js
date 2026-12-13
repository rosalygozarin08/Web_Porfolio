import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const form = document.querySelector('#contact-form');
const status = document.querySelector('#contact-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button[type=submit]');
  const data = Object.fromEntries(new FormData(form));
  for (const key of ['name','email','subject','message']) data[key] = data[key].trim();
  if (!data.name || !data.email || !data.subject || !data.message || data.name.length > 100 || data.email.length > 254 || data.subject.length > 150 || data.message.length > 3000) { status.textContent = 'Please check all fields and message length (maximum 3000 characters).'; return; }
  button.disabled = true; status.textContent = 'Sending…';
  try {
    if (firebaseConfig.apiKey === 'YOUR_API_KEY') throw new Error('Firebase configuration missing');
    const db = getFirestore(initializeApp(firebaseConfig));
    await addDoc(collection(db, 'contacts'), {name:data.name,email:data.email,subject:data.subject,message:data.message,createdAt:serverTimestamp()});
    try {
  const response = await fetch(
    "https://api.emailjs.com/api/v1.0/email/send",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        service_id: "service_kgr2iu6",
        template_id: "template_456cbmj",
        user_id: "qM63-VXYYnzKOunnn",
        template_params: {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message
        }
      })
    }
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }
} catch (emailError) {
  console.error(emailError);
  form.reset();
  status.textContent =
    "Message saved, but email notification failed.";
  return;
}
    form.reset(); status.textContent = 'Message received. Thank you!';
  } catch (error) { console.error(error); status.textContent = 'Unable to send your message. Please try again later.'; }
  finally { button.disabled = false; }
});
