import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Smartphone, Monitor, Cpu, Calculator, ArrowRight, CheckCircle2, FileText, Truck, Calendar, MapPin, X, AlertCircle, Loader2, Clock, User, Mail, Phone } from 'lucide-react';
import { calculateRecycleImpact } from '../services/geminiService';
import { submitElectronicsRecycling, getDropoffLocations, StrapiDropoffLocation } from '../services/strapiService';
import { RecycleItem, ImpactResponse } from '../types';
import ImpactChart from './ImpactChart';

const RecycleForm: React.FC = () => {
  const [items, setItems] = useState<RecycleItem[]>([]);
  const [impactData, setImpactData] = useState<ImpactResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1); // 1: List, 2: Impact, 3: Schedule, 4: Success
  const [dropoffLocations, setDropoffLocations] = useState<StrapiDropoffLocation[]>([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);

  // Form State
  const [newItem, setNewItem] = useState({ type: 'Smartphone', quantity: 1, condition: 'Used - Good', age: 2, brand: '' });
  const [pickupType, setPickupType] = useState<'pickup' | 'dropoff' | null>(null);
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [address, setAddress] = useState({ street: '', city: '', province: '', postalCode: '' });
  const [schedule, setSchedule] = useState({ date: '', timeSlot: 'Morning (8am - 12pm)' });
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Fetch drop-off locations on mount
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setIsLoadingLocations(true);
        const locations = await getDropoffLocations();
        setDropoffLocations(locations);
      } catch (error) {
        console.error('Failed to fetch locations:', error);
      } finally {
        setIsLoadingLocations(false);
      }
    };
    fetchLocations();
  }, []);

  // Calculate min date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  const addItem = () => {
    const item: RecycleItem = {
      id: Date.now().toString(),
      type: newItem.type,
      quantity: newItem.quantity,
      condition: newItem.condition,
      age: newItem.age,
      brand: newItem.brand
    };
    setItems([...items, item]);
    setNewItem({ ...newItem, quantity: 1, brand: '' });
    setImpactData(null); // Reset impact if inventory changes
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    setImpactData(null);
  };

  const handleNextStep = async () => {
    if (step === 1) {
       if (items.length === 0) return;
       setIsCalculating(true);
       const result = await calculateRecycleImpact(items);
       setImpactData(result);
       setIsCalculating(false);
       setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (!pickupType) return;
      if (pickupType === 'pickup') {
        if (!contact.name || !contact.email || !contact.phone) {
          alert("Please complete all contact details so we can issue your receipt.");
          return;
        }
        if (!address.street || !address.city || !address.postalCode) {
          alert("Please complete all address fields.");
          return;
        }
        if (!schedule.date) {
          alert("Please select a preferred pickup date.");
          return;
        }
      }
      setShowConfirmation(true);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Prepare data for Strapi
      const submissionData = {
        submissionType: pickupType || 'dropoff',
        items: items.map(item => ({
          type: item.type,
          brand: item.brand,
          quantity: item.quantity,
          condition: item.condition,
          age: item.age || 0
        })),
        impactData: impactData ? {
          co2SavedKg: impactData.co2SavedKg,
          preciousMetalsGrams: impactData.preciousMetalsGrams,
          toxicWastePreventedKg: impactData.toxicWastePreventedKg,
          description: impactData.description
        } : undefined,
        ...(pickupType === 'pickup' && {
          contactName: contact.name,
          contactEmail: contact.email,
          contactPhone: contact.phone,
          street: address.street,
          city: address.city,
          province: address.province,
          postalCode: address.postalCode,
          preferredDate: schedule.date,
          preferredTimeSlot: schedule.timeSlot
        })
      };
      
      // Submit to Strapi
      await submitElectronicsRecycling(submissionData);
      
      setShowConfirmation(false);
      setStep(4); // Success View
    } catch (error) {
      console.error("Failed to submit to Strapi", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setItems([]);
    setImpactData(null);
    setPickupType(null);
    setContact({ name: '', email: '', phone: '' });
    setAddress({ street: '', city: '', province: '', postalCode: '' });
    setSchedule({ date: '', timeSlot: 'Morning (8am - 12pm)' });
    setStep(1);
  };

  if (step === 4) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 animate-fadeIn">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-green-100 dark:border-green-900 text-center">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-[#27BB36]" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Request Confirmed!</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
            {pickupType === 'pickup' 
              ? "We've received your pickup request. We will review your preferred time and contact you shortly to confirm or reschedule."
              : "Thank you! Please bring your items to the selected drop-off location within the next 7 days."}
          </p>
          <div className="bg-gray-50 dark:bg-slate-900 p-6 rounded-xl inline-block text-left mb-8 max-w-md w-full">
             <h4 className="font-bold text-gray-800 dark:text-white mb-2">Summary</h4>
             <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 mb-4">
               <li><span className="font-semibold">Items:</span> {items.length} (Total Qty: {items.reduce((a,b)=>a+b.quantity, 0)})</li>
               <li><span className="font-semibold">Type:</span> {pickupType === 'pickup' ? 'Home Pickup' : 'Self Drop-off'}</li>
               {pickupType === 'pickup' && (
                 <>
                   <li><span className="font-semibold">Name:</span> {contact.name}</li>
                   <li><span className="font-semibold">Address:</span> {address.street}, {address.city}</li>
                   <li><span className="font-semibold">Scheduled:</span> {schedule.date} ({schedule.timeSlot})</li>
                 </>
               )}
             </ul>
             <p className="text-xs text-[#0865CF] dark:text-blue-400 font-medium">
               Reference ID: #{Math.floor(Math.random() * 1000000)}
             </p>
          </div>
          <div>
            <button 
              onClick={handleReset}
              className="px-8 py-3 bg-[#27BB36] text-white rounded-xl font-bold hover:bg-[#209e2d] transition-colors"
            >
              Recycle More Items
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto relative">
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-gray-100 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Confirm Request</h3>
              <button onClick={() => setShowConfirmation(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center"><Monitor size={16} className="mr-2"/> Items</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 max-h-32 overflow-y-auto">
                  {items.map((item, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>{item.quantity}x {item.brand ? `${item.brand} ` : ''}{item.type}</span>
                      <span className="text-xs opacity-70">{item.age} yrs old</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pickupType === 'pickup' && (
                <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center"><User size={16} className="mr-2"/> Contact Info</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{contact.name}</p>
                   <p className="text-sm text-gray-600 dark:text-gray-400">{contact.email}</p>
                   <p className="text-sm text-gray-600 dark:text-gray-400">{contact.phone}</p>
                </div>
              )}

              <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                  {pickupType === 'pickup' ? <Truck size={16} className="mr-2"/> : <MapPin size={16} className="mr-2"/>}
                  {pickupType === 'pickup' ? 'Pickup Location & Time' : 'Drop-off'}
                </h4>
                {pickupType === 'pickup' ? (
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{address.street}</p>
                    <p>{address.city}, {address.province}, {address.postalCode}</p>
                    <div className="mt-2 pt-2 border-t border-gray-200 dark:border-slate-700">
                      <p className="flex items-center text-[#27BB36] font-medium"><Calendar size={14} className="mr-1"/> {schedule.date}</p>
                      <p className="flex items-center text-gray-500"><Clock size={14} className="mr-1"/> {schedule.timeSlot}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Self drop-off at nearest authorized smart-bin.
                  </p>
                )}
              </div>

              {pickupType === 'pickup' && (
                <div className="flex items-start p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs rounded-lg">
                  <AlertCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <p>We will do our best to accommodate your preferred time. Our team may call you to reschedule if necessary.</p>
                </div>
              )}

              <div className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 text-[#0865CF] dark:text-blue-400 text-xs rounded-lg">
                <AlertCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                <p>By confirming, you certify that you have removed all sensitive data from these devices. Canada Recycle is not responsible for data loss.</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={() => setShowConfirmation(false)}
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-50"
              >
                Back
              </button>
              <button 
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 rounded-xl bg-[#27BB36] text-white font-bold hover:bg-[#209e2d] shadow-lg flex items-center justify-center disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin mr-2" /> Processing...
                  </>
                ) : (
                  "Confirm"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Progress Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-slate-700 -z-10"></div>
          
          <div className={`flex flex-col items-center bg-gray-50 dark:bg-slate-900 px-2 transition-colors ${step >= 1 ? 'text-[#27BB36]' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2 transition-colors ${step >= 1 ? 'border-[#27BB36] bg-green-50 dark:bg-green-900/20' : 'border-gray-300 bg-white dark:bg-slate-800'}`}>
              <Monitor size={20} />
            </div>
            <span className="text-xs font-semibold hidden sm:block">1. List Items</span>
          </div>

          <div className={`flex flex-col items-center bg-gray-50 dark:bg-slate-900 px-2 transition-colors ${step >= 2 ? 'text-[#27BB36]' : 'text-gray-400 dark:text-gray-500'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2 transition-colors ${step >= 2 ? 'border-[#27BB36] bg-green-50 dark:bg-green-900/20' : 'border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
              <Calculator size={20} />
            </div>
            <span className="text-xs font-semibold hidden sm:block">2. Review Impact</span>
          </div>

          <div className={`flex flex-col items-center bg-gray-50 dark:bg-slate-900 px-2 transition-colors ${step >= 3 ? 'text-[#27BB36]' : 'text-gray-400 dark:text-gray-500'}`}>
             <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2 transition-colors ${step >= 3 ? 'border-[#27BB36] bg-green-50 dark:bg-green-900/20' : 'border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
              <Truck size={20} />
            </div>
            <span className="text-xs font-semibold hidden sm:block">3. Schedule</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700">
        <div className="p-8">
          
          {/* STEP 1: Inventory */}
          {step === 1 && (
            <div className="animate-fadeIn">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <Cpu className="mr-3 text-[#0865CF]" />
                What are you recycling?
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Device Type</label>
                      <select
                        value={newItem.type}
                        onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-[#27BB36]/20 focus:border-[#27BB36] outline-none"
                      >
                        <option>Smartphone</option>
                        <option>Tablet</option>
                        <option>Laptop</option>
                        <option>Desktop Computer</option>
                        <option>Monitor</option>
                        <option>Printer</option>
                        <option>TV (LED/LCD)</option>
                        <option>Game Console</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Brand</label>
                      <input
                        type="text"
                        placeholder="e.g. Apple, Dell"
                        value={newItem.brand}
                        onChange={(e) => setNewItem({ ...newItem, brand: e.target.value })}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-[#27BB36]/20 focus:border-[#27BB36] outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity</label>
                      <input
                        type="number"
                        min="1"
                        value={newItem.quantity}
                        onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-[#27BB36]/20 focus:border-[#27BB36] outline-none"
                      />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Condition</label>
                        <select
                          value={newItem.condition}
                          onChange={(e) => setNewItem({ ...newItem, condition: e.target.value })}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-[#27BB36]/20 focus:border-[#27BB36] outline-none"
                        >
                          <option>Used - Good</option>
                          <option>Used - Poor</option>
                          <option>Broken / For Parts</option>
                        </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Approx Age (Years)</label>
                    <input
                      type="number"
                      min="0"
                      value={newItem.age}
                      onChange={(e) => setNewItem({ ...newItem, age: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-[#27BB36]/20 focus:border-[#27BB36] outline-none"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">Required for tax receipt eligibility</p>
                  </div>
                  
                  <button
                    onClick={addItem}
                    className="w-full py-2.5 bg-gray-900 dark:bg-slate-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-slate-600 transition-colors flex items-center justify-center font-medium"
                  >
                    <Plus size={18} className="mr-2" />
                    Add Item
                  </button>

                  <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                    <div className="flex items-start">
                      <FileText className="text-[#0865CF] dark:text-blue-400 mt-1 mr-3 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-[#0865CF] dark:text-blue-400 text-sm">Tax Receipt Eligible</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          You will receive a valid charitable tax receipt for the fair market value of working electronics (Laptops, Tablets, Smartphones) less than 5 years old.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-900/50 rounded-xl p-4 border border-gray-200 dark:border-slate-700 max-h-[400px] overflow-y-auto">
                   <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Your List</h3>
                   {items.length === 0 ? (
                      <div className="h-40 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-lg">
                        <Smartphone size={32} className="mb-2 opacity-50" />
                        <span className="text-sm">No items added</span>
                      </div>
                   ) : (
                     <div className="space-y-2">
                       {items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-100 dark:border-slate-700">
                          <div className="flex items-center">
                            <div className="p-2 bg-green-100 dark:bg-green-900/20 text-[#27BB36] rounded-full mr-3">
                              {item.type.includes('Phone') || item.type.includes('Tablet') ? <Smartphone size={16} /> : <Monitor size={16} />}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-800 dark:text-gray-200 text-sm">{item.quantity}x {item.brand ? `${item.brand} ` : ''}{item.type}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{item.condition} • {item.age} yrs old</div>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                     </div>
                   )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Impact Analysis */}
          {step === 2 && impactData && (
            <div className="animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                   <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Impact Analysis</h2>
                   <p className="text-gray-600 dark:text-gray-300 mb-6">
                     Based on your inventory of <strong className="text-[#27BB36]">{items.reduce((acc, i) => acc + i.quantity, 0)} items</strong>, here is the projected environmental benefit of your donation.
                   </p>
                   <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-xl border border-green-100 dark:border-green-900/30 mb-6">
                     <p className="text-green-800 dark:text-green-300 italic text-lg font-medium">"{impactData.description}"</p>
                   </div>
                   <div className="flex space-x-4">
                     <button 
                       onClick={() => setStep(1)}
                       className="px-6 py-2 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                     >
                       Edit List
                     </button>
                   </div>
                </div>
                <div className="h-[350px]">
                   <ImpactChart data={impactData} />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Schedule */}
          {step === 3 && (
             <div className="animate-fadeIn max-w-2xl mx-auto py-4">
               <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 text-center">Choose Your Drop-off Option</h2>
               <p className="text-gray-600 dark:text-gray-300 mb-8 text-center">
                 Select how you'd like to get these items to us.
               </p>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                 <button 
                   onClick={() => setPickupType('pickup')}
                   className={`p-6 border-2 rounded-xl transition-all group text-left ${
                     pickupType === 'pickup' 
                      ? 'border-[#0865CF] bg-blue-50 dark:bg-blue-900/20 ring-2 ring-[#0865CF]/20' 
                      : 'border-gray-200 dark:border-slate-600 hover:border-[#0865CF] hover:bg-gray-50 dark:hover:bg-slate-700'
                   }`}
                 >
                   <Truck className={`mb-3 ${pickupType === 'pickup' ? 'text-[#0865CF]' : 'text-gray-500'}`} size={32} />
                   <h3 className="font-bold text-gray-900 dark:text-white mb-1">Schedule Pickup</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400">We come to you. Best for 5+ items.</p>
                 </button>
                 
                 <button 
                   onClick={() => setPickupType('dropoff')}
                   className={`p-6 border-2 rounded-xl transition-all group text-left ${
                     pickupType === 'dropoff' 
                      ? 'border-[#27BB36] bg-green-50 dark:bg-green-900/20 ring-2 ring-[#27BB36]/20' 
                      : 'border-gray-200 dark:border-slate-600 hover:border-[#27BB36] hover:bg-gray-50 dark:hover:bg-slate-700'
                   }`}
                 >
                   <CheckCircle2 className={`mb-3 ${pickupType === 'dropoff' ? 'text-[#27BB36]' : 'text-gray-500'}`} size={32} />
                   <h3 className="font-bold text-gray-900 dark:text-white mb-1">Find Drop-off Bin</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400">Locate nearest secure smart-bin.</p>
                 </button>
               </div>

               {/* Dynamic Form Content */}
               {pickupType === 'pickup' && (
                 <div className="bg-gray-50 dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700 animate-fadeIn">
                   <h4 className="font-bold text-gray-800 dark:text-white mb-4">Contact Information</h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <div className="relative">
                          <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="John Doe"
                            value={contact.name}
                            onChange={(e) => setContact({...contact, name: e.target.value})}
                            className="w-full pl-10 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <div className="relative">
                          <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input 
                            type="email" 
                            placeholder="john@example.com"
                            value={contact.email}
                            onChange={(e) => setContact({...contact, email: e.target.value})}
                            className="w-full pl-10 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                        <div className="relative">
                          <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input 
                            type="tel" 
                            placeholder="(555) 123-4567"
                            value={contact.phone}
                            onChange={(e) => setContact({...contact, phone: e.target.value})}
                            className="w-full pl-10 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                        </div>
                      </div>
                   </div>

                   <h4 className="font-bold text-gray-800 dark:text-white mb-4 pt-4 border-t border-gray-200 dark:border-slate-700">Pickup Address & Time</h4>
                   <div className="space-y-4">
                     <div>
                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street Address</label>
                       <input 
                          type="text" 
                          placeholder="123 Green Way"
                          value={address.street}
                          onChange={(e) => setAddress({...address, street: e.target.value})}
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                       />
                     </div>
                     <div className="grid grid-cols-3 gap-4">
                       <div className="col-span-1">
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                          <input 
                            type="text" 
                            placeholder="Toronto"
                            value={address.city}
                            onChange={(e) => setAddress({...address, city: e.target.value})}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                       </div>
                       <div className="col-span-1">
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Province</label>
                          <input 
                            type="text" 
                            placeholder="ON"
                            value={address.province}
                            onChange={(e) => setAddress({...address, province: e.target.value})}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                       </div>
                       <div className="col-span-1">
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Postal Code</label>
                          <input 
                            type="text" 
                            placeholder="M5V 2T6"
                            value={address.postalCode}
                            onChange={(e) => setAddress({...address, postalCode: e.target.value})}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF]"
                          />
                       </div>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-200 dark:border-slate-700">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Date</label>
                          <input 
                            type="date" 
                            min={minDateStr}
                            value={schedule.date}
                            onChange={(e) => setSchedule({...schedule, date: e.target.value})}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF] text-gray-700 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Time</label>
                          <select 
                            value={schedule.timeSlot}
                            onChange={(e) => setSchedule({...schedule, timeSlot: e.target.value})}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-[#0865CF] text-gray-700 dark:text-white"
                          >
                            <option>Morning (8am - 12pm)</option>
                            <option>Afternoon (12pm - 4pm)</option>
                            <option>Evening (4pm - 8pm)</option>
                          </select>
                        </div>
                     </div>
                     <p className="text-xs text-orange-600 dark:text-orange-400 italic">
                        * We will do our best to accommodate your preferred time. Our team may call you to reschedule if necessary.
                     </p>
                   </div>
                 </div>
               )}

               {pickupType === 'dropoff' && (
                 <div className="bg-gray-50 dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700 animate-fadeIn">
                   <h4 className="font-bold text-gray-800 dark:text-white mb-4">Nearby Locations</h4>
                   {isLoadingLocations ? (
                     <div className="flex items-center justify-center py-8 text-gray-500 dark:text-gray-400">
                       <Loader2 className="animate-spin mr-2" size={20} />
                       <span className="text-sm">Loading locations...</span>
                     </div>
                   ) : dropoffLocations.length === 0 ? (
                     <div className="text-center py-8">
                       <AlertCircle className="mx-auto mb-2 text-orange-500" size={24} />
                       <p className="text-gray-600 dark:text-gray-400 text-sm">No locations found. Please try again later or contact support.</p>
                     </div>
                   ) : (
                     <div className="space-y-3">
                       {dropoffLocations.map(loc => (
                         <div key={loc.id} className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-600 hover:border-[#27BB36] cursor-pointer transition-colors">
                           <div className="flex items-center">
                             <MapPin className="text-[#27BB36] mr-3" size={20} />
                             <div>
                               <p className="font-semibold text-sm dark:text-white">{loc.name}</p>
                               <p className="text-xs text-gray-500">{loc.address}, {loc.city}</p>
                             </div>
                           </div>
                           <span className="text-xs font-medium text-gray-400">{loc.phoneNumber}</span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>
               )}
             </div>
          )}

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-700 flex justify-end">
            {step < 3 && (
              <button
                onClick={handleNextStep}
                disabled={items.length === 0 || isCalculating}
                className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center ${
                  items.length === 0 ? 'bg-gray-300 dark:bg-slate-700 cursor-not-allowed' : 'bg-[#27BB36] hover:bg-[#209e2d]'
                }`}
              >
                {isCalculating ? (
                  <>
                    <Calculator className="animate-spin mr-2" size={20} /> Calculating...
                  </>
                ) : (
                  <>
                    {step === 1 ? 'Calculate Impact' : 'Proceed to Schedule'} <ArrowRight className="ml-2" size={20} />
                  </>
                )}
              </button>
            )}
            
            {step === 3 && (
               <button
                onClick={handleNextStep}
                disabled={!pickupType}
                className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center ${
                  !pickupType ? 'bg-gray-300 dark:bg-slate-700 cursor-not-allowed' : 'bg-[#27BB36] hover:bg-[#209e2d]'
                }`}
              >
                Review & Confirm <ArrowRight className="ml-2" size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecycleForm;