# MedCare Clinic (React + Tailwind CSS)

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Structure
```
src/
├── App.jsx                 # layout + page routing
├── main.jsx                # entry
├── index.css               # Tailwind directives
├── data/index.js           # all site content (services, doctors, reviews...)
├── hooks/useHash.js        # tiny hash router
├── components/             # Navbar, Footer, Hero, ServiceCard, DoctorCard,
│                           # ReviewCard, CtaBanner, SectionHeading, AppointmentForm
└── pages/                  # Home, Services, Doctors, Contact
```
