import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBookings, Booking } from '../context/BookingContext';
import { FileDown, XCircle, Calendar, Clock, Building, MapPin, ShieldPlus, CheckCircle2, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Receipts = () => {
  const { user } = useAuth();
  const { bookings, cancelBooking } = useBookings();
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  if (!user) return null;

  const userBookings = bookings.filter(b => b.userId === user.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleDownloadPDF = async (booking: Booking) => {
    setIsDownloading(booking.id);
    try {
      const element = document.getElementById(`receipt-template-${booking.id}`);
      if (!element) return;

      // Temporarily make it visible for html2canvas to capture it properly
      element.style.display = 'block';
      
      const canvas = await html2canvas(element, { 
        scale: 3, // Increased scale for crystal clear text resolution
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      element.style.display = 'none'; // Hide it again

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`GovHealth_Receipt_${booking.id}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Appointments & Receipts</h1>
      
      {userBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-500">You haven't made any appointments yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {userBookings.map(booking => (
            <div key={booking.id} className="relative">
              
              {/* Visible UI Card */}
              <div className={`bg-white rounded-xl shadow-sm border overflow-hidden ${booking.status === 'Cancelled' ? 'border-red-200 opacity-75' : 'border-gray-200'}`}>
                <div className={`px-6 py-4 flex justify-between items-center border-b ${booking.status === 'Cancelled' ? 'bg-red-50' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-gray-700">{booking.id}</span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {booking.status === 'Active' ? 'Active (مؤكد)' : 'Cancelled (ملغي)'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Booked on: {new Date(booking.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-3 flex-1">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      <Building className="w-5 h-5 text-blue-600" /> {booking.facilityName}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {booking.department}</span>
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {booking.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {booking.timeSlot}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <button 
                      onClick={() => handleDownloadPDF(booking)}
                      disabled={isDownloading === booking.id}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm font-medium disabled:opacity-50"
                    >
                      {isDownloading === booking.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />} 
                      {isDownloading === booking.id ? 'Generating...' : 'Download PDF'}
                    </button>
                    {booking.status === 'Active' && (
                      <button 
                        onClick={() => {
                          if(window.confirm('Are you sure you want to cancel this appointment? This will free up the slot.')) {
                            cancelBooking(booking.id);
                          }
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors font-medium"
                      >
                        <XCircle className="w-4 h-4" /> Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Hidden HTML Template for PDF Generation (Landscape A4 Proportions) */}
              <div 
                id={`receipt-template-${booking.id}`} 
                style={{ display: 'none', width: '1123px', height: '794px' }} 
                className="bg-white relative overflow-hidden text-gray-900"
                dir="rtl"
              >
                {/* Official Border */}
                <div className="absolute inset-4 border-[3px] border-blue-900 pointer-events-none"></div>
                <div className="absolute inset-5 border border-blue-900 pointer-events-none"></div>

                <div className="p-12 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex justify-between items-start border-b-2 border-blue-900 pb-6 mb-8">
                    <div className="flex items-center gap-5">
                      <div className="bg-blue-900 p-4 rounded-xl">
                        <ShieldPlus className="w-14 h-14 text-white" />
                      </div>
                      <div>
                        {/* Removed tracking classes to prevent Arabic letters from disconnecting */}
                        <h1 className="text-3xl font-black text-blue-900">جمهورية مصر العربية</h1>
                        <h2 className="text-xl font-bold text-gray-700 mt-1">وزارة الصحة والسكان - البوابة الإلكترونية</h2>
                        <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest" dir="ltr">Ministry of Health & Population</p>
                      </div>
                    </div>
                    <div className="text-left">
                      <h2 className="text-3xl font-black text-blue-900">إيصال حجز رسمي</h2>
                      <h3 className="text-lg font-bold text-gray-600 uppercase tracking-widest mt-1" dir="ltr">Official Receipt</h3>
                      <p className="text-gray-900 font-mono mt-2 bg-gray-100 inline-block px-3 py-1 rounded border border-gray-300" dir="ltr">
                        ID: {booking.id}
                      </p>
                    </div>
                  </div>

                  {/* Main Content Grid */}
                  <div className="flex-1 grid grid-cols-3 gap-10">
                    
                    {/* Right Column (Details - RTL flips this to the right) */}
                    <div className="col-span-2 space-y-8">
                      {/* Patient Info */}
                      <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-sm text-blue-800 font-bold uppercase">اسم المريض / Patient Name</p>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{user.fullName}</p>
                      </div>

                      {/* Appointment Details */}
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-6">
                          <div>
                            <p className="text-sm text-gray-500 font-bold mb-1">المنشأة / Facility</p>
                            <p className="text-xl font-bold text-gray-900 flex items-center gap-2">
                              <Building className="w-5 h-5 text-blue-700"/> {booking.facilityName}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 font-bold mb-1">القسم / Department</p>
                            <p className="text-lg font-medium text-gray-800 flex items-center gap-2">
                              <MapPin className="w-5 h-5 text-blue-700"/> {booking.department}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-6">
                          <div>
                            <p className="text-sm text-gray-500 font-bold mb-1">تاريخ الحجز / Date</p>
                            <p className="text-xl font-bold text-gray-900 flex items-center gap-2" dir="ltr">
                              <Calendar className="w-5 h-5 text-blue-700"/> {booking.date}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 font-bold mb-1">وقت الحضور / Time</p>
                            <p className="text-lg font-medium text-gray-800 flex items-center gap-2" dir="ltr">
                              <Clock className="w-5 h-5 text-blue-700"/> {booking.timeSlot}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Left Column (Status & Stamp - RTL flips this to the left) */}
                    <div className="col-span-1 flex flex-col items-center justify-start border-r-2 border-dashed border-gray-200 pr-10">
                      
                      {/* Status */}
                      <div className="w-full text-center mb-12">
                        <p className="text-sm text-gray-500 font-bold uppercase mb-3">حالة الحجز / Status</p>
                        {booking.status === 'Active' ? (
                          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-6 py-3 rounded-xl">
                            <CheckCircle2 className="w-6 h-6" />
                            <span className="text-xl font-bold">مؤكد (Confirmed)</span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-6 py-3 rounded-xl">
                            <XCircle className="w-6 h-6" />
                            <span className="text-xl font-bold">ملغي (Cancelled)</span>
                          </div>
                        )}
                      </div>

                      {/* Official Blue Stamp (Straight) */}
                      <div className="relative w-48 h-48 flex items-center justify-center mt-auto mb-8">
                        {/* Outer rings */}
                        <div className="absolute inset-0 rounded-full border-[3px] border-blue-800 opacity-90"></div>
                        <div className="absolute inset-1.5 rounded-full border border-blue-800 opacity-90"></div>
                        <div className="absolute inset-3 rounded-full border-[1.5px] border-dashed border-blue-800 opacity-80"></div>
                        
                        {/* Stamp Content */}
                        <div className="flex flex-col items-center justify-center text-blue-800 text-center p-4 z-10">
                          <span className="text-sm font-bold mb-1">جمهورية مصر العربية</span>
                          <span className="text-[11px] font-bold">وزارة الصحة والسكان</span>
                          <ShieldPlus className="w-8 h-8 my-1.5 opacity-90" />
                          <span className="text-lg font-black">خاتم رسمي</span>
                          <span className="text-[10px] font-mono mt-1 border-t border-blue-800/50 pt-1 w-16" dir="ltr">MOHP</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto pt-6 border-t-2 border-gray-200 flex justify-between items-end">
                    <div>
                      <p className="text-sm text-gray-500 font-medium" dir="ltr">تاريخ الإصدار / Issued on: {new Date().toLocaleString('en-GB')}</p>
                      <p className="text-xs text-gray-400 mt-1">هذا المستند مستخرج آلياً من البوابة الإلكترونية لوزارة الصحة والسكان ولا يحتاج إلى توقيع.</p>
                      <p className="text-xs text-gray-400" dir="ltr">This is a system-generated document and does not require a physical signature.</p>
                    </div>
                    <div className="text-center bg-white px-4">
                      {/* Mock Barcode */}
                      <div className="font-mono text-5xl tracking-tighter text-gray-800 mb-1" dir="ltr">||| || ||| | || |</div>
                      <p className="text-xs text-gray-500 font-mono tracking-widest" dir="ltr">{booking.id}</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Hidden Template */}

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Receipts;
