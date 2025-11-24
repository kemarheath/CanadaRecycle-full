import React, { useState } from 'react';
import { Car, Heart, DollarSign, CheckCircle2, ArrowRight, MapPin, Calendar, FileCheck, X, AlertTriangle, Loader2, Clock } from 'lucide-react';
import { evaluateVehicleDonation } from '../services/geminiService';
import { submitVehicleDonation } from '../services/strapiService';

const VehicleDonation: React.FC = () => {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    condition: 'Running',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    phone: '',
    email: '',
    pickupDate: '',
    pickupTimeSlot: 'Morning (8am - 12pm)'
  });
  
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Calculate min date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmModal(true);
  };

  const handleFinalSubmit = async () => {
    setShowConfirmModal(false);
    setIsLoading(true);
    
    // 1. Get AI Analysis
    const details = `${formData.year} ${formData.make} ${formData.model} in ${formData.condition} condition`;
    let analysis = "";
    try {
        analysis = await evaluateVehicleDonation(details);
    } catch(e) {
        analysis = "Thank you for your generous donation. Your vehicle will help support our community programs.";
    }
    
    // 2. Submit to Strapi
    try {
        await submitVehicleDonation({
          year: parseInt(formData.year),
          make: formData.make,
          model: formData.model,
          condition: formData.condition,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          province: formData.province,
          postalCode: formData.postalCode,
          pickupDate: formData.pickupDate,
          pickupTimeSlot: formData.pickupTimeSlot,
          aiImpactAnalysis: analysis
        });
        
        setAiAnalysis(analysis);
        setIsSubmitted(true);
    } catch (error) {
        console.error("Error submitting vehicle donation", error);
        alert("There was a problem submitting your request. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 animate-fadeIn">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-green-100 dark:border-green-900">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-[#27BB36]" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-4">Donation Request Received!</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-8 max-w-lg mx-auto">
            A towing coordinator will contact you at <span className="font-semibold">{formData.phone || "your number"}</span> within 24 hours to schedule your free pickup from <span className="font-semibold">{formData.city}</span>.
          </p>
          
          <div className="bg-gradient-to-br from-[#0865CF] to-[#0650a8] text-white p-8 rounded-2xl shadow-lg transform transition-all hover:scale-[1.02] mb-8">
            <div className="flex items-center justify-center mb-4">
              <Heart className="fill-current text-red-400 mr-2" />
              <span className="font-semibold uppercase tracking-wider text-sm opacity-90">Social Impact Projection</span>
            </div>
            <p className="text-xl font-medium leading-relaxed italic text-center">
              "{aiAnalysis}"
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6 mb-8">
            <h4 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center">
              <FileCheck className="mr-2 text-[#27BB36]" /> Next Steps for Tax Receipt
            </h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 ml-6 list-disc">
              <li>Have your ownership documents ready for the tow truck driver.</li>
              <li>Remove your license plates before the vehicle is towed.</li>
              <li>Your official tax receipt will be determined by the final sale price (or appraised value) and mailed within 4-6 weeks.</li>
            </ul>
          </div>
          
          <div className="text-center">
             <button 
              onClick={() => setIsSubmitted(false)}
              className="text-[#0865CF] dark:text-blue-400 font-medium hover:underline"
            >
              Submit another vehicle
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto relative">
      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-gray-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Review Donation</h3>
              <button onClick={() => setShowConfirmModal(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center"><Car size={16} className="mr-2"/> Vehicle</h4>
                <p className="text-gray-800 dark:text-white font-medium">{formData.year} {formData.make} {formData.model}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{formData.condition}</p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-slate-900 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center"><MapPin size={16} className="mr-2"/> Pickup Address & Time</h4>
                 <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formData.address}<br/>
                    {formData.city}, {formData.province}<br/>
                    {formData.postalCode}
                  </p>
                  <div className="mt-2 pt-2 border-t border-gray-200 dark:border-slate-700">
                    <p className="flex items-center text-[#0865CF] dark:text-blue-400 text-sm font-medium"><Calendar size={14} className="mr-1"/> {formData.pickupDate || "No date selected"}</p>
                    <p className="flex items-center text-gray-500 text-sm"><Clock size={14} className="mr-1"/> {formData.pickupTimeSlot}</p>
                  </div>
              </div>
              
              <div className="flex items-start p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs rounded-lg border border-yellow-100 dark:border-yellow-900/50">
                <AlertTriangle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Note:</strong> We will do our best to accommodate your preferred time. Our team may call you to reschedule if necessary.
                </p>
              </div>

              <div className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs rounded-lg border border-blue-100 dark:border-blue-900/50">
                <AlertTriangle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Tax Receipt:</strong> Value determined at final sale/appraisal.
                </p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700"
              >
                Edit
              </button>
              <button 
                onClick={handleFinalSubmit}
                className="flex-1 py-3 px-4 rounded-xl bg-[#0865CF] text-white font-bold hover:bg-[#0650a8] shadow-lg flex items-center justify-center"
              >
                 {isLoading ? (
                  <>
                     <Loader2 size={18} className="animate-spin mr-2" /> Processing...
                  </>
                ) : (
                  "Confirm Donation"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Donate Your Vehicle. <br/>
            <span className="text-[#0865CF]">Fuel a Good Cause.</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            We accept cars, trucks, motorcycles, and RVs in any condition. The process is simple, free, and you receive a valuable tax credit.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg mr-4">
                <DollarSign className="text-[#27BB36]" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg">Guaranteed Tax Receipt</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  You receive a receipt for the full sale price of your vehicle or fair market value, whichever is applicable under CRA guidelines.
                </p>
              </div>
            </div>

            <div className="flex items-start bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg mr-4">
                <Car className="text-[#0865CF] dark:text-blue-400" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg">Free Nationwide Towing</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  We handle all the logistics. Pick-up is free and typically arranged within 24-48 hours of your submission.
                </p>
              </div>
            </div>
            
             <div className="flex items-start bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-lg mr-4">
                <Heart className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white text-lg">Help Your Community</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Proceeds support our network of charity partners including food banks, shelters, and youth programs.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#27BB36] to-[#0865CF]"></div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Vehicle Donation Form</h3>
            
            <form onSubmit={handleInitialSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Year</label>
                  <input
                    type="number"
                    name="year"
                    required
                    placeholder="2010"
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Make</label>
                  <input
                    type="text"
                    name="make"
                    required
                    placeholder="Honda"
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Model</label>
                <input
                  type="text"
                  name="model"
                  required
                  placeholder="Civic"
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Condition</label>
                <select
                  name="condition"
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                >
                  <option value="Running">Running & Driving</option>
                  <option value="Mechanical Issues">Running with Mechanical Issues</option>
                  <option value="Body Damage">Running with Body Damage</option>
                  <option value="Not Running">Not Running / Won't Start</option>
                  <option value="Accident">Accident Damaged / Totaled</option>
                  <option value="Flood">Flood or Fire Damaged</option>
                  <option value="Missing Parts">Missing Parts</option>
                  <option value="Scrap">Scrap / Parts Only</option>
                </select>
              </div>

              <div className="pt-2 pb-1 border-t border-gray-100 dark:border-slate-700">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Pickup Location & Time</p>
                
                <div className="mb-3">
                   <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Street Address</label>
                   <input
                    type="text"
                    name="address"
                    required
                    placeholder="123 Example St"
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                   />
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                   <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="City"
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all text-sm"
                      />
                   </div>
                   <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Prov</label>
                      <input
                        type="text"
                        name="province"
                        required
                        placeholder="ON"
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all text-sm"
                      />
                   </div>
                   <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Postal</label>
                      <input
                        type="text"
                        name="postalCode"
                        required
                        placeholder="A1B 2C3"
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all text-sm"
                      />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Date</label>
                    <input
                      type="date"
                      name="pickupDate"
                      min={minDateStr}
                      required
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Time Slot</label>
                    <select
                      name="pickupTimeSlot"
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all text-sm"
                    >
                      <option>Morning (8am - 12pm)</option>
                      <option>Afternoon (12pm - 4pm)</option>
                      <option>Evening (4pm - 8pm)</option>
                    </select>
                  </div>
                </div>
                <p className="text-[10px] text-orange-600 dark:text-orange-400 italic mt-2">
                   *Preferred time only. We may call to reschedule.
                </p>
              </div>
               
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="555-123-4567"
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="email@example.com"
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-[#0865CF] outline-none text-gray-900 dark:text-white transition-all"
                    />
                  </div>
               </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-4 bg-[#0865CF] text-white py-3 rounded-xl font-bold hover:bg-[#0650a8] transition-colors shadow-lg flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                     <Loader2 size={18} className="animate-spin mr-2" /> Processing...
                  </>
                ) : (
                  <>
                    Schedule Free Pickup <ArrowRight className="ml-2" size={20} />
                  </>
                )}
              </button>
              
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
                By clicking, you agree to our donation terms. 
              </p>
            </form>
        </div>
      </div>
    </div>
  );
};

export default VehicleDonation;