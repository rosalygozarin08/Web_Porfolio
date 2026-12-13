const {onDocumentCreated} = require('firebase-functions/v2/firestore');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
initializeApp();
exports.contactEmail = onDocumentCreated('contacts/{id}', async (event) => {
 const d = event.data?.data(); if (!d) return;
 const ref = getFirestore().collection('mail').doc(event.params.id);
 try { await ref.create({to:['rosaly.gozarin@sorsu.edu.ph'], replyTo:d.email, message:{subject:'Portfolio contact: '+d.subject.replace(/[\r\n]/g,' '),text:`Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}`}}); }
 catch(e) { if(e.code !== 6) throw e; }
});
