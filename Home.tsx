import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Building, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { FACILITIES, PROVINCES, DEPARTMENTS, TIME_SLOTS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';

const Home = () => {
  const { user } = useAuth();
  const { addBooking, isSlotBooked } = useBookings();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedProv, setSelectedProv] = useState('');
  
  const [selectedFacility, setSelectedFacility] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const filteredFacilities = FACILITIES.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept ? f.department === selectedDept : true;
    const matchesProv = selectedProv ? f.province === selectedProv : true;
    return matchesSearch && matchesDept && matchesProv;
  });

  const handleBook = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (selectedFacility && bookingDate && selectedTime) {
      addBooking({
        userId: user.id,
        facilityId: selectedFacility.id,
        facilityName: selectedFacility.name,
        department: selectedFacility.department,
        date: bookingDate,
        timeSlot: selectedTime,
      });
      navigate('/receipts');
    }
  };

  // Get today's date in YYYY-MM-DD for min date attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Government Health & Insurance Portal</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Book your appointments quickly and securely. Manage your health insurance and hospital visits in one place.
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-xl p-2 max-w-4xl mx-auto shadow-lg flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-lg border border-gray-200">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search facility name..." 
                className="w-full bg-transparent border-none focus:ring-0 text-gray-800 py-3 px-3 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="flex-1 bg-gray-50 border border-gray-200 text-gray-800 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select 
              className="flex-1 bg-gray-50 border border-gray-200 text-gray-800 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedProv}
              onChange={(e) => setSelectedProv(e.target.value)}
            >
              <option value="">All Provinces</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-col lg:flex-row gap-8">
        
        {/* Facilities List */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Building className="w-6 h-6 text-blue-600" /> Available Facilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFacilities.length > 0 ? filteredFacilities.map(facility => (
              <div key={facility.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <img src={facility.image} alt={facility.name} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{facility.name}</h3>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${facility.department === 'Hospital' ? 'bg-teal-100 text-teal-800' : 'bg-blue-100 text-blue-800'}`}>
                      {facility.department}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mb-1">
                    <MapPin className="w-4 h-4" /> {facility.province}
                  </p>
                  <p className="text-gray-500 text-sm mb-4 truncate">{facility.address}</p>
                  <button 
                    onClick={() => {
                      setSelectedFacility(facility);
                      setBookingDate('');
                      setSelectedTime('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full bg-blue-50 text-blue-700 font-medium py-2 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Select Facility
                  </button>
                </div>
              </div>
            )) : (
              <div className="col-span-full text-center py-12 text-gray-500">
                No facilities found matching your criteria.
              </div>
            )}
          </div>
        </div>

        {/* Booking Sidebar */}
        {selectedFacility && (
          <div className="w-full lg:w-96">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-4">Book Appointment</h3>
              
              <div className="mb-6">
                <p className="font-semibold text-gray-800">{selectedFacility.name}</p>
                <p className="text-sm text-gray-500">{selectedFacility.department} • {selectedFacility.province}</p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" /> Select Date
                </label>
                <input 
                  type="date" 
                  min={today}
                  className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  value={bookingDate}
                  onChange={(e) => {
                    setBookingDate(e.target.value);
                    setSelectedTime(''); // Reset time when date changes
                  }}
                />
              </div>

              {bookingDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Select Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map(slot => {
                      const isOccupied = isSlotBooked(selectedFacility.id, bookingDate, slot);
                      return (
                        <button
                          key={slot}
                          disabled={isOccupied}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2 px-1 text-sm rounded-lg border transition-all ${
                            isOccupied 
                              ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed line-through' 
                              : selectedTime === slot
                                ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                                : 'bg-white border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <button 
                disabled={!bookingDate || !selectedTime}
                onClick={handleBook}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all shadow-md ${
                  !bookingDate || !selectedTime 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-teal-600 hover:bg-teal-700 hover:shadow-lg'
                }`}
              >
                Confirm Booking
              </button>
              
              {!user && (
                <p className="text-xs text-center text-gray-500 mt-3">
                  You will be redirected to login if you are not authenticated.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
