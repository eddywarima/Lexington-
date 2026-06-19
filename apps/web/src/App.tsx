import {
  AlertTriangle,
  Banknote,
  BarChart3,
  BedDouble,
  Bell,
  CalendarDays,
  CheckCircle,
  ClipboardList,
  CreditCard,
  Download,
  Globe2,
  Home,
  Languages,
  Mail,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
  Wallet,
  Wifi
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  bookings,
  formatMoney,
  getAverageOccupancy,
  getBookingTotals,
  getRoomStatusCounts,
  guests,
  hotelProfile,
  notificationTemplates,
  quoteBooking,
  ratePlans,
  revenueSnapshots,
  reviews,
  rooms,
  roomTypes,
  securityControls,
  t,
  type CurrencyCode,
  type LocaleCode,
  type PaymentProvider
} from "@lexington/shared";
import type { BeforeInstallPromptEvent } from "./pwa";

const paymentOptions: Array<{
  id: PaymentProvider;
  label: string;
  detail: string;
  icon: typeof Smartphone;
}> = [
  {
    id: "mpesa",
    label: "M-Pesa STK",
    detail: "Daraja-ready deposit request",
    icon: Smartphone
  },
  {
    id: "pesapal",
    label: "Pesapal card",
    detail: "Hosted card and wallet checkout",
    icon: CreditCard
  },
  {
    id: "bank",
    label: "Bank transfer",
    detail: "Invoice and reconciliation",
    icon: Banknote
  },
  {
    id: "cash",
    label: "Pay at hotel",
    detail: "Front desk collection",
    icon: Wallet
  }
];

const navItems = [
  { id: "booking", label: "Booking", icon: CalendarDays },
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "rooms", label: "Rooms", icon: BedDouble },
  { id: "crm", label: "CRM", icon: Users },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "security", label: "Security", icon: ShieldCheck }
];

function App() {
  const [locale, setLocale] = useState<LocaleCode>("en");
  const [currency, setCurrency] = useState<CurrencyCode>("KES");
  const [checkIn, setCheckIn] = useState("2026-06-18");
  const [checkOut, setCheckOut] = useState("2026-06-20");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState(roomTypes[0]?.id ?? "");
  const [selectedRateId, setSelectedRateId] = useState(ratePlans[0]?.id ?? "");
  const [paymentProvider, setPaymentProvider] = useState<PaymentProvider>("mpesa");
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const selectedRoom = useMemo(
    () => roomTypes.find((roomType) => roomType.id === selectedRoomId) ?? roomTypes[0],
    [selectedRoomId]
  );

  const selectedRate = useMemo(
    () => ratePlans.find((ratePlan) => ratePlan.id === selectedRateId) ?? ratePlans[0],
    [selectedRateId]
  );

  const bookingQuote = useMemo(() => {
    return quoteBooking({
      roomType: selectedRoom,
      ratePlan: selectedRate,
      checkIn,
      checkOut,
      adults,
      children,
      currency
    });
  }, [adults, checkIn, checkOut, children, currency, selectedRate, selectedRoom]);

  const bookingTotals = useMemo(() => getBookingTotals(bookings), []);
  const roomStatusCounts = useMemo(() => getRoomStatusCounts(rooms), []);
  const averageOccupancy = useMemo(() => getAverageOccupancy(revenueSnapshots), []);
  const maxRevenue = Math.max(
    ...revenueSnapshots.map((snapshot) => snapshot.directKes + snapshot.otherKes)
  );

  const handleInstall = async () => {
    if (!installPrompt) {
      return;
    }

    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#booking" aria-label="Lexington Hotel Narok home">
          <span className="brand-mark">L</span>
          <span>
            <strong>{hotelProfile.name}</strong>
            <small>{hotelProfile.location}</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.id} href={`#${item.id}`}>
                <Icon size={17} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="top-actions">
          <span className={isOnline ? "status-dot online" : "status-dot offline"}>
            <Wifi size={15} aria-hidden="true" />
            {isOnline ? "Online" : "Offline"}
          </span>
          <button
            className="icon-button"
            type="button"
            onClick={handleInstall}
            disabled={!installPrompt}
            aria-label="Install Lexington PWA"
            title="Install Lexington PWA"
          >
            <Download size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <main>
        <section className="hero-band" id="booking">
          <div className="hero-media" aria-hidden="true">
            <img src="/assets/hero-lodge.png" alt="" />
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <span className="eyebrow">Narok direct booking engine</span>
              <h1>{hotelProfile.name}</h1>
              <p>{hotelProfile.positioning}</p>
              <div className="hero-pills" aria-label="Hotel quick facts">
                <span>
                  <Home size={16} aria-hidden="true" /> {roomTypes.length} room types
                </span>
                <span>
                  <Languages size={16} aria-hidden="true" /> EN / SW / FR
                </span>
                <span>
                  <ShieldCheck size={16} aria-hidden="true" /> PCI-safe payment flow
                </span>
              </div>
            </div>

            <div className="booking-layout">
              <form className="booking-panel" aria-label="Direct booking search">
                <div className="panel-heading">
                  <span>{t(locale, "bookDirect")}</span>
                  <strong>{t(locale, "checkAvailability")}</strong>
                </div>

                <div className="field-grid">
                  <label>
                    Check in
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(event) => setCheckIn(event.target.value)}
                    />
                  </label>
                  <label>
                    Check out
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(event) => setCheckOut(event.target.value)}
                    />
                  </label>
                  <label>
                    Adults
                    <input
                      type="number"
                      min="1"
                      max="8"
                      value={adults}
                      onChange={(event) => setAdults(Number(event.target.value))}
                    />
                  </label>
                  <label>
                    Children
                    <input
                      type="number"
                      min="0"
                      max="6"
                      value={children}
                      onChange={(event) => setChildren(Number(event.target.value))}
                    />
                  </label>
                </div>

                <div className="control-row">
                  <label>
                    <Globe2 size={16} aria-hidden="true" />
                    <select
                      value={currency}
                      onChange={(event) =>
                        setCurrency(event.target.value as CurrencyCode)
                      }
                    >
                      {hotelProfile.supportedCurrencies.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <Languages size={16} aria-hidden="true" />
                    <select
                      value={locale}
                      onChange={(event) => setLocale(event.target.value as LocaleCode)}
                    >
                      <option value="en">English</option>
                      <option value="sw">Kiswahili</option>
                      <option value="fr">Francais</option>
                    </select>
                  </label>
                </div>

                <div className="room-options" aria-label="Available room types">
                  {roomTypes.map((roomType) => {
                    const availableCount = rooms.filter(
                      (room) =>
                        room.roomTypeId === roomType.id && room.status === "available"
                    ).length;
                    return (
                      <button
                        className={
                          selectedRoomId === roomType.id
                            ? "room-choice selected"
                            : "room-choice"
                        }
                        key={roomType.id}
                        type="button"
                        onClick={() => setSelectedRoomId(roomType.id)}
                      >
                        <span className={`room-art ${roomType.imageTone}`} />
                        <span>
                          <strong>{roomType.name}</strong>
                          <small>{roomType.beds}</small>
                          <em>{availableCount} ready now</em>
                        </span>
                        <b>{formatMoney(roomType.baseRateKes, "KES")}</b>
                      </button>
                    );
                  })}
                </div>
              </form>

              <aside className="quote-panel" aria-label="Booking quote">
                <div className="panel-heading">
                  <span>Live quote</span>
                  <strong>{selectedRoom.name}</strong>
                </div>

                <div className="rate-tabs" aria-label="Rate plans">
                  {ratePlans.map((ratePlan) => (
                    <button
                      className={selectedRateId === ratePlan.id ? "selected" : ""}
                      key={ratePlan.id}
                      type="button"
                      onClick={() => setSelectedRateId(ratePlan.id)}
                    >
                      {ratePlan.name}
                    </button>
                  ))}
                </div>

                <dl className="quote-lines">
                  <div>
                    <dt>Nights</dt>
                    <dd>{bookingQuote.nights}</dd>
                  </div>
                  <div>
                    <dt>Subtotal</dt>
                    <dd>{formatMoney(bookingQuote.subtotalKes, "KES")}</dd>
                  </div>
                  <div>
                    <dt>Taxes estimate</dt>
                    <dd>{formatMoney(bookingQuote.taxesKes, "KES")}</dd>
                  </div>
                  <div className="total">
                    <dt>Total</dt>
                    <dd>
                      {formatMoney(bookingQuote.convertedTotal, currency)}
                    </dd>
                  </div>
                  <div>
                    <dt>Deposit</dt>
                    <dd>
                      {formatMoney(bookingQuote.convertedDeposit, currency)}
                    </dd>
                  </div>
                </dl>

                <div className="payment-grid" aria-label={t(locale, "payments")}>
                  {paymentOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        className={
                          paymentProvider === option.id
                            ? "payment-option selected"
                            : "payment-option"
                        }
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentProvider(option.id)}
                      >
                        <Icon size={18} aria-hidden="true" />
                        <span>
                          <strong>{option.label}</strong>
                          <small>{option.detail}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button className="primary-action" type="button">
                  <CheckCircle size={18} aria-hidden="true" />
                  Create reservation
                </button>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-band dashboard-band" id="dashboard">
          <div className="section-heading">
            <span>{t(locale, "dashboard")}</span>
            <h2>Admin dashboard and reporting</h2>
          </div>

          <div className="metric-grid">
            <Metric
              label="Confirmed bookings"
              value={String(bookingTotals.confirmedCount)}
              note="Direct and corporate"
            />
            <Metric
              label="Direct revenue"
              value={formatMoney(bookingTotals.directRevenueKes, "KES")}
              note={`${bookingTotals.directSharePercent}% direct share`}
            />
            <Metric
              label="Occupancy"
              value={`${averageOccupancy}%`}
              note="7 day average"
            />
            <Metric
              label="Rooms ready"
              value={String(roomStatusCounts.available)}
              note="Inspected inventory"
            />
          </div>

          <div className="report-grid">
            <div className="report-panel">
              <div className="panel-heading">
                <span>{t(locale, "reports")}</span>
                <strong>Revenue mix</strong>
              </div>
              <div className="chart" aria-label="Seven day revenue chart">
                {revenueSnapshots.map((snapshot) => {
                  const total = snapshot.directKes + snapshot.otherKes;
                  return (
                    <div className="chart-column" key={snapshot.label}>
                      <span
                        className="bar direct"
                        style={{ height: `${(snapshot.directKes / maxRevenue) * 100}%` }}
                      />
                      <span
                        className="bar other"
                        style={{ height: `${(snapshot.otherKes / maxRevenue) * 100}%` }}
                      />
                      <small>{snapshot.label}</small>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="report-panel">
              <div className="panel-heading">
                <span>Payments</span>
                <strong>Gateway readiness</strong>
              </div>
              <div className="gateway-list">
                <Gateway
                  title="Safaricom Daraja"
                  detail="M-Pesa STK Push, callback URL, and reconciliation ID"
                  status="Sandbox required"
                />
                <Gateway
                  title="Pesapal API 3.0"
                  detail="Hosted card/mobile money checkout with IPN callbacks"
                  status="Provider keys required"
                />
                <Gateway
                  title="Front desk controls"
                  detail="Cash and bank payments require audit approval"
                  status="Policy required"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-band" id="rooms">
          <div className="section-heading">
            <span>{t(locale, "rooms")}</span>
            <h2>Room management system</h2>
          </div>
          <div className="room-grid">
            {rooms.map((room) => {
              const roomType = roomTypes.find((item) => item.id === room.roomTypeId);
              return (
                <article className="room-card" key={room.id}>
                  <div>
                    <span className={`room-status ${room.status}`}>
                      {room.status.replace("_", " ")}
                    </span>
                    <h3>Room {room.number}</h3>
                    <p>{roomType?.name}</p>
                  </div>
                  <dl>
                    <div>
                      <dt>Floor</dt>
                      <dd>{room.floor}</dd>
                    </div>
                    <div>
                      <dt>Housekeeping</dt>
                      <dd>{room.housekeeping}</dd>
                    </div>
                    <div>
                      <dt>Inspection</dt>
                      <dd>{room.lastInspection}</dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-band muted" id="crm">
          <div className="section-heading">
            <span>{t(locale, "crm")}</span>
            <h2>Guest relationship management</h2>
          </div>
          <div className="guest-grid">
            {guests.map((guest) => (
              <article className="guest-card" key={guest.id}>
                <div className="avatar" aria-hidden="true">
                  {guest.name.slice(0, 1)}
                </div>
                <div>
                  <h3>{guest.name}</h3>
                  <p>{guest.segment.replace("_", " ")}</p>
                  <small>
                    {guest.country} / {guest.language.toUpperCase()}
                  </small>
                </div>
                <ul>
                  {guest.preferences.map((preference) => (
                    <li key={preference}>{preference}</li>
                  ))}
                </ul>
                <div className="consent-row">
                  <span className={guest.consent.dataProcessing ? "ok" : "warn"}>
                    Data
                  </span>
                  <span className={guest.consent.sms ? "ok" : "warn"}>SMS</span>
                  <span className={guest.consent.marketing ? "ok" : "warn"}>
                    Marketing
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band two-column" id="reviews">
          <div>
            <div className="section-heading">
              <span>{t(locale, "reviews")}</span>
              <h2>Reviews and testimonials</h2>
            </div>
            <div className="review-list">
              {reviews.map((review) => (
                <article className="review-card" key={review.id}>
                  <div>
                    <strong>{review.guestName}</strong>
                    <span>{review.rating}.0 rating</span>
                  </div>
                  <p>{review.quote}</p>
                  <small>
                    {review.source} / {review.status}
                  </small>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="section-heading">
              <span>{t(locale, "notifications")}</span>
              <h2>Automated notifications</h2>
            </div>
            <div className="template-list">
              {notificationTemplates.map((template) => (
                <article className="template-card" key={template.id}>
                  <span className="template-icon">
                    {template.channel === "email" ? (
                      <Mail size={18} aria-hidden="true" />
                    ) : template.channel === "staff" ? (
                      <ClipboardList size={18} aria-hidden="true" />
                    ) : (
                      <Bell size={18} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3>{template.event}</h3>
                    <p>{template.subject}</p>
                    <small>{template.channel}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band security-band" id="security">
          <div className="section-heading">
            <span>{t(locale, "security")}</span>
            <h2>Security, privacy, and compliance controls</h2>
          </div>
          <div className="security-grid">
            {securityControls.map((control) => (
              <article className="security-card" key={control.id}>
                <span className={`security-icon ${control.status}`}>
                  {control.status === "ready" ? (
                    <CheckCircle size={20} aria-hidden="true" />
                  ) : (
                    <AlertTriangle size={20} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3>{control.title}</h3>
                  <p>{control.area.toUpperCase()} / {control.owner}</p>
                  <small>{control.status.replace("_", " ")}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Metric(props: { label: string; value: string; note: string }) {
  return (
    <article className="metric-card">
      <span>{props.label}</span>
      <strong>{props.value}</strong>
      <small>{props.note}</small>
    </article>
  );
}

function Gateway(props: { title: string; detail: string; status: string }) {
  return (
    <article className="gateway-item">
      <MessageSquare size={18} aria-hidden="true" />
      <div>
        <strong>{props.title}</strong>
        <p>{props.detail}</p>
        <small>{props.status}</small>
      </div>
    </article>
  );
}

export default App;
