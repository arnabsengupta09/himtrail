import React, { useState, useEffect, useMemo, useCallback } from 'react';
import HeroSection from './components/HeroSection';
import StatementSection from './components/StatementSection';
import AboutStatsSection from './components/AboutStatsSection';
import DestinationsBento from './components/DestinationsBento';
import ValuePropsSection from './components/ValuePropsSection';
import PackagesSection from './components/PackagesSection';
import TrustAndContact from './components/TrustAndContact';
import PackageModal from './components/PackageModal';
import DestinationModal from './components/DestinationModal';
import BookingModal from './components/BookingModal';
import BookingsAuthModal from './components/BookingsAuthModal';
import VueIsland from './components/VueIsland';
import VueTripPlanner from './vue/VueTripPlanner.vue';
import VueSeasonGuide from './vue/VueSeasonGuide.vue';
import { PACKAGES } from './data/travelData';

const STORAGE_KEY_BOOKINGS = 'himtrail_saved_bookings_v1';
const STORAGE_KEY_USER = 'himtrail_user_session_v1';

export default function App() {
  const [activeServiceTab, setActiveServiceTab] = useState('tour'); // 'tour' | 'cab' | 'hotel'
  const [searchFilterText, setSearchFilterText] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookingDraft, setBookingDraft] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [savedBookings, setSavedBookings] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BOOKINGS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [userSession, setUserSession] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(savedBookings));
    } catch {
      // ignore storage quota errors
    }
  }, [savedBookings]);

  useEffect(() => {
    try {
      if (userSession) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userSession));
      } else {
        localStorage.removeItem(STORAGE_KEY_USER);
      }
    } catch {
      // ignore storage errors
    }
  }, [userSession]);

  const handleHeroSearchReserve = ({
    mode,
    destination,
    checkIn,
    checkOut,
    guests,
    pickupCity,
  }) => {
    if (mode === 'cab') {
      setBookingDraft({
        title: `Cab / Volvo Transfer to ${destination}`,
        serviceType: 'Cab / Volvo Transfer',
        destination,
        perPersonPrice: 2499,
        checkIn,
        checkOut,
        guests,
        pickupCity,
        source: 'hero_cab_form',
      });
      return;
    }

    if (mode === 'hotel') {
      setBookingDraft({
        title: `Mountain Stay in ${destination}`,
        serviceType: 'Boutique Hotel Stay',
        destination,
        perPersonPrice: 4800,
        checkIn,
        checkOut,
        guests,
        pickupCity,
        source: 'hero_hotel_form',
      });
      return;
    }

    // Match package or open pre-filled inquiry modal for the chosen destination
    const match = PACKAGES.find(
      (p) =>
        destination.toLowerCase().includes(p.destinationId) ||
        p.destinationLabel.toLowerCase().includes(destination.toLowerCase().split('&')[0].trim())
    );

    if (match) {
      setBookingDraft({
        title: match.title,
        serviceType: 'Curated Tour Package',
        destination: match.destinationLabel,
        perPersonPrice: match.pricePerPerson,
        checkIn,
        checkOut,
        guests,
        pickupCity,
        source: 'hero_tour_form',
      });
    } else {
      setBookingDraft({
        title: `Custom ${destination} Package`,
        serviceType: 'Custom Tour Inquiry',
        destination,
        perPersonPrice: 11499,
        checkIn,
        checkOut,
        guests,
        pickupCity,
        source: 'hero_tour_form',
      });
    }
  };

  const handleExploreTours = () => {
    setActiveServiceTab('tour');
    const pkgEl = document.getElementById('packages');
    if (pkgEl) pkgEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = (record) => {
    setSavedBookings((prev) => [record, ...prev]);
  };

  const handleDeleteBooking = (id) => {
    setSavedBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleVueSeasonSelect = useCallback((dest) => {
    setSelectedDestination(dest);
  }, []);

  const handleVuePlannerReserve = useCallback((draft) => {
    setBookingDraft({ ...draft, source: 'vue_trip_planner' });
  }, []);

  const vueSeasonProps = useMemo(
    () => ({ onSelectDestination: handleVueSeasonSelect }),
    [handleVueSeasonSelect]
  );

  const vuePlannerProps = useMemo(
    () => ({ onReserve: handleVuePlannerReserve }),
    [handleVuePlannerReserve]
  );

  return (
    <div className="min-h-screen bg-white text-[#111315]">
      <HeroSection
        savedBookingsCount={savedBookings.length}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSearchReserve={handleHeroSearchReserve}
        onExploreTours={handleExploreTours}
      />

      <main>
        <StatementSection />
        <AboutStatsSection />
        <DestinationsBento onSelectDestination={(dest) => setSelectedDestination(dest)} />
        <VueIsland component={VueSeasonGuide} props={vueSeasonProps} />
        <ValuePropsSection />
        <VueIsland component={VueTripPlanner} props={vuePlannerProps} />
        <PackagesSection
          activeServiceTab={activeServiceTab}
          setActiveServiceTab={setActiveServiceTab}
          searchFilterText={searchFilterText}
          onClearSearchFilter={() => setSearchFilterText('')}
          onViewPackage={(pkg) => setSelectedPackage(pkg)}
          onReservePackage={(pkg) =>
            setBookingDraft({
              title: pkg.title,
              serviceType: 'Curated Tour Package',
              destination: pkg.destinationLabel,
              perPersonPrice: pkg.pricePerPerson,
              pickupCity: pkg.pickupCities[0],
              guests: 2,
              checkIn: '2026-12-18',
              source: 'package_card',
            })
          }
          onReserveCustomService={(service) =>
            setBookingDraft({
              title: service.title,
              serviceType: service.serviceType,
              unitPrice: service.unitPrice,
              pickupCity: 'Delhi NCR',
              guests: 2,
              checkIn: '2026-12-18',
              source: 'service_card',
            })
          }
        />
        <TrustAndContact />
      </main>

      {/* Destination Explorer Modal */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onSelectPackage={(pkg) => {
            setSelectedDestination(null);
            setSelectedPackage(pkg);
          }}
          onFilterPackagesByDest={(dest) => {
            setSelectedDestination(null);
            setBookingDraft({
              title: `Custom ${dest.name} Tour`,
              serviceType: 'Custom Tour Package',
              destination: dest.name,
              perPersonPrice: dest.priceFrom,
              pickupCity: dest.pickup.split('/')[0].trim(),
              guests: 2,
              checkIn: '2026-12-18',
              source: 'destination_modal',
            });
          }}
        />
      )}

      {/* Package Itinerary & Pricing Modal */}
      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onProceedToBook={(customized) => {
            setSelectedPackage(null);
            setBookingDraft({
              title: customized.pkg.title,
              serviceType: `Tour Package (${customized.tier})`,
              tier: customized.tier,
              destination: customized.pkg.destinationLabel,
              perPersonPrice: customized.perPersonPrice,
              pickupCity: customized.pickupCity,
              guests: customized.guests,
              checkIn: '2026-12-18',
              source: 'package_modal',
            });
          }}
        />
      )}

      {/* Reservation & Voucher Modal */}
      {bookingDraft && (
        <BookingModal
          draft={bookingDraft}
          onClose={() => setBookingDraft(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {/* Sign In & My Trips Portal Modal */}
      {authModalOpen && (
        <BookingsAuthModal
          bookings={savedBookings}
          userPhone={userSession?.phone || null}
          onSignIn={(session) => setUserSession(session)}
          onDeleteBooking={handleDeleteBooking}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
