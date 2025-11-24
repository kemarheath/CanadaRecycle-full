import { RecycleItem } from "../types";

// Configuration for your Odoo Instance
// WARN: In production, do not store passwords in frontend code. 
// Use a backend proxy to handle authentication.
const ODOO_CONFIG = {
  url: "https://your-odoo-instance.com",
  db: "your-database-name",
  username: "your-email@example.com",
  apiKey: "your-api-key"
};

interface OdooLeadData {
  name: string; // Title of the lead
  contact_name?: string;
  email_from?: string;
  phone?: string;
  description: string; // HTML or Text description
  type: 'opportunity' | 'lead';
  source_id?: string; // "Website"
}

export const createOdooLead = async (data: OdooLeadData) => {
  console.log("🚀 Preparing to send data to Odoo CRM...");
  console.log("📦 Payload:", data);

  // SIMULATION:
  // In a real app, you would fetch() to your backend proxy here.
  // We are simulating a network delay and a success response.
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Mocking a successful response from Odoo
      console.log("✅ Successfully created Lead in Odoo: ID #", Math.floor(Math.random() * 1000));
      resolve({ success: true, id: Math.floor(Math.random() * 1000) });
    }, 1500);
  });
};

export const formatVehicleToOdoo = (formData: any, aiAnalysis: string) => {
  return {
    name: `Vehicle Donation: ${formData.year} ${formData.make} ${formData.model}`,
    contact_name: "Donor via Website", // In a real form, ask for Name
    email_from: formData.email,
    phone: formData.phone,
    type: 'opportunity',
    description: `
      <h2>Vehicle Donation Request</h2>
      <ul>
        <li><strong>Vehicle:</strong> ${formData.year} ${formData.make} ${formData.model}</li>
        <li><strong>Condition:</strong> ${formData.condition}</li>
        <li><strong>Address:</strong> ${formData.address}, ${formData.city}, ${formData.province}, ${formData.postalCode}</li>
        <li><strong>Preferred Pickup:</strong> ${formData.pickupDate || 'Not specified'} (${formData.pickupTimeSlot || 'Anytime'})</li>
      </ul>
      <p><em>Note: Customer is aware this is a preferred time and may be rescheduled.</em></p>
      <hr/>
      <p><strong>AI Impact Analysis:</strong> ${aiAnalysis}</p>
    `
  } as OdooLeadData;
};

export const formatElectronicsToOdoo = (
    items: RecycleItem[], 
    pickupType: string, 
    address: any, 
    schedule?: { date: string, timeSlot: string },
    contact?: { name: string, email: string, phone: string }
  ) => {
  const itemList = items.map(i => 
    `<li>${i.quantity}x ${i.brand || ''} ${i.type} (${i.age} yrs old, ${i.condition})</li>`
  ).join('');

  let locationInfo = "";
  let contactName = "Recycler via Website";
  let contactEmail = "";
  let contactPhone = "";

  if (pickupType === 'pickup') {
    locationInfo = `
      <p><strong>Pickup Address:</strong> ${address.street}, ${address.city}, ${address.postalCode}</p>
      <p><strong>Preferred Date:</strong> ${schedule?.date || 'Not specified'}</p>
      <p><strong>Preferred Time:</strong> ${schedule?.timeSlot || 'Anytime'}</p>
      <p><em>Note: Customer is aware this is a preferred time and may be rescheduled.</em></p>
    `;
    
    if (contact) {
        contactName = contact.name;
        contactEmail = contact.email;
        contactPhone = contact.phone;
    }
  } else {
    locationInfo = `<p><strong>Self Drop-off selected</strong></p>`;
  }

  return {
    name: `Electronics Recycling: ${items.length} Items`,
    contact_name: contactName,
    email_from: contactEmail,
    phone: contactPhone,
    type: 'lead',
    description: `
      <h2>Electronics Recycling Request</h2>
      <p><strong>Type:</strong> ${pickupType.toUpperCase()}</p>
      ${locationInfo}
      <h3>Inventory:</h3>
      <ul>${itemList}</ul>
    `
  } as OdooLeadData;
};