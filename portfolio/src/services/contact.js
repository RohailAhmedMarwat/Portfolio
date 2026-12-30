export class NotConnected extends Error{}
// THE ONE PLACE to connect the contact form. Paste your endpoint, e.g. a Formspree URL
// 'https://formspree.io/f/YOUR_ID'. For EmailJS or a custom API, replace the fetch below.
const ENDPOINT=''
export async function sendMessage(data){
 if(!ENDPOINT) throw new NotConnected('The contact form is not connected yet.')
 const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
 if(!r.ok) throw new Error('Send failed')
}
