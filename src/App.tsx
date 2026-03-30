import React, { useState } from 'react';
import { Wallet, Home, Briefcase, MapPin, Coffee, Tag, GraduationCap, ArrowLeft, Award, Calculator, Globe, DollarSign, Compass, Car, Bike, Utensils, ShoppingBag, Zap, BrainCircuit, Mic } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); 
  
  // =========================================
  // -- LOCAL FASTIAN STATE --
  // =========================================
  const [area, setArea] = useState('Gulshan-e-Iqbal');
  const [vehicle, setVehicle] = useState('Bike');
  const [dailyFood, setDailyFood] = useState(400);
  const [monthlyClothes, setMonthlyClothes] = useState(3000);
  const [printing, setPrinting] = useState(1000);

  const distances: Record<string, number> = { 
    'DHA / Clifton': 25, 
    'Gulshan-e-Iqbal': 30, 
    'North Nazimabad': 35, 
    'Malir / Model Colony': 12, 
    'Johar': 22 
  };
  
  const dailyPetrolCost = Math.round((((distances[area] * 2) / (vehicle === 'Bike' ? 45 : 12)) * 280));
  const totalLocalMonthly = (dailyPetrolCost * 22) + (dailyFood * 22) + monthlyClothes + printing;

  // =========================================
  // -- ABROAD STATE & DATABASE --
  // =========================================
  const exchangeRate = 278.50;
  const [selectedState, setSelectedState] = useState('New York, USA');
  const [selectedUni, setSelectedUni] = useState<any>(null); 
  const [showDorm, setShowDorm] = useState(true);
  const [showPkrCosts, setShowPkrCosts] = useState(false);

  const abroadData: Record<string, any> = {
    'New York, USA': {
      expensive: [
        { name: 'New York University (NYU)', type: 'Premium', tuition: 58000, dorm: 2000, hostel: 1400, scholarship: { name: 'NYU Global Leader Grant', amount: 15000, criteria: 'Min 3.8 GPA' }, internships: [{ title: 'Financial Analyst Intern', pay: '$25/hr', dist: '1.5km' }] },
        { name: 'Columbia University', type: 'Premium', tuition: 63000, dorm: 2200, hostel: 1500, scholarship: { name: 'Ivy Merit Award', amount: 20000, criteria: 'Min 3.9 GPA' }, internships: [{ title: 'Research Assistant', pay: '$22/hr', dist: 'Campus' }] }
      ],
      moderate: [
        { name: 'Pace University', type: 'Moderate', tuition: 48000, dorm: 1600, hostel: 1000, scholarship: { name: 'Pace International Award', amount: 10000, criteria: 'Min 3.3 GPA' }, internships: [{ title: 'Marketing Assistant', pay: '$18/hr', dist: '1km' }] }
      ],
      budget: [
        { name: 'CUNY City College', type: 'Budget Friendly', tuition: 18000, dorm: 1200, hostel: 800, scholarship: { name: 'CUNY Excellence', amount: 5000, criteria: 'Min 3.0 GPA' }, internships: [{ title: 'Campus IT Support', pay: '$15/hr', dist: 'Campus' }] }
      ]
    },
    'Texas, USA': {
      expensive: [ { name: 'University of Texas at Austin', type: 'Premium', tuition: 40000, dorm: 1400, hostel: 900, scholarship: { name: 'Longhorn Scholar', amount: 10000, criteria: '3.8 GPA' }, internships: [{ title: 'Tech Intern', pay: '$22/hr', dist: '3km' }] } ],
      moderate: [ { name: 'University of Houston', type: 'Moderate', tuition: 26000, dorm: 1100, hostel: 750, scholarship: { name: 'Cougar Grant', amount: 6000, criteria: '3.2 GPA' }, internships: [{ title: 'Engineering Intern', pay: '$18/hr', dist: '5km' }] } ],
      budget: [ { name: 'Texas State University', type: 'Budget Friendly', tuition: 19000, dorm: 900, hostel: 600, scholarship: { name: 'Bobcat Award', amount: 4000, criteria: '3.0 GPA' }, internships: [{ title: 'Library Assistant', pay: '$14/hr', dist: 'Campus' }] } ]
    }
  };

  const statesList = Object.keys(abroadData);
  const currentUniversities = abroadData[selectedState];

  const studentDeals: any = [
    { category: 'TECH', color: '#0284c7', brand: 'APPLE', deal: '15% Off', icon: Zap, slogan: 'Powering your study sessions with the best tools.' },
    { category: 'FOOD', color: '#dc2626', brand: 'McDonald\'s', deal: 'Rs. 200 Off', icon: Utensils, slogan: 'Fueling your mind and body for deadlines.' },
    { category: 'LIFESTYLE', color: '#ca8a04', brand: 'NIKE', deal: '20% OFF', icon: Tag, slogan: 'Styled for campus, geared for success.' },
    { category: 'EDUCATION', color: '#16a34a', brand: 'COURSERA', deal: 'Free Certification', icon: GraduationCap, slogan: 'Invest in skills, expand your opportunities.' },
    { category: 'RIDE', color: '#000', brand: 'CAREEM', deal: 'Rs. 150 Off', icon: Car, slogan: 'Arrive on time, save on fare.' },
    { category: 'APPAREL', color: '#d946ef', brand: 'OUTFITTERS', deal: 'FLAT 15% OFF', icon: ShoppingBag, slogan: 'Style that stands out, budget that fits.' },
  ];

  // =========================================
  // -- STYLES & COMPONENTS --
  // =========================================
  const NavLink = ({ title, id }: { title: string, id: string }) => (
    <button onClick={() => setActiveTab(id)} style={{
      background: 'none', border: 'none', cursor: 'pointer',
      fontWeight: activeTab === id ? 'bold' : '600',
      color: activeTab === id ? '#1e40af' : '#475569',
      textTransform: 'uppercase', fontSize: '13px', letterSpacing: '0.5px',
      borderBottom: activeTab === id ? '2px solid #1e40af' : '2px solid transparent',
      paddingBottom: '4px', transition: '0.2s'
    }}>
      {title}
    </button>
  );

  return (
    <div style={{ backgroundColor: '#f1f5f9', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: '"Inter", sans-serif', color: '#1e293b' }}>
      
      {/* HEADER NAVIGATION */}
      <header style={{ backgroundColor: 'white', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
          <Compass size={32} color="#1e40af" />
          <h1 style={{ fontSize: '20px', fontWeight: '900', margin: 0, color: '#0f172a' }}>STUDENTPATH <span style={{ color: '#1e40af' }}>PRO</span></h1>
        </div>
        <div style={{ display: 'flex', gap: '25px', alignItems: 'center', flexWrap: 'wrap' }}>
          <NavLink title="Home" id="home" />
          <NavLink title="Global Path Planner" id="abroad" />
          <NavLink title="Local Karachi Budget" id="local" />
          <NavLink title="Verified Deals" id="discounts" />
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* =========================================
            HOME TAB
        ========================================= */}
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            
            <div style={{ 
              position: 'relative', minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundImage: 'url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
              backgroundSize: 'cover', backgroundPosition: 'center', padding: '40px', boxSizing: 'border-box'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}></div>
              
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'left', maxWidth: '800px', width: '100%', marginRight: 'auto', marginLeft: '10%' }}>
                <h2 style={{ fontSize: '48px', fontWeight: '900', color: 'white', margin: '0 0 10px 0', lineHeight: '1.2' }}>
                  EMPOWERING YOUR GLOBAL <br/> STUDENT JOURNEY, FINANCIALLY.
                </h2>
                <h3 style={{ fontSize: '42px', fontWeight: '900', color: 'white', margin: '0 0 20px 0' }}>STUDENTPATH PRO</h3>
                <p style={{ fontSize: '20px', color: '#e2e8f0', margin: '0 0 30px 0', maxWidth: '600px' }}>
                  From Karachi to the World: Navigate Your Education & Finances with Ease.
                </p>
                <button onClick={() => setActiveTab('abroad')} style={{ backgroundColor: '#2563eb', color: 'white', padding: '15px 30px', fontSize: '16px', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  GET STARTED <ArrowLeft size={20} style={{ transform: 'rotate(180deg)' }}/>
                </button>
              </div>
            </div>

            <div style={{ padding: '40px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '-80px', position: 'relative', zIndex: 2, boxSizing: 'border-box' }}>
              
              <div onClick={() => setActiveTab('abroad')} style={{ backgroundColor: '#e0f2fe', width: '250px', padding: '30px 20px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <Globe color="#0284c7" size={40} style={{ marginBottom: '15px' }} />
                <h4 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#0f172a' }}>Global Path Planner</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>Chart your course, count your coins.</p>
              </div>

              <div onClick={() => setActiveTab('local')} style={{ backgroundColor: '#dcfce7', width: '250px', padding: '30px 20px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <DollarSign color="#16a34a" size={40} style={{ marginBottom: '15px' }} />
                <h4 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#0f172a' }}>Local Karachi Budget</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>FAST campus, fixed costs.</p>
              </div>

              <div onClick={() => setActiveTab('abroad')} style={{ backgroundColor: '#fef08a', width: '250px', padding: '30px 20px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <GraduationCap color="#ca8a04" size={40} style={{ marginBottom: '15px' }} />
                <h4 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#0f172a' }}>Scholarship Finder</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>Funding your future, fueling ambition.</p>
              </div>

              <div onClick={() => setActiveTab('discounts')} style={{ backgroundColor: '#fee2e2', width: '250px', padding: '30px 20px', borderRadius: '15px', textAlign: 'center', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <Tag color="#dc2626" size={40} style={{ marginBottom: '15px' }} />
                <h4 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#0f172a' }}>Verified Student Deals</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>Uni ID: your key to savings.</p>
              </div>

            </div>
          </div>
        )}

        {/* CONTAINER FOR INTERNAL TABS */}
        {activeTab !== 'home' && (
          <div style={{ maxWidth: '1200px', margin: '40px auto', width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>
            
            {/* TAB 1: ABROAD PLANNER */}
            {activeTab === 'abroad' && (
              <div style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                {!selectedUni ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', backgroundColor: '#e0f2fe', padding: '20px', borderRadius: '12px', border: '2px solid #0284c7' }}>
                      <h2 style={{ margin: '0', fontSize: '20px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px' }}><Globe color="#0284c7"/> Step 1: Choose Your Destination</h2>
                      <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedUni(null);setShowPkrCosts(false); }} style={{ padding: '12px 20px', borderRadius: '8px', border: '2px solid #0f172a', fontWeight: '900', fontSize: '16px', outline: 'none', backgroundColor: 'white', color: '#0f172a', cursor: 'pointer' }}>
                        {statesList.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <h2 style={{ fontSize: '20px', marginBottom: '20px', color: '#0f172a' }}>Step 2: Select a University in {selectedState}</h2>
                    
                    <h3 style={{ color: '#ef4444', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>🌟 Premium (Higher Budget)</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                      {currentUniversities.expensive.map((uni: any) => (
                        <div key={uni.name} onClick={() => setSelectedUni(uni)} style={{ padding: '20px', border: '1px solid #fecaca', borderRadius: '12px', cursor: 'pointer', backgroundColor: '#fef2f2', transition: 'transform 0.2s' }}>
                          <h4 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#991b1b' }}>{uni.name}</h4>
                          <p style={{ margin: 0, fontSize: '14px', color: '#b91c1c', fontWeight: 'bold' }}>Tuition: ${uni.tuition.toLocaleString()}/yr</p>
                        </div>
                      ))}
                    </div>

                    <h3 style={{ color: '#3b82f6', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>👍 Good Value</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                      {currentUniversities.moderate.map((uni: any) => (
                        <div key={uni.name} onClick={() => setSelectedUni(uni)} style={{ padding: '20px', border: '1px solid #bfdbfe', borderRadius: '12px', cursor: 'pointer', backgroundColor: '#eff6ff' }}>
                          <h4 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#1e40af' }}>{uni.name}</h4>
                          <p style={{ margin: 0, fontSize: '14px', color: '#1d4ed8', fontWeight: 'bold' }}>Tuition: ${uni.tuition.toLocaleString()}/yr</p>
                        </div>
                      ))}
                    </div>

                    <h3 style={{ color: '#10b981', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>💰 Normal & Budget-Friendly</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '10px' }}>
                      {currentUniversities.budget.map((uni: any) => (
                        <div key={uni.name} onClick={() => setSelectedUni(uni)} style={{ padding: '20px', border: '1px solid #a7f3d0', borderRadius: '12px', cursor: 'pointer', backgroundColor: '#ecfdf5' }}>
                          <h4 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#065f46' }}>{uni.name}</h4>
                          <p style={{ margin: 0, fontSize: '14px', color: '#047857', fontWeight: 'bold' }}>Tuition: ${uni.tuition.toLocaleString()}/yr</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* Selected Uni View */}
                    <button onClick={() => setSelectedUni(null)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#0f172a', fontWeight: 'bold', cursor: 'pointer', marginBottom: '25px', fontSize: '16px' }}>
                      <ArrowLeft size={18} /> Back to Universities
                    </button>

                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '25px' }}>
                      <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=200&q=80" alt="University Campus" style={{ width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover' }} />
                      <div style={{flex: 1}}>
                        <h2 style={{ fontSize: '32px', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px', color: '#0f172a' }}>{selectedUni.name}</h2>
                        <p style={{ color: '#475569', margin: '0 0 10px 0', fontSize: '16px', fontWeight: '500' }}>Location: {selectedState} | Base Tuition: <strong style={{color: '#0f172a'}}>${selectedUni.tuition.toLocaleString()}/yr</strong></p>
                        
                        <button onClick={() => setShowPkrCosts(!showPkrCosts)} style={{ backgroundColor: '#2563eb', color: 'white', padding: '8px 16px', fontSize: '14px', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Wallet size={16}/> {showPkrCosts ? "REVERT TO USD" : "CONFIRM SELECTION & VIEW PKR COSTS"}
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
                      
                      <div style={{ backgroundColor: '#f8fafc', padding: '25px', borderRadius: '15px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
                          <img 
                            src={showDorm 
                              ? "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?auto=format&fit=crop&w=200&q=80" 
                              : "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=200&q=80" 
                            } 
                            alt="Housing" 
                            style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} 
                          />
                          <h3 style={{ margin: '0 0 5px 0', fontSize: '20px', color: '#0f172a' }}>Housing</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                          <button onClick={() => setShowDorm(true)} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #0f172a', backgroundColor: showDorm ? '#0f172a' : 'white', color: showDorm ? 'white' : '#0f172a', cursor: 'pointer', fontWeight: 'bold' }}>Campus Dorm</button>
                          <button onClick={() => setShowDorm(false)} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #0f172a', backgroundColor: !showDorm ? '#0f172a' : 'white', color: !showDorm ? 'white' : '#0f172a', cursor: 'pointer', fontWeight: 'bold' }}>Nearby Hostel</button>
                        </div>
                        <p style={{ fontSize: '36px', fontWeight: '900', margin: '0 0 5px 0', color: '#0f172a' }}>
                          ${(showDorm ? selectedUni.dorm : selectedUni.hostel).toLocaleString()}
                          <span style={{ fontSize: '16px', color: '#64748b', fontWeight: 'normal' }}>/ month</span>
                        </p>
                      </div>

                      <div style={{ backgroundColor: '#f0fdf4', padding: '25px', borderRadius: '15px', border: '1px solid #bbf7d0' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0, color: '#166534', fontSize: '20px' }}><Award/> Scholarships</h3>
                        <p style={{ fontWeight: 'bold', fontSize: '20px', color: '#15803d', margin: '0 0 5px 0' }}>{selectedUni.scholarship.name}</p>
                        <p style={{ fontSize: '36px', fontWeight: '900', color: '#16a34a', margin: '0 0 15px 0' }}>
                          -${selectedUni.scholarship.amount.toLocaleString()}
                        </p>
                        <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '8px', fontSize: '14px', color: '#166534', border: '1px solid #dcfce7' }}>
                          <strong>Criteria:</strong> {selectedUni.scholarship.criteria}
                        </div>
                      </div>

                      <div style={{ backgroundColor: '#fffbeb', padding: '25px', borderRadius: '15px', border: '1px solid #fde68a' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0, color: '#b45309', fontSize: '20px' }}><Briefcase/> Potential Internship</h3>
                        <p style={{ fontWeight: 'bold', fontSize: '20px', color: '#d97706', margin: '0 0 5px 0' }}>{selectedUni.internships[0].title}</p>
                        <p style={{ fontSize: '36px', fontWeight: '900', color: '#d97706', margin: '0 0 15px 0' }}>{selectedUni.internships[0].pay}</p>
                        <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '8px', fontSize: '14px', color: '#b45309', border: '1px solid #fef3c7', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <MapPin size={16}/> <strong>Distance:</strong> {selectedUni.internships[0].dist} from campus
                        </div>
                      </div>

                    </div>

                    <div style={{ marginTop: '25px', backgroundColor: '#0f172a', color: 'white', padding: '30px', borderRadius: '15px' }}>
                      <h3 style={{ marginTop: 0, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '22px' }}><Calculator color="#38bdf8"/> 1st Year Financial Reality Check</h3>
                      
                      {(() => {
                        const baseHousing = (showDorm ? selectedUni.dorm : selectedUni.hostel) * 12;
                        const totalBaseCostUsd = selectedUni.tuition + baseHousing;
                        const totalBaseCostPkr = Math.round(totalBaseCostUsd * exchangeRate);
                        
                        const finalOutOfPocketUsd = totalBaseCostUsd - selectedUni.scholarship.amount;
                        const finalOutOfPocketPkr = Math.round(finalOutOfPocketUsd * exchangeRate);

                        return (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                            <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '10px', borderLeft: '4px solid #ef4444' }}>
                              <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#94a3b8' }}>TOTAL WITHOUT HELP (12 mo.)</p>
                              <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#f87171' }}>
                                {showPkrCosts ? `Rs. ${totalBaseCostPkr.toLocaleString()}` : `$${totalBaseCostUsd.toLocaleString()}`}
                              </p>
                            </div>
                            <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '10px', borderLeft: '4px solid #10b981' }}>
                              <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#34d399' }}>OUT OF POCKET COST</p>
                              <p style={{ margin: 0, fontSize: '32px', fontWeight: '900', color: '#34d399' }}>
                                {showPkrCosts ? `Rs. ${finalOutOfPocketPkr.toLocaleString()}` : `$${finalOutOfPocketUsd.toLocaleString()}`}
                              </p>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: LOCAL FASTIAN BUDGET */}
            {activeTab === 'local' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px', boxSizing: 'border-box' }}>
                
                <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ margin: '0 0 25px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '20px', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '15px' }}>{vehicle === 'Bike' ? <Bike color="#3b82f6" size={26}/> : <Car color="#3b82f6" size={26}/>} Daily Commute to FAST</h3>
                  
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>MY AREA</label>
                  <select value={area} onChange={(e) => setArea(e.target.value)} style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: '2px solid #0f172a', fontSize: '15px', fontWeight: 'bold', backgroundColor: '#fff', color: '#0f172a', boxSizing: 'border-box', outline: 'none' }}>
                    {Object.keys(distances).map(d => <option key={d} value={d}>{d}</option>)}
                  </select>

                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>VEHICLE</label>
                  <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: '2px solid #0f172a', fontSize: '15px', fontWeight: 'bold', backgroundColor: '#fff', color: '#0f172a', boxSizing: 'border-box', outline: 'none' }}>
                    <option value="Bike">Bike</option>
                    <option value="Car">Car</option>
                  </select>

                  <div style={{ backgroundColor: '#eff6ff', padding: '20px', borderRadius: '12px', marginTop: '10px', border: '1px solid #bfdbfe', textAlign: 'center' }}>
                    <p style={{ margin: 0, fontSize: '15px', color: '#1e40af', fontWeight: '600' }}>Estimated Daily Fuel</p>
                    <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: '900', color: '#2563eb' }}>Rs. {dailyPetrolCost}</p>
                  </div>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ margin: '0 0 25px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '20px', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '15px' }}><Utensils color="#d97706" size={26}/> Other Campus Expenses</h3>
                  
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>DAILY CAMPUS FOOD (Rs)</label>
                  <input type="number" value={dailyFood} onChange={(e) => setDailyFood(Number(e.target.value))} style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: '2px solid #0f172a', fontWeight: 'bold', color: '#0f172a', boxSizing: 'border-box', fontSize: '15px', backgroundColor: '#fff', outline: 'none' }} />

                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>MONTHLY CLOTHES/ETC (Rs)</label>
                  <input type="number" value={monthlyClothes} onChange={(e) => setMonthlyClothes(Number(e.target.value))} style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: '2px solid #0f172a', fontWeight: 'bold', color: '#0f172a', boxSizing: 'border-box', fontSize: '15px', backgroundColor: '#fff', outline: 'none' }} />

                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#475569', marginBottom: '8px' }}>MONTHLY PRINTING (Rs)</label>
                  <input type="number" value={printing} onChange={(e) => setPrinting(Number(e.target.value))} style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: '2px solid #0f172a', fontWeight: 'bold', color: '#0f172a', boxSizing: 'border-box', fontSize: '15px', backgroundColor: '#fff', outline: 'none' }} />
                </div>

                <div style={{ backgroundColor: '#0f172a', color: 'white', padding: '40px', borderRadius: '20px', gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                  <div>
                    <h3 style={{ margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '24px' }}><Wallet color="#34d399" size={32} /> Total Monthly Survival Budget</h3>
                    <p style={{ margin: 0, color: '#94a3b8', fontSize: '16px' }}>Combined transport, food, and miscellaneous costs (22 uni days).</p>
                  </div>
                  <p style={{ margin: 0, fontSize: '48px', fontWeight: '900', color: '#34d399' }}>Rs. {totalLocalMonthly.toLocaleString()}</p>
                </div>
              </div>
            )}

            {/* TAB 3: PAKISTANI DEALS */}
            {activeTab === 'discounts' && (
              <div style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <h2 style={{ margin: '0 0 10px 0', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', fontSize: '32px', color: '#0f172a' }}><Tag color="#ef4444" size={36}/> Verified Pakistani Discounts</h2>
                  <p style={{ color: '#475569', fontSize: '16px', fontWeight: '500' }}>Show your University ID card or use your .edu.pk email to claim these exclusive offers.</p>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', boxSizing: 'border-box' }}>
                  
                  {studentDeals.map((deal: any, idx: number) => {
                    const DealIcon = deal.icon;
                    return (
                      <div key={idx} style={{ 
                        padding: '40px 20px 30px 20px', 
                        border: '2px solid #e2e8f0', 
                        borderRadius: '15px', 
                        position: 'relative', 
                        backgroundColor: '#f8fafc', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        textAlign: 'center',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                        transition: 'transform 0.2s'
                      }}>
                        <span style={{ position: 'absolute', top: '-14px', backgroundColor: deal.color, color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: '900', letterSpacing: '1px' }}>{deal.category}</span>
                        
                        <div style={{ height: '70px', width: '70px', borderRadius: '15px', backgroundColor: deal.color, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px', border: '3px solid white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                          <DealIcon color="white" size={36} />
                        </div>

                        <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', color: '#0f172a' }}>{deal.brand}</h3>
                        
                        {/* THE FIX: Added wordSpacing, lineHeight, and slightly scaled down fontSize */}
                        <p style={{ 
                          fontSize: '32px', 
                          fontWeight: '900', 
                          color: deal.color, 
                          margin: '0 0 12px 0',
                          lineHeight: '1.2',
                          wordSpacing: '4px',
                          letterSpacing: '0.5px'
                        }}>
                          {deal.deal}
                        </p>
                        
                        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '15px', width: '100%', marginTop: 'auto' }}>
                          <p style={{ fontSize: '14px', color: '#64748b', margin: 0, fontWeight: '500', fontStyle: 'italic' }}>{deal.slogan}</p>
                        </div>
                      </div>
                    );
                  })}
                  
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{ backgroundColor: 'white', padding: '20px', textAlign: 'center', marginTop: 'auto', borderTop: '1px solid #e2e8f0' }}>
        <p style={{ margin: 0, fontSize: '14px', color: '#475569', fontWeight: '500' }}>
          Project by: <strong style={{ color: '#0f172a' }}>Arham Khan & Ali Abbas</strong>. 
          Contact: <a href="mailto:arhamkhan@gmail.com" style={{ color: '#1e40af', textDecoration: 'none' }}>arhamkhan@gmail.com</a> | <a href="mailto:aliabbass@gmail.com" style={{ color: '#1e40af', textDecoration: 'none' }}>aliabbass@gmail.com</a>
        </p>
      </footer>

    </div>
  );
}